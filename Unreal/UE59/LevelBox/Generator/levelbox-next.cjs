"use strict";var gr=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(n){throw e=[n],n}};function Vn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mt[r&255]+Mt[r>>8&255]+Mt[r>>16&255]+Mt[r>>24&255]+"-"+Mt[t&255]+Mt[t>>8&255]+"-"+Mt[t>>16&15|64]+Mt[t>>24&255]+"-"+Mt[e&63|128]+Mt[e>>8&255]+"-"+Mt[e>>16&255]+Mt[e>>24&255]+Mt[n&255]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function at(r,t,e){return Math.max(t,Math.min(e,r))}function pa(r,t){return(r%t+t)%t}function cs(r,t,e){return(1-e)*r+e*t}function Tn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pt(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function Ao(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ws(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xs(r){r in io||(io[r]=!0,console.warn(r))}function ma(){let r={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(i,s,c){return this.enabled===!1||s===c||!s||!c||(this.spaces[s].transfer===Mi&&(i.r=he(i.r),i.g=he(i.g),i.b=he(i.b)),this.spaces[s].primaries!==this.spaces[c].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Mi&&(i.r=hn(i.r),i.g=hn(i.g),i.b=hn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===sr?Bs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,c){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Os]:{primaries:t,whitePoint:n,transfer:Bs,toXYZ:so,fromXYZ:ro,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:t,whitePoint:n,transfer:Mi,toXYZ:so,fromXYZ:ro,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),r}function he(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function hn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function us(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Si.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ds(r,t,e,n,i){for(let s=0,c=r.length-3;s<=c;s+=3){Ie.fromArray(r,s);let o=i.x*Math.abs(Ie.x)+i.y*Math.abs(Ie.y)+i.z*Math.abs(Ie.z),h=t.dot(Ie),a=e.dot(Ie),l=n.dot(Ie);if(Math.max(-Math.max(h,a,l),Math.min(h,a,l))>o)return!1}return!0}function Es(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}function Ra(r,t,e,n,i,s,c,o){let h;if(t.side===Mo?h=n.intersectTriangle(c,s,i,!0,o):h=n.intersectTriangle(i,s,c,t.side===bi,o),h===null)return null;mi.copy(o),mi.applyMatrix4(r.matrixWorld);let a=e.ray.origin.distanceTo(mi);return a<e.near||a>e.far?null:{distance:a,point:mi.clone(),object:r}}function gi(r,t,e,n,i,s,c,o,h,a){r.getVertexPosition(o,ui),r.getVertexPosition(h,fi),r.getVertexPosition(a,di);let l=Ra(r,t,e,n,ui,fi,di,xo);if(l){let u=new F;Se.getBarycoord(xo,ui,fi,di,u),i&&(l.uv=Se.getInterpolatedAttribute(i,o,h,a,u,new _t)),s&&(l.uv1=Se.getInterpolatedAttribute(s,o,h,a,u,new _t)),c&&(l.normal=Se.getInterpolatedAttribute(c,o,h,a,u,new F),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let p={a:o,b:h,c:a,normal:new F,materialIndex:0};Se.getNormal(ui,fi,di,p.normal),l.face=p,l.barycoord=u}return l}function Co(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Et(r){let t={};for(let e=0;e<r.length;e++){let n=Co(r[e]);for(let i in n)t[i]=n[i]}return t}function _i(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Pa(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var bi,Mo,Ys,Cs,Ps,Is,Ls,js,Zs,Js,Un,Ks,$s,Qs,tr,er,nr,Ds,Ln,Us,Ns,bo,vo,So,ir,wo,To,Nn,vi,yi,zs,Fs,ks,Eo,sr,Bt,Os,Bs,Mi,De,Vs,Hs,Dn,Gs,Ue,Mt,nf,da,_t,ue,F,ls,no,nt,hs,io,so,ro,Ot,$e,Si,ga,wi,xa,fs,Ne,un,Kt,re,Xt,ei,Qe,tn,en,_e,ye,Pe,En,ni,ii,Ie,_a,An,ps,ze,oe,ms,si,Me,gs,ri,xs,Ti,yt,nn,qt,ya,Ma,be,oi,Lt,oo,ao,Fe,Ei,ba,co,sn,ae,ai,Rn,va,Sa,lo,ho,uo,fo,wa,rn,_s,fe,Yt,ce,ys,le,on,an,po,Ms,bs,vs,Ss,ws,Ts,Se,Ro,ve,ci,ft,bt,Ta,zn,Ai,pt,li,Ea,It,Ri,Ci,we,Aa,kt,As,cn,Dt,Cn,xt,ke,mo,Le,hi,go,ui,fi,di,Rs,pi,xo,mi,Te,Fn,Pi,kn,ln,_o,xi,yo,Ca,Pn,In,fn,On,Oe,Ii,Li,Di,Ut,Ee,Ui,Ni,zi,Bn,Ae,Fi,ki,Po,Oi,rr,Ia,or,La,Da,Ua,Na,za,Fa,ka,qs,ut,sf,ar=gr(()=>{bi=0,Mo=1,Ys=2,Cs=1,Ps=100,Is=204,Ls=205,js=0,Zs=1,Js=2,Un=3,Ks=4,$s=5,Qs=6,tr=7,er=0,nr=300,Ds=1e3,Ln=1001,Us=1002,Ns=1003,bo=1006,vo=1008,So=1009,ir=1015,wo=1023,To=1028,Nn=2300,vi=2301,yi=2302,zs=2400,Fs=2401,ks=2402,Eo=0,sr="",Bt="srgb",Os="srgb-linear",Bs="linear",Mi="srgb",De=7680,Vs=519,Hs=35044,Dn=2e3,Gs=2001,Ue=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,c=i.length;s<c;s++)i[s].call(this,t);t.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=Math.PI/180,da=180/Math.PI;_t=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=at(this.x,t.x,e.x),this.y=at(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=at(this.x,t,e),this.y=at(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(at(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,c=this.y-t.y;return this.x=s*n-c*i+t.x,this.y=s*i+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,c,o){let h=n[i+0],a=n[i+1],l=n[i+2],u=n[i+3],p=s[c+0],d=s[c+1],x=s[c+2],m=s[c+3];if(o===0){t[e+0]=h,t[e+1]=a,t[e+2]=l,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=x,t[e+3]=m;return}if(u!==m||h!==p||a!==d||l!==x){let g=1-o,f=h*p+a*d+l*x+u*m,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let w=Math.sqrt(y),S=Math.atan2(w,f*_);g=Math.sin(g*S)/w,o=Math.sin(o*S)/w}let v=o*_;if(h=h*g+p*v,a=a*g+d*v,l=l*g+x*v,u=u*g+m*v,g===1-o){let w=1/Math.sqrt(h*h+a*a+l*l+u*u);h*=w,a*=w,l*=w,u*=w}}t[e]=h,t[e+1]=a,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,c){let o=n[i],h=n[i+1],a=n[i+2],l=n[i+3],u=s[c],p=s[c+1],d=s[c+2],x=s[c+3];return t[e]=o*x+l*u+h*d-a*p,t[e+1]=h*x+l*p+a*u-o*d,t[e+2]=a*x+l*d+o*p-h*u,t[e+3]=l*x-o*u-h*p-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,c=t._order,o=Math.cos,h=Math.sin,a=o(n/2),l=o(i/2),u=o(s/2),p=h(n/2),d=h(i/2),x=h(s/2);switch(c){case"XYZ":this._x=p*l*u+a*d*x,this._y=a*d*u-p*l*x,this._z=a*l*x+p*d*u,this._w=a*l*u-p*d*x;break;case"YXZ":this._x=p*l*u+a*d*x,this._y=a*d*u-p*l*x,this._z=a*l*x-p*d*u,this._w=a*l*u+p*d*x;break;case"ZXY":this._x=p*l*u-a*d*x,this._y=a*d*u+p*l*x,this._z=a*l*x+p*d*u,this._w=a*l*u-p*d*x;break;case"ZYX":this._x=p*l*u-a*d*x,this._y=a*d*u+p*l*x,this._z=a*l*x-p*d*u,this._w=a*l*u+p*d*x;break;case"YZX":this._x=p*l*u+a*d*x,this._y=a*d*u+p*l*x,this._z=a*l*x-p*d*u,this._w=a*l*u-p*d*x;break;case"XZY":this._x=p*l*u-a*d*x,this._y=a*d*u-p*l*x,this._z=a*l*x+p*d*u,this._w=a*l*u+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],c=e[1],o=e[5],h=e[9],a=e[2],l=e[6],u=e[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(l-h)*d,this._y=(s-a)*d,this._z=(c-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(i+c)/d,this._z=(s+a)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-a)/d,this._x=(i+c)/d,this._y=.25*d,this._z=(h+l)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(c-i)/d,this._x=(s+a)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(at(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,c=t._w,o=e._x,h=e._y,a=e._z,l=e._w;return this._x=n*l+c*o+i*a-s*h,this._y=i*l+c*h+s*o-n*a,this._z=s*l+c*a+n*h-i*o,this._w=c*l-n*o-i*h-s*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,c=this._w,o=c*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=c,this._x=n,this._y=i,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let d=1-e;return this._w=d*c+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let a=Math.sqrt(h),l=Math.atan2(a,o),u=Math.sin((1-e)*l)/a,p=Math.sin(e*l)/a;return this._w=c*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(no.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(no.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,c=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*c,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*c,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,c=t.y,o=t.z,h=t.w,a=2*(c*i-o*n),l=2*(o*e-s*i),u=2*(s*n-c*e);return this.x=e+h*a+c*u-o*l,this.y=n+h*l+o*a-s*u,this.z=i+h*u+s*l-c*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=at(this.x,t.x,e.x),this.y=at(this.y,t.y,e.y),this.z=at(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=at(this.x,t,e),this.y=at(this.y,t,e),this.z=at(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,c=e.x,o=e.y,h=e.z;return this.x=i*h-s*o,this.y=s*c-n*h,this.z=n*o-i*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ls.copy(this).projectOnVector(t),this.sub(ls)}reflect(t){return this.sub(ls.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(at(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ls=new F,no=new ue,nt=class r{constructor(t,e,n,i,s,c,o,h,a){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,c,o,h,a)}set(t,e,n,i,s,c,o,h,a){let l=this.elements;return l[0]=t,l[1]=i,l[2]=o,l[3]=e,l[4]=s,l[5]=h,l[6]=n,l[7]=c,l[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,c=n[0],o=n[3],h=n[6],a=n[1],l=n[4],u=n[7],p=n[2],d=n[5],x=n[8],m=i[0],g=i[3],f=i[6],_=i[1],y=i[4],v=i[7],w=i[2],S=i[5],M=i[8];return s[0]=c*m+o*_+h*w,s[3]=c*g+o*y+h*S,s[6]=c*f+o*v+h*M,s[1]=a*m+l*_+u*w,s[4]=a*g+l*y+u*S,s[7]=a*f+l*v+u*M,s[2]=p*m+d*_+x*w,s[5]=p*g+d*y+x*S,s[8]=p*f+d*v+x*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],c=t[4],o=t[5],h=t[6],a=t[7],l=t[8];return e*c*l-e*o*a-n*s*l+n*o*h+i*s*a-i*c*h}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],c=t[4],o=t[5],h=t[6],a=t[7],l=t[8],u=l*c-o*a,p=o*h-l*s,d=a*s-c*h,x=e*u+n*p+i*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return t[0]=u*m,t[1]=(i*a-l*n)*m,t[2]=(o*n-i*c)*m,t[3]=p*m,t[4]=(l*e-i*h)*m,t[5]=(i*s-o*e)*m,t[6]=d*m,t[7]=(n*h-a*e)*m,t[8]=(c*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,c,o){let h=Math.cos(s),a=Math.sin(s);return this.set(n*h,n*a,-n*(h*c+a*o)+c+t,-i*a,i*h,-i*(-a*c+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(hs.makeScale(t,e)),this}rotate(t){return this.premultiply(hs.makeRotation(-t)),this}translate(t,e){return this.premultiply(hs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hs=new nt;io={};so=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ro=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ot=ma();Si=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$e===void 0&&($e=Ws("canvas")),$e.width=t.width,$e.height=t.height;let i=$e.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$e}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let c=0;c<s.length;c++)s[c]=he(s[c]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(he(e[n]/255)*255):e[n]=he(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ga=0,wi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ga++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let c=0,o=i.length;c<o;c++)i[c].isDataTexture?s.push(us(i[c].image)):s.push(us(i[c]))}else s=us(i);n.url=s}return e||(t.images[this.uuid]=n),n}};xa=0,fs=new F,Ne=class r extends Ue{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ln,i=Ln,s=bo,c=vo,o=wo,h=So,a=r.DEFAULT_ANISOTROPY,l=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xa++}),this.uuid=Vn(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=c,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=h,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fs).x}get height(){return this.source.getSize(fs).y}get depth(){return this.source.getSize(fs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Us:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Us:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=nr;Ne.DEFAULT_ANISOTROPY=1;un=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*i+c[12]*s,this.y=c[1]*e+c[5]*n+c[9]*i+c[13]*s,this.z=c[2]*e+c[6]*n+c[10]*i+c[14]*s,this.w=c[3]*e+c[7]*n+c[11]*i+c[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,h=t.elements,a=h[0],l=h[4],u=h[8],p=h[1],d=h[5],x=h[9],m=h[2],g=h[6],f=h[10];if(Math.abs(l-p)<.01&&Math.abs(u-m)<.01&&Math.abs(x-g)<.01){if(Math.abs(l+p)<.1&&Math.abs(u+m)<.1&&Math.abs(x+g)<.1&&Math.abs(a+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(a+1)/2,v=(d+1)/2,w=(f+1)/2,S=(l+p)/4,M=(u+m)/4,b=(x+g)/4;return y>v&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=M/n):v>w?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=b/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=M/s,i=b/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-x)*(g-x)+(u-m)*(u-m)+(p-l)*(p-l));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(u-m)/_,this.z=(p-l)/_,this.w=Math.acos((a+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=at(this.x,t.x,e.x),this.y=at(this.y,t.y,e.y),this.z=at(this.z,t.z,e.z),this.w=at(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=at(this.x,t,e),this.y=at(this.y,t,e),this.z=at(this.z,t,e),this.w=at(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kt=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let c=0,o=s.count;c<o;c++)t.isMesh===!0?t.getVertexPosition(c,Xt):Xt.fromBufferAttribute(s,c),Xt.applyMatrix4(t.matrixWorld),this.expandByPoint(Xt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ei.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ei.copy(n.boundingBox)),ei.applyMatrix4(t.matrixWorld),this.union(ei)}let i=t.children;for(let s=0,c=i.length;s<c;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xt),Xt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(En),ni.subVectors(this.max,En),Qe.subVectors(t.a,En),tn.subVectors(t.b,En),en.subVectors(t.c,En),_e.subVectors(tn,Qe),ye.subVectors(en,tn),Pe.subVectors(Qe,en);let e=[0,-_e.z,_e.y,0,-ye.z,ye.y,0,-Pe.z,Pe.y,_e.z,0,-_e.x,ye.z,0,-ye.x,Pe.z,0,-Pe.x,-_e.y,_e.x,0,-ye.y,ye.x,0,-Pe.y,Pe.x,0];return!ds(e,Qe,tn,en,ni)||(e=[1,0,0,0,1,0,0,0,1],!ds(e,Qe,tn,en,ni))?!1:(ii.crossVectors(_e,ye),e=[ii.x,ii.y,ii.z],ds(e,Qe,tn,en,ni))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(re[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),re[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),re[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),re[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),re[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),re[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),re[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),re[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(re),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},re=[new F,new F,new F,new F,new F,new F,new F,new F],Xt=new F,ei=new Kt,Qe=new F,tn=new F,en=new F,_e=new F,ye=new F,Pe=new F,En=new F,ni=new F,ii=new F,Ie=new F;_a=new Kt,An=new F,ps=new F,ze=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_a.setFromPoints(t).getCenter(n);let i=0;for(let s=0,c=t.length;s<c;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;An.subVectors(t,this.center);let e=An.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(An,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ps.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(An.copy(t.center).add(ps)),this.expandByPoint(An.copy(t.center).sub(ps))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oe=new F,ms=new F,si=new F,Me=new F,gs=new F,ri=new F,xs=new F,Ti=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oe.copy(this.origin).addScaledVector(this.direction,e),oe.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ms.copy(t).add(e).multiplyScalar(.5),si.copy(e).sub(t).normalize(),Me.copy(this.origin).sub(ms);let s=t.distanceTo(e)*.5,c=-this.direction.dot(si),o=Me.dot(this.direction),h=-Me.dot(si),a=Me.lengthSq(),l=Math.abs(1-c*c),u,p,d,x;if(l>0)if(u=c*h-o,p=c*o-h,x=s*l,u>=0)if(p>=-x)if(p<=x){let m=1/l;u*=m,p*=m,d=u*(u+c*p+2*o)+p*(c*u+p+2*h)+a}else p=s,u=Math.max(0,-(c*p+o)),d=-u*u+p*(p+2*h)+a;else p=-s,u=Math.max(0,-(c*p+o)),d=-u*u+p*(p+2*h)+a;else p<=-x?(u=Math.max(0,-(-c*s+o)),p=u>0?-s:Math.min(Math.max(-s,-h),s),d=-u*u+p*(p+2*h)+a):p<=x?(u=0,p=Math.min(Math.max(-s,-h),s),d=p*(p+2*h)+a):(u=Math.max(0,-(c*s+o)),p=u>0?s:Math.min(Math.max(-s,-h),s),d=-u*u+p*(p+2*h)+a);else p=c>0?-s:s,u=Math.max(0,-(c*p+o)),d=-u*u+p*(p+2*h)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ms).addScaledVector(si,p),d}intersectSphere(t,e){oe.subVectors(t.center,this.origin);let n=oe.dot(this.direction),i=oe.dot(oe)-n*n,s=t.radius*t.radius;if(i>s)return null;let c=Math.sqrt(s-i),o=n-c,h=n+c;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,c,o,h,a=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,p=this.origin;return a>=0?(n=(t.min.x-p.x)*a,i=(t.max.x-p.x)*a):(n=(t.max.x-p.x)*a,i=(t.min.x-p.x)*a),l>=0?(s=(t.min.y-p.y)*l,c=(t.max.y-p.y)*l):(s=(t.max.y-p.y)*l,c=(t.min.y-p.y)*l),n>c||s>i||((s>n||isNaN(n))&&(n=s),(c<i||isNaN(i))&&(i=c),u>=0?(o=(t.min.z-p.z)*u,h=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,h=(t.min.z-p.z)*u),n>h||o>i)||((o>n||n!==n)&&(n=o),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,oe)!==null}intersectTriangle(t,e,n,i,s){gs.subVectors(e,t),ri.subVectors(n,t),xs.crossVectors(gs,ri);let c=this.direction.dot(xs),o;if(c>0){if(i)return null;o=1}else if(c<0)o=-1,c=-c;else return null;Me.subVectors(this.origin,t);let h=o*this.direction.dot(ri.crossVectors(Me,ri));if(h<0)return null;let a=o*this.direction.dot(gs.cross(Me));if(a<0||h+a>c)return null;let l=-o*Me.dot(xs);return l<0?null:this.at(l/c,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class r{constructor(t,e,n,i,s,c,o,h,a,l,u,p,d,x,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,c,o,h,a,l,u,p,d,x,m,g)}set(t,e,n,i,s,c,o,h,a,l,u,p,d,x,m,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=c,f[9]=o,f[13]=h,f[2]=a,f[6]=l,f[10]=u,f[14]=p,f[3]=d,f[7]=x,f[11]=m,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/nn.setFromMatrixColumn(t,0).length(),s=1/nn.setFromMatrixColumn(t,1).length(),c=1/nn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,c=Math.cos(n),o=Math.sin(n),h=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=c*l,d=c*u,x=o*l,m=o*u;e[0]=h*l,e[4]=-h*u,e[8]=a,e[1]=d+x*a,e[5]=p-m*a,e[9]=-o*h,e[2]=m-p*a,e[6]=x+d*a,e[10]=c*h}else if(t.order==="YXZ"){let p=h*l,d=h*u,x=a*l,m=a*u;e[0]=p+m*o,e[4]=x*o-d,e[8]=c*a,e[1]=c*u,e[5]=c*l,e[9]=-o,e[2]=d*o-x,e[6]=m+p*o,e[10]=c*h}else if(t.order==="ZXY"){let p=h*l,d=h*u,x=a*l,m=a*u;e[0]=p-m*o,e[4]=-c*u,e[8]=x+d*o,e[1]=d+x*o,e[5]=c*l,e[9]=m-p*o,e[2]=-c*a,e[6]=o,e[10]=c*h}else if(t.order==="ZYX"){let p=c*l,d=c*u,x=o*l,m=o*u;e[0]=h*l,e[4]=x*a-d,e[8]=p*a+m,e[1]=h*u,e[5]=m*a+p,e[9]=d*a-x,e[2]=-a,e[6]=o*h,e[10]=c*h}else if(t.order==="YZX"){let p=c*h,d=c*a,x=o*h,m=o*a;e[0]=h*l,e[4]=m-p*u,e[8]=x*u+d,e[1]=u,e[5]=c*l,e[9]=-o*l,e[2]=-a*l,e[6]=d*u+x,e[10]=p-m*u}else if(t.order==="XZY"){let p=c*h,d=c*a,x=o*h,m=o*a;e[0]=h*l,e[4]=-u,e[8]=a*l,e[1]=p*u+m,e[5]=c*l,e[9]=d*u-x,e[2]=x*u-d,e[6]=o*l,e[10]=m*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ya,t,Ma)}lookAt(t,e,n){let i=this.elements;return Lt.subVectors(t,e),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),be.crossVectors(n,Lt),be.lengthSq()===0&&(Math.abs(n.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),be.crossVectors(n,Lt)),be.normalize(),oi.crossVectors(Lt,be),i[0]=be.x,i[4]=oi.x,i[8]=Lt.x,i[1]=be.y,i[5]=oi.y,i[9]=Lt.y,i[2]=be.z,i[6]=oi.z,i[10]=Lt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,c=n[0],o=n[4],h=n[8],a=n[12],l=n[1],u=n[5],p=n[9],d=n[13],x=n[2],m=n[6],g=n[10],f=n[14],_=n[3],y=n[7],v=n[11],w=n[15],S=i[0],M=i[4],b=i[8],T=i[12],E=i[1],A=i[5],R=i[9],L=i[13],P=i[2],N=i[6],C=i[10],I=i[14],D=i[3],U=i[7],k=i[11],O=i[15];return s[0]=c*S+o*E+h*P+a*D,s[4]=c*M+o*A+h*N+a*U,s[8]=c*b+o*R+h*C+a*k,s[12]=c*T+o*L+h*I+a*O,s[1]=l*S+u*E+p*P+d*D,s[5]=l*M+u*A+p*N+d*U,s[9]=l*b+u*R+p*C+d*k,s[13]=l*T+u*L+p*I+d*O,s[2]=x*S+m*E+g*P+f*D,s[6]=x*M+m*A+g*N+f*U,s[10]=x*b+m*R+g*C+f*k,s[14]=x*T+m*L+g*I+f*O,s[3]=_*S+y*E+v*P+w*D,s[7]=_*M+y*A+v*N+w*U,s[11]=_*b+y*R+v*C+w*k,s[15]=_*T+y*L+v*I+w*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],c=t[1],o=t[5],h=t[9],a=t[13],l=t[2],u=t[6],p=t[10],d=t[14],x=t[3],m=t[7],g=t[11],f=t[15];return x*(+s*h*u-i*a*u-s*o*p+n*a*p+i*o*d-n*h*d)+m*(+e*h*d-e*a*p+s*c*p-i*c*d+i*a*l-s*h*l)+g*(+e*a*u-e*o*d-s*c*u+n*c*d+s*o*l-n*a*l)+f*(-i*o*l-e*h*u+e*o*p+i*c*u-n*c*p+n*h*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],c=t[4],o=t[5],h=t[6],a=t[7],l=t[8],u=t[9],p=t[10],d=t[11],x=t[12],m=t[13],g=t[14],f=t[15],_=u*g*a-m*p*a+m*h*d-o*g*d-u*h*f+o*p*f,y=x*p*a-l*g*a-x*h*d+c*g*d+l*h*f-c*p*f,v=l*m*a-x*u*a+x*o*d-c*m*d-l*o*f+c*u*f,w=x*u*h-l*m*h-x*o*p+c*m*p+l*o*g-c*u*g,S=e*_+n*y+i*v+s*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/S;return t[0]=_*M,t[1]=(m*p*s-u*g*s-m*i*d+n*g*d+u*i*f-n*p*f)*M,t[2]=(o*g*s-m*h*s+m*i*a-n*g*a-o*i*f+n*h*f)*M,t[3]=(u*h*s-o*p*s-u*i*a+n*p*a+o*i*d-n*h*d)*M,t[4]=y*M,t[5]=(l*g*s-x*p*s+x*i*d-e*g*d-l*i*f+e*p*f)*M,t[6]=(x*h*s-c*g*s-x*i*a+e*g*a+c*i*f-e*h*f)*M,t[7]=(c*p*s-l*h*s+l*i*a-e*p*a-c*i*d+e*h*d)*M,t[8]=v*M,t[9]=(x*u*s-l*m*s-x*n*d+e*m*d+l*n*f-e*u*f)*M,t[10]=(c*m*s-x*o*s+x*n*a-e*m*a-c*n*f+e*o*f)*M,t[11]=(l*o*s-c*u*s-l*n*a+e*u*a+c*n*d-e*o*d)*M,t[12]=w*M,t[13]=(l*m*i-x*u*i+x*n*p-e*m*p-l*n*g+e*u*g)*M,t[14]=(x*o*i-c*m*i-x*n*h+e*m*h+c*n*g-e*o*g)*M,t[15]=(c*u*i-l*o*i+l*n*h-e*u*h-c*n*p+e*o*p)*M,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,c=t.x,o=t.y,h=t.z,a=s*c,l=s*o;return this.set(a*c+n,a*o-i*h,a*h+i*o,0,a*o+i*h,l*o+n,l*h-i*c,0,a*h-i*o,l*h+i*c,s*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,c){return this.set(1,n,s,0,t,1,c,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,c=e._y,o=e._z,h=e._w,a=s+s,l=c+c,u=o+o,p=s*a,d=s*l,x=s*u,m=c*l,g=c*u,f=o*u,_=h*a,y=h*l,v=h*u,w=n.x,S=n.y,M=n.z;return i[0]=(1-(m+f))*w,i[1]=(d+v)*w,i[2]=(x-y)*w,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(p+f))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(x+y)*M,i[9]=(g-_)*M,i[10]=(1-(p+m))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=nn.set(i[0],i[1],i[2]).length(),c=nn.set(i[4],i[5],i[6]).length(),o=nn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],qt.copy(this);let a=1/s,l=1/c,u=1/o;return qt.elements[0]*=a,qt.elements[1]*=a,qt.elements[2]*=a,qt.elements[4]*=l,qt.elements[5]*=l,qt.elements[6]*=l,qt.elements[8]*=u,qt.elements[9]*=u,qt.elements[10]*=u,e.setFromRotationMatrix(qt),n.x=s,n.y=c,n.z=o,this}makePerspective(t,e,n,i,s,c,o=Dn,h=!1){let a=this.elements,l=2*s/(e-t),u=2*s/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),x,m;if(h)x=s/(c-s),m=c*s/(c-s);else if(o===Dn)x=-(c+s)/(c-s),m=-2*c*s/(c-s);else if(o===Gs)x=-c/(c-s),m=-c*s/(c-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=p,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=x,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,s,c,o=Dn,h=!1){let a=this.elements,l=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),x,m;if(h)x=1/(c-s),m=c/(c-s);else if(o===Dn)x=-2/(c-s),m=-(c+s)/(c-s);else if(o===Gs)x=-1/(c-s),m=-s/(c-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=0,a[12]=p,a[1]=0,a[5]=u,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=x,a[14]=m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nn=new F,qt=new yt,ya=new F(0,0,0),Ma=new F(1,1,1),be=new F,oi=new F,Lt=new F,oo=new yt,ao=new ue,Fe=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],c=i[4],o=i[8],h=i[1],a=i[5],l=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-c,s)):(this._x=Math.atan2(p,a),this._z=0);break;case"YXZ":this._x=Math.asin(-at(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-c,a)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-c,a));break;case"YZX":this._z=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,a),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,a),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ao.setFromEuler(this),this.setFromQuaternion(ao,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fe.DEFAULT_ORDER="XYZ";Ei=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ba=0,co=new F,sn=new ue,ae=new yt,ai=new F,Rn=new F,va=new F,Sa=new ue,lo=new F(1,0,0),ho=new F(0,1,0),uo=new F(0,0,1),fo={type:"added"},wa={type:"removed"},rn={type:"childadded",child:null},_s={type:"childremoved",child:null},fe=class r extends Ue{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ba++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new Fe,n=new ue,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new nt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sn.setFromAxisAngle(t,e),this.quaternion.multiply(sn),this}rotateOnWorldAxis(t,e){return sn.setFromAxisAngle(t,e),this.quaternion.premultiply(sn),this}rotateX(t){return this.rotateOnAxis(lo,t)}rotateY(t){return this.rotateOnAxis(ho,t)}rotateZ(t){return this.rotateOnAxis(uo,t)}translateOnAxis(t,e){return co.copy(t).applyQuaternion(this.quaternion),this.position.add(co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lo,t)}translateY(t){return this.translateOnAxis(ho,t)}translateZ(t){return this.translateOnAxis(uo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ae.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ai.copy(t):ai.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ae.lookAt(Rn,ai,this.up):ae.lookAt(ai,Rn,this.up),this.quaternion.setFromRotationMatrix(ae),i&&(ae.extractRotation(i.matrixWorld),sn.setFromRotationMatrix(ae),this.quaternion.premultiply(sn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fo),rn.child=t,this.dispatchEvent(rn),rn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wa),_s.child=t,this.dispatchEvent(_s),_s.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ae.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ae.multiply(t.parent.matrixWorld)),t.applyMatrix4(ae),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fo),rn.child=t,this.dispatchEvent(rn),rn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,t,va),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,Sa,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let a=0,l=h.length;a<l;a++){let u=h[a];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,a=this.material.length;h<a;h++)o.push(s(t.materials,this.material[h]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];i.animations.push(s(t.animations,h))}}if(e){let o=c(t.geometries),h=c(t.materials),a=c(t.textures),l=c(t.images),u=c(t.shapes),p=c(t.skeletons),d=c(t.animations),x=c(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=i,n;function c(o){let h=[];for(let a in o){let l=o[a];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};fe.DEFAULT_UP=new F(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Yt=new F,ce=new F,ys=new F,le=new F,on=new F,an=new F,po=new F,Ms=new F,bs=new F,vs=new F,Ss=new un,ws=new un,Ts=new un,Se=class r{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Yt.subVectors(t,e),i.cross(Yt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Yt.subVectors(i,e),ce.subVectors(n,e),ys.subVectors(t,e);let c=Yt.dot(Yt),o=Yt.dot(ce),h=Yt.dot(ys),a=ce.dot(ce),l=ce.dot(ys),u=c*a-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(a*h-o*l)*p,x=(c*l-o*h)*p;return s.set(1-d-x,x,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,le)===null?!1:le.x>=0&&le.y>=0&&le.x+le.y<=1}static getInterpolation(t,e,n,i,s,c,o,h){return this.getBarycoord(t,e,n,i,le)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,le.x),h.addScaledVector(c,le.y),h.addScaledVector(o,le.z),h)}static getInterpolatedAttribute(t,e,n,i,s,c){return Ss.setScalar(0),ws.setScalar(0),Ts.setScalar(0),Ss.fromBufferAttribute(t,e),ws.fromBufferAttribute(t,n),Ts.fromBufferAttribute(t,i),c.setScalar(0),c.addScaledVector(Ss,s.x),c.addScaledVector(ws,s.y),c.addScaledVector(Ts,s.z),c}static isFrontFacing(t,e,n,i){return Yt.subVectors(n,e),ce.subVectors(t,e),Yt.cross(ce).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yt.subVectors(this.c,this.b),ce.subVectors(this.a,this.b),Yt.cross(ce).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,c,o;on.subVectors(i,n),an.subVectors(s,n),Ms.subVectors(t,n);let h=on.dot(Ms),a=an.dot(Ms);if(h<=0&&a<=0)return e.copy(n);bs.subVectors(t,i);let l=on.dot(bs),u=an.dot(bs);if(l>=0&&u<=l)return e.copy(i);let p=h*u-l*a;if(p<=0&&h>=0&&l<=0)return c=h/(h-l),e.copy(n).addScaledVector(on,c);vs.subVectors(t,s);let d=on.dot(vs),x=an.dot(vs);if(x>=0&&d<=x)return e.copy(s);let m=d*a-h*x;if(m<=0&&a>=0&&x<=0)return o=a/(a-x),e.copy(n).addScaledVector(an,o);let g=l*x-d*u;if(g<=0&&u-l>=0&&d-x>=0)return po.subVectors(s,i),o=(u-l)/(u-l+(d-x)),e.copy(i).addScaledVector(po,o);let f=1/(g+m+p);return c=m*f,o=p*f,e.copy(n).addScaledVector(on,c).addScaledVector(an,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ro={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ve={h:0,s:0,l:0},ci={h:0,s:0,l:0};ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ot.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ot.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ot.workingColorSpace){if(t=pa(t,1),e=at(e,0,1),n=at(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,c=2*n-s;this.r=Es(c,s,t+1/3),this.g=Es(c,s,t),this.b=Es(c,s,t-1/3)}return Ot.colorSpaceToWorking(this,i),this}setStyle(t,e=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,c=i[1],o=i[2];switch(c){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bt){let n=Ro[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=he(t.r),this.g=he(t.g),this.b=he(t.b),this}copyLinearToSRGB(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bt){return Ot.workingToColorSpace(bt.copy(this),t),Math.round(at(bt.r*255,0,255))*65536+Math.round(at(bt.g*255,0,255))*256+Math.round(at(bt.b*255,0,255))}getHexString(t=Bt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ot.workingColorSpace){Ot.workingToColorSpace(bt.copy(this),e);let n=bt.r,i=bt.g,s=bt.b,c=Math.max(n,i,s),o=Math.min(n,i,s),h,a,l=(o+c)/2;if(o===c)h=0,a=0;else{let u=c-o;switch(a=l<=.5?u/(c+o):u/(2-c-o),c){case n:h=(i-s)/u+(i<s?6:0);break;case i:h=(s-n)/u+2;break;case s:h=(n-i)/u+4;break}h/=6}return t.h=h,t.s=a,t.l=l,t}getRGB(t,e=Ot.workingColorSpace){return Ot.workingToColorSpace(bt.copy(this),e),t.r=bt.r,t.g=bt.g,t.b=bt.b,t}getStyle(t=Bt){Ot.workingToColorSpace(bt.copy(this),t);let e=bt.r,n=bt.g,i=bt.b;return t!==Bt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ve),this.setHSL(ve.h+t,ve.s+e,ve.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ve),t.getHSL(ci);let n=cs(ve.h,ci.h,e),i=cs(ve.s,ci.s,e),s=cs(ve.l,ci.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new ft;ft.NAMES=Ro;Ta=0,zn=class extends Ue{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=Cs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Is,this.blendDst=Ls,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Un,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=De,this.stencilZFail=De,this.stencilZPass=De,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Is&&(n.blendSrc=this.blendSrc),this.blendDst!==Ls&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Un&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==De&&(n.stencilFail=this.stencilFail),this.stencilZFail!==De&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==De&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let c=[];for(let o in s){let h=s[o];delete h.metadata,c.push(h)}return c}if(e){let s=i(t.textures),c=i(t.images);s.length>0&&(n.textures=s),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ai=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pt=new F,li=new _t,Ea=0,It=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hs,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXY(e,li.x,li.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.applyMatrix3(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.applyMatrix4(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.applyNormalMatrix(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.transformDirection(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pt(e,this.array),n=Pt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Pt(e,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Pt(e,this.array),n=Pt(n,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hs&&(t.usage=this.usage),t}},Ri=class extends It{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ci=class extends It{constructor(t,e,n){super(new Uint32Array(t),e,n)}},we=class extends It{constructor(t,e,n){super(new Float32Array(t),e,n)}},Aa=0,kt=new yt,As=new fe,cn=new F,Dt=new Kt,Cn=new Kt,xt=new F,ke=class r extends Ue{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Aa++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ao(t)?Ci:Ri)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kt.makeRotationFromQuaternion(t),this.applyMatrix4(kt),this}rotateX(t){return kt.makeRotationX(t),this.applyMatrix4(kt),this}rotateY(t){return kt.makeRotationY(t),this.applyMatrix4(kt),this}rotateZ(t){return kt.makeRotationZ(t),this.applyMatrix4(kt),this}translate(t,e,n){return kt.makeTranslation(t,e,n),this.applyMatrix4(kt),this}scale(t,e,n){return kt.makeScale(t,e,n),this.applyMatrix4(kt),this}lookAt(t){return As.lookAt(t),As.updateMatrix(),this.applyMatrix4(As.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cn).negate(),this.translate(cn.x,cn.y,cn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let c=t[i];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Dt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Dt.setFromBufferAttribute(t),e)for(let s=0,c=e.length;s<c;s++){let o=e[s];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Dt.min,Cn.min),Dt.expandByPoint(xt),xt.addVectors(Dt.max,Cn.max),Dt.expandByPoint(xt)):(Dt.expandByPoint(Cn.min),Dt.expandByPoint(Cn.max))}Dt.getCenter(n);let i=0;for(let s=0,c=t.count;s<c;s++)xt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xt));if(e)for(let s=0,c=e.length;s<c;s++){let o=e[s],h=this.morphTargetsRelative;for(let a=0,l=o.count;a<l;a++)xt.fromBufferAttribute(o,a),h&&(cn.fromBufferAttribute(t,a),xt.add(cn)),i=Math.max(i,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),o=[],h=[];for(let b=0;b<n.count;b++)o[b]=new F,h[b]=new F;let a=new F,l=new F,u=new F,p=new _t,d=new _t,x=new _t,m=new F,g=new F;function f(b,T,E){a.fromBufferAttribute(n,b),l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),p.fromBufferAttribute(s,b),d.fromBufferAttribute(s,T),x.fromBufferAttribute(s,E),l.sub(a),u.sub(a),d.sub(p),x.sub(p);let A=1/(d.x*x.y-x.x*d.y);isFinite(A)&&(m.copy(l).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(l,-x.x).multiplyScalar(A),o[b].add(m),o[T].add(m),o[E].add(m),h[b].add(g),h[T].add(g),h[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let b=0,T=_.length;b<T;++b){let E=_[b],A=E.start,R=E.count;for(let L=A,P=A+R;L<P;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new F,v=new F,w=new F,S=new F;function M(b){w.fromBufferAttribute(i,b),S.copy(w);let T=o[b];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(S,T);let A=v.dot(h[b])<0?-1:1;c.setXYZW(b,y.x,y.y,y.z,A)}for(let b=0,T=_.length;b<T;++b){let E=_[b],A=E.start,R=E.count;for(let L=A,P=A+R;L<P;L+=3)M(t.getX(L+0)),M(t.getX(L+1)),M(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new F,s=new F,c=new F,o=new F,h=new F,a=new F,l=new F,u=new F;if(t)for(let p=0,d=t.count;p<d;p+=3){let x=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,x),s.fromBufferAttribute(e,m),c.fromBufferAttribute(e,g),l.subVectors(c,s),u.subVectors(i,s),l.cross(u),o.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),a.fromBufferAttribute(n,g),o.add(l),h.add(l),a.add(l),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),l.subVectors(c,s),u.subVectors(i,s),l.cross(u),n.setXYZ(p+0,l.x,l.y,l.z),n.setXYZ(p+1,l.x,l.y,l.z),n.setXYZ(p+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xt.fromBufferAttribute(t,e),xt.normalize(),t.setXYZ(e,xt.x,xt.y,xt.z)}toNonIndexed(){function t(o,h){let a=o.array,l=o.itemSize,u=o.normalized,p=new a.constructor(h.length*l),d=0,x=0;for(let m=0,g=h.length;m<g;m++){o.isInterleavedBufferAttribute?d=h[m]*o.data.stride+o.offset:d=h[m]*l;for(let f=0;f<l;f++)p[x++]=a[d++]}return new It(p,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let h=i[o],a=t(h,n);e.setAttribute(o,a)}let s=this.morphAttributes;for(let o in s){let h=[],a=s[o];for(let l=0,u=a.length;l<u;l++){let p=a[l],d=t(p,n);h.push(d)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let o=0,h=c.length;o<h;o++){let a=c[o];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(t[a]=h[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let a=n[h];t.data.attributes[h]=a.toJSON(t.data)}let i={},s=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],l=[];for(let u=0,p=a.length;u<p;u++){let d=a[u];l.push(d.toJSON(t.data))}l.length>0&&(i[h]=l,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let a in i){let l=i[a];this.setAttribute(a,l.clone(e))}let s=t.morphAttributes;for(let a in s){let l=[],u=s[a];for(let p=0,d=u.length;p<d;p++)l.push(u[p].clone(e));this.morphAttributes[a]=l}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let a=0,l=c.length;a<l;a++){let u=c[a];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mo=new yt,Le=new Ti,hi=new ze,go=new F,ui=new F,fi=new F,di=new F,Rs=new F,pi=new F,xo=new F,mi=new F,Te=class extends fe{constructor(t=new ke,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=i.length;s<c;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){pi.set(0,0,0);for(let h=0,a=s.length;h<a;h++){let l=o[h],u=s[h];l!==0&&(Rs.fromBufferAttribute(u,t),c?pi.addScaledVector(Rs,l):pi.addScaledVector(Rs.sub(e),l))}e.add(pi)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hi.copy(n.boundingSphere),hi.applyMatrix4(s),Le.copy(t.ray).recast(t.near),!(hi.containsPoint(Le.origin)===!1&&(Le.intersectSphere(hi,go)===null||Le.origin.distanceToSquared(go)>(t.far-t.near)**2))&&(mo.copy(s).invert(),Le.copy(t.ray).applyMatrix4(mo),!(n.boundingBox!==null&&Le.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Le)))}_computeIntersections(t,e,n){let i,s=this.geometry,c=this.material,o=s.index,h=s.attributes.position,a=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(c))for(let x=0,m=p.length;x<m;x++){let g=p[x],f=c[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=y;v<w;v+=3){let S=o.getX(v),M=o.getX(v+1),b=o.getX(v+2);i=gi(this,f,t,n,a,l,u,S,M,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let x=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let g=x,f=m;g<f;g+=3){let _=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);i=gi(this,c,t,n,a,l,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(h!==void 0)if(Array.isArray(c))for(let x=0,m=p.length;x<m;x++){let g=p[x],f=c[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(h.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=y;v<w;v+=3){let S=v,M=v+1,b=v+2;i=gi(this,f,t,n,a,l,u,S,M,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let x=Math.max(0,d.start),m=Math.min(h.count,d.start+d.count);for(let g=x,f=m;g<f;g+=3){let _=g,y=g+1,v=g+2;i=gi(this,c,t,n,a,l,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};Fn=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pi=class extends Ne{constructor(t=null,e=1,n=1,i,s,c,o,h,a=Ns,l=Ns,u,p){super(null,c,o,h,a,l,i,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kn=class extends It{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ln=new yt,_o=new yt,xi=[],yo=new Kt,Ca=new yt,Pn=new Te,In=new ze,fn=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ca)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ln),yo.copy(t.boundingBox).applyMatrix4(ln),this.boundingBox.union(yo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ze),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ln),In.copy(t.boundingSphere).applyMatrix4(ln),this.boundingSphere.union(In)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,c=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[c+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Pn.geometry=this.geometry,Pn.material=this.material,Pn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),In.copy(this.boundingSphere),In.applyMatrix4(n),t.ray.intersectsSphere(In)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ln),_o.multiplyMatrices(n,ln),Pn.matrixWorld=_o,Pn.raycast(t,xi);for(let c=0,o=xi.length;c<o;c++){let h=xi[c];h.instanceId=s,h.object=this,e.push(h)}xi.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(i*this.count),i,this.count,To,ir));let s=this.morphTexture.source.data.data,c=0;for(let a=0;a<n.length;a++)c+=n[a];let o=this.geometry.morphTargetsRelative?1:1-c,h=i*t;s[h]=o,s.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},On=class extends zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=er,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Oe=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let c;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}c=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=e[--n-1],t>=s)break t}c=n,n=0;break e}break n}for(;n<c;){let o=n+c>>>1;t<e[o]?c=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let c=0;c!==i;++c)e[c]=n[s+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ii=class extends Oe{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,c=t+1,o=i[s],h=i[c];if(o===void 0)switch(this.getSettings_().endingStart){case Fs:s=t,o=2*e-n;break;case ks:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Fs:c=t,h=2*n-e;break;case ks:c=1,h=n+i[1]-i[0];break;default:c=t-1,h=e}let a=(n-e)*.5,l=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(h-n),this._offsetPrev=s*l,this._offsetNext=c*l}interpolate_(t,e,n,i){let s=this.resultBuffer,c=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,l=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-e)/(i-e),m=x*x,g=m*x,f=-p*g+2*p*m-p*x,_=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*x+1,y=(-1-d)*g+(1.5+d)*m+.5*x,v=d*g-d*m;for(let w=0;w!==o;++w)s[w]=f*c[l+w]+_*c[a+w]+y*c[h+w]+v*c[u+w];return s}},Li=class extends Oe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,c=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,l=(n-e)/(i-e),u=1-l;for(let p=0;p!==o;++p)s[p]=c[a+p]*u+c[h+p]*l;return s}},Di=class extends Oe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ut=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_i(e,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_i(t.times,Array),values:_i(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Di(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Li(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ii(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Nn:e=this.InterpolantFactoryMethodDiscrete;break;case vi:e=this.InterpolantFactoryMethodLinear;break;case yi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nn;case this.InterpolantFactoryMethodLinear:return vi;case this.InterpolantFactoryMethodSmooth:return yi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,c=i-1;for(;s!==i&&n[s]<t;)++s;for(;c!==-1&&n[c]>e;)--c;if(++c,s!==0||c!==i){s>=c&&(c=Math.max(c,1),s=c-1);let o=this.getValueSize();this.times=n.slice(s,c),this.values=this.values.slice(s*o,c*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(c!==null&&c>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,c),t=!1;break}c=h}if(i!==void 0&&Pa(i))for(let o=0,h=i.length;o!==h;++o){let a=i[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yi,s=t.length-1,c=1;for(let o=1;o<s;++o){let h=!1,a=t[o],l=t[o+1];if(a!==l&&(o!==1||a!==t[0]))if(i)h=!0;else{let u=o*n,p=u-n,d=u+n;for(let x=0;x!==n;++x){let m=e[u+x];if(m!==e[p+x]||m!==e[d+x]){h=!0;break}}}if(h){if(o!==c){t[c]=t[o];let u=o*n,p=c*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++c}}if(s>0){t[c]=t[s];for(let o=s*n,h=c*n,a=0;a!==n;++a)e[h+a]=e[o+a];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ut.prototype.ValueTypeName="";Ut.prototype.TimeBufferType=Float32Array;Ut.prototype.ValueBufferType=Float32Array;Ut.prototype.DefaultInterpolation=vi;Ee=class extends Ut{constructor(t,e,n){super(t,e,n)}};Ee.prototype.ValueTypeName="bool";Ee.prototype.ValueBufferType=Array;Ee.prototype.DefaultInterpolation=Nn;Ee.prototype.InterpolantFactoryMethodLinear=void 0;Ee.prototype.InterpolantFactoryMethodSmooth=void 0;Ui=class extends Ut{constructor(t,e,n,i){super(t,e,n,i)}};Ui.prototype.ValueTypeName="color";Ni=class extends Ut{constructor(t,e,n,i){super(t,e,n,i)}};Ni.prototype.ValueTypeName="number";zi=class extends Oe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,c=this.sampleValues,o=this.valueSize,h=(n-e)/(i-e),a=t*o;for(let l=a+o;a!==l;a+=4)ue.slerpFlat(s,0,c,a-o,c,a,h);return s}},Bn=class extends Ut{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zi(this.times,this.values,this.getValueSize(),t)}};Bn.prototype.ValueTypeName="quaternion";Bn.prototype.InterpolantFactoryMethodSmooth=void 0;Ae=class extends Ut{constructor(t,e,n){super(t,e,n)}};Ae.prototype.ValueTypeName="string";Ae.prototype.ValueBufferType=Array;Ae.prototype.DefaultInterpolation=Nn;Ae.prototype.InterpolantFactoryMethodLinear=void 0;Ae.prototype.InterpolantFactoryMethodSmooth=void 0;Fi=class extends Ut{constructor(t,e,n,i){super(t,e,n,i)}};Fi.prototype.ValueTypeName="vector";ki=class{constructor(t,e,n){let i=this,s=!1,c=0,o=0,h,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,c,o),s=!0},this.itemEnd=function(l){c++,i.onProgress!==void 0&&i.onProgress(l,c,o),c===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return a.push(l,u),this},this.removeHandler=function(l){let u=a.indexOf(l);return u!==-1&&a.splice(u,2),this},this.getHandler=function(l){for(let u=0,p=a.length;u<p;u+=2){let d=a[u],x=a[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Po=new ki,Oi=class{constructor(t){this.manager=t!==void 0?t:Po,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";rr="\\[\\]\\.:\\/",Ia=new RegExp("["+rr+"]","g"),or="[^"+rr+"]",La="[^"+rr.replace("\\.","")+"]",Da=/((?:WC+[\/:])*)/.source.replace("WC",or),Ua=/(WCOD+)?/.source.replace("WCOD",La),Na=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",or),za=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",or),Fa=new RegExp("^"+Da+Ua+Na+za+"$"),ka=["material","materials","bones","map"],qs=class{constructor(t,e,n){let i=n||ut.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ut=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ia,"")}static parseTrackName(t){let e=Fa.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ka.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let c=0;c<s.length;c++){let o=s[c];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===a){a=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let c=t[i];if(c===void 0){let a=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=s}else c.fromArray!==void 0&&c.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(h=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=qs;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];sf=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var Oa,Ba,Va,Ha,Ga,Wa,Xa,qa,Ya,ja,Za,Ja,Ka,$a,Qa,tc,ec,nc,ic,sc,rc,oc,ac,cc,lc,hc,uc,fc,dc,pc,mc,gc,xc,_c,yc,Mc,bc,vc,Sc,wc,Tc,Ec,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Uc,Nc,zc,Fc,kc,Oc,Bc,Vc,Hc,Gc,Wc,Xc,qc,Yc,jc,Zc,Jc,Kc,$c,Qc,tl,el,nl,il,sl,rl,ol,al,cl,ll,hl,ul,fl,dl,pl,ml,gl,xl,_l,yl,Ml,bl,vl,Sl,wl,Tl,El,Al,Rl,Cl,Pl,Il,Ll,Dl,Ul,Nl,zl,Fl,kl,Ol,Bl,Vl,Hl,Gl,Wl,Xl,ql,Yl,jl,Zl,Jl,Kl,$l,Ql,th,eh,nh,ih,sh,rh,oh,ah,ch,lh,hh,uh,fh,dh,ph,mh,gh,xh,rt,q,Io,Be,dn,hx,ux,fx,dx,px,Lo=gr(()=>{ar();ar();Oa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ba=`#ifdef USE_ALPHAHASH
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
#endif`,Va=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ha=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ga=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wa=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xa=`#ifdef USE_AOMAP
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
#endif`,qa=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ya=`#ifdef USE_BATCHING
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
#endif`,ja=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Za=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ja=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ka=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$a=`#ifdef USE_IRIDESCENCE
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
#endif`,Qa=`#ifdef USE_BUMPMAP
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
#endif`,tc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ec=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ic=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ac=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cc=`#define PI 3.141592653589793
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
} // validated`,lc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hc=`vec3 transformedNormal = objectNormal;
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
#endif`,uc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mc="gl_FragColor = linearToOutputTexel( gl_FragColor );",gc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xc=`#ifdef USE_ENVMAP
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
#endif`,_c=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yc=`#ifdef USE_ENVMAP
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
#endif`,Mc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bc=`#ifdef USE_ENVMAP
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
#endif`,vc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ec=`#ifdef USE_GRADIENTMAP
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
}`,Ac=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pc=`uniform bool receiveShadow;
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
#endif`,Ic=`#ifdef USE_ENVMAP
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
#endif`,Lc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zc=`PhysicalMaterial material;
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
#endif`,Fc=`struct PhysicalMaterial {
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
}`,kc=`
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
#endif`,Oc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jc=`#if defined( USE_POINTS_UV )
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
#endif`,Zc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$c=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tl=`#ifdef USE_MORPHTARGETS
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
#endif`,el=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,il=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ol=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,al=`#ifdef USE_NORMALMAP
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
#endif`,cl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ll=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ul=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ml=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_l=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ml=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sl=`float getShadowMask() {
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
}`,wl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tl=`#ifdef USE_SKINNING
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
#endif`,El=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Al=`#ifdef USE_SKINNING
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
#endif`,Rl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Il=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ll=`#ifdef USE_TRANSMISSION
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
#endif`,Dl=`#ifdef USE_TRANSMISSION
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
#endif`,Ul=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ol=`uniform sampler2D t2D;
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
}`,Bl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wl=`#include <common>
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
}`,Xl=`#if DEPTH_PACKING == 3200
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
}`,ql=`#define DISTANCE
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
}`,Yl=`#define DISTANCE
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
}`,jl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jl=`uniform float scale;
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
}`,Kl=`uniform vec3 diffuse;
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
}`,$l=`#include <common>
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
}`,Ql=`uniform vec3 diffuse;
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
}`,th=`#define LAMBERT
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
}`,eh=`#define LAMBERT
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
}`,nh=`#define MATCAP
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
}`,ih=`#define MATCAP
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
}`,sh=`#define NORMAL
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
}`,rh=`#define NORMAL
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
}`,oh=`#define PHONG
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
}`,ah=`#define PHONG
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
}`,ch=`#define STANDARD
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
}`,lh=`#define STANDARD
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
}`,hh=`#define TOON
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
}`,uh=`#define TOON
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
}`,fh=`uniform float size;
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
}`,dh=`uniform vec3 diffuse;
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
}`,ph=`#include <common>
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
}`,mh=`uniform vec3 color;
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
}`,gh=`uniform float rotation;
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
}`,xh=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Oa,alphahash_pars_fragment:Ba,alphamap_fragment:Va,alphamap_pars_fragment:Ha,alphatest_fragment:Ga,alphatest_pars_fragment:Wa,aomap_fragment:Xa,aomap_pars_fragment:qa,batching_pars_vertex:Ya,batching_vertex:ja,begin_vertex:Za,beginnormal_vertex:Ja,bsdfs:Ka,iridescence_fragment:$a,bumpmap_pars_fragment:Qa,clipping_planes_fragment:tc,clipping_planes_pars_fragment:ec,clipping_planes_pars_vertex:nc,clipping_planes_vertex:ic,color_fragment:sc,color_pars_fragment:rc,color_pars_vertex:oc,color_vertex:ac,common:cc,cube_uv_reflection_fragment:lc,defaultnormal_vertex:hc,displacementmap_pars_vertex:uc,displacementmap_vertex:fc,emissivemap_fragment:dc,emissivemap_pars_fragment:pc,colorspace_fragment:mc,colorspace_pars_fragment:gc,envmap_fragment:xc,envmap_common_pars_fragment:_c,envmap_pars_fragment:yc,envmap_pars_vertex:Mc,envmap_physical_pars_fragment:Ic,envmap_vertex:bc,fog_vertex:vc,fog_pars_vertex:Sc,fog_fragment:wc,fog_pars_fragment:Tc,gradientmap_pars_fragment:Ec,lightmap_pars_fragment:Ac,lights_lambert_fragment:Rc,lights_lambert_pars_fragment:Cc,lights_pars_begin:Pc,lights_toon_fragment:Lc,lights_toon_pars_fragment:Dc,lights_phong_fragment:Uc,lights_phong_pars_fragment:Nc,lights_physical_fragment:zc,lights_physical_pars_fragment:Fc,lights_fragment_begin:kc,lights_fragment_maps:Oc,lights_fragment_end:Bc,logdepthbuf_fragment:Vc,logdepthbuf_pars_fragment:Hc,logdepthbuf_pars_vertex:Gc,logdepthbuf_vertex:Wc,map_fragment:Xc,map_pars_fragment:qc,map_particle_fragment:Yc,map_particle_pars_fragment:jc,metalnessmap_fragment:Zc,metalnessmap_pars_fragment:Jc,morphinstance_vertex:Kc,morphcolor_vertex:$c,morphnormal_vertex:Qc,morphtarget_pars_vertex:tl,morphtarget_vertex:el,normal_fragment_begin:nl,normal_fragment_maps:il,normal_pars_fragment:sl,normal_pars_vertex:rl,normal_vertex:ol,normalmap_pars_fragment:al,clearcoat_normal_fragment_begin:cl,clearcoat_normal_fragment_maps:ll,clearcoat_pars_fragment:hl,iridescence_pars_fragment:ul,opaque_fragment:fl,packing:dl,premultiplied_alpha_fragment:pl,project_vertex:ml,dithering_fragment:gl,dithering_pars_fragment:xl,roughnessmap_fragment:_l,roughnessmap_pars_fragment:yl,shadowmap_pars_fragment:Ml,shadowmap_pars_vertex:bl,shadowmap_vertex:vl,shadowmask_pars_fragment:Sl,skinbase_vertex:wl,skinning_pars_vertex:Tl,skinning_vertex:El,skinnormal_vertex:Al,specularmap_fragment:Rl,specularmap_pars_fragment:Cl,tonemapping_fragment:Pl,tonemapping_pars_fragment:Il,transmission_fragment:Ll,transmission_pars_fragment:Dl,uv_pars_fragment:Ul,uv_pars_vertex:Nl,uv_vertex:zl,worldpos_vertex:Fl,background_vert:kl,background_frag:Ol,backgroundCube_vert:Bl,backgroundCube_frag:Vl,cube_vert:Hl,cube_frag:Gl,depth_vert:Wl,depth_frag:Xl,distanceRGBA_vert:ql,distanceRGBA_frag:Yl,equirect_vert:jl,equirect_frag:Zl,linedashed_vert:Jl,linedashed_frag:Kl,meshbasic_vert:$l,meshbasic_frag:Ql,meshlambert_vert:th,meshlambert_frag:eh,meshmatcap_vert:nh,meshmatcap_frag:ih,meshnormal_vert:sh,meshnormal_frag:rh,meshphong_vert:oh,meshphong_frag:ah,meshphysical_vert:ch,meshphysical_frag:lh,meshtoon_vert:hh,meshtoon_frag:uh,points_vert:fh,points_frag:dh,shadow_vert:ph,shadow_frag:mh,sprite_vert:gh,sprite_frag:xh},q={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Io={basic:{uniforms:Et([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Et([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new ft(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Et([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Et([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Et([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new ft(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Et([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Et([q.points,q.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Et([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Et([q.common,q.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Et([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Et([q.sprite,q.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Et([q.common,q.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Et([q.lights,q.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Io.physical={uniforms:Et([Io.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};Be=(1+Math.sqrt(5))/2,dn=1/Be,hx=[new F(-Be,dn,0),new F(Be,dn,0),new F(-dn,0,Be),new F(dn,0,Be),new F(0,Be,-dn),new F(0,Be,dn),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ux=new Float32Array(16),fx=new Float32Array(9),dx=new Float32Array(4),px={[js]:Zs,[Js]:Qs,[Ks]:tr,[Un]:$s,[Zs]:js,[Qs]:Js,[tr]:Ks,[$s]:Un}});function Ve(r,t,e){let n=r.length-1;return r.map((i,s)=>{if(s===0||s===n)return t[s];let c=0,o=0,h=(l,u,p)=>{let d=p*Math.max(0,1-((u-i.length)/e)**2)**3;o+=d,c+=(l-t[s])*d},a=l=>{let u=(r[Math.min(n,l+1)].length-r[Math.max(0,l-1)].length)/2;h(t[l],r[l].length,u),i.length<e&&h(2*t[0]-t[l],-r[l].length,u),r[n].length-i.length<e&&h(2*t[n]-t[l],2*r[n].length-r[l].length,u)};for(let l=s;l>=0&&i.length-r[l].length<e;l--)a(l);for(let l=s+1;l<=n&&r[l].length-i.length<e;l++)a(l);return o?t[s]+c/o:t[s]})}function Hn(r,t,e,n){let i=lt(e,r),s=u=>(u.z-i.point.z)*Math.cos(i.angle)-(u.x-i.point.x)*Math.sin(i.angle),c=Math.sign(Math.abs(s(e))<.01&&n?s(n):s(e))||1,o=$(r,c)+.7,h,a=0,l=0;for(let u=0;u<t.length;u++){let p=t[u],d=t[u-1],x=p.x-c*o*Math.sin(p.angle),m=p.z+c*o*Math.cos(p.angle);if(u){let g=x-a,f=m-l,_=Math.hypot(g,f),y=B(((e.x-a)*g+(e.z-l)*f)/(_*_||1)),v={x:z(a,x,y),z:z(l,m,y)},w=G(e,v);_>.001&&(!h||w<h.gap)&&(h={...v,road:r,side:c,width:o,gap:w,angle:Math.atan2(f,g),slope:(p.y-d.y)/_,y:z(d.y,p.y,y)+.18,bridge:r.base==="bridge"||!!d.bridge||!!p.bridge})}a=x,l=m}return h}function Gn(r,t){let e=r.x-Math.sin(r.angle)*r.d/2,n=r.z+Math.cos(r.angle)*r.d/2,i=r.attached??r.source,s;for(let[c,o]of t){if(c.kind!=="road"||i&&i!==c.id)continue;let h=Hn(c,o,{x:e,z:n});!h||h.bridge||h.side*Math.cos(r.angle-h.angle)>-.7||h.gap>(i?22:14)||(!s||s.gap>h.gap)&&(s=h)}return s}var He=r=>r.angle+r.side*Math.PI/2;function Wn(r,t,e,n=1.25){let i;for(let[s,c]of r){if(s.kind!=="road"||lt(t,s).d>s.w/2+14+n)continue;let o=Hn(s,c,t,e);if(!o||o.bridge||i&&o.gap>=i.gap)continue;let h=He(o),a=l=>(l.x-o.x)*Math.cos(h)+(l.z-o.z)*Math.sin(h);a(t)>n||o.gap>Math.max(n,o.width+.25)||a(e)<=Math.max(.15,G(e,t)*.14)||(i=o)}return i}function Ge(r,t,e,n=r){let i=me(t.points,t.kind==="bike"?1.8:2.5),s=t.accessFor&&r.objects.find(m=>m.id===t.accessFor),c=new Map;if(e&&t.stairs!=="manual")for(let m of[!1,!0]){m&&i.reverse();let g=i.find(v=>G(v,i[0])>20)??i.at(-1),f=m&&s,_=f?void 0:Wn(e,i[0],g),y=_??i[0];if(_||f){let v=f?f.angle+Math.round((Math.atan2(y.z-f.z,y.x-f.x)-f.angle)/(Math.PI/2))*Math.PI/2:He(_),w=Math.cos(v),S=Math.sin(v),M=Math.min(Math.max(5,t.w*1.7),G(i[0],i.at(-1))*.4),b=i.findIndex((T,E)=>E>0&&((T.x-y.x)*w+(T.z-y.z)*S>=M||E===i.length-1));if(b>0&&(i[b].x-y.x)*w+(i[b].z-y.z)*S>.15){let T=i[b],E=G(y,T),A=Math.max(2,Math.ceil(E/1.8)),R=Math.min(M,E)*.55,L=Array.from({length:A},(P,N)=>{let C=N/A,I=1-C;return{x:z(y.x,T.x,C*C)+2*C*I*w*R,z:z(y.z,T.z,C*C)+2*C*I*S*R}});i.splice(0,b,...L),_?c.set(i[0],_):i[1]={x:y.x+w*G(y,i[1]),z:y.z+S*G(y,i[1])}}}m&&i.reverse()}let o=[],h=r.settings.size/1e3;for(let m=0;m<i.length;m++){let g=i[m],f=i[Math.max(0,m-1)],_=i[Math.min(i.length-1,m+1)],y=c.get(g),v=y?He(y)+(m?Math.PI:0):Math.atan2(_.z-f.z,_.x-f.x),w=Math.sin(v)*t.w/2,S=Math.cos(v)*t.w/2,M=H(r,g.x,g.z),b=H(r,g.x+w,g.z-S),T=H(r,g.x-w,g.z+S),E=Math.max(.6,z(M,(b+T)/2,.35))+.18,A=m?o[m-1].length+G(i[m-1],g):0;o.push({...g,y:E,ground:M,length:A,angle:v,grade:0,steps:0,...y?{lip:y}:{}})}let a=o.at(-1).length,l=t.kind==="foot"&&t.stairs==="manual";if(!l&&a>0){let m=t.kind==="bike"?29:18,g=Ve(o,o.map(f=>f.y),m);for(let[f,_]of o.entries())_.y+=B(g[f]-_.y,-2.2,2.2)}let u=o[0],p=o.at(-1);for(let m of[u,p]){let g=m.lip?.y??(m===p&&s?H(["house","shop","tower"].includes(s.kind)?r:n,s.x,s.z)+(s.offset??0)+(s.kind==="station"||s.kind==="stop"?1.05:["house","shop","tower"].includes(s.kind)?.22:.63):void 0);if(g===void 0||!a)continue;let f=Math.min(a,Math.max(t.kind==="bike"?16:10,Math.abs(g-m.y)*7));for(let _ of o){let y=B(Math.abs(_.length-m.length)/f),v=y*y*(3-2*y);_.y=z(g,_.y,v),m.lip&&y<1&&(_.bank=(m===u?-1:1)*m.lip.side*m.lip.slope*(1-v))}}if(l&&a>0)for(let m of o)m.y+=(t.lift??0)*m.length/(a*h);let d=0;for(let m=1;m<o.length;m++){let g=o[m-1],f=o[m],_=f.length-g.length;if(_<1e-6)continue;let y=Math.abs(f.y-g.y)*h;f.grade=100*y/(_*h),d=Math.max(d,f.grade)}let x=0;if(t.kind==="foot"&&t.stairs!=="off"){let m=g=>o[g].grade+1e-6>=(t.grade??xr);for(let g=1;g<o.length;){if(!l&&!m(g)){g++;continue}let f=Math.sign(o[g].y-o[g-1].y),_=g+1;for(;_<o.length&&(l||m(_)&&f===Math.sign(o[_].y-o[_-1].y));)_++;let y=o[_-1].length-o[g-1].length,v=Math.abs(o[_-1].y-o[g-1].y)*h;if(l||y>=8&&v>=.68)for(let w=g;w<_;w++){let S=o[w-1],M=o[w],b=Math.abs(M.y-S.y)*h,T=(M.length-S.length)*h;b<1e-5||(M.steps=Math.max(1,Math.min(Math.round(b/.17),Math.floor(T/.2))),x+=M.steps)}g=_}}return{profile:o,length:a*h,maxGrade:d,steps:x}}var We=r=>{let t=B(r);return t*t*(3-2*t)},Xi=r=>r.kind==="rail"?.093:.185;function _r(r,t,e){if(r.length<2)return;let n=r.length-1,i=r[n].length,s=Xi(t),c=t.kind==="rail"?.58:.16,o=r.map(d=>Math.max(d.ground<.4||t.base==="bridge"?3.2:.55,d.ground+c)),h=d=>z(t.startHeight??0,t.endHeight??0,d/i)/e;if(t.base==="bridge"){for(let d of r)d.y=z(o[0],o[n],d.length/i)+h(d.length),d.bridge=!0;return}for(let d=1;d<n;d++){if(r[d].ground>=2)continue;let x=d-1;for(;d<n&&r[d].ground<2;)d++;for(let m=x+1;m<d;m++)o[m]=z(o[x],o[d],(r[m].length-r[x].length)/(r[d].length-r[x].length))}let a=t.kind==="rail"?54:32,l=Ve(r,o,a),u=l.slice();for(let d of[1,-1])for(let x=d===1?1:n-1;x>=0&&x<=n;x+=d){let m=Math.abs(r[x].length-r[x-d].length)*s;l[x]=Math.max(l[x],l[x-d]-m),u[x]=Math.min(u[x],u[x-d]+m)}let p=Ve(r,l.map((d,x)=>Math.max(r[x].ground<=0?2.4:.55,z(u[x],d,.32))),a);r.forEach((d,x)=>{d.y=p[x]+h(d.length)}),yr(r,t)}function yr(r,t){if(t.base==="bridge"||t.base==="solid"||t.base==="slope")return;let e=-1;for(let n of r)n.bridge=!1;for(let n=0;n<r.length;n++){let i=r[n];if(i.ground>0&&i.y-i.ground<(t.kind==="rail"?8:10))continue;let s=n,c=!1;for(;s>0&&r[s-1].y-r[s-1].ground>2.7;)s--;for(;n<r.length&&(r[n].ground<=0||r[n].y-r[n].ground>2.7);)r[n].ground<=0&&(c=!0),n++;if(!(!c&&r[n-1].length-r[s].length<27)){e>=0&&r[s].length-r[e].length<15&&(s=e);for(let o=s;o<n;o++)r[o].bridge=!0;e=n-1}}}function Mr(r,t){let e=new Map;for(let n of t){let i=0,s=0;for(let{route:c,at:o}of n.links){let h=r.get(c),a=n.radius+3;e.has(c)||e.set(c,[]),e.get(c).push({node:n,at:o,run:a});let l=c.base==="bridge"?8:c.kind==="rail"?2:1;for(let u of h)Math.abs(u.length-o)<a&&(i+=u.y*l,s+=l)}s&&(n.y=i/s)}for(let n of e.values())n.sort((i,s)=>i.at-s.at);for(let n=0;n<64;n++){let i=0;for(let[s,c]of e)for(let o=1;o<c.length;o++){let h=c[o-1],a=c[o],l=Math.max(0,a.at-h.at-h.run-a.run)*Xi(s)*.64,u=a.node.y-h.node.y,p=(u-B(u,-l,l))/2;i=Math.max(i,Math.abs(p)),h.node.y+=p,a.node.y-=p}if(i<1e-5)break}for(let[n,i]of e){let s=r.get(n),c=s.map(l=>l.y),o=n.kind==="rail"?82:51,h=0;for(let[l,u]of s.entries()){for(;h<i.length&&i[h].at<u.length;)h++;let p=i[h-1],d=i[h],x=p?u.length-p.at-p.run:1/0,m=d?d.at-u.length-d.run:1/0;if(x<=0||m<=0){u.y=x<m?p.node.y:d.node.y;continue}let g=(f,_)=>We(_/Math.max(o,Math.abs(c[l]-f.node.y)*1.6/Xi(n)));if(p&&d){let f=z(p.node.y,d.node.y,We(x/(x+m)));u.y=z(f,c[l],g(p,x)*g(d,m))}else{let f=p??d,_=p?s.at(-1).length-p.at-p.run:d.at-d.run,y=Math.min(x,m),v=p?n.endHeight:n.startHeight;u.y=z(f.node.y,c[l],v?Math.max(g(f,y),We(y/_)):g(f,y))}}let a=Ve(s,s.map(l=>l.y),n.kind==="rail"?29:23);s.forEach((l,u)=>{l.y=a[u]}),yr(s,n)}}function Xn(r,t,e){let n={...r,heights:r.heights.slice()},i=new Float64Array(r.heights.length).fill(1/0),{min:s,nx:c,north:o,nz:h}=ot(r),a=x=>B(Math.round((x-s)/V),0,c),l=x=>B(Math.round((x-o)/V),0,h);for(let[x,m]of t){if(x.kind!=="road"&&x.kind!=="rail")continue;let g=$(x,-1)+.7,f=$(x,1)+.7,_=Math.max(g,f)+V*1.56;for(let y=1;y<m.length;y++){let v=m[y-1],w=m[y],S=w.x-v.x,M=w.z-v.z,b=Math.hypot(S,M);if(b)for(let T=l(v.z-_);T<=l(v.z+_);T++)for(let E=a(v.x-_);E<=a(v.x+_);E++){let A=T*(c+1)+E,R=r.heights[A];if(R<=0)continue;let L=E*V+s-v.x,P=T*V+o-v.z,N=(L*S+P*M)/b;if(N<-V*1.55||N>b+V*1.55)continue;let C=(P*S-L*M)/b,I=Math.max(0,Math.abs(C)-(C<0?g:f)),D=Math.hypot(I,N-B(N,0,b));if(D>V*1.55)continue;let U=z(v.y,w.y,B(N/b)),k=We((D-V*1.27)/(V*.28)),O=(w.y-v.y)/b,Y=x.kind==="rail"?.46:.125,J=y===1&&N<0||y===m.length-1&&N>b,W=U+(J?0:O*(N-B(N,0,b))),X=z(W-Y,R,k);if(X>=i[A])continue;i[A]=X;let Z=v.bridge||w.bridge||x.base==="bridge"?Math.min(R,X):B(R,z(W-Y-.14,R,k),X);n.heights[A]=Z}}}for(let[x,m]of t)if(x.kind==="road"||x.kind==="rail")for(let[g,f]of m.entries()){let _=m[Math.max(0,g-1)],y=m[Math.min(g+1,m.length-1)],v=(y.y-_.y)/(y.length-_.length||1),w=$(x,1)+.8,S=-$(x,-1)-.8,M=Math.ceil((w-S)/2);for(let b=0;b<=M;b++){let T=z(S,w,b/M),E=B(Math.floor((f.x-T*Math.sin(f.angle)-s)/V),0,c-1),A=B(Math.floor((f.z+T*Math.cos(f.angle)-o)/V),0,h-1);for(let R of[0,1,c+1,c+2]){let L=A*(c+1)+E+R,P=s+V*(L%(c+1))-f.x,N=o+V*Math.floor(L/(c+1))-f.z,C=P*Math.cos(f.angle)+N*Math.sin(f.angle),I=E===0||E===c-1||A===0||A===h-1,D=f.y+(I?Math.min(0,v*C):v*C)-.105;n.heights[L]=Math.min(n.heights[L],D)}}}for(let[x,m]of t)if(x.kind==="road")for(let[g,f]of[[m[0],-1],[m.at(-1),1]]){let _=Math.max($(x,1),$(x,-1))+.7+V*Math.SQRT2;for(let y=l(g.z-_);y<=l(g.z+_);y++)for(let v=a(g.x-_);v<=a(g.x+_);v++){let w=s+v*V-g.x,S=o+y*V-g.z,M=y*(c+1)+v;Math.hypot(w,S)>_||f*(w*Math.cos(g.angle)+S*Math.sin(g.angle))<-V||(i[M]=Math.min(i[M],g.y-.11),n.heights[M]=Math.min(n.heights[M],i[M]))}}let u=n.heights.slice(),p=new Float64Array(u.length).fill(1/0);for(let x of r.objects){if(!["house","tower","shop","konbini","fuel","station","stop","parking"].includes(x.kind)||Math.abs(x.offset??0)>.001)continue;let m=Math.hypot(x.w,x.d)*.5+3*V,g=Math.cos(x.angle),f=Math.sin(x.angle),_=[],y=[];for(let w=l(x.z-m);w<=l(x.z+m);w++)for(let S=a(x.x-m);S<=a(x.x+m);S++){let M=S*V+s-x.x,b=w*V+o-x.z,T=w*(c+1)+S,E=Math.abs(g*M+f*b)-x.w/2,A=Math.abs(g*b-f*M)-x.d/2,R=Math.hypot(Math.max(0,E),Math.max(0,A))+Math.min(0,Math.max(E,A));R>V*2.35||n.heights[T]<=0||(R<=V*.8&&y.push(n.heights[T]),_.push({id:T,d:R}))}if(!y.length)continue;y.sort((w,S)=>w-S);let v=y[Math.floor((y.length-1)*.36)];for(let{id:w,d:S}of _){if(S>=p[w])continue;p[w]=S;let M=n.heights[w],b=We((S-V*1.12)/(V*1.23)),T=z(v,M,b);u[w]=Number.isFinite(i[w])?M:T}}n.heights=u;let d=e?r.routes.filter(x=>x.kind==="foot"||x.kind==="bike"):[];if(e&&d.length){let x=u.slice(),m=new Float64Array(u.length).fill(1/0);for(let g of d){let{profile:f}=Ge(n,g,t,r);if(e.set(g,f),g.stairs==="manual")continue;let _=g.w/2+V*1.65;for(let y=1;y<f.length;y++){let v=f[y-1],w=f[y],S=w.x-v.x,M=w.z-v.z,b=w.length-v.length;if(!(b<.001))for(let T=l(Math.min(v.z,w.z)-_);T<=l(Math.max(v.z,w.z)+_);T++)for(let E=a(Math.min(v.x,w.x)-_);E<=a(Math.max(v.x,w.x)+_);E++){let A=T*(c+1)+E,R=u[A];if(R<=0||i[A]<1/0||p[A]<=V)continue;let L=E*V+s-v.x,P=T*V+o-v.z,N=(L*S+P*M)/b,C=(P*S-L*M)/b,I=Math.hypot(Math.max(0,Math.abs(C)-g.w/2),N-B(N,0,b));if(I>=_-g.w/2||I>=m[A])continue;m[A]=I;let D=We((I-V*1.28)/(V*.37)),U=(w.y-v.y)/b,k=v.y+U*N+z(v.bank??0,w.bank??0,B(N/b))*C-.17;x[A]=z(k,R,D)}}}n.heights=x}return n}function mn(r,t=0){let e=r*.51+t,n=r*.25,i=[[-e,-.28]];for(let s=0;s<=12;s++){let c=Math.PI*s/12;i.push([-e*Math.cos(c),n+(r*.4+t)*Math.sin(c)])}return i.push([e,-.28]),i}var Qt=(r,t)=>Math.max(0,H(r,t.x,t.z))+.2;function qi(r){let t=(r.w??16)*.5,e=-t+(r.tunnelWays==="both"||r.tunnelWays==="foot"?3.5:1),n=t-(r.tunnelWays==="both"||r.tunnelWays==="bike"?3.5:1),i=r.boreTracks??B(Math.floor((n-e)/5),1,4);return{count:i,pitch:Math.min(5.5,(n-e)/i),center:(e+n)*.5}}function Yi(r){let t=Math.floor(r/42);return Array.from({length:t},(e,n)=>{let i=(n+1)*r/(t+1);return[i-5,i+5]})}function br(r){let t=[];for(let e of r.routes){if(e.kind!=="tunnel")continue;let n=e.points[0],i=e.points.at(-1),s=e.points.reduce((a,l,u)=>u?a+G(l,e.points[u-1]):0,0);if(!s)continue;let c=(Qt(r,i)-Qt(r,n))/s,o=Qt(r,n),h=0;for(let a=1;a<e.points.length;a++){let l=e.points[a-1],u=e.points[a],p=G(l,u);if(!p)continue;let d=(u.x-l.x)/p,x=(u.z-l.z)/p,m=([S,,M])=>(S-l.x)*d+(M-l.z)*x,g=([S,,M])=>(M-l.z)*d-(S-l.x)*x,f=o,_=S=>S[1]-f-c*m(S);o+=p*c;let y=[m,S=>p-m(S),S=>_(S)+.14];if(e.openCuts){let S=h;h+=p;let M=e.w*.51;for(let[b,T]of Yi(s)){let E=b-S,A=T-S;A<=0||E>=p||t.push({planes:[...y,R=>m(R)-E,R=>A-m(R),R=>M-g(R),R=>M+g(R)],minX:Math.min(l.x,u.x)-M,maxX:Math.max(l.x,u.x)+M,minZ:Math.min(l.z,u.z)-M,maxZ:Math.max(l.z,u.z)+M})}}let v=mn(e.w);for(let S=1;S<v.length;S++){let[M,b]=v[S-1],[T,E]=v[S];y.push(A=>(T-M)*(b-_(A))+(E-b)*(g(A)-M))}let w=.52*e.w;t.push({planes:y,minX:Math.min(l.x,u.x)-w,maxX:Math.max(l.x,u.x)+w,minZ:Math.min(l.z,u.z)-w,maxZ:Math.max(l.z,u.z)+w})}}return t}function Wo(r,t){if(t.some(n=>r.every(i=>n(i.p)<0)))return[r];let e=[];for(let n of t){let i=[],s=[];for(let c=0;c<r.length;c++){let o=r[c],h=r[(c+1)%r.length],a=n(o.p),l=n(h.p);if(a<=0&&i.push(o),a>=0&&s.push(o),a*l<0){let u=a/(a-l),p={p:o.p.map((d,x)=>z(d,h.p[x],u)),c:o.c.clone().lerp(h.c,u)};i.push(p),s.push(p)}}if(i.length>=3&&e.push(i),s.length<3)break;r=s}return e}function vr(r,t,e,n,i,s,c,o){let h=Math.min(t[0],e[0],n[0]),a=Math.max(t[0],e[0],n[0]),l=Math.min(t[2],e[2],n[2]),u=Math.max(t[2],e[2],n[2]),p;for(let d of r)a<d.minX||h>d.maxX||u<d.minZ||l>d.maxZ||(p??=[[{p:t,c:i},{p:e,c:s},{p:n,c}]],p=p.flatMap(x=>Wo(x,d.planes)));if(!p)return!1;for(let d of p)for(let x=2;x<d.length;x++){let[m,g,f]=[d[0],d[x-1],d[x]];Math.abs((g.p[0]-m.p[0])*(f.p[2]-m.p[2])-(g.p[2]-m.p[2])*(f.p[0]-m.p[0]))>1e-8&&o(m,g,f)}return!0}function wt(r,t){let e=t.kind==="road"||t.kind==="rail",n=me(t.points,e?2.45:3.8),i=r.settings.size/1e3,s=[];for(let h=0;h<n.length;h++){let a=n[h],l=n[Math.max(0,h-1)],u=n[Math.min(h+1,n.length-1)],p=G(l,a)||1,d=G(a,u)||1,x=Math.atan2((u.z-a.z)/d+(a.z-l.z)/p,(u.x-a.x)/d+(a.x-l.x)/p),m=H(r,a.x,a.z),g=Math.max(m+1,5);s.push({...a,ground:m,angle:x,y:g,length:h?s[h-1].length+G(l,a):0})}let c=s[0],o=s.at(-1);for(let h of s){let a=h.length/(o.length||1);t.kind==="tunnel"?h.y=z(Qt(r,c),Qt(r,o),a):t.kind==="pier"&&(h.y=t.deck!==void 0?Math.max(t.deck,h.ground+.45):Math.max(h.ground+.23,1.15))}if(e){let h=Math.max($(t,-1),$(t,1))+.8,a=s.map((l,u)=>{let p=u,d=u,x=Math.min(h*.55,9);for(;p>0&&l.length-s[p].length<x;)p--;for(;d<s.length-1&&s[d].length-l.length<x;)d++;return Math.atan2(s[d].z-s[p].z,s[d].x-s[p].x)});for(let l=1;l<a.length;l++){let u=a[l]-a[l-1];a[l]=a[l-1]+Math.atan2(Math.sin(u),Math.cos(u))}for(let l=0;l<8;l++)for(let u=1;u<a.length;u++){let p=(s[u].length-s[u-1].length)*.9/h,d=a[u]-a[u-1],x=(d-Math.max(-p,Math.min(p,d)))/2;a[u]-=x,a[u-1]+=x}s.forEach((l,u)=>l.angle=a[u]),_r(s,t,i)}return s}function Q(r,t){let e=0,n=r.length-1;for(;e+1<n;){let o=e+n>>1;r[o].length<t?e=o:n=o}let i=r[e],s=r[n],c=(t-i.length)/(s.length-i.length||1);return{x:z(i.x,s.x,c),z:z(i.z,s.z,c),y:z(i.y,s.y,c),ground:z(i.ground,s.ground,c),length:t,angle:i.angle+c*Math.atan2(Math.sin(s.angle-i.angle),Math.cos(s.angle-i.angle)),bridge:c<.5?i.bridge:s.bridge}}function tt(r,t){return{...r,x:r.x-Math.sin(r.angle)*t,z:r.z+Math.cos(r.angle)*t}}var mt=(r,t)=>r.kind==="pier"||r.base==="bridge"||!!t.bridge&&(!r.base||r.base==="auto");function qn(r,t,e,n){if([n-1.4,n,n+1.4].some(s=>mt(t,Q(e,s))))return!1;let i=Q(e,n);return[-1,1].every(s=>{let c=tt(i,s*($(t,s)+2.4)),o=H(r,c.x,c.z);return o>.25&&i.y-o<1.8})}function Xe(r,t){let e=new Map,n=new Map,i=[],s=(o,h)=>o.x*h.z-o.z*h.x,c=(o,h)=>({x:o.x-h.x,z:o.z-h.z});for(let[o,h]of r)if(!(o.kind!=="rail"&&o.kind!=="road"))for(let a=1;a<h.length;a++){let l=h[a-1],u=h[a],p={a:l,b:u,route:o},d=c(u,l),x=new Set;for(let m=Math.floor((Math.min(l.x,u.x)-.01)/16);m<=Math.floor((Math.max(l.x,u.x)+.01)/16);m++)for(let g=Math.floor((Math.min(l.z,u.z)-.01)/16);g<=Math.floor((Math.max(l.z,u.z)+.01)/16);g++){let f=m+g*128,_=n.get(f)??[];for(let y of _){if(y.route===o||x.has(y))continue;x.add(y);let v=c(y.b,y.a),w=c(y.a,l),S=s(d,v),M,b;if(Math.abs(S)<1e-7){if(o.kind!==y.route.kind)continue;M=l===h[0]?0:u===h.at(-1)?1:-1;let U=r.get(y.route);b=y.a===U[0]?0:y.b===U.at(-1)?1:-1;let k=(J,W)=>J.x*W.x+J.z*W.z,O=M===0?l:u,Y=b===0?y.a:y.b;if(!(M>=0&&b>=0&&G(O,Y)<.001&&k(d,v)*(M===b?1:-1)<0))if(o.kind==="rail"&&o.branch&&M>=0&&G(l,u)>.001&&k(v,v)>.001){if(b=k(c(O,y.a),v)/k(v,v),Math.abs(s(c(O,y.a),v))>.001*Math.sqrt(k(v,v)))continue}else if(y.route.kind==="rail"&&y.route.branch&&b>=0&&G(y.a,y.b)>.001&&k(d,d)>.001){if(M=k(c(Y,l),d)/k(d,d),Math.abs(s(c(Y,l),d))>.001*Math.sqrt(k(d,d)))continue}else continue}else M=s(w,v)/S,b=s(w,d)/S;if(M<-1e-5||M>1.00001||b<-1e-5||b>1.00001)continue;let T=z(l.y,u.y,M),E=z(y.a.y,y.b.y,b),A=[{route:o,at:z(l.length,u.length,M)},{route:y.route,at:z(y.a.length,y.b.length,b)}],R=(U,k)=>z(U.startHeight??0,U.endHeight??0,k/(r.get(U).at(-1).length||1)),L=A.find(U=>U.route.approach&&r.get(U.route).at(-1).length-U.at<.02),P=Math.abs(R(o,A[0].at)-R(y.route,A[1].at))>1.8;if(!L&&Math.abs(T-E)*t>1.8&&(P||mt(o,Q(h,A[0].at))||mt(y.route,Q(r.get(y.route),A[1].at)))){if(Math.abs(S)<1e-7)continue;let U=A[T>E?0:1],k=A[T>E?1:0].route,O=Math.abs(S)/(G(l,u)*G(y.a,y.b)),Y=Math.sqrt(Math.max(0,1-O*O)),W=(Math.max($(k,-1),$(k,1))+2.5+.33*U.route.w*Y)/Math.max(O,.1),X=e.get(U.route)??[],j=X.find(Z=>Math.abs(Z.at-U.at)<.01);j?j.radius=Math.max(j.radius,W):X.push({at:U.at,radius:W}),e.set(U.route,X);continue}let N={x:z(l.x,u.x,M),z:z(l.z,u.z,M)},C=Math.max(T,E),I=i.find(U=>G(U,N)<.65&&Math.abs(U.y-C)*t<1.8);if(I){for(let U of A)I.links.some(k=>k.route===U.route)||I.links.push(U);continue}let D=Math.max(...A.flatMap(({route:U})=>[$(U,-1),$(U,1)]))+3.5;i.push({...N,y:C,radius:D,links:A,angle:Math.atan2(v.z,v.x),kind:"junction"})}_.push(p),n.set(f,_)}}for(let o of[...i]){if(o.links.length!==2)continue;let h=o.links.find(({route:l,at:u})=>l.kind==="rail"&&l.branch&&Math.min(u,r.get(l).at(-1).length-u)<.1);if(!h)continue;let a=o.links.find(l=>l!==h);if(a.route.kind==="rail")for(let l=i.length-1;l>=0;l--){let u=i[l];if(u===o||u.links.length!==2)continue;let p=u.links.find(g=>g.route===h.route),d=u.links.find(g=>g.route===a.route);if(!p||!d||Math.abs(p.at-h.at)>30||Math.abs(d.at-a.at)>30)continue;let x=Q(r.get(p.route),p.at),m=Q(r.get(d.route),d.at);Math.abs(Math.cos(x.angle-m.angle))>=.97&&i.splice(l,1)}}for(let o of i){let h=o.links.filter(l=>l.route.kind==="rail").length,a=o.links.reduce((l,u)=>l+(Math.min(u.at,r.get(u.route).at(-1).length-u.at)<.5?1:2),0);if(a===2&&h!==1&&(o.continuation=!0),!h&&o.links.length===2&&!o.continuation){let l=o.links.map(d=>Q(r.get(d.route),d.at).angle),u=Math.acos(Math.min(1,Math.abs(Math.cos(l[0]-l[1]))))*.5,p=o.radius-3.5;o.radius=Math.max(o.radius,Math.min(o.radius*2.35,p/Math.tan(u)+3.5))}if(h&&h<o.links.length){let l=o.radius*3;for(let u of o.links)for(let p of o.links){if(u.route.kind===p.route.kind)continue;let d=Q(r.get(u.route),u.at).angle-Q(r.get(p.route),p.at).angle,x=g=>Math.max($(g,-1),$(g,1))+.7,m=(x(p.route)+Math.abs(Math.cos(d))*x(u.route))/Math.max(.15,Math.abs(Math.sin(d)));o.radius=Math.max(o.radius,Math.min(m+2,l))}}o.kind=h&&h<o.links.length?"crossing":h?a<4?"switch":"railcross":a>=4?"junction":o.links.some(l=>l.route.branch)?"exit":"fork"}Mr(r,i);for(let[o,h]of r)if(!(o.kind!=="tunnel"||h.length<2)){for(let a of[h[0],h.at(-1)])for(let[l,u]of r)if(!(l.kind!==(o.interior??"road")||u.length<2))for(let p of[u[0],u.at(-1)]){if(G(p,a)>.03)continue;let d=u.at(-1).length,x=i.flatMap(_=>_.links.filter(y=>y.route===l).map(y=>({j:_,d:Math.abs(y.at-p.length)}))).sort((_,y)=>_.d-y.d)[0],m=x?Math.max(x.d*.55,x.d-x.j.radius):d*.5,g=Math.min(m,Math.max(14,Math.abs(a.y-p.y)*12));if(g<.001)continue;let f=a.y-p.y;for(let _ of u){let y=Math.abs(_.length-p.length),v=B(y/g);if(l.approach&&x&&y<=x.d){let w=B(y/m);_.y=z(a.y,x.j.y,w*w*(3-2*w)),_.bridge=_.ground<0||_.y-_.ground>5}else _.y+=f*(1-v*v*(3-2*v))}l.approach&&(p.angle=a.angle+(Math.cos(p.angle-a.angle)<0?Math.PI:0))}}for(let[o,h]of r)if(o.kind==="pier"&&!o.harbor)for(let a of[h[0],h.at(-1)]){let l=a===h[0]?h[1]:h.at(-2);if(!l)continue;let u=Wn(r,a,l,2);if(!u||u.gap>2)continue;let{x:p,z:d,y:x}=u;Object.assign(a,{x:p,z:d,angle:He(u)+(a===h[0]?0:Math.PI)});let m=Math.min(h.at(-1).length,Math.max(9,Math.abs(x-h[Math.floor(h.length/2)].y)*6));for(let g of h){if(!m)continue;let f=Math.min(1,Math.abs(g.length-a.length)/m);g.y=z(x,g.y,f*f*(3-2*f))}}for(let o of i)for(let{route:h,at:a}of o.links){let l=r.get(h);for(let u of[a-o.radius,a+o.radius]){if(u<=0||u>=l.at(-1).length)continue;let p=l.findIndex(d=>d.length>=u);p>0&&Math.min(l[p].length-u,u-l[p-1].length)>.001&&l.splice(p,0,Q(l,u))}}return{junctions:i,clearances:e}}function Yn(r,t,e){let n=[],i=(r.parkAngle??45)*Math.PI/180,s=3.1/Math.sin(i);for(let c of[-1,1])if(te(r,c))for(let o=5;o<t.at(-1).length-5;o+=s){if(e.some(u=>u.links.some(p=>p.route===r&&Math.abs(p.at-o)<u.radius+5)))continue;let h=Q(t,o);if(mt(r,h))continue;let a=tt(h,c*(r.w/2+3.75)),l=tt(Q(t,o+s/2),c*(r.w/2+3.75));l.angle+=c*i,n.push({...a,divider:l,angle:a.angle+c*i})}return n}var gn=r=>r.kind==="road"||r.kind==="rail",dt=r=>["shop","house","tower","konbini","fuel","station","parking","stop","plaza"].includes(r.kind);function Xo(r){return{region:r,traffic:["jp","gb"].includes(r)?"left":"right",limit:r==="jp"?40:r==="gb"?48:r==="us"?56:50,w:r==="jp"?10:r==="us"?18:r==="gb"?12:14,lanes:2,forwardLanes:1,left:"foot",right:"foot",parking:"none",parkAngle:45,line:r==="us"?"double":r==="jp"?"solid":"dash",arrows:!0,crosswalk:!0,lamps:!1}}var xe=()=>Math.random().toString(36).slice(2,12);function wr(r){for(let t of r.routes)t.id??="r"+xe();for(let t of r.objects)t.id??="o"+xe(),dt(t)&&(t.role??=t.kind==="shop"||t.kind==="konbini"?"shop":t.kind==="house"||t.kind==="tower"?"home":"service")}function ji(r,t=2.2){if(r.length<=2)return r.map(({x:i,z:s})=>({x:i,z:s}));let e=new Set([0,r.length-1]),n=[[0,r.length-1]];for(;n.length;){let[i,s]=n.pop(),c=t,o=0,h={kind:"road",points:[r[i],r[s]],w:1};for(let a=i+1;a<s;a++){let l=lt(r[a],h).d;l>c&&(c=l,o=a)}o&&(e.add(o),n.push([i,o],[o,s]))}return r.filter((i,s)=>e.has(s)).map(({x:i,z:s})=>({x:i,z:s}))}function Zi(r){return r.knots??ji(r.points)}function jn(r,t,e,n=!0){let i=r[t],s=e==="incoming"?-1:1,c=r[t+s]??i,o=n?r[t-s]??i:i,h=G(i,c)/Math.max(.001,3*G(o,c)),a=i[e]??{x:(c.x-o.x)*h,z:(c.z-o.z)*h};return{x:i.x+a.x,z:i.z+a.z}}function Sr(r,t,e,n=!0){let i=r[t],s=r[t+1],c=jn(r,t,"outgoing",n),o=jn(r,t+1,"incoming",n),h=1-e,a=-500-Math.ceil(Math.max(0,-500-Math.min(i.x,s.x))/1e3)*1e3,l=500+Math.ceil(Math.max(0,Math.max(i.x,s.x)-500)/1e3)*1e3,u=-500-Math.ceil(Math.max(0,-500-Math.min(i.z,s.z))/1e3)*1e3,p=500+Math.ceil(Math.max(0,Math.max(i.z,s.z)-500)/1e3)*1e3,d=x=>B(i[x]*h**3+3*c[x]*e*h*h+3*o[x]*e*e*h+s[x]*e**3,x==="x"?a:u,x==="x"?l:p);return{x:d("x"),z:d("z")}}function ee(r){let t=r.knots;if(r.shape&&r.shape!=="ridge"&&t.length>=3){let n=[t.at(-1),...t,t[0],t[1]],i=B(Math.floor(600/t.length),2,18);r.points=t.flatMap((s,c)=>Array.from({length:i},(o,h)=>Sr(n,c+1,h/i,r.smooth))),r.points.push({...r.points[0]});return}let e=[{x:t[0].x,z:t[0].z}];r.shape==="ridge"&&(e[0].peak=t[0].peak??r.rise??60),r.kind==="river"&&(e[0].width=t[0].width??r.w);for(let n=0;n<t.length-1;n++){let i=t[n],s=t[n+1],c=G(i,s)+G(i,jn(t,n,"outgoing",r.smooth))+G(s,jn(t,n+1,"incoming",r.smooth)),o=i.outgoing||s.incoming||r.smooth!==!1&&(t.length>2||r.kind==="river")?B(Math.ceil(c/7),6,128):1;for(let h=1;h<=o;h++){let a=Sr(t,n,h/o,r.smooth);if(r.kind==="river"){let l=h/o;a.width=z(i.width??r.w,s.width??r.w,r.smooth===!1?l:l*l*(3-2*l))}if(r.shape==="ridge"){let l=h/o;a.peak=z(i.peak??r.rise??60,s.peak??r.rise??60,l*l*(3-2*l))}G(e.at(-1),a)>.003&&e.push(a)}}r.points=e}function xn(r,t,e,n=!1){r.knots=n?ji(t):structuredClone(t),r.smooth=e,ee(r)}function ge(r,t,e){let n=t.points.at(e),i=t.points.at(e===0?1:-2);if(!n||!i)return!1;let s=Math.atan2(n.z-i.z,n.x-i.x),c=e===0?-1:1,o=H(r,n.x,n.z);if(o<2)return!1;for(let h of[-1,1]){let a=h*($(t,c*h)+1),l=H(r,n.x-a*Math.sin(s),n.z+a*Math.cos(s));if(l<.7||Math.abs(o-l)>Math.max(4,Math.abs(a)*.48))return!1}return!0}function qo(r,t){if(t.points.length<2)return!1;if(!ge(r,t,0)||!ge(r,t,-1)){let e=me(t.points,3),n=0,i=e.length-1,s=(c,o)=>ge(r,{...t,points:[e[c],e[o]]},0);for(;n<i&&!s(n,n+1);)n++;for(;i>n&&!ge(r,{...t,points:[e[i-1],e[i]]},-1);)i--;if(i<=n||G(e[n],e[i])<4)return!1;t.points=e.slice(n,i+1),delete t.knots}return!0}function Tr(r){return r.points.reduce((t,e,n)=>n?t+G(e,r.points[n-1]):0,0)}function Tt(r,t){let e=0,n=0,i=1/0;for(let s=1;s<r.points.length;s++){let c=r.points[s-1],o=r.points[s],h=lt(t,{...r,points:[c,o]});h.d<i&&(n=e+G(c,h.point),i=h.d),e+=G(c,o)}return n/(e||1)}function Er(r,t){let e=t*Tr(r);for(let n=1;n<r.points.length;n++){let i=r.points[n-1],s=r.points[n],c=G(i,s);if(e<=c||n===r.points.length-1)return{x:i.x+(s.x-i.x)*e/(c||1),z:i.z+(s.z-i.z)*e/(c||1),angle:Math.atan2(s.z-i.z,s.x-i.x)};e-=c}throw Error("Strecke ist zu kurz")}function Yo(r,t,e,n=10){if(!gn(t))return;let i=(s,c,o)=>{let h={x:o.x,z:o.z};s.points[c===0?0:s.points.length-1]=h,s.knots&&(Object.assign(s.knots.at(c),h),ee(s))};for(let s of[0,-1]){let c=t.points.at(s),o=n,h;for(let a of r.routes){if(t===a||t.kind!==a.kind)continue;let l=lt(c,a);l.d<o&&(!e||lt(c,e).d>.01||l.d<.01)&&(o=l.d,h=l.point)}h&&o>1e-4&&i(t,s,h)}if(!(!e||t.points.length<2)){for(let s of r.routes)if(!(t===s||t.kind!==s.kind))for(let c of[0,-1]){let o=s.points.at(c);lt(o,e).d<.02&&lt(o,t).d>.02&&i(s,c,Er(t,Tt(e,o)))}}}function jo(r){let{nx:t,nz:e,min:n,north:i}=ot(r),s=t+1,c=new Set;r.heights.forEach((o,h)=>{if(o>0||c.has(h))return;let a=[h];c.add(h);let l=!1;for(let u of a){(u%s===0||u%s===t||u<s||u>=e*s)&&(l=!0);for(let p of[u-1,u+1,u-s,u+s])!c.has(p)&&r.heights[p]<=0&&(c.add(p),a.push(p))}if(!l&&a.length<165&&a.some(u=>r.routes.some(p=>Ye(p,{x:u%s*V+n,z:Math.floor(u/s)*V+i})<V)))for(let u of a)r.heights[u]=2.5})}function Ar(r){r.routes.forEach((t,e)=>{t.id="r"+r.settings.seed+"a"+e}),jo(r),r.routes=r.routes.filter(t=>{if(!gn(t))return!0;if(t.kind==="road"&&(t.left="foot",t.right="foot"),!qo(r,t))return!1;let e=t.points;xn(t,e,!0,!0),(!ge(r,t,0)||!ge(r,t,-1))&&(t.points=e,delete t.knots);let{w:n,left:i,right:s,parking:c,...o}=Xo(r.settings.country??"de");return Object.assign(t,o,{frontage:"mixed",architecture:r.settings.styleSet}),Tr(t)>16});for(let t of r.routes){if(!gn(t))continue;let e=structuredClone(t);Yo(r,t,void 0,18),(!ge(r,t,0)||!ge(r,t,-1))&&Object.assign(t,e)}}function Zt(r,t,e=0){let n=Math.cos(r.angle),i=Math.sin(r.angle),s=t.x-r.x,c=t.z-r.z;return Math.abs(s*n+c*i)<r.w/2+e&&Math.abs(c*n-s*i)<r.d/2+e}function ne(r,t,e){if(!gn(t)&&t.kind!=="tunnel")return!1;let n=Math.cos(r.angle),i=Math.sin(r.angle),s=o=>(o.x-r.x)*n+(o.z-r.z)*i,c=o=>(o.z-r.z)*n-(o.x-r.x)*i;for(let o=1;o<t.points.length;o++){let h=t.points[o-1],a=t.points[o],l=a.x-h.x,u=a.z-h.z,p=(r.z-h.z)*l-(r.x-h.x)*u<0?-1:1,d=$(t,p)+(r.source?1.7:.65),x=s(h),m=c(h),g=s(a)-x,f=c(a)-m,_=r.w/2+d,y=r.d/2+d;if(!(Math.abs(x+g/2)>_+Math.abs(g)/2||Math.abs(m+f/2)>y+Math.abs(f)/2)&&!(Math.abs(x*f-m*g)>_*Math.abs(f)+y*Math.abs(g))){if(e&&t.kind==="tunnel"&&t.points.length===2){let v=(w,S)=>{let M=B(((w-h.x)*l+(S-h.z)*u)/(l*l+u*u||1));return H(e,w,S)>z(Qt(e,h),Qt(e,a),M)+.65*t.w+1};if(v(r.x,r.z)&&[-1,1].every(w=>[-1,1].every(S=>v(r.x+(w*r.w*n-S*r.d*i)/2,r.z+(w*r.w*i+S*r.d*n)/2))))continue}return!0}}return!1}function qe(r,t){let e=!!t.attached&&(t.offset??0)>1;if(!st(r,t.x,t.z)||!e&&H(r,t.x,t.z)<1)return!1;for(let n of[-1,1])for(let i of[-1,1]){let s=t.x+(n*t.w*Math.cos(t.angle)-i*t.d*Math.sin(t.angle))/2,c=t.z+(i*t.d*Math.cos(t.angle)+n*t.w*Math.sin(t.angle))/2;if(!st(r,s,c)||!e&&H(r,s,c)<.4)return!1}return!r.routes.some(n=>ne(t,n,r))}function Zn(r,t){let e=new Map(t?.routes.map(o=>[o.id,o])),n=new Set(r.routes.filter(o=>{let h=e.get(o.id);return h&&(JSON.stringify(o.points)!==JSON.stringify(h.points)||$(h,-1)!==$(o,-1)||$(h,1)!==$(o,1)||o.base!==h.base||o.startHeight!==h.startHeight||o.endHeight!==h.endHeight)})),i=[],s=new Set,c=0;for(let o of[...r.objects].sort((h,a)=>+!!h.source-+!!a.source)){if(!dt(o))continue;let h=o.source??o.attached,a=h?r.routes.find(d=>d.id===h):void 0,l=a?e.get(a.id):void 0,u={...o};if(a&&l&&(n.has(a)||o.kind==="station"&&t?.objects.find(d=>d.id===o.id)?.d!==o.d)){let d=lt(o,l),x=(o.z-d.point.z)*Math.cos(d.angle)-(o.x-d.point.x)*Math.sin(d.angle)>0?1:-1,m=Tt(l,o),g=Er(a,m),f=x*($(a,x)+o.d/2+(o.attached?1.5:4));Object.assign(o,{x:g.x-f*Math.sin(g.angle),z:g.z+f*Math.cos(g.angle),angle:g.angle+(x>0?Math.PI:0)+(o.yawOffset??0)})}if(a&&o.attached&&(o.kind==="station"||o.kind==="stop")){let d=wt(r,a);o.offset=Q(d,Tt(a,o)*d.at(-1).length).y-H(r,o.x,o.z)-.65}let p=()=>qe(r,o)&&!i.some(d=>G(o,d)<(Math.max(o.w,o.d)+Math.max(d.w,d.d))*.49);if(a&&o.kind==="station"&&!qe(r,o))return-1;if(!qe(r,o)||o.source&&!p()){let d=!1;for(let x=1;x<=10&&!d;x++)for(let m=0;m<16;m++){let g=m*Math.PI/8,f={...o,x:o.x+x*6*Math.cos(g),z:o.z+x*6*Math.sin(g)};if(!(!qe(r,f)||i.some(_=>G(f,_)<(Math.max(f.w,f.d)+Math.max(_.w,_.d))*.55))){Object.assign(o,f),d=!0;break}}if(!d){if(!o.source||o.label||r.quests?.some(x=>x.steps.includes(o.id))||r.people?.some(x=>x.home===o.id||x.goal===o.id))return-1;s.add(o);continue}}G(o,u)>.05&&c++,i.push(o)}return r.objects=r.objects.filter(o=>!s.has(o)&&(o.kind!=="tree"||Ji(r,o,o.w)&&!i.some(h=>Zt(h,o,o.w*.22))&&!r.routes.some(h=>gn(h)&&Ye(h,o)<o.w*.24||h.kind==="tunnel"&&ne(o,h,r)))),c}function Re(r,t){let e=t<0?r.left:r.right;return(e==="both"?["bike","foot"]:e&&e!=="none"?[e]:[]).map((i,s)=>({kind:i,offset:r.w/2+.7+(te(r,t)?6.5:0)+s*3}))}function _n(r,t,e,n,i){let s=r.links.find(c=>c.route===t);return!s||Math.abs((e.length+n.length)/2-s.at)>=r.radius||r.kind==="crossing"||r.kind==="switch"||r.kind==="railcross"?!1:r.continuation?!0:r.links.some(c=>{if(c===s)return!1;let o=c.route.points,h=G(o[0],r)<.75,a=G(o.at(-1),r)<.75;if(!h&&!a)return!0;let l=h?o[1]:o.at(-2);return i*((l.z-r.z)*Math.cos(e.angle)-(l.x-r.x)*Math.sin(e.angle))>0})}function Ki(r,t){return t.links.flatMap(({route:e,at:n})=>{let i=r.get(e);return[-1,1].flatMap(s=>{let c=n+s*t.radius;if(c<0||c>i.at(-1).length)return[];let o=Q(i,c),h=(o.angle+(s<0?Math.PI:0)+2*Math.PI)%(2*Math.PI);return[{route:e,p:o,dir:s,angle:h}]})}).sort((e,n)=>e.angle-n.angle)}function $i(r,t,e,n,i){let s=[];for(let c=0;c<=8;c++){let o=c/8,h=1-o,a=(l,u)=>z(r[l],t[l],o*o*(3-2*o))-3*o*h*i*(h*u(e)+o*u(n));s.push({...r,x:a("x",Math.cos),z:a("z",Math.sin),y:z(r.y,t.y,o),angle:0})}return s.forEach((c,o)=>{let h=s[Math.max(0,o-1)],a=s[Math.min(8,o+1)];c.angle=o===0?e+Math.PI:o===8?n:Math.atan2(a.z-h.z,a.x-h.x)}),s}var Wt=(r,t)=>r.w/2+(te(r,t)?6.5:0);function Jn(r,t){let e=[];for(let n of t){if(!["junction","fork","exit"].includes(n.kind))continue;let i=Ki(r,n);for(let s=0;s<i.length;s++){let c=i[s],o=i[(s+1)%i.length];if(c.route===o.route&&!n.continuation)continue;let h=(o.angle-c.angle+2*Math.PI)%(2*Math.PI);if(h<.68||h>(n.continuation?Math.PI*2-.68:Math.PI+.2))continue;let a=tt(c.p,c.dir*Wt(c.route,c.dir)),l=tt(o.p,-o.dir*Wt(o.route,-o.dir)),u=G(a,l);if(u<.1||u>n.radius*2.7)continue;let p=$i(a,l,c.angle,o.angle,Math.min(u*.43,n.radius*.65));for(let d of Re(c.route,c.dir)){let x=Re(o.route,-o.dir).find(_=>_.kind===d.kind);if(!x)continue;let m=d.offset+1.5-Wt(c.route,c.dir),g=x.offset+1.5-Wt(o.route,-o.dir),f=p.map((_,y)=>tt(_,-z(m,g,y/(p.length-1))));e.push({route:c.route,kind:d.kind,points:f})}}}return e}var ie=r=>["shop","tower","house"].includes(r.kind),Cr={front:0,right:-Math.PI/2,back:Math.PI,left:Math.PI/2};function Rr(r,t,e,n=t.doorOffset??0){let i=e==="left"||e==="right",s=t.angle+Cr[e],c=-Math.sin(s),o=Math.cos(s),h=n/100*(i?t.d:t.w)/2,a=(i?t.w:t.d)/2,l=H(r,t.x,t.z)+(t.offset??0)+(["stop","station","plaza"].includes(t.kind)?1.05:ie(t)?.22:.63),u={x:t.x+c*a+o*h,z:t.z+o*a-c*h,y:l};return{door:u,angle:s,face:e,offset:n,step:{x:u.x+c,z:u.z+o,y:l},length:0}}function je(r,t,e,n=r,i){let s=new Map,c=[];for(let a of r.routes){if(a.kind==="foot"||a.kind==="pier"){let d=a.kind==="foot"?i?.get(a)??Ge(n,a,t,r).profile:t.get(a);for(let x=1;x<d.length;x++){let m=d[x-1],g=d[x];c.push({route:a,a:m,b:g,width:a.w,stairs:"steps"in g&&!!g.steps})}}if(a.kind!=="road"&&a.kind!=="rail")continue;let l=t.get(a),u=e.filter(d=>d.links.some(x=>x.route===a)),p=[];for(let d of[-1,1]){let x=Re(a,d).find(f=>f.kind==="foot");if(!x)continue;let m=d*(x.offset+1.5);p.push(m);let g=l.map(f=>({...tt(f,m),y:f.y+.18}));for(let f=1;f<l.length;f++)u.some(_=>_n(_,a,l[f-1],l[f],d))||c.push({a:g[f-1],b:g[f],width:3,route:a,elevated:mt(a,l[f-1])||mt(a,l[f])})}if(!(a.kind==="rail"||a.crosswalk===!1||p.length<2))for(let d of u){if(d.kind==="crossing"||d.continuation)continue;let x=d.links.find(m=>m.route===a);for(let m of[-1,1]){let g=x.at+m*(d.radius+1.6);if(g<1.6||g>l.at(-1).length-1.6||!qn(n,a,l,g))continue;let f=Q(l,g);f.y+=.18,c.push({a:tt(f,p[0]),b:tt(f,p[1]),width:2.4,route:a,crossing:!0})}}}for(let a of Jn(t,e))if(a.kind==="foot"){let l=a.points.map(u=>({...u,y:u.y+.18}));for(let u=1;u<l.length;u++)c.push({route:a.route,a:l[u-1],b:l[u],width:3})}let o=r.objects.filter(dt),h=r.routes.filter(a=>a.kind==="road"||a.kind==="rail");for(let a of o){if(a.kind==="parking")continue;let l=(a.kind==="station"?65:42)+Math.hypot(a.w,a.d)/2,u=c.filter(_=>!_.crossing&&!_.elevated&&!_.stairs&&Math.abs(a.x-_.a.x)<l&&Math.abs(a.z-_.a.z)<l),p=o.filter(_=>_!==a&&G(a,_)<l+Math.hypot(_.w,_.d)/2),d=h.filter(_=>lt(a,_).d<l+_.w/2),x=a.face&&a.face!=="auto"?[a.face]:a.kind==="station"?["back","left","right"]:Object.keys(Cr),m=1/0,g=Rr(ie(a)?n:r,a,x[0]),f=a.doorOffset===void 0?[0,-35,35,-65,65]:[a.doorOffset];for(let _ of f){if(_!==0&&g.link&&g.offset===0)break;for(let y of x){let v=Rr(ie(a)?n:r,a,y,_),w=v.step;for(let S of u){let{a:M,b}=S,T=b.x-M.x,E=b.z-M.z,A=B(((w.x-M.x)*T+(w.z-M.z)*E)/(T*T+E*E||1)),R={x:M.x+A*T,z:M.z+A*E,y:z(M.y,b.y,A)},L=G(w,R),P=L+(S.route.accessFor&&S.route.accessFor===a.id?-12:0)+(y===(a.kind==="station"?"back":"front")?0:1.75)+((a.source||a.attached)&&S.route.id!==(a.source??a.attached)?6:0);if(P>=m||L>(a.kind==="station"?56:36)||Math.abs(R.y-w.y)>.75+L*.34||-(R.x-w.x)*Math.sin(v.angle)+(R.z-w.z)*Math.cos(v.angle)+.001<L*.28)continue;let C=!0,I=Math.max(1,Math.ceil(L/1.3)),D=[],U=Math.min(4,L*.35),k={...w,y:z(w.y,R.y,1/(1+L))},O=1,Y=k;for(let J=0;J<=I;J++){let W=J/I,X=1-W,j=W*W*(2-W),Z=3*W*X*X*U,it=z(w.x,R.x,j)-Math.sin(v.angle)*Z,et=z(w.z,R.z,j)+Math.cos(v.angle)*Z,K={x:it,z:et},ht=H(n,it,et),vt=z(k.y,R.y,W);if(!st(r,it,et)||ht<.1||ht>vt+(J===0||J===I?.12:1.6)||p.some(St=>Zt(St,K,.95))||d.some(St=>lt(K,St).d<St.w/2+.38)){C=!1;break}J>0&&J<I&&D.push({x:it,z:et,y:Math.max(ht+.11,vt)}),O+=G(Y,K),Y={x:it,z:et,y:vt}}C&&(m=P,g={...v,step:k,approach:D,link:R,route:S.route,length:O})}}}s.set(a,g)}return{doors:s,spans:c}}function Pr(r){let t=r.objects.filter(a=>a.source&&(ie(a)||a.kind==="parking"));if(!t.length)return;let e=new Map;for(let a of r.routes)(a.kind==="road"||a.kind==="rail"||a.kind==="pier")&&e.set(a,wt(r,a));let{junctions:n}=Xe(e,r.settings.size/1e3);function i(){let a=Xn(r,e),{doors:l}=je(r,e,n,a);return t.filter(u=>{if(u.kind!=="parking")return!l.get(u)?.link;let p=Gn(u,e);if(!p)return!0;let d=u.x-Math.sin(u.angle)*u.d/2,x=u.z+Math.cos(u.angle)*u.d/2;return Math.abs(H(a,d,x)-p.y)>.65+p.gap*.23})}let s=new Set(i());if(!s.size)return;let c=r.objects.filter(a=>dt(a)&&!s.has(a)),o=[];for(let[a,l]of e)if(a.kind==="road"){let u=n.filter(d=>d.links.some(x=>x.route===a)),p=9;for(let d of l)if(!(d.length<p||d.length>l.at(-1).length-9||d.bridge)&&(p=d.length+4,!u.some(x=>G(d,x)<x.radius+10)))for(let x of[-1,1]){let m=x<0?a.left:a.right;(m==="foot"||m==="both")&&o.push({p:d,road:a,side:x})}}for(let a of s){let l=o.filter(u=>G(a,u.p)<165).map(u=>({...u,cost:G(a,u.p)+(u.road.id===a.source?0:26)})).sort((u,p)=>u.cost-p.cost);for(let{road:u,side:p,p:d}of l){let x=tt(d,p*($(u,p)+4+a.d/2)),m={...a,x:x.x,z:x.z,angle:d.angle+(p>0?Math.PI:0),source:u.id};if(!(Math.abs(H(r,m.x,m.z)-d.y)>1.65||c.some(g=>G(m,g)<.51*(Math.hypot(m.w,m.d)+Math.hypot(g.w,g.d)))||!qe(r,m))){Object.assign(a,m),c.push(a);break}}}let h=new Set(i());r.objects=r.objects.filter(a=>!h.has(a))}function Ir(r,t,e,n=100,i=70,s=75){let c={id:"area"+xe(),kind:"foot",shape:r,points:[],seed:e,w:n,rise:i,cover:s};return xn(c,t,!0),c}function Ce(r,t){let e=!1,n=t.points;for(let i=0,s=n.length-1;i<n.length;s=i++){let c=n[s],o=n[i];c.z>r.z!=o.z>r.z&&r.x<(o.x-c.x)*(r.z-c.z)/(o.z-c.z)+c.x&&(e=!e)}return e}function Zo(r){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let s of r.points)t=Math.min(t,s.x),e=Math.min(e,s.z),n=Math.max(n,s.x),i=Math.max(i,s.z);return{x:t,z:e,u:n,v:i}}function Kn(r,t,e){let{min:n,north:i,nx:s,nz:c}=ot(r),o=Zo(t),h=t.shape==="ridge"?t.w:0;for(let a=Math.max(0,Math.ceil((o.z-h-i)/V));a<=Math.min(c,(o.v+h-i)/V);a++)for(let l=Math.max(0,Math.ceil((o.x-h-n)/V));l<=Math.min(s,(o.u+h-n)/V);l++){let u={x:l*V+n,z:a*V+i};st(r,u.x,u.z)&&(h||Ce(u,t))&&e(u,a*(s+1)+l)}}function Lr(r){let t=r.ground??r.heights;for(let[n,i]of r.landDelta??[])t[n]=B(t[n]-i,-36,390);let e=new Map;for(let n of r.shapes??[])n.shape!=="ridge"&&n.shape!=="pond"||(ee(n),Kn(r,n,(i,s)=>{if(n.shape==="pond"){if(yn(r,i,5)||Mn(r,i,3))return;let x=B(lt(i,n).d/9);e.set(s,z(t[s],-7,x*(2-x))-t[s]);return}if(t[s]<=0)return;let c=1/0,o=0;for(let x=1;x<n.points.length;x++){let m=n.points[x-1],g=n.points[x],f=g.x-m.x,_=g.z-m.z,y=B(((i.x-m.x)*f+(i.z-m.z)*_)/(f*f+_*_||1)),v=(i.x-m.x-y*f)**2+(i.z-m.z-y*_)**2;v<c&&(c=v,o=z(m.peak??70,g.peak??70,y))}let h=x=>Nt(i.x,i.z,x,n.seed??0),a=B(1-Math.sqrt(c)/n.w);if(!a)return;let l=1+(.31*h(79)+.14*h(29)+.075*h(12))*B(o/60),u=n.tileFade&&n.generatedPlot?B((500-Math.max(Math.abs(i.x-n.generatedPlot[0]*1e3),Math.abs(i.z-n.generatedPlot[1]*1e3)))/70):1,p=o*a**1.65*l*B(t[s]/6)*u*u*(3-2*u),d=e.get(s)??0;d>=0&&p>d&&e.set(s,p)}));r.landDelta=[];for(let[n,i]of e){let s=B(+(t[n]+i).toFixed(3),-36,390);s!==t[n]&&r.landDelta.push([n,s-t[n]]),t[n]=s}}function Qi(r){return(r.shapes??[]).filter(t=>t.shape==="clearing")}var Ze=12,bn=180;function Ur(r){if(!["coast","valley"].includes(r.land)||r.water<8)return;let t=r.seed===vn.seed?0:Ct(r.seed)()*6.28,e=Math.round(B(53+(r.water-35)*.95,Ze,100)),n={id:"river"+r.seed,kind:"river",w:e,depth:13,bank:26,smooth:!0,knots:[],points:[]};for(let i=-500;i<=(r.land==="coast"?400:500);i+=50){let s=r.land==="coast"?B((i-80)/240):0,o=20+(Math.sin(i/121+t)*61+Math.sin(i/79+t*.6)*11+10*Nt(0,i,185,r.seed))*(1-s*s*.64),h=r.land==="coast"?B((i-140)/222):0,a=Math.round(B(e*(.78+.22*(i+500)/1e3)+6*Nt(o,i,155,r.seed)+64*h*h*(3-2*h),Ze,bn));n.knots.push({x:o,z:i,width:a})}return Ko(n,5)||ee(n),n}function Jo(r,t,e,n){let i=r.points[t-1],s=r.points[t],c=s.x-i.x,o=s.z-i.z,h=B(((e-i.x)*c+(n-i.z)*o)/(c*c+o*o||1));return{radius:z(i.width??r.w,s.width??r.w,h)*.5,d:Math.hypot(e-i.x-h*c,n-i.z-h*o)}}function $n(r){let t=r.routes.filter(i=>i.kind==="river");if(!t.length){r.ground&&(r.heights=r.ground,delete r.ground);return}let e=r.ground??=r.heights.slice(),n=r.heights=e.slice();for(let i of t)ts(r,i,(s,c,o)=>{let h=e[s],a=i.bank??18,l=i.depth??12,u=i.shore==="sand"?i.beach??12:0,p=B((c-u)/a),d=Math.min(h,.35+Math.max(0,c)*.09),x=c<=0?-l*(1-((c+o)/o)**2):u>0?z(d,h,p*p*(3-2*p)):i.shore==="rock"?h*Math.sqrt(p):h*p*(2-p),m=x;if(c>0&&i.shore&&i.shore!=="natural"){let{nx:g,min:f,north:_}=ot(r),y=f+s%(g+1)*V,v=Math.floor(s/(g+1))*V+_,w=B(c/a),S=1;for(let M of r.routes)if(M.kind==="road"||M.kind==="rail")for(let b of[M.points[0],M.points.at(-1)])S=Math.min(S,B((Math.hypot(b.x-y,b.z-v)-M.w-28)/15));m=z(h*w*(2-w),x,S)}m<n[s]&&(n[s]=Math.round(m*100)/100)})}function ts(r,t,e){let{min:n,nx:i,north:s,nz:c}=ot(r),o=(t.bank??18)+(t.shore==="sand"?t.beach??12:0);for(let h=1;h<t.points.length;h++){let a=t.points[h-1],l=t.points[h],u=Math.max(a.width??t.w,l.width??t.w)*.5+o,p=(_,y)=>Math.max(0,Math.ceil((Math.min(_,y)-u-s)/V)),d=(_,y)=>Math.min(c,Math.floor((Math.max(_,y)+u-s)/V)),x=Math.max(0,Math.ceil((Math.min(a.x,l.x)-u-n)/V)),m=Math.min(i,Math.floor((Math.max(a.x,l.x)+u-n)/V)),g=p(a.z,l.z),f=d(a.z,l.z);for(let _=g;_<=f;_++)for(let y=x;y<=m;y++){let v=_*(i+1)+y,{d:w,radius:S}=Jo(t,h,y*V+n,_*V+s);w<S+o&&e(v,w-S,S)}}}function Ko(r,t=12){let e=r.knots;if(e.length<3)return 0;let n=new Set([0,e.length-1]),i=[[0,e.length-1]];for(;i.length;){let[s,c]=i.pop(),o=e[s],h=e[c],a=h.x-o.x,l=h.z-o.z,u=t,p=-1;for(let d=s+1;d<c;d++){let x=e[d],m=B(((x.x-o.x)*a+(x.z-o.z)*l)/(a*a+l*l||1)),g=Math.hypot(x.x-o.x-m*a,x.z-o.z-m*l),f=Math.abs((x.width??r.w)-z(o.width??r.w,h.width??r.w,m))/2,_=g+f;_>u&&(u=_,p=d)}p>0&&(n.add(p),i.push([s,p],[p,c]))}if(n.size===e.length)return 0;r.knots=e.filter((s,c)=>n.has(c));for(let s=0;s<e.length;s++)n.has(s)&&(n.has(s-1)||delete e[s].incoming,n.has(s+1)||delete e[s].outgoing);return ee(r),e.length-n.size}var es={de:"Deutschland",jp:"Japan",gb:"Gro\xDFbritannien",us:"USA",fr:"Frankreich"},ns={modern:"Modern",alpine:"Alpin",japan:"Japan",med:"Mediterran",brick:"Backstein"},zr={decor:"Kulisse",home:"Bewohnbar",npc:"NPC-Geb\xE4ude",shop:"Gesch\xE4ft",quest:"Questort",service:"Infrastruktur"},Fr={surface:"Fahrbahn",stripe:"Fahrstreifen",sign:"Pfeile & Zeichen",crosswalk:"Zebrastreifen",walk:"Gehweg"},zt=180,V=1e3/zt,kr={auto:"Automatisch",bridge:"Br\xFCcke",solid:"Fundament",slope:"B\xF6schung"},Or={none:"Keine",left:"Links",right:"Rechts",both:"Beidseitig"},is={none:"Keine",foot:"Gehweg",bike:"Radweg",both:"Rad + Gehweg"},Br={auto:"Automatisch",manual:"Treppe",off:"Stufenlos"},xr=22,$o=r=>r==="both"?6:r==="foot"||r==="bike"?3:0,te=(r,t)=>r.parking==="both"||r.parking===(t<0?"left":"right"),Qo=(r,t)=>r.w/2+$o(t<0?r.left:r.right),$=(r,t)=>Qo(r,t)+(te(r,t)?6.5:0),ta=["field","meadow","hedge"],gt=r=>ta.includes(r),Vr={grain:"Getreide",greens:"Gem\xFCse",lavender:"Lavendel",soil:"Ackerboden"},Hr={wild:"Blumenwiese",grass:"Grasland",dry:"Sommerwiese"},Gr={auto:"Automatisch",front:"Vorne",right:"Rechts",back:"Hinten",left:"Links"},vn={land:"coast",seed:28471,size:1e3,relief:65,coastWidth:52,cliffs:18,datum:12,ranges:!0,water:35,density:55,maxSlope:32,town:!0,autoLots:!0,country:"de",styleSet:"modern"};var B=(r,t=0,e=1)=>Math.max(t,Math.min(r,e)),z=(r,t,e)=>r+(t-r)*e,G=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z);function Ct(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Qn(r,t,e){let n=Math.imul(r,1836311903)^Math.imul(t,2971215073)^Math.imul(e,1234567);return n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/2147483648-1}function Jt(r){let t=B(r);return t*t*(3-2*t)}function Nt(r,t,e,n){r/=e,t/=e;let i=Math.floor(r),s=Math.floor(t),c=Jt(r-i),o=Jt(t-s);return z(z(Qn(i,s,n),Qn(i+1,s,n),c),z(Qn(i,s+1,n),Qn(i+1,s+1,n),c),o)}function ot(r){let{left:t=0,right:e=0,top:n=0,bottom:i=0,plots:s}=r.tiles??{},c=1+t+e,o=1+n+i;return{min:-500-t*1e3,max:500+e*1e3,north:-500-n*1e3,south:500+i*1e3,nx:zt*c,nz:zt*o,cols:c,rows:o,count:s?.length??c*o,center:(e-t)*500,centerZ:(i-n)*500}}function Wr(r){let{cols:t,rows:e}=ot(r);return r.tiles?.plots??Array.from({length:t*e},(n,i)=>[i%t-(r.tiles?.left??0),Math.floor(i/t)-(r.tiles?.top??0)])}function st(r,t,e){if(!r.tiles?.plots){let{min:n,max:i,north:s,south:c}=ot(r);return t>=n&&t<=i&&e>=s&&e<=c}for(let[n,i]of r.tiles.plots)if(Math.abs(t-n*1e3)<=500.000001&&Math.abs(e-i*1e3)<=500.000001)return!0;return!1}function H(r,t,e){let{min:n,nx:i,north:s,nz:c}=ot(r),o=B((t-n)/V,0,i-1e-5),h=B((e-s)/V,0,c-1e-5),a=Math.floor(o),l=Math.floor(h),u=l*(i+1)+a,p=o-a,d=h-l,x=r.heights;return p+d<=1?x[u]+(x[u+1]-x[u])*p+(x[u+i+1]-x[u])*d:x[u+i+2]+(x[u+i+1]-x[u+i+2])*(1-p)+(x[u+1]-x[u+i+2])*(1-d)}function ea(r,t=!1,e){let{seed:n,land:i}=r,s=Ct(n),c=n===vn.seed?0:s()*6.28,o=[],h=(l,u,p,d)=>o.push([l+(s()-.5)*95,u+(s()-.5)*85,p,d*(.86+.25*s())]);if(i==="coast")h(-388,-318,306,150),h(-220,-398,271,211),h(-90,-330,185,118),h(283,-419,275,138),h(452,-277,188,78),h(-487,34,201,57),h(-356,339,139,32);else if(i==="valley")for(let l=0;l<5;l++)for(let u of[-1,1])h(u*(383+s()*80),l*223-441,250+s()*100,94+s()*105);else if(i==="mountains")for(let l=0;l<17;l++){let u=l/17*Math.PI*2;h(Math.cos(u)*431,Math.sin(u)*429,207+s()*155,123+s()*166)}e&&r.ranges!==!1&&o.length&&r.relief>0&&((i==="coast"?[[0,1,2],[3,4],[5,6]]:i==="valley"?[[0,2,4,6,8],[1,3,5,7,9]]:[[0,1,2,3,4],[4,5,6,7,8],[8,9,10,11,12],[12,13,14,15,16,0]]).forEach((u,p)=>{let d=u.map(g=>{let[f,_,,y]=o[g];return{x:B(f,-490,490),z:B(_,-490,490),peak:Math.round(y*r.relief/65)}}),x=Math.round(u.reduce((g,f)=>g+o[f][2],0)/u.length*.82),m=Ir("ridge",d,n+p,x,d[0].peak);m.id="range"+n+"a"+p,m.generatedPlot=[0,0],e.push(m)}),o.length=0);let a=[];for(let l=0;l<=zt;l++)for(let u=0;u<=zt;u++){let p=u*V-500,d=l*V-500,x=w=>Nt(p,d,w,n),m=x(26)*.55+x(13)*.3+x(7)*.15,g=x(145)*.55+x(65)*.32+m*.32,f=0;for(let[w,S,M,b]of o){let T=B(1-Math.hypot(p-w,d-S)/M);f=Math.max(f,T**1.45*b)}let _=f*(1+.53*g+.11*m)+Jt(f/48)*(17*x(62)+6*m),v=(r.datum??12)+g*10+5*x(234)+m*1.1+(_+5*g)*r.relief/65;if(i==="flat")v=r.datum??12;else if(i==="mountains"){let w=Math.hypot((p-100)*1.12,d+133)-113+x(63)*15+g*23;v=z(-17,v,Jt((w+62)/113))}else{if(t){let w=20+Math.sin(d/89+c)*75+Math.sin(d/44+.5*c)*18+27*x(121),S=i==="coast"?Jt((d-140)/222):0,M=Math.abs(p-w)-27-7*g-63*S;v=z(-13,v,Jt((M+21)/52))}if(i==="coast"){let w=Math.min(293-d+65*Math.sin(p/107+.35+c)+42*x(125)+m*11,423-p+62*Math.sin(d/137+c)+26*g),S=Jt(((r.cliffs??18)*.018-1+.95*x(160)+.28*g)*1.8),M=r.coastWidth??52,b=z(-17+g*3,3,Jt((w+74)/77))+Math.max(0,v-3)*Jt((w-2)/(M+9));v=z(b,z(-22,v+16,Jt((w+19)/24)),S)}}a.push(+B(v+(35-r.water)*.48,-36,360).toFixed(2))}return a}function lt(r,t){let e=1/0,n=t.points[0],i=0;for(let s=1;s<t.points.length;s++){let c=t.points[s-1],o=t.points[s],h=o.x-c.x,a=o.z-c.z,l=B(((r.x-c.x)*h+(r.z-c.z)*a)/(h*h+a*a||1)),u=c.x+h*l,p=c.z+a*l,d=(u-r.x)**2+(p-r.z)**2;d<e&&(n={x:u,z:p},e=d,i=Math.atan2(a,h))}return{point:n,d:Math.sqrt(e),angle:i}}function na(r,t,e=9){let n;for(let i of r.routes){if(i.kind!=="road"&&i.kind!=="foot")continue;let s=lt(t,i),c=Math.sin(s.angle),o=Math.cos(s.angle),h=(t.z-s.point.z)*o-(t.x-s.point.x)*c<0?-1:1,a=h*($(i,h)+(i.kind==="road"?.62:-.08)),l={x:s.point.x-c*a,z:s.point.z+o*a},u=G(l,t);u<e&&st(r,l.x,l.z)&&(n={point:l,route:i,side:h},e=u)}return n}function Ye(r,t){let e=lt(t,r),n=(t.z-e.point.z)*Math.cos(e.angle)-(t.x-e.point.x)*Math.sin(e.angle);return e.d-$(r,n)}var yn=(r,t,e)=>r.routes.some(n=>n.kind!=="river"&&Ye(n,t)<e),Mn=(r,t,e)=>r.objects.some(n=>n.kind!=="tree"&&!gt(n.kind)&&(n.x-t.x)**2+(n.z-t.z)**2<(Math.max(n.d,n.w)*.56+e)**2);function me(r,t=4){let e=[r[0]];for(let n=1;n<r.length;n++){let i=r[n-1],s=r[n],c=Math.ceil(G(i,s)/t);for(let o=1;o<=c;o++)e.push({x:z(i.x,s.x,o/c),z:z(i.z,s.z,o/c)})}return e}function ia(r){let t=r;for(let e=0;e<3;e++){let n=[t[0]];for(let i=1;i<t.length;i++){let s=t[i-1],c=t[i];for(let o of[.25,.75])n.push({x:z(s.x,c.x,o),z:z(s.z,c.z,o)})}n.push(t[t.length-1]),t=n}return t}function Ji(r,t,e){let n=H(r,t.x,t.z),i=B(e*.46,3.8,10),s=Math.tan((r.settings.maxSlope??32)*Math.PI/180);if(n<=.8||!st(r,t.x-i,t.z)||!st(r,t.x+i,t.z)||!st(r,t.x,t.z-i)||!st(r,t.x,t.z+i))return!1;for(let c of[i*.38,i])for(let o=0;o<8;o++){let h=o*Math.PI/4,a=H(r,t.x+Math.cos(h)*c,t.z+Math.sin(h)*c);if(a<=.3||Math.abs(a-n)>s*c)return!1}return!0}function Dr(r,t,e){let n=9+e()*17;Ji(r,t,n*.5)&&r.objects.push({...t,kind:"tree",w:n*.5,d:n*.5,h:n,angle:e()*6.28,style:e()})}function Nr(r,t,e,n="mixed",i){let s=me(t.points,3);for(let c of[1,-1]){let o=12;for(let h=1;h<s.length;h++){let a=s[h-1],l=s[h];if(o-=G(a,l),o>0)continue;let u=Math.atan2(l.z-a.z,l.x-a.x),p=11+e()*10,d=12+e()*8,x=$(t,c)+4+d*.5,m=l.x-Math.sin(u)*c*x,g=l.z+Math.cos(u)*c*x,f=i?G({x:m,z:g},i):180;if(o=p+3+3*e(),!st(r,m-22,g-22)||!st(r,m+22,g+22)||H(r,m,g)<6||H(r,m,g)>31||i&&f>238||yn(r,{x:m,z:g},Math.max(p,d)*.51+1)||Mn(r,{x:m,z:g},p*.46)||e()<.06)continue;let _=f<104&&e()<.32;r.objects.push({kind:n==="mixed"?_?"tower":e()<.14?"shop":"house":n,source:t.id,architecture:t.architecture??r.settings.styleSet,x:m,z:g,w:p,d,h:_?30+e()*30:n==="shop"?10:9+e()*(f<131?20:11),style:e(),angle:u+(c>0?Math.PI:0)});let y=r.objects.at(-1);if(r.settings.autoLots!==!1&&["tower","shop"].includes(y.kind)&&t.kind==="road"){let v=p/2+13,w={x:m+Math.cos(u)*v,z:g+Math.sin(u)*v};st(r,w.x,w.z)&&H(r,w.x,w.z)>2&&Math.abs(H(r,w.x,w.z)-H(r,m,g))<2&&!yn(r,w,7)&&!Mn(r,w,8)&&(r.objects.push({...w,kind:"parking",w:18,d:13,h:1,angle:y.angle,style:y.style,source:t.id}),o+=21)}}}}function sa(r){let t=Ct(r.settings.seed),e=r.settings.land==="coast",n=r.settings.land==="flat",i=(s,c=14,o=!0,h="road")=>{let a=s.map(([u,p])=>({x:u,z:p})),l=o?ia(a):a;if(h==="road"){if(H(r,l[0].x,l[0].z)<3||H(r,l.at(-1).x,l.at(-1).z)<3){l=me(l,5);for(let u=0;u<2;u++){for(;l.length&&H(r,l[0].x,l[0].z)<3;)l.shift();l.reverse()}}if(l.length<2)return}r.routes.push({kind:h,w:c,points:l})};if(e)i([[-500,240],[-371,174],[-328,109],[-292,47],[-205,27],[-76,27],[63,27],[143,27],[236,72],[312,34],[340,-67],[280,-188],[320,-278],[500,-312]],18),i([[-214,27],[-214,-137],[-200,-199],[-80,-228],[40,-287],[87,-400],[58,-500]],14),i([[-303,52],[-316,-38],[-246,-122],[-148,-119],[-48,-114],[74,-115],[207,-132],[292,-155]],13),i([[-372,174],[-226,181],[-91,193],[24,138],[174,139],[237,162],[276,251],[257,354]],13),i([[142,139],[142,27],[142,-66],[183,-128],[239,-239],[246,-339]],14),i([[236,72],[236,-52],[266,-145]],11),i([[151,-43],[332,-43]],10,!1),i([[-214,27],[-214,181]],13,!1),i([[-130,-116],[-130,186]],12,!1),i([[-298,104],[-43,104]],11,!1),i([[-297,-47],[-130,-47]],11,!1),i([[-77,27],[-77,104]],11,!1),i([[-213,181],[-217,245],[-260,302]],3,!0,"pier");else{i([[-80,-500],[-114,-331],[-240,-193],[-176,-57],[-176,168],[-59,262],[-109,393],[-60,500]],17),i([[-405,224],[-289,110],[-185,75],[288,75],[322,0],[263,-323]],16),i([[-212,-126],[-96,-143],[69,-56],[204,-36],[203,173],[129,213],[-175,169]],13);for(let s of[-96,-23,121])i([[s,s===121?-43:s===-96?-130:-100],[s,s<0?180:206]],12,!1);i([[-181,-9],[201,-9]],12,!1),n&&i([[-500,-245],[500,-245]],12,!1)}for(let s of r.routes)if(s.kind==="pier"&&!s.harbor){let c=na(r,s.points[0],26);if(c){let o=c.point,h=s.points.at(-1),a=Math.min(1,63/G(o,h)),l={x:z(o.x,h.x,a),z:z(o.z,h.z,a)};s.points=[o,{x:z(o.x,l.x,.54),z:z(o.z,l.z,.54)},l],delete s.knots}}Ar(r);for(let s of r.routes)s.kind==="road"&&Nr(r,s,t,"mixed",{x:-148,z:35});if(e)for(let s of r.routes.slice(0,7))Nr(r,s,t,"mixed",{x:233,z:-19})}function Xr(r,t="Unbenannte Karte"){let e=[],n={format:"levelbox-1",settings:{...r},name:t,heights:ea(r,!1,e),shapes:e,routes:[],objects:[]};Lr(n);let i=Ur(r);if(i&&(n.routes.push(i),$n(n),n.routes.pop()),r.town){let h=n.ground?n.heights.slice():void 0;sa(n),h&&n.ground&&n.heights.forEach((a,l)=>{a!==h[l]&&(n.ground[l]=a)}),Zn(n)}i&&n.routes.push(i),r.town&&Pr(n);let s=Ct(r.seed),{density:c,seed:o}=r;for(let h=0;h<c*119;h++){let a=s()*990-495,l=s()*990-495,u=H(n,a,l);u<5||u>115+s()*28||Nt(a,l,87,o+7)+Nt(a,l,34,o+8)*.62+Nt(a,l,14,o+9)*.28<.38-c*.005-(u>24?.18:0)&&s()>.05||yn(n,{x:a,z:l},6)||Mn(n,{x:a,z:l},6)||Dr(n,{x:a,z:l},s)}return n.objects.forEach((h,a)=>{h.id="o"+o+"a"+a,h.kind==="tree"&&(h.zone="tile0x0tree")}),wr(n),n}var Ft=(r,t)=>{let e=lt(t,r);return(t.z-e.point.z)*Math.cos(e.angle)-(t.x-e.point.x)*Math.sin(e.angle)<0?-1:1};function ss(r,t,e,n,i,s,c=Ft(t,n)){let o=e.at(-1).length,h=Math.min(o/2,i/2+2),a=Q(e,B(Tt(t,n)*o,h,o-h)),{x:l,z:u}=tt(a,c*($(t,c)+s/2+1.5));return{x:l,z:u,angle:a.angle+(c>0?Math.PI:0),attached:t.id,offset:a.y-H(r,l,u)-.65}}function rs(r,t,e){let n=Math.min(e.w*.85,t-3),i=n/2+1;return{width:n,center:B(Tt(r,e)*t,i,t-i)}}function qr(r,t){if(!t.id)return[];let e=t.points.reduce((n,i,s)=>s?n+G(i,t.points[s-1]):n,0);return r.objects.filter(n=>n.kind==="station"&&(n.attached===t.id||n.lines?.includes(t.id)||t.yard&&t.yard===n.id)).flatMap(n=>{let i=Tt(t,n),s=t.yard?-Ft(t,n):Ft(t,n);n.attached!==t.id&&e>=11&&(i=rs(t,e,n).center/e);let c=s<0?0:(t.tracks??1)-1,o=[{o:n,f:i,lane:c}];return n.attached===t.id&&n.opposite&&(t.tracks??1)>1&&o.push({o:n,f:i,lane:(t.tracks??1)-1-c}),o}).sort((n,i)=>n.f-i.f)}var Yr=r=>r.kind==="rail"||r.kind==="tunnel"&&r.interior==="rail",se=r=>r.kind==="tunnel"?qi(r).count:r.tracks??1;function Sn(r,t){if(r.kind==="tunnel"){let{count:e,pitch:n,center:i}=qi(r);return i+n*(t-(e-1)/2)}return r.w*((t+.5)/se(r)-.5)}function ra(r,t){let e=[];for(let[n,i]of r)if(!(n.kind!=="tunnel"||!Yr(n)||i.length<2))for(let s of[i[0],i.at(-1)]){let c=[{route:n,at:s.length}];for(let[o,h]of r)if(!(o.kind!=="rail"||!h.length))for(let a of[h[0],h.at(-1)])G(s,a)>.45||Math.abs(a.y-s.y)>1.5||(s===i[0]==(a===h[0])?-1:1)*Math.cos(s.angle-a.angle)<.25||c.push({route:o,at:a.length});c.length>1&&e.push({x:s.x,z:s.z,y:s.y,angle:s.angle,kind:"switch",links:c,radius:n.w*.5})}return e.length?[...t,...e]:t}function jr(r,t){let e=new Map;for(let n of ra(r,t)){if(n.kind!=="switch"||n.continuation)continue;let i=n.links.filter(o=>Yr(o.route)),s=i.find(o=>o.route.kind==="tunnel")??i.find(o=>Math.min(o.at,r.get(o.route).at(-1).length-o.at)>=.5);if(!s)continue;let c=Q(r.get(s.route),s.at);for(let o of i){if(o===s)continue;let{route:h,at:a}=o,l=r.get(h),u=l.at(-1).length;if(Math.min(a,u-a)>=.5)continue;let p=a<u/2?1:-1,d=Math.min(u*.45,28),x=Q(l,a),m=Q(l,B(a+p*d,0,u)),g=Math.cos(x.angle-c.angle),f=se(h),_=se(s.route),y=(m.z-c.z)*Math.cos(c.angle)-(m.x-c.x)*Math.sin(c.angle),v=g>=0,w=e.get(h)??[];for(let S=0;S<f;S++){let M=v?S:f-1-S,b=f<_&&y>=0?_-f+M:Math.min(_-1,M),T=tt(c,Sn(s.route,b));v||(T.angle+=Math.PI),w.push({at:a,lane:S,host:s.route,hostLane:b,run:d,source:tt(x,Sn(h,S)),target:T})}e.set(h,w)}}return e}function wn(r,t,e,n=[]){let i=tt(t,Sn(r,e));for(let s of n){if(s.lane!==e)continue;let c=B(Math.abs(t.length-s.at)/s.run),o=1-c*c*(3-2*c),{source:h,target:a}=s;i.x+=(a.x-h.x)*o,i.z+=(a.z-h.z)*o,i.y+=(a.y-h.y)*o;let l=a.angle-h.angle;i.angle+=Math.atan2(Math.sin(l),Math.cos(l))*o}return i}var Zr=[0,5.5,11,16.5,22];function Je(r){let t=r.lanes??2,e=t===1?1:B(r.forwardLanes??Math.ceil(t/2),1,t-1),n=t===1?1:t-e,i=r.traffic==="left";return{count:t,forward:e,back:n,divider:i?e:n}}function Jr(r,t,e){let{count:n,forward:i,back:s}=Je(r);return(r.traffic==="left"?-1:1)*t*r.w*(.5-(e%(t>0?i:s)+.5)/n)}var Kr=(r,t)=>r.routes.find(e=>e.kind==="rail"&&!e.yard&&e.id&&e.id===t.attached),oa=(r,t)=>r.routes.filter(e=>e.kind==="rail"&&!e.yard&&e.id&&e.id!==t.attached&&lt(t,e).d<115);function os(r,t,e=.5){return[r.angle,t.angle].every(n=>[n,n+Math.PI/2].every(i=>{let s=c=>(c.w*Math.abs(Math.cos(i-c.angle))+c.d*Math.abs(Math.sin(i-c.angle)))/2;return Math.abs(Math.cos(i)*(r.x-t.x)+Math.sin(i)*(r.z-t.z))<s(r)+s(t)+e}))}function as(r,t){let e=Math.cos(t.angle),n=Math.sin(t.angle),i=Math.max(2,Math.ceil(t.w/5)),s=Math.max(2,Math.ceil(t.d/5));for(let c=0;c<=i;c++)for(let o=0;o<=s;o++){let h=(c/i-.5)*t.w,a=(o/s-.5)*t.d,l=t.x+h*e-a*n,u=t.z+h*n+a*e;if(!st(r,l,u)||H(r,l,u)<.45)return!1}return!0}function aa(r,t,e,n,i){let s=Q(t,e);if(i.some(h=>(h.kind==="switch"||h.kind==="railcross"||h.kind==="crossing")&&h.links.some(a=>a.route===r&&Math.abs(e-a.at)<n/2+h.radius+3)))return!1;let c=e-n/2,o=e+n/2;return![Q(t,c),...t.filter(h=>h.length>c&&h.length<o),Q(t,o)].some(h=>{let a=(h.z-s.z)*Math.cos(s.angle)-(h.x-s.x)*Math.sin(s.angle);return mt(r,h)||Math.abs(a)>.84||Math.abs(h.y-s.y)>1.25})}function $r(r,t,e,n,i,s){let c=e.at(-1).length,o=i/2+2,h=B(Tt(t,n)*c,o,c-o),a=o+Math.max(7,t.w*.45),l=Math.max(0,h-a),u=Math.min(c,h+a),p=Q(e,l),d=Q(e,u),x=G(p,d);if(x<(u-l)*.9)return;let m=(d.x-p.x)/x,g=(d.z-p.z)/x,f=b=>(b.z-p.z)*m-(b.x-p.x)*g;if(e.every(b=>b.length<l||b.length>u||Math.abs(f(b))<.035))return t;let _=Math.max(16,t.w*1.6);if(s.some(b=>b.links.some(T=>T.route===t&&T.at>l-_&&T.at<u+_)))return;let y=[],v=!1,w=0,S=b=>{(!y.length||G(b,y.at(-1))>.002)&&y.push({x:b.x,z:b.z})};for(let b of e){let T=w<t.points.length&&G(b,t.points[w])<.001;if(T&&w++,b.length>=l&&b.length<=u){if(Math.abs(f(b))>Math.min(11,i*.32)||mt(t,b))return;continue}b.length>u&&!v&&(S(p),S(d),v=!0);let E=Math.min(_,b.length<l?l:c-u),A=B(1-Math.max(l-b.length,b.length-u)/E);if(!T&&!A)continue;let R=f(b)*A*A*(3-2*A);b.length===0||b.length===c?S(b):S({x:b.x+R*g,z:b.z-R*m})}u===c&&(S(p),S(d));let M={...t,points:y};if(!(y.some(b=>!st(r,b.x,b.z))||r.objects.some(b=>dt(b)&&b.attached!==t.id&&ne(b,M,r)&&!ne(b,t,r))))return M}function Qr(r,t){for(let e of r.objects){let n=Kr(r,e);if(e.kind!=="station"||!n)continue;let i=wt(r,n);if(i.length<2||i.at(-1).length<16)continue;let s=$r(r,n,i,e,Math.min(e.w,i.at(-1).length-4),t);s&&s!==n&&(n.points=s.points)}}function ca(r,t,e,n,i,s,c,o){for(let h=Math.min(i,e.at(-1).length-4);h>=12;h-=2){let a=o?$r(r,t,e,n,h,o):t;if(!a)continue;let l=a===t?e:wt(r,a),u=l.at(-1).length;if(u<h+3.99)continue;let p=ss(r,a,l,n,h,s,c),d=B(Tt(a,n)*u,h/2+2,u-h/2-2);if(o){if(aa(t,l,d,h,o)&&as(r,{...p,w:h,d:s}))return{...p,w:h};continue}let x=Q(e,d);if(![-1,-.5,.5,1].some(m=>{let g=Q(e,d+m*h/2),f=(g.z-x.z)*Math.cos(x.angle)-(g.x-x.x)*Math.sin(x.angle);return Math.abs(f)>.84||Math.abs(g.y-x.y)>1.25}))return{...p,w:h}}}function la(r,t,e,n,i){let s=-Ft(e,t),c=n.at(-1).length,o=c*Tt(e,t),h=$(e,s)+((e.tracks??1)>1?9:7)+i*11,a=t.w/2+4,l=Math.max(26,h*1.65),u=Math.max(0,o-a-l),p=Math.min(c,o+a+l);if(o-a-u<14||p-o-a<14)return;let d=[],x=Math.ceil((p-u)/3);for(let g=0;g<=x;g++){let f=u+(p-u)*g/x,_=B(Math.min((f-u)/(o-a-u),(p-f)/(p-o-a))),y=Q(n,f),v=tt(y,s*h*_*_*(3-2*_));if(!st(r,v.x,v.z)||H(r,v.x,v.z)<.5||Math.abs(H(r,v.x,v.z)-y.ground)>3||r.routes.some(w=>w!==e&&!w.yard&&["rail","road","river"].includes(w.kind)&&lt(v,w).d<w.w/2+3))return;d.push({x:v.x,z:v.z})}let m={id:"y"+t.id+i,kind:"rail",w:Zr[1],tracks:1,branch:!0,limit:40,cars:e.cars,points:d,yard:t.id,startHeight:(e.startHeight??0)*(1-u/c)+(e.endHeight??0)*u/c,endHeight:(e.startHeight??0)*(1-p/c)+(e.endHeight??0)*p/c};if(!r.objects.some(g=>dt(g)&&ne(g,m,r)))return m}function to(r,t){r.routes=r.routes.filter(n=>!n.yard);let e=r.routes.filter(n=>n.kind==="rail");for(let n of r.objects){if(n.kind!=="station")continue;let i=Kr(r,n);if(!i&&(i=e.filter(l=>lt(n,l).d<=45).sort((l,u)=>lt(n,l).d-lt(n,u).d)[0],!i))continue;let s=wt(r,i);if(s.length<2)return"Das Gleis ist zu kurz.";let c=ca(r,i,s,n,n.w,n.d,Ft(i,n));if(!c)return"Zu wenig gerades Gleis f\xFCr den Bahnhof.";Object.assign(n,c),delete n.yawOffset;let o=-Ft(i,n),h={...n,...ss(r,i,s,n,n.w,5,o),d:5};n.opposite=(i.tracks??1)>1&&as(r,h)&&!r.routes.some(l=>l!==i&&!l.yard&&ne(h,l,r))&&!r.objects.some(l=>l!==n&&dt(l)&&os(l,h));let a=oa(r,n);if(n.lines?.some(l=>!a.some(u=>u.id===l)))return"Anschluss zu weit entfernt. L\xF6se zuerst die Streckenverbindung.";for(let l=0;l<(n.extra??0);l++){let u=la(r,n,i,s,l);if(!u||r.routes.length>=1e3)return"Kein freier Platz f\xFCr das Zusatzgleis. Mehr Anlauf an beiden Enden oder seitlichen Abstand lassen.";r.routes.push(u)}}if(t)for(let n of r.routes.filter(i=>i.accessFor)){let i=r.objects.find(c=>c.id===n.accessFor),s=t.objects.find(c=>c.id===n.accessFor);!i||!s||G(i,s)<.05&&Math.abs(i.angle-s.angle)<.001&&i.d===s.d&&i.w===s.w||(r.routes=r.routes.filter(c=>c!==n),ua(r,i,"walk")?r.routes.at(-1).id=n.id:(delete n.accessFor,r.routes.push(n)))}return""}function eo(r,t,e){let n=[];for(let[i,s]of e){if(i.kind!=="rail")continue;let c=i.id===t.attached&&t.opposite;if(!(c||i.yard===t.id&&t.id||t.lines?.includes(i.id)))continue;let{width:o,center:h}=rs(i,s.at(-1).length,t);if(o<8)continue;let a=Q(s,c?Tt(i,t)*s.at(-1).length:h),l=i.yard||c?-Ft(i,t):Ft(i,t),p=!!(i.yard&&i.id==="y"+t.id+((t.extra??1)-1)||c&&!t.extra),d=p?6.5:4.1,x=tt(a,l*($(i,l)+d/2+.18)),m={x:x.x,z:x.z,y:x.y,angle:x.angle+(l>0?Math.PI:0),length:o,depth:d,hall:p},g={...m,w:o,d,h:4,kind:"station",style:0};!as(r,g)||r.objects.some(f=>f!==t&&dt(f)&&os(f,g,.1))||r.routes.some(f=>f!==i&&ne(g,f,r))||n.push(m)}return n}function ha(r,t){if(!st(r,t.x,t.z)||H(r,t.x,t.z)<1)return!1;for(let e of[-1,1])for(let n of[-1,1]){let i=t.x+(e*t.w*Math.cos(t.angle)-n*t.d*Math.sin(t.angle))/2,s=t.z+(e*t.w*Math.sin(t.angle)+n*t.d*Math.cos(t.angle))/2;if(!st(r,i,s)||H(r,i,s)<1||Math.abs(H(r,i,s)-H(r,t.x,t.z))>3)return!1}return!r.routes.some(e=>ne(t,e,r)||e.kind==="foot"&&wt(r,e).some(n=>Zt(t,n,e.w*.5)))&&!r.objects.some(e=>dt(e)&&os(t,e,1.5))}function ua(r,t,e){if(!t.id||r.objects.length>=15e3||r.routes.length>=1e3)return!1;let n=e==="bus"||e==="taxi";if(r.objects.some(s=>s.parent===t.id&&s.kind===(n?"stop":e)&&!!s.taxi==(e==="taxi")&&r.routes.some(c=>c.kind==="road"&&c.id===s.attached))||e==="walk"&&r.routes.some(s=>s.accessFor===t.id))return!0;let i=r.routes.filter(s=>s.kind==="road"||e==="walk"&&s.kind==="foot"&&!s.accessFor).filter(s=>lt(t,s).d<150).sort((s,c)=>lt(t,s).d-lt(t,c).d);for(let s of i){let c=wt(r,s),o=c.at(-1).length,h=Ft(s,t),a=Tt(s,t)*o,l=n?14:B(t.w*.8,18,38),u=n?5:15;for(let p of[0,1,-1,2,-2,3,-3,4,-4]){let d=a+p*(e==="walk"?8:l*.68);if(d<0||d>o)continue;let x=Q(c,d);if(mt(s,x))continue;if(e==="walk"){let _=tt(x,h*(s.kind==="foot"?0:$(s,h)+.7)),y={front:0,right:-Math.PI/2,back:Math.PI,left:Math.PI/2},v=Math.atan2(t.x-_.x,_.z-t.z)-t.angle,w=t.face&&t.face!=="auto"?y[t.face]:t.kind==="station"?Math.PI:Math.round(v*2/Math.PI)*Math.PI/2,S=t.angle+w,M=Math.abs(Math.sin(w))>.5,b=(M?t.w:t.d)/2+1,T=(t.doorOffset??0)*(M?t.d:t.w)/200,E={x:t.x-Math.sin(S)*b+Math.cos(S)*T,z:t.z+Math.cos(S)*b+Math.sin(S)*T},A=G(E,_);if(A<2||A>145)continue;let R=!0;for(let P=0;P<=Math.ceil(A);P++){let N=P/Math.ceil(A),C={x:E.x+(_.x-E.x)*N,z:E.z+(_.z-E.z)*N};if(!st(r,C.x,C.z)||H(r,C.x,C.z)<.35||r.objects.some(I=>dt(I)&&Zt(I,C,.65))||r.routes.some(I=>["road","rail"].includes(I.kind)&&lt(C,I).d<I.w/2+.3)){R=!1;break}}if(!R)continue;let L={kind:"foot",w:3,id:"r"+xe(),stairs:"auto",grade:8,points:[{x:_.x,z:_.z},E],accessFor:t.id};return xn(L,L.points,!1),r.routes.push(L),!0}if(d<l/2||o-d<l/2||[-1,1].some(_=>{let y=Q(c,d+_*l/2),v=(y.z-x.z)*Math.cos(x.angle)-(y.x-x.x)*Math.sin(x.angle);return mt(s,y)||Math.abs(v)>.6||Math.abs(y.y-x.y)>.75}))continue;let{x:m,z:g}=tt(x,h*($(s,h)+u/2+1.5)),f={id:"o"+xe(),kind:n?"stop":"parking",angle:x.angle+(h>0?Math.PI:0),taxi:e==="taxi"||void 0,offset:n?x.y-H(r,m,g)-.82:void 0,label:n?(e==="taxi"?"Taxistand":"Bushalt")+" \xB7 "+(t.label??"Bahnhof"):void 0,x:m,z:g,w:l,d:u,h:e==="bus"?5:1,attached:s.id,style:.5,parent:t.id};if(ha(r,f))return r.objects.push(f),!0}}return!1}function Ke(r,t){let e=[];if(!r.length)return e;let n=r.at(-1),i=t(n);for(let s of r){let c=t(s);if(i<0!=c<0){let o=i/(i-c);e.push({u:n.u+(s.u-n.u)*o,v:n.v+(s.v-n.v)*o,y:n.y+(s.y-n.y)*o})}c>=0&&e.push(s),n=s,i=c}return e}var fa={grain:[11767878,15056218,16767875],greens:[8543296,6788420,10336584],lavender:[6642502,7689367,12292822],soil:[6965299,9988169,11435607],wild:[6856777,7843416,12243820],grass:[5804869,7645519,10275688],dry:[10398295,12498777,15914890]};function ti(r){let{min:t,nx:e,north:n,nz:i}=ot(r),s=new Set,c=2,o=(l,u)=>Math.round(l/c)+8192*Math.round(u/c);function h(l,u,p){let d=u.x-l.x,x=u.z-l.z,m=d*d+x*x||1,g=Math.max(1,Math.ceil(Math.sqrt(m)/24));for(let f=0;f<g;f++){let _=l.x+d*f/g,y=l.z+x*f/g,v=_+d/g,w=y+x/g;for(let S=Math.floor((Math.min(_,v)-p)/c)*c;S<=Math.max(_,v)+p;S+=c)for(let M=Math.floor((Math.min(y,w)-p)/c)*c;M<=Math.max(y,w)+p;M+=c){let b=B(((S-l.x)*d+(M-l.z)*x)/m);(S-l.x-b*d)**2+(M-l.z-b*x)**2<p*p&&s.add(o(S,M))}}}for(let l of r.routes)if(l.kind!=="tunnel")for(let u=1;u<l.points.length;u++){let p=l.points[u-1],d=l.points[u];h(p,d,Math.max(p.width??l.w,d.width??l.w)/2+2)}for(let l of r.objects)if(dt(l)){let u=Math.hypot(l.w,l.d)/2+2;for(let p=l.x-u;p<=l.x+u;p+=c)for(let d=l.z-u;d<=l.z+u;d+=c)Zt(l,{x:p,z:d},1.6)&&s.add(o(p,d))}let a=(l,u)=>st(r,l,u)&&!s.has(o(l,u));return(l,u)=>{if(!gt(l.kind))return;let p=Math.cos(l.angle),d=Math.sin(l.angle),x=Ct(l.style*2147483647>>>0),m=(C,I,D)=>[l.x+p*C-d*I,D,l.z+d*C+p*I];function g(C,I){return{u:(C-l.x)*p+(I-l.z)*d,v:(I-l.z)*p-(C-l.x)*d,y:H(r,C,I)}}let f=l.kind==="field",_=l.kind==="hedge",y=(l.cover??75)/100,[v,w,S]=fa[f?l.crop??"grain":l.meadow??"wild"],M=l.rowGap??4,b=Math.max(1,Math.round(l.d/M)),T=l.d/b,E=Math.hypot(l.w,l.d)/2+V,A=Math.tan((r.settings.maxSlope??32)*Math.PI/180),R=(C,I)=>f||_||Math.hypot(C/l.w,I/l.d)<=.5;function L(C,I,D){let U=C.map(k=>m(k.u,k.v,k.y+D));for(let k=2;k<U.length;k++)u(U[0],U[k-1],U[k],I)}function P(C,I,D){if(Math.min(C.y,I.y,D.y)<.2||Math.max(C.y,I.y,D.y)-Math.min(C.y,I.y,D.y)>V*A*1.25)return;let U=[C,I,D];for(let j of[-1,1])U=Ke(U,Z=>l.w/2-j*Z.u),U=Ke(U,Z=>l.d/2-j*Z.v);if(U.length<3)return;if(!f&&!_)for(let j=0;j<24&&U.length;j++){let Z=j*Math.PI/12;U=Ke(U,it=>.495-Math.cos(Z)*it.u/l.w-Math.sin(Z)*it.v/l.d)}if(U.length<3)return;let k=U.reduce((j,Z)=>j+Z.u,0)/U.length,O=U.reduce((j,Z)=>j+Z.v,0)/U.length,[Y,,J]=m(k,O,0);if(!a(Y,J)||(L(U,_?3561268:f||x()<.8?v:w,.055),!f))return;let W=Math.floor((Math.min(...U.map(j=>j.v))+l.d/2)/T),X=Math.floor((Math.max(...U.map(j=>j.v))+l.d/2)/T);for(let j=W;j<=X;j++){let Z=(j+.5)*T-l.d/2,it=T*(.1+y*.32),et=Ke(Ke(U,K=>K.v-Z+it),K=>Z+it-K.v);et.length<3||(L(et,w,.115),L(Ke(et,K=>K.v-Z-it*.56),S,.155))}}for(let C=Math.max(0,Math.floor((l.z-E-n)/V));C<Math.min(i,(l.z+E-n)/V);C++)for(let I=Math.max(0,Math.floor((l.x-E-t)/V));I<Math.min(e,(l.x+E-t)/V);I++){let D=I*V+t,U=C*V+n,k=g(D,U),O=g(D+V,U),Y=g(D,U+V),J=g(D+V,U+V);P(k,Y,O),P(Y,J,O)}if(f&&l.crop==="soil")return;let N=_?Math.ceil(l.w/Math.max(.7,l.d*.35)):Math.min(3e3,Math.round(l.w*l.d*y/(f?5:7)));for(let C=0;C<N;C++){let I=((_?(C+.5)/N:x())-.5)*l.w,D=f?(Math.floor(x()*b)+.5)*T-l.d/2:_?0:(x()-.5)*l.d;if(!R(I,D))continue;let[U,,k]=m(I,D,0),O=H(r,U,k);if(!a(U,k)||O<.45||Math.max(Math.abs(H(r,U+1,k)-O),Math.abs(H(r,U,k+1)-O))>A)continue;let Y=l.h*(.67+.33*x());if(_){let J=l.d*(.42+.08*x()),W=(X,j,Z)=>m(I+Math.cos(X*Math.PI/4)*J*j,D+Math.sin(X*Math.PI/4)*J*j,O+Z);for(let X=0;X<8;X++){let j=W(X,.84,-.4),Z=W(X+1,.84,-.4),it=W(X,1,Y*.61),et=W(X+1,1,Y*.61);u(j,it,Z,3497273),u(Z,it,et,4617025),u(it,m(I,D,O+Y),et,x()<.55?6525250:7446095)}}else{let J=Math.min(.68,.24+Y*.24),W=m(I+.18,D,O+Y+.12);u(m(I-J,D,O),W,m(I+J,D,O),w),u(m(I,D-J,O),W,m(I,D+J,O),S);let X=!f&&(l.meadow??"wild")==="wild"&&x()<.22,j=X?[16774621,16042820,14775381,11640285][Math.floor(x()*4)]:S,Z=X?.45:.24;u(m(I+.18-Z,D-Z,O+Y),m(I+.18,D+Z,O+Y+.17),m(I+.18+Z,D-Z,O+Y),j)}}}}function yh(r,t,e=0){let n=e,i=1/0;for(let s of r.routes){if(!["road","foot","bike"].includes(s.kind))continue;let c=lt(t,s),o=Math.max(0,c.d-s.w/2);o>=i||(i=o,n=c.d<.001?c.angle:Math.atan2(t.x-c.point.x,c.point.z-t.z))}return n}function Do(r){for(let t of r.objects)if(t.kind==="lamp"){let e=t.yawOffset??0,n=yh(r,t,t.angle-e)+e;t.angle=Math.atan2(Math.sin(n),Math.cos(n))}}var Mh=r=>1-B(Math.sin((r-6)*Math.PI/12)*2.7+.23);function Uo(r,t){let e=r.settings.size/10;return t.map((n,i)=>({SourceId:n.id,Index:i,Type:"Point",Position:{X:n.x*e,Y:n.z*e,Z:n.y*e},Yaw:n.angle*180/Math.PI,TemperatureK:3e3,IntensityCd:420,RadiusCm:Math.max(800,e*14),NightFactor:Mh(r.hour??14)}))}Lo();var pn=r=>new ft(r),cr=new Map;function Vt(r){return typeof r!="number"?r:(cr.has(r)||cr.set(r,pn(r)),cr.get(r))}var zo={terrain:"Gel\xE4nde",water:"Gew\xE4sser",road:"Stra\xDFen",harbor:"Hafen & Stege",paths:"Geh- & Radwege",rail:"Bahnstrecken",buildings:"Bebauung",forest:"Vegetation"},No=r=>r.kind==="pier"?"harbor":r.kind==="river"?"water":r.kind==="foot"||r.kind==="bike"?"paths":r.kind==="tree"||gt(r.kind)?"forest":r.kind==="rail"?"rail":"points"in r?"road":"buildings",Bi=class r{constructor(t){this.name=t}name;uv=[];textures=new Map;tex(t,e){let n=t.textures?.[e];if(!n)return this;let i=e+"_"+n;return this.textures.has(i)||this.textures.set(i,new r(this.name)),this.textures.get(i)}paint(t,e,n,i,s,c,o,h=0,a=1){let l=this.tex(t,e);if(l===this){this.quad(n,i,s,c,o);return}l.quad(n,i,s,c,16777215),l.uv.push(0,h,1,h,1,a,1,a,0,a,0,h)}pos=[];rgb=[];ranges=[];vertex(t,e){this.pos.push(...t);let n=Vt(e);this.rgb.push(B(n.r),B(n.g),B(n.b))}tri(t,e,n,i,s=i,c=i){this.vertex(t,i),this.vertex(e,s),this.vertex(n,c)}quad(t,e,n,i,s){this.tri(t,e,n,s),this.tri(n,i,t,s)}end(t){for(let e of this.textures.values())e.end(t);this.ranges.push({end:this.pos.length/9,entity:t})}mesh(t=!1){let e=new ke;if(e.setAttribute("position",new we(this.pos,3)),e.setAttribute("color",new we(this.rgb,3)),this.uv.length&&e.setAttribute("uv",new we(this.uv,2)),e.computeVertexNormals(),this.name==="terrain"||this.name==="forest"&&!t){let s=e.getAttribute("normal"),c=e.getAttribute("position"),o=new Map,h=a=>this.name==="terrain"?Math.round(c.getX(a)*1e4)*2e7+Math.round(c.getZ(a)*1e4):Math.round(c.getX(a)*5e3)*1e9+Math.round(c.getZ(a)*5e3)*3e4+Math.round(c.getY(a)*5e3);for(let a=0;a<c.count;a++){if(this.name==="terrain"&&s.getY(a)<=.001)continue;let l=h(a),u=o.get(l)??new F;u.x+=s.getX(a),u.y+=s.getY(a),u.z+=s.getZ(a),o.set(l,u)}for(let a of o.values())a.normalize();for(let a=0;a<c.count;a++){if(this.name==="terrain"&&s.getY(a)<=.001)continue;let l=o.get(h(a));s.setXYZ(a,l.x,l.y,l.z)}}let n=new On({vertexColors:!0,side:Ys}),i=new Te(e,n);return i.name=this.name,i.receiveShadow=!0,i.castShadow=this.name!=="water",i}box(t,e,n,i,s,c,o,h,a=h){let l=Math.cos(o),u=Math.sin(o),p=(m,g,f)=>[t+l*m-u*g,e+f,n+u*m+l*g],d=[p(-i/2,-c/2,0),p(-i/2,c/2,0),p(i/2,c/2,0),p(i/2,-c/2,0)],x=d.map(([m,g,f])=>[m,g+s,f]);this.quad(x[0],x[1],x[2],x[3],a),this.quad(d[3],d[2],d[1],d[0],h);for(let m=0;m<4;m++){let g=(m+1)%4;this.quad(d[m],d[g],x[g],x[m],h)}}};function bh(r,t,e,n=r,i=new Map){let s=r.settings.seed,c=Ct(s),o=[],h=[],a=[],l=[],{min:u,nx:p,north:d,nz:x}=ot(r),m=new Float32Array(r.heights.length),g=new Uint32Array(r.heights.length);for(let M of r.routes)M.kind==="river"&&M.shore&&M.shore!=="natural"&&ts(r,M,(b,T)=>{let E=M.shore==="sand"?M.beach??12:M.bank??18,A=B((E-T)/V);A>m[b]&&(m[b]=A,g[b]=M.shore==="sand"?15386764:M.shore==="rock"?7829878:7971428)});let f=Qi(r);for(let M of r.shapes??[])["grassland","woods","park","court"].includes(M.shape??"")&&Kn(r,M,(b,T)=>{f.some(E=>Ce(b,E))||(g[T]=M.shape==="court"?12104613:M.shape==="woods"?5011526:M.shape==="park"?9549919:11651178,m[T]=M.shape==="court"?1:(M.cover??75)/100)});let _=new Float32Array((x+1)*(p+1));for(let M of r.objects){if(gt(M.kind))continue;let b=M.kind==="tree"?M.h*.52:Math.hypot(M.w,M.d)*.65;for(let T=Math.max(0,Math.floor((M.z-d-b)/V));T<=Math.min(x,(M.z-d+b)/V);T++)for(let E=Math.max(0,Math.floor((M.x-u-b)/V));E<=Math.min(p,(M.x-u+b)/V);E++){let A=Math.hypot(E*V+u-M.x,T*V+d-M.z);A<b&&(_[T*(p+1)+E]+=.56*(1-A/b))}}for(let M=0;M<=x;M++)for(let b=0;b<=p;b++){let T=b*V+u,E=M*V+d,A=M*(p+1)+b,R=r.heights[A];if(r.tiles?.plots&&!st(r,T,E)){o.length++,a.length++,h.length++,l.length++;continue}let L=Nt(T,E,60,s+20),P=Nt(T,E,17,s+3),N=(Math.abs(R-r.heights[b===p?A-1:A+1])+Math.abs(R-r.heights[M===x?A-p-1:A+p+1]))/V,C=B((R+L*14-27)/80),I=B((N-.8)*.82+(R-90)/93+L*.46),D=pn(8954487).lerp(Vt(12764562),B(.27+.6*L+.18*P)).lerp(Vt(5536102),B(C+P*.14+L*.4)).lerp(Vt(8751494),I).lerp(Vt(13684416),B((R+P*12-85)/108)).lerp(Vt(16447725),B((R+L*20-160)/35));D.lerp(Vt(15061913),B((5.5+P*1.1-R)/3)),D.lerp(Vt(16772547),B((2-R)/1.8)),m[A]&&R>=0&&D.lerp(Vt(g[A]),m[A]*.92),D.multiplyScalar((.985+.018*c()+P*.045)*(1-Math.min(.53,_[A]))),o.push([T,R,E]),a.push(D),h.push([T,0,E]),l.push(pn(2187647).lerp(Vt(3444379),B(1+R/25)).lerp(Vt(7716279),B(1+R/9)).lerp(Vt(12180684),B((R+1.6)/2.6)).multiplyScalar(.95+L*.06+P*.05+c()*.06))}let y=br(n);for(let M of i.values())if(M.length>1)for(let b of M)y.push(Fo(b).cut);let v=(M,b,T)=>t.tri(M.p,b.p,T.p,M.c,b.c,T.c);function w(M,b,T){(!y.length||!vr(y,o[M],o[b],o[T],a[M],a[b],a[T],v))&&t.tri(o[M],o[b],o[T],a[M],a[b],a[T]);let E=[M,b,T],A=[],R=[];for(let L=0;L<3;L++){let P=E[L],N=E[(L+1)%3],C=o[P],I=o[N],D=C[1],U=I[1];if(D<0&&(A.push([C[0],.025,C[2]]),R.push(l[P])),D<0!=U<0){let k=D/(D-U);A.push([z(C[0],I[0],k),.025,z(C[2],I[2],k)]),R.push(l[P].clone().lerp(l[N],k))}}for(let L=2;L<A.length;L++)e.tri(A[0],A[L-1],A[L],R[0],R[L-1],R[L])}function S(M,b){let T=o[M],E=o[b],A=(L,P)=>[L[0],P,L[2]],R=(L,P)=>A(L,Math.max(-41,L[1]-P));if(t.quad(T,E,R(E,4),R(T,4),T[1]>5?7439181:12757622),t.quad(R(T,4),R(E,4),R(E,10),R(T,10),9008730),t.quad(R(T,10),R(E,10),A(E,-44),A(T,-44),6575944),t.quad(A(T,-44),A(E,-44),A(E,-49),A(T,-49),4603705),T[1]<0||E[1]<0){let L=A(T,T[1]),P=A(E,E[1]);if(T[1]>0||E[1]>0){let N=[z(T[0],E[0],T[1]/(T[1]-E[1])),0,z(T[2],E[2],T[1]/(T[1]-E[1]))];T[1]<0?e.tri(h[M],N,L,2133422):e.tri(N,h[b],P,2133422)}else e.tri(h[M],h[b],P,2526894,2526894,1596537),e.tri(P,L,h[M],1596537,1596537,2526894)}}for(let[M,b]of Wr(r)){let T=M*1e3,E=b*1e3,A=!st(r,T-1e3,E),R=!st(r,T+1e3,E),L=!st(r,T,E-1e3),P=!st(r,T,E+1e3),N=(M+(r.tiles?.left??0))*zt+(b+(r.tiles?.top??0))*zt*(p+1);for(let C=0;C<zt;C++)for(let I=0;I<zt;I++){let D=N+C*(p+1)+I,U=D+1,k=D+p+1,O=k+1;w(D,k,U),w(k,O,U),!I&&A&&S(D,k),!C&&L&&S(U,D),I===zt-1&&R&&S(O,U),C===zt-1&&P&&S(k,O)}t.quad([T-500,-49,E-500],[T+500,-49,E-500],[T+500,-49,E+500],[T-500,-49,E+500],4472117)}}function vh(r,t,e){let{x:n,z:i,h:s,style:c,angle:o}=t,h=c<.79,a=t.w*(h?.52:.69),l=pn(h?1457974:4813902).lerp(pn(h?5734760:9677149),h?c*1.21:(c-.79)*4.65),u=(m,g,f)=>Array.from({length:f},(_,y)=>[n+Math.cos(o+y*2*Math.PI/f)*m,e+s*g,i+Math.sin(o+y*2*Math.PI/f)*m]),p=u(t.w*.047,-.21,7),d=u(t.w*.022,.65,7);for(let m=0;m<7;m++){let g=(m+1)%7;r.quad(p[m],d[m],d[g],p[g],6310194)}let x=Ct(123+Math.floor(c*1e4));if(h)for(let g=0;g<6;g++){let f=a*(1-g*.148),_=o+g*2.39,y=.16+g*.126,v=[n,e+s*Math.min(1,y+.29-g*.016),i],w=[n,e+s*(y+.026),i],S=[],M=[];for(let E=0;E<14;E++){let A=(E%2?.61:1)*(.87+.25*x()),R=(E+x()*.23)*2*Math.PI/14+_,L=f*A*Math.cos(R),P=f*A*Math.sin(R);S.push([n+L,e+s*(y+.038*(1-A)+x()*.05),i+P]),M.push([n+L*.61,e+s*(y+.13-.008*g+x()*.024),i+P*.61])}let b=l.clone().multiplyScalar(.67+g*.107),T=b.clone().multiplyScalar(.46);for(let E=0;E<14;E++){let A=(E+1)%14,R=b.clone().multiplyScalar(.85+.42*x());r.tri(S[A],w,S[E],T),r.tri(S[E],M[E],S[A],b,R,b),r.tri(S[A],M[E],M[A],b,R,R),r.tri(M[E],v,M[A],R,b,R)}}else for(let m=0;m<8;m++){let g=o+m*2.4,f=m===7?0:a*(.47+.13*x()),_=n+Math.sin(g)*f,y=i+Math.cos(g)*f,v=e+s*(m===7?.794:.49+m*.041+.05*x()),w=s*(m===7?.206:.17+x()*.07),S=a*(m===7?.68:.48+.11*x()),M=8,b=[-.62,.07,.72].map(R=>Array.from({length:M},(L,P)=>{let N=g+(P+R*.45)*2*Math.PI/M,C=S*Math.sqrt(1-R*R)*(.89+.2*x());return[_+Math.cos(N)*C,v+(R+.14*x()-.07)*w,y+Math.sin(N)*C]})),T=l.clone().multiplyScalar(.69+.063*m),E=T.clone().multiplyScalar(.55),A=T.clone().multiplyScalar(1.27);for(let R=0;R<M;R++){let L=(R+1)%M;r.tri(b[0][R],b[0][L],[_,v-w,y],E);for(let P=0;P<2;P++){let N=b[P],C=b[P+1],I=P?T:E,D=P?A:T;r.tri(N[R],C[R],N[L],I,D,I),r.tri(N[L],C[R],C[L],I,D,D)}r.tri(b[2][R],[_,v+w,y],b[2][L],A)}}}function Sh(r,t,e,n,i){let{door:s,angle:c,step:o,link:h}=i;if(ie(n)){let p=-Math.sin(c),d=Math.cos(c),x=(y,v,w,S,M,b,T,E=T)=>t.box(s.x+d*y+p*w,s.y+v,s.z-p*y+d*w,S,M,b,c,T,E),m=n.kind==="shop",g=Math.min(n.w,n.d,m?2.45:1.75),f=3162442;x(0,0,.045,g,2.44,.24,2371640),x(0,.09,.18,g-.22,2.22,.05,m?5404294:9462087),x(0,1.99,.211,g-.28,.25,.04,10864335),x(0,.12,.222,.065,1.87,.036,f);for(let y of[-1,1])x(y*g*.22,m?.24:.74,.214,g*.37,m?1.67:1.17,.03,4283240),x(y*g*.22,1.53,.237,g*.37,.38,.015,7574686),x(y*.12,.85,.29,.036,.47,.055,16177569),x(y*g*.55,1.76,.083,.15,.4,.15,f),x(y*g*.55,1.84,.17,.1,.24,.051,16768146);let _=g+(m?1.75:.93);x(0,2.47,.66,_,.15,1.52,f,6321531),x(0,2.4,.63,_-.18,.065,1.36,12751970),m&&x(0,2.3,1.45,_,.31,.11,11293494),x(0,-.045,.39,g+.35,.065,.66,10130052,12300961)}if(!h)return;let a=[s,o,...i.approach??[],h],l=a.map((p,d)=>{let x=a[Math.max(0,d-1)],m=a[Math.min(a.length-1,d+1)],g=d<2||G(x,m)<.001?i.angle+Math.PI/2:Math.atan2(m.z-x.z,m.x-x.x);return{x:-Math.sin(g),z:Math.cos(g)}}),u=(p,d,x)=>{let m=G(p,d);if(m<.001)return;let g=(f,_)=>{let y=l[f===p?x-1:x];return[f.x+_*y.x,f.y+.024,f.z+_*y.z]};e.quad(g(p,-1),g(p,1),g(d,1),g(d,-1),14077369);for(let f of[-1,1]){let _=g(p,f),y=g(d,f),v=S=>{let M=z(_[0],y[0],S),b=z(_[2],y[2],S);return[M,Math.min(z(_[1],y[1],S)-.3,H(r,M,b)-.48),b]},w=Math.max(1,Math.ceil(m/3));for(let S=0;S<w;S++){let M=E=>[z(_[0],y[0],E),z(_[1],y[1],E),z(_[2],y[2],E)],b=S/w,T=(S+1)/w;e.quad(M(b),M(T),v(T),v(b),10788240)}}};for(let p=1;p<a.length;p++)u(a[p-1],a[p],p);e.end(n)}function wh(r){let t=r.architecture??"modern";if(!ie(r)||!(r.roof==="gable"||r.roof!=="flat"&&r.kind==="house"&&(t==="modern"?r.style<.39:t!=="japan"||r.style<.82)))return;let e=t==="japan"?.84:.46,n=r.w/2+e,i=r.d/2+e;return{L:n,D:i,peak:r.h+i*(t==="japan"?.38:.5),inset:t==="japan"?Math.min(n*.58,i*.75):0}}function Th(r,t,e){let n=r.routes.find(h=>h.id===t.attached&&h.kind==="rail"),i=n&&e.get(n),s=H(r,t.x,t.z)+(t.offset??0)+1.04,c=0;if(n&&i){let h=n.w/se(n),l=Ft(n,t)===1?n.right:n.left;c=l&&l!=="none"?.8:Math.max(0,1.5+h/2-Math.min(4.5,h*.63)/2-.52),s=Q(i,Tt(n,t)*i.at(-1).length).y+(l&&l!=="none"?.18:.39)}let o=[{...t,floor:s,apron:c,hall:!0}];for(let h of eo(r,t,e))o.push({...t,...h,w:h.length,d:h.depth,h:Math.max(4.6,t.h*.82),apron:0,floor:h.y+.39,hall:!!h.hall});return o.sort((h,a)=>G(t,h)-G(t,a))}function Fo(r){let t=Math.min(8.4,r.w*.42),e=r.hall?r.d*.2:0,n=Math.cos(r.angle),i=Math.sin(r.angle),s=(l,u)=>({x:r.x+l*n-u*i,z:r.z+l*i+u*n}),c=s(0,e),o=([l,,u])=>(l-c.x)*n+(u-c.z)*i,h=([l,,u])=>(u-c.z)*n-(l-c.x)*i,a={minX:c.x-t-2,maxX:c.x+t+2,minZ:c.z-t-2,maxZ:c.z+t+2,planes:[l=>o(l)+1.22,l=>t-o(l),l=>1.15-h(l),l=>1.15+h(l)]};return{run:t,v:e,point:s,center:c,cut:a}}function Eh(r,t){let{min:e,north:n,nx:i,nz:s}=ot(r);for(let c of t.values())for(let o of c){let h=Math.cos(o.angle),a=Math.sin(o.angle),l=Math.hypot(o.w,o.d)*.5+2*V;for(let u=Math.max(0,Math.floor((o.z-n-l)/V));u<=Math.min(s,(o.z-n+l)/V);u++)for(let p=Math.max(0,Math.floor((o.x-e-l)/V));p<=Math.min(i,(o.x-e+l)/V);p++){let d=e+p*V-o.x,x=n+u*V-o.z,m=u*(i+1)+p,g=Math.max(Math.abs(d*h+x*a)-o.w*.5,Math.abs(x*h-d*a)-o.d*.5);if(g>2*V||r.heights[m]<=0)continue;let f=B(r.heights[m],o.floor-1.45,o.floor-.44),_=x*h-d*a>o.d*.5?Math.min(r.heights[m],f):f;r.heights[m]=z(_,r.heights[m],B((g-V)/V))}}}function Ah(r,t){let s=Math.min(...t.map(o=>o.floor))-4.9,c;for(let o of t){let{w:h,d:a,angle:l,floor:u,apron:p}=o,{point:d,center:x,run:m,v:g}=Fo(o),f=(M,b,T,E,A,R,L)=>{let P=d(M,b);r.box(P.x,T,P.z,E,A,R,l,L)},_=(M,b,T,E)=>{b<=M||E<=T||f((M+b)/2,(T+E)/2,u-1.6,b-M,1.6,E-T,14605780)},y=-h/2,v=h/2,w=-a/2,S=a/2+p;if(t.length>1){_(y,-1.22,w,S),_(m,v,w,S),_(-1.22,m,w,g-1.15),_(-1.22,m,g+1.15,S);let M=u-s,b=Math.ceil(M/.19);for(let T=0;T<b;T++)f((T+.5)*m/b,g,s-.1,m/b+.008,(T+1)*M/b+.1,2.25,11384248);for(let T of[-1,1])f(m/2,g+T*1.14,s,m,.94+M,.13,3163734),f(m/2,g+T*1.14,u+.94,m,.08,.15,15907654),f(-.61,g+T*1.14,s+2.55,1.22,M-1.61,.13,3163734);if(f(-1.21,g,s,.16,M+.94,2.4,3163734),f(-.61,g,s-.25,1.23,.25,2.4,12041662),c){let T=G(c,x),E=Math.atan2(x.z-c.z,x.x-c.x),A=(c.x+x.x)/2,R=(c.z+x.z)/2;if(T>2.3){r.box(A,s-.25,R,T,.25,2.38,E,11712443),r.box(A,s+2.48,R,T-2.2,.22,2.5,E,3163734),r.box(A,s+2.41,R,T-2.2,.07,.18,E,16773045);for(let L of[-1,1])r.box(A-L*1.14*Math.sin(E),s,R+L*1.14*Math.cos(E),T-2.2,2.5,.14,E,12634826)}}c=x}else _(y,v,w,S);if(o.hall)hr(r,o,u-1.04,void 0,p);else{f(0,a*.42,u,h,.03,.19,16763721),f(0,0,u+3.8,h*.96,.24,a,2523530);for(let M of[-1,1])f(M*h*.45,0,u,.24,3.8,.24,3163734),f(0,M*a*.37,u+3.71,h*.9,.09,.13,16773045)}}}function Rh(r,t,e,n){let{w:i,d:s}=e,c=Math.cos(e.angle),o=Math.sin(e.angle),h=(M,b,T)=>{let E=e.x+c*M-o*b,A=e.z+o*M+c*b;return[E,H(t,E,A)+T,A]},a=4804177,l=15985623,u=(M,b,T,E,A,R)=>{let L=Math.ceil(T/1.8),P=Math.ceil(E/1.8);for(let N=0;N<P;N++)for(let C=0;C<L;C++){let I=M-T/2+C*T/L,D=I+T/L,U=b-E/2+N*E/P,k=U+E/P;r.quad(h(I,U,A),h(I,k,A),h(D,k,A),h(D,U,A),R)}};u(0,0,i,s,.085,a);let p=(M,b,T)=>{let E=Math.min(5.5,s*.31),A=T*s*.46,R=Math.max(1,Math.floor(b/3.2));u(M,A,b,.13,.11,l);for(let L=0;L<=R;L++){let P=M-b/2+L*b/R;u(P,A-T*E/2,.13,E,.11,l)}};if(p(0,i*.89,-1),s>14&&i>=18)for(let M of[-1,1])p(M*i*.3,i*.3,1);let[d,x,m]=h(-i*.44,s*.43,.08);r.box(d,x,m,.23,2.8,.23,e.angle,5594208),r.box(d,x+2.06,m,1.76,1.59,.24,e.angle,2255278);let g=(M,b,T,E)=>r.box(d+c*M-o*.135,x+b,m+o*M+c*.135,T,E,.06,e.angle,l);g(-.33,2.32,.19,1.08),g(.02,3.22,.61,.18),g(.02,2.75,.61,.17),g(.28,2.75,.18,.64);let f=Gn(e,n);if(!f)return;let _=Math.min(2.6,i*.14),y=Math.max(2,Math.ceil(f.gap)),v=f.width-Wt(f.road,f.side),w=[];for(let M of[f.width-f.road.w*.5+.08,v,...v>.701?[v-.7]:[],0])w.push([-_,_].map(b=>ko(f,M,-f.side*b,.035)));let S=w.at(-1);for(let M=1;M<=y;M++)w.push([-_,_].map((b,T)=>{let E=S[T],A=h(b,s/2,.085),R=M/y,L=z(E[0],A[0],R),P=z(E[2],A[2],R);return[L,Math.max(z(E[1],A[1],R),H(t,L,P)+.085),P]}));if(!w.some(M=>M.some(([b,,T])=>!st(t,b,T)||H(t,b,T)<.1)))for(let M=1;M<w.length;M++){let[b,T]=w[M-1],[E,A]=w[M];if(r.quad(b,T,A,E,a),M>=w.length-y)for(let[R,L]of[[b,E],[T,A]]){let P=([N,C,I])=>[N,Math.min(C-.08,H(t,N,I)-.1),I];r.quad(R,L,P(L),P(R),7172724)}}}function hr(r,t,e,n,i=0){let{x:s,z:c,w:o,h,d:a,kind:l,angle:u,style:p}=t,d=(x,m,g,f,_,y,v,w=v)=>r.box(s+Math.cos(u)*x-Math.sin(u)*g,e+m,c+Math.sin(u)*x+Math.cos(u)*g,f,_,y,u,v,w);if(l==="lamp"||l==="bench"||l==="signpost"){let x=o/(l==="bench"?3:l==="signpost"?2:1),m=a,g=h/(l==="lamp"?7:l==="signpost"?3:1),f=(_,y,v,w,S,M,b)=>d(_*x,y*g,v*m,w*x,S*g,M*m,b);if(l==="lamp")f(0,0,0,.24,7,.24,4214874),f(0,7,1,.28,.2,2.2,4214874),f(0,6.77,2,.8,.25,1.3,16768146);else if(l==="bench"){for(let _ of[-1.05,1.05])f(_,0,0,.2,.54,.7,3424843);for(let _=-1;_<=1;_++)f(0,.53,_*.32,3,.12,.28,11434064);f(0,.76,-.48,3,.48,.12,9790022)}else f(0,0,0,.15,3,.15,6844538),f(0,1.5,0,1,.45,.16,15592679),f(0,1.65,.1,.89,.4,.05,2255496),f(0,2.16,.14,.58,.07,.07,16053224);return}if(l==="rock"){for(let x=0;x<8;x++){let m=(g,f)=>[s+Math.cos(u+g*Math.PI/4)*o*f,e+h*(f===.5?-.22:.59+.15*Math.sin(g*3)),c+Math.sin(u+g*Math.PI/4)*a*f];r.quad(m(x,.5),m(x,.34),m(x+1,.34),m(x+1,.5),8225148),r.tri(m(x,.34),[s,e+h,c],m(x+1,.34),9672081)}return}if(l==="fuel"||l==="konbini"){d(0,-3,0,o,3.54,a,9673109,6581879);let x=16183258,m=4547705,g=15657694;for(let _ of[-1,1])d(_*(o*.5-.2),.54,0,.4,.18,a,13750984);d(0,.54,-a*.5+.2,o,.18,.4,13750984);let f=(_,y,v,w,S)=>{let M=Math.max(1,Math.floor(v/3.2));for(let b=0;b<=M;b++)d(_-v/2+v*b/M,.55,y,.15,.06,w,x);d(_,.55,y+S*w*.5,v,.06,.17,x);for(let b=0;b<M;b++)d(_-v/2+v*(b+.5)/M,.56,y+S*w*.35,v/M*.56,.21,.33,16106324)};if(l==="fuel"){d(0,.56,-a*.36,o*.54,h*.48,a*.21,g),d(0,h*.14,-a*.25,o*.46,h*.28,.23,m),d(0,h*.48,-a*.36,o*.58,.5,a*.24,14048312);for(let _ of[-1,1]){let y=_*o*.235;d(y,.55,a*.1,2.7,.3,a*.33,g),d(y,.8,a*.1,.85,h-.8,.85,12371133);for(let v of[-1,1]){let w=a*(.1+v*.118);d(y,.85,w,1.3,1.9,1,14836279),d(y,1.7,w,1.4,.7,1.05,3425875)}}d(0,h-.8,a*.1,o*.78,.84,a*.5,16117732),d(0,h-.57,a*.1,o*.795,.38,a*.512,15558454),d(-o*.415,.54,a*.39,1,h*.74,.8,5464683),d(-o*.415,h*.57,a*.39,3,h*.35,.96,15623988);for(let _ of[.64,.73,.82])d(-o*.415,h*_,a*.39,2.15,.22,1,g)}else{d(0,.54,-a*.2,o*.87,h-.65,a*.48,g),d(0,h*.17,a*.04,o*.78,h*.5,.34,m);for(let _=-3;_<=3;_++)d(_*o*.11,h*.16,a*.05,.23,h*.52,.28,g);d(0,.56,a*.055,o*.14,h*.61,.48,9027270),d(0,h*.68,-a*.19,o*.93,h*.22,a*.58,g);for(let[_,y]of[1284485,16362049,15292982].entries())d(0,h*(.7+.058*_),a*.106,o*.93,h*.05,.26,y);d(0,h-.14,-a*.2,o*.93,.25,a*.54,g),d(o*.22,h+.11,-a*.22,o*.18,.75,a*.13,10924721);for(let _ of[-1,1])f(_*o*.277,a*.3,o*.32,Math.min(5,a*.3),-1)}return}if(l==="station"){let f=a*.5+i;d(0,1.04,f-.62,o,.025,.42,16761409),d(0,1.04,f-1.08,o,.02,.15,16643813);let _=Math.max(2,Math.round(o/7));for(let y=0;y<=_;y++){let v=o*.85*(y/_-.5);d(v,1.04,-a*.04,.32,h-1.04,.32,3163734),d(v,h-.4,0,.24,.4,a*.69,3163734),d(v,h-.48,a*.2,.2,.08,a*.22,16772533),y>0&&y<_&&(v<-1.3||v>8.5)&&d(v,1.04,a*.2,.04,.016,a*.5,10529448)}d(0,h,0,o*.96,.25,a*.76,3163734,8557980);for(let y of[-1,1]){d(0,h-.05,y*a*.38,o*.96,.36,.15,1473413),d(0,h+.25,y*a*.24,o*.92,.065,a*.18,3691109);for(let v=0;v<_;v++)d(o*.92*(v/_-.5),h+.315,y*a*.24,.08,.04,a*.18,11912907)}d(-o*.24,1.04,-a*.19,o*.34,h-1.12,a*.39,14605263);for(let y=0;y<4;y++){let v=o*(-.36+y*.08);d(v,1.32,.08,o*.073,(h-1.5)*.62,.16,6394525),d(v,h-.94,.09,o*.075,.46,.18,3163734)}for(let y of[.09,.32]){d(o*y,1.04,-a*.18,o*.13,.5,1.1,3163734);for(let v=0;v<3;v++)d(o*y,1.55,-a*.18+v*.32,o*.15,.12,.27,11630925);d(o*y,1.6,-a*.19,o*.15,.8,.15,11630925)}for(let y of[-1,1]){let v=y*o*.32;d(v,h-1.7,a*.22,o*.18,1.12,.22,1322566);for(let w of[-1,1])d(v+w*o*.055,h-.6,a*.22,.08,.6,.08,3163734);d(v,h-1.34,a*.22+.12,o*.13,.22,.05,16762992)}return}if(l==="stop"){if(d(0,-1,i/2,o,2,a+i,13289661),t.taxi){for(let x of[-1,1]){d(o*.36*x,1,0,.2,3.2,.2,2965322),d(o*.36*x,3.5,0,2,.82,.16,16763703);for(let m=0;m<4;m++)d(o*.36*x-.75+m*.5,3.54,.09,.25,.24,.05,2699059)}d(0,1.01,a*.41,o*.92,.035,.23,16763703);return}d(0,1,-a*.38,o*.9,h*.75,.6,6787988);for(let x of[-1,1])d(o*.4*x,1,a*.33,.5,h*.75,.5,4806759);d(0,h*.75+1,0,o,1,a,14916687)}else if(l==="plaza"){d(0,-3,0,o,3+h,a,13091247,14933710),d(0,h,0,o*.85,.12*h,a*.85,13091246);for(let x of[-1,1])for(let m of[-1,1])d(o*.34*x,h,a*.34*m,o*.14,.8*h,1.3*h,9598300)}else{let x=t.architecture??"modern",[m,g,f]={modern:[14606297,6714749,6979719],alpine:[15260612,7885899,9594699],japan:[14342090,4345433,5521976],med:[15918542,12414286,5403253],brick:[11695970,5527649,14537924]}[x],_=pn(m).multiplyScalar(.9+p*.13),y=B(Math.round(h/3.65),1,24),v=(h-.2)/y,w=x==="japan"||x==="alpine",S=l==="tower",M=w?6901312:x==="brick"?12429715:15328986;if(d(0,-4,0,o+.3,4.12,a+.3,9868426,12630702),d(0,.1,0,o+.16,.16,a+.16,8947582),d(0,.22,0,o,Math.max(.15,h-.22),a,_),t.windows!==!1)for(let[T,E]of["front","left","back","right"].entries()){let A=u+T*Math.PI/2,R=Math.cos(A),L=Math.sin(A),P=T%2?a:o,N=(T%2?o:a)/2,C=(W,X,j)=>[s+R*W-L*(N+j),e+X,c+L*W+R*(N+j)],I=(W,X,j,Z,it,et,K,ht=K)=>{let[vt,St,Gt]=C(W,X,j);r.box(vt,St,Gt,Z,it,et,A,K,ht)},D=(W,X,j,Z,it,et,K=et)=>{let ht=C(W-Z/2,X,j),vt=C(W+Z/2,X,j),St=C(W-Z/2,X+it,j),Gt=C(W+Z/2,X+it,j);r.tri(ht,vt,Gt,et,et,K),r.tri(ht,Gt,St,et,K,K)},U=n?.face===E,k=(n?.offset??0)*P/200,O=B(Math.floor(P/(S?3.7:4.7)),2,6),Y=(P-.75)/O,J=x==="modern"&&p>.34;if(J&&P>6){let W=T%2===0?1:-1;I(W*(P/2-.29),.8,.075,.52,h-.8,.22,M)}for(let W=0;W<y;W++){let X=.21+v*W,j=l==="shop"&&!W,Z=X+v*(j?.092:.246),it=v*(j?.62:S?.65:.54);for(let et=0;et<O;et++){let K=(et-(O-1)/2)*Y,ht=Y*(j?.88:S?.81:w?.64:.68);if(!W&&U&&Math.abs(K-k)<ht/2+(j?1.28:1.03))continue;let vt=(et*41+W*7+T+Math.floor(p*101))%9===1,St=vt?12627342:3427418,Gt=vt?12627342:(et+W)%3===1?7836833:9612466;if(D(K,Z,.026,ht,it,1977654),D(K,Z+.092,.044,ht-.16,it-.19,St,Gt),D(K,Z+.077,.061,.071,it-.132,3950411),ht>2.25&&D(K,Z+it*.69,.07,ht-.12,.056,3293770),!S){let jt=Z-.045,Rt=ht/2+.088;r.quad(C(K+Rt,jt,.02),C(K-Rt,jt,.02),C(K-Rt,jt,.27),C(K+Rt,jt,.27),M),D(K,jt-.085,.27,Rt*2,.09,w?f:11315615)}}if(W&&(w||S)&&I(0,X-.17,.13,P+.27,.19,.32,w?f:8688026),W&&T%2===0&&P>=9&&(w||x==="med"||J&&p>.53)&&(!S||W%3===0)){let et=w?P*.83:Y*1.39,K=w?0:(p>.7?1:-1)*(P/2-et/2-.7);I(K,X-.12,.66,et,.16,1.48,M,12827043),I(K,X+.09,1.28,et-.16,.72,.072,w?9005397:7836311);for(let ht of[-1,1])I(K+ht*(et/2-.1),X+.04,.68,.085,.87,1.25,M);I(K,X+.91,1.28,et,.08,.105,f);for(let ht=1;ht<4;ht++)D(K+(ht/4-.5)*et,X,1.331,.066,.94,f)}}}let b=wh(t);if(b){let T=(C,I,D)=>[s+Math.cos(u)*C-Math.sin(u)*D,e+I,c+Math.sin(u)*C+Math.cos(u)*D],{L:E,D:A,peak:R,inset:L}=b,P=T(-E+L,R,0),N=T(E-L,R,0);for(let C of[-1,1]){let I=T(-E,h,C*A),D=T(E,h,C*A);C>0?r.quad(D,N,P,I,g):r.quad(I,P,N,D,g),d(0,h-.19,C*A,2*E,.19,.22,f),L?r.tri(T(C*E,h,A),C>0?N:P,T(C*E,h,-A),g):r.tri(T(C*o/2,h,A),T(C*o/2,R,0),T(C*o/2,h,-A),_)}d(0,R-.08,0,(E-L)*2+.14,.21,.32,f),p<.28&&(d(o*.26,h,-a*.21,.98,R-h+.52,.95,12096380),d(o*.26,R+.51,-a*.21,1.2,.19,1.16,4081741))}else{d(0,h-.26,0,o+.48,.35,a+.48,M,8685701);for(let T of[-1,1])d(0,h+.08,T*a/2,o+.32,.42,.29,M),d(T*o/2,h+.08,0,.29,.42,a-.29,M);if(p>.47&&o>5&&a>5&&(d(o*.13,h+.09,a*.18,o*.32,1.92,a*.26,14145745),d(o*.13,h+2,a*.18,o*.32+.36,.19,a*.26+.36,f,8819349),d(o*.13,h+.24,a*.31,1,1.58,.1,f)),p<.72&&o>7&&a>7)for(let T of[-.22,-.06]){d(-o*.18,h+.2,a*T,o*.4,.26,a*.14,3753300,5533056);for(let E=-1;E<=1;E++)d(o*(-.18+E*.1),h+.46,a*T,.055,.045,a*.14,11319740)}}}}function Ch(r,t,e){if(!t.railings||t.railings==="none"||e.length<2)return;let n=4608603;for(let i of[-1,1]){if(t.railings!=="both"&&t.railings!==(i<0?"left":"right"))continue;let s=i*(t.w/2-.09),c=(a,l,u)=>{let p=tt(a,s+u);return[p.x,p.y+l,p.z]},o=e.at(-1).length,h=Math.max(1,Math.ceil(o/2.2));for(let a=0;a<=h;a++){let l=tt(Q(e,o*a/h),s);r.box(l.x,l.y-.04,l.z,.087,1.12,.087,l.angle,n)}for(let a=1;a<e.length;a++){let l=e[a-1],u=e[a];for(let p of[.55,1.08]){let d=g=>[c(g,p,-.04),c(g,p,.04),c(g,p-.08,.04),c(g,p-.08,-.04)],x=d(l),m=d(u);for(let g=0;g<4;g++){let f=(g+1)%4;r.quad(x[g],x[f],m[f],m[g],n)}}}}}function Ph(r,t,e,n){let i=e.kind==="bike",s=e.w/2;for(let c=1;c<n.length;c++){let o=n[c-1],h=n[c],a=(u,p,d)=>[z(o.x-Math.sin(o.angle)*p,h.x-Math.sin(h.angle)*p,u),d+p*z(o.bank??0,h.bank??0,u),z(o.z+Math.cos(o.angle)*p,h.z+Math.cos(h.angle)*p,u)],l=h.steps||1;for(let u=0;u<l;u++){let p=u/l,d=(u+1)/l,x=z(o.y,h.y,p),m=z(o.y,h.y,d),g=h.steps?Math.max(x,m):x,f=h.steps?g:m,_=(y,v,w,S)=>r.quad(a(p,y,g+w),a(p,v,g+w),a(d,v,f+w),a(d,y,f+w),S);_(-s,s,0,e.trail?e.trail==="dirt"?12227685:11770999:i?11489346:h.steps?15063745:14272681);for(let y of[-1,1]){let v=s*y,w=(S,M)=>{let[b,,T]=a(S,v,M);return Math.min(M-.12,Math.max(-.25,H(t,b,T)-.18))};r.quad(a(p,v,g),a(d,v,f),a(d,v,w(d,f)),a(p,v,w(p,g)),8750976),i&&_(v*.85,v*.92,.035,16116695)}if(e.trail==="dirt")for(let y of[-1,1])_(y*s*.43,y*s*.69,.012,10057551);if(h.steps){let y=m>x?p:d;r.quad(a(y,-s,x),a(y,s,x),a(y,s,m),a(y,-s,m),9010800);let v=z(y,m>x?d:p,.16);r.quad(a(y,-s,g+.012),a(y,s,g+.012),a(v,s,g+.012),a(v,-s,g+.012),11905422)}i&&c%3!==0&&_(-.075,.075,.035,16773071)}}if(i){for(let c of[n[0],n.at(-1)])if(c.lip){let o=c.lip,h=Re(o.road,o.side).find(d=>d.kind==="bike"),a=h?o.width-h.offset-1.5:o.width-o.road.w*.5+.35,l=o.width-Wt(o.road,o.side),u=[...new Set([0,Math.min(a,l-.7),Math.min(a,l),a])].sort((d,x)=>d-x),p=(d,x,m=0)=>{let g=s+Math.min(1,d*.33);return ko(o,d,x*g,m+.04)};for(let d=1;d<u.length;d++){let x=u[d-1],m=u[d];r.quad(p(x,-1),p(x,1),p(m,1),p(m,-1),11489346);for(let g of[-1,1])r.quad(p(x,g*.85,.02),p(x,g*.92,.02),p(m,g*.92,.02),p(m,g*.85,.02),16773071)}}}}function ko(r,t,e,n){let i=Math.cos(r.angle),s=Math.sin(r.angle),c=r.width-Wt(r.road,r.side);return[r.x+s*t*r.side+i*e,r.y+r.slope*e-.18*B((t-c+.7)/.7)+n,r.z-i*t*r.side+s*e]}function Ih(r,t,e,n){let i=n.flatMap(s=>s.kind==="crossing"?s.links.filter(c=>c.route===t).map(c=>({at:c.at,radius:s.radius})):[]);for(let s of[-1,1])for(let{kind:c,offset:o}of Re(t,s))for(let h=1;h<e.length;h++){let a=e[h-1],l=e[h];if(n.some(m=>_n(m,t,a,l,s)))continue;let u=m=>i.reduce((g,f)=>Math.min(g,B((Math.abs(m.length-f.at)-f.radius)/3)),1),p=u(a)===0&&u(l)===0,d=(m,g,f)=>[m.x-s*(o+g)*Math.sin(m.angle),m.y+(f>0?z(t.kind==="road"?.008:.012,f,u(m)):f),m.z+s*(o+g)*Math.cos(m.angle)],x=(m,g,f,_,y)=>s>0?r.quad(d(a,m,g),d(a,f,_),d(l,f,_),d(l,m,g),y):r.quad(d(a,f,_),d(a,m,g),d(l,m,g),d(l,f,_),y);if(c==="foot"?r.paint(t,"walk",d(a,s>0?0:3,.18),d(a,s>0?3:0,.18),d(l,s>0?3:0,.18),d(l,s>0?0:3,.18),13223351,a.length/3,l.length/3):x(0,.18,3,.18,10835271),!p){if(c==="foot"&&!t.textures?.walk){for(let m=Math.ceil(a.length/2)*2;m<l.length;m+=2){let g=(v,w)=>{let S=(v-a.length)/(l.length-a.length),M=d(a,w,.186),b=d(l,w,.186);return[z(M[0],b[0],S),z(M[1],b[1],S),z(M[2],b[2],S)]},f=Math.min(m+.024,l.length),_=s>0?0:2.82,y=2.82-_;r.quad(g(m,_),g(m,y),g(f,y),g(f,_),11250078)}x(1.38,.187,1.403,.187,11250078)}o===t.w*.5+.7+(te(t,s)?6.5:0)&&x(0,.18,0,-.52,10722962),x(3,.18,3,mt(t,a)||mt(t,l)?-.68:-1.7,9671050),x(2.82,.2,3,.2,16313299),c==="bike"&&h%3&&x(1.43,.22,1.57,.22,16772574)}}}function Vi(r,t,e){let n=t*100/(e||1),i=r.lightFrom??0,s=r.lightTo??100;return n>=Math.min(i,s)&&n<=Math.max(i,s)}function Oo(r,t,e,n){r.box(e.x,e.y-.22,e.z,.19,7.22,.19,e.angle,4740960);let i=tt(e,-1.23),s=tt(e,-2.16);r.box(i.x,e.y+6.85,i.z,.4,.19,2.62,e.angle,4543330),r.box(s.x,e.y+6.65,s.z,.56,.2,1.1,e.angle,16768666),n.push({x:s.x,y:e.y+6.58,z:s.z,angle:e.angle+Math.PI,id:t.id??"",layer:"road"})}function Bo(r,t,e){r.box(t.x,t.y-.22,t.z,.16,3.8,.16,t.angle,4475988),r.box(t.x,t.y+2.42,t.z,.34,1.23,.49,t.angle,2501424);let n=t.x+e*.187*Math.cos(t.angle),i=t.z+e*.187*Math.sin(t.angle);for(let[s,c]of[2118213,7755043,16728101].entries())r.box(n,t.y+2.52+s*.375,i,.07,.29,.29,t.angle,c)}function Lh(r,t,e,n,i,s,c){let o=e.kind==="rail";if(!(G(n[0],n.at(-1))<.1))for(let h of[-1,1]){let a=h<0?n[0]:n.at(-1);if([...c].some(([d,x])=>d.kind==="tunnel"&&(d.interior??"road")===e.kind&&[x[0],x.at(-1)].some(m=>G(a,m)<.1))||mt(e,a)||s.some(d=>Math.abs(d.at-a.length)<.5)||i.some(d=>d.links.some(x=>x.route===e&&Math.abs(x.at-a.length)<d.radius)))continue;if(o)for(let d=0;d<se(e);d++){let x=wn(e,a,d),m=(g,f,_,y,v,w,S)=>{let M=tt(x,f);t.box(M.x+h*g*Math.cos(a.angle),a.y+_,M.z+h*g*Math.sin(a.angle),y,v,w,a.angle,S)};for(let g of[-1,1])m(.68,g*.9,0,1.9,.26,.4,3488834),m(.48,g*.9,.25,.36,1.22,.38,3950160),m(.18,g*.9,1.02,.37,.45,.5,2106923);m(.48,0,1,.34,.62,3.32,12795958);for(let g of[-1.4,0,1.4])m(.48,g,1,.36,.63,.36,16116687)}let l=e.w*.5,u=d=>$(e,d)+.7,p=(d,x,m)=>{let g=a.angle+(d/20-.5)*Math.PI+(h<0?Math.PI:0),f=a.x+x*Math.cos(g),_=a.z+x*Math.sin(g);return[f,Number.isFinite(m)?a.y+m:Math.min(a.y-.3,H(r,f,_)-.1),_]};for(let d=0;d<20;d++){let x=z(u(-h),u(h),d/20),m=z(u(-h),u(h),(d+1)/20),g=p(d,l,0),f=p(d+1,l,0),_=p(d,l+.7,.18),y=p(d+1,l+.7,.18),v=p(d,x,.18),w=p(d+1,m,.18);t.tri([a.x,a.y,a.z],f,g,o?8750469:5397344),t.quad(g,f,y,_,12171436),(x>l+.701||m>l+.701)&&t.quad(_,y,w,v,13223351),t.quad(v,w,p(d+1,m,NaN),p(d,x,NaN),9671050)}}}function Dh(r,t,e,n,i,s,c,o=[],h=[]){let{w:a,kind:l}=n,u=l==="rail",p=l==="pier",d=l==="tunnel",x=t.settings.size/1e3,m=s.filter(S=>S.links.some(M=>M.route===n)),g=p?[]:[...c].filter(([S])=>S.kind==="pier"),f=d&&n.openCuts?Yi(i.at(-1).length):[],_=mn(a,1.18),y=mn(a),v=mn(a,.54),w=0;for(let S=1;S<i.length;S++){let M=i[S-1],b=i[S],T=(mt(n,M)||mt(n,b))&&!d,E=m.find(P=>Math.abs(P.links.find(N=>N.route===n).at-(M.length+b.length)*.5)<P.radius),A=(P,N,C)=>[P.x-Math.sin(P.angle)*N,P.y+C,P.z+Math.cos(P.angle)*N],R=(P,N,C,I,D)=>P<=N?e.quad(A(M,P,C),A(M,N,I),A(b,N,I),A(b,P,C),D):e.quad(A(M,N,I),A(M,P,C),A(b,P,C),A(b,N,I),D),L=p&&!n.harbor&&Math.abs(b.y-M.y)>.24*(b.length-M.length);if(L){let P=Math.max(1,Math.ceil(Math.abs(b.y-M.y)/.18)),N=(C,I,D)=>{let U=Q(i,z(M.length,b.length,C)),k=tt(U,I);return[k.x,D,k.z]};for(let C=0;C<P;C++){let I=C/P,D=(C+1)/P,U=z(M.y,b.y,I),k=z(M.y,b.y,D),O=Math.max(U,k),Y=U>k?D:I;e.quad(N(I,-a/2,O),N(I,a/2,O),N(D,a/2,O),N(D,-a/2,O),12293481),e.quad(N(Y,-a/2,U),N(Y,a/2,U),N(Y,a/2,k),N(Y,-a/2,k),9595206)}}else if(u||p){let P=E?.kind==="crossing",N=P?.018:0;R(-a/2,a/2,N,N,P?6647408:u?8750469:n.harbor==="breakwater"?7831173:n.harbor==="quay"?12961209:12620901)}else e.paint(n,"surface",A(M,-a/2,0),A(M,a/2,0),A(b,a/2,0),A(b,-a/2,0),5397344,M.length/a,b.length/a);for(let P of[-1,1]){let N=P*a/2,C=P*($(n,P)+.7),I=E&&(E.kind==="crossing"||_n(E,n,M,b,P)),D=P*Wt(n,P);if(E?.kind==="crossing"&&!u&&R(N,D+P*.7,.004,.008,5594465),(!I&&!T||p)&&R(D,D,0,p?-.32:-1.7,9737617),!I&&!u&&!p&&R(D,D+P*.7,0,.18,12171436),!I&&te(n,P)&&R(N,D,0,0,5857122),T&&!p&&!I){let U=C-P*.14;R(C,C,-.68,.15,9674661),R(C,C,.15,.95,7830909),R(U,U,.15,.95,10265765),R(C,U,.95,.95,14342088)}if(n.base==="solid"||n.base==="slope"){let U=k=>{let O=Math.max(0,k.y-k.ground),[Y,,J]=A(k,C+(n.base==="slope"?P*O*1.25:0),0);return[Y,H(t,Y,J)-.35,J]};e.quad(A(M,C,.04),A(b,C,.04),U(b),U(M),n.base==="solid"?10065804:8825169)}}if(T&&!p&&R(-$(n,-1)-.7,$(n,1)+.7,-.68,-.68,11317420),u){let P=n.tracks??1,N=a/P;for(let C=0;C<P;C++){if(E?.kind!=="crossing")for(let U=Math.ceil(M.length/2.5)*2.5;U<b.length;U+=2.5){let k=wn(n,Q(i,U),C,h);e.box(k.x,k.y,k.z,.42,.18,Math.min(3.55,N*.78),k.angle,6641998)}let I=wn(n,M,C,h),D=wn(n,b,C,h);for(let U of[-1,1]){let k=U*Math.min(.9,N*.18),O=W=>{let X=m.find(j=>j.kind==="crossing"&&Math.abs(j.links.find(Z=>Z.route===n).at-W.length)<j.radius+5);return X?.045+.305*B((Math.abs(X.links.find(j=>j.route===n).at-W.length)-X.radius)/5):.35},Y=k-Math.min(.115,N*.023),J=k+Math.min(.115,N*.023);E?.kind==="crossing"&&e.quad(A(I,Y-.18,.023),A(I,J+.18,.023),A(D,J+.18,.023),A(D,Y-.18,.023),2173746),e.quad(A(I,Y,O(M)),A(I,J,O(M)),A(D,J,O(b)),A(D,Y,O(b)),E?.kind==="crossing"?10924472:3753290);for(let W of[Y,J])e.quad(A(I,W,O(M)),A(I,W,0),A(D,W,0),A(D,W,O(b)),5002069)}}}else if(p){if(L||e.box(M.x,M.y-.06,M.z,.15,.07,a*.94,M.angle,n.harbor==="breakwater"?7830657:n.harbor==="quay"?11184540:10516818),n.harbor&&S%3===1)for(let P of[-1,1]){let N=tt(M,a*.4*P);e.box(N.x,M.y+.15,N.z,.38,.7,.38,M.angle,2504510),e.box(N.x,M.y+.85,N.z,.56,.14,.56,M.angle,16105819)}}else if(!E&&!d&&n.line!=="off"){let{count:P,divider:N}=Je(n);for(let C=1;C<P;C++){let I=a*(C/P-.5),D=C===N,U=D&&(n.line==="solid"||n.line==="double"),k=10*Math.floor((M.length+5)/10),O=U?M.length:Math.max(M.length,k),Y=U?b.length:Math.min(b.length,k+5);if(Y<=O)continue;let J=(X,j)=>{let Z=(X-M.length)/(b.length-M.length),it=A(M,j,.09),et=A(b,j,.09);return[z(it[0],et[0],Z),z(it[1],et[1],Z),z(it[2],et[2],Z)]},W=D&&n.line!=="double"?.18:.12;for(let X of D&&n.line==="double"?[-.28,.28]:[0]){let j=I+X;e.paint(n,"stripe",J(O,j-W),J(O,j+W),J(Y,j+W),J(Y,j-W),U&&n.region!=="gb"?15645280:16052696,O/5,Y/5)}}}if(T&&!o.some(P=>Math.abs(M.length-P.at)<=P.radius)&&(M.length>=w||S===i.length-1&&M.length>w-(n.spacing??24)*.6/x)){w=M.length+(n.spacing??(p?13:24))/x;for(let P of[-1,1]){let[N,C,I]=A(M,P*a*.33,0),D=Math.min(C-1,H(t,N,I)-1);g.some(([U,k])=>k.some(O=>O.y<C&&G({x:N,z:I},O)<U.w/2+1.8))||C-D>(p?.35:2.25)&&e.box(N,D,I,p?.34:1.55,C-D-(p?.16:.61),p?.34:1.55,M.angle,p?7689285:11909042)}}if(n.lamps&&!E&&Math.floor((M.length+16)/32)!==Math.floor((b.length+16)/32)&&Vi(n,b.length,i.at(-1).length)&&Oo(e,n,tt(b,$(n,1)+.26),r),d){let P=n.tunnelWays==="foot"||n.tunnelWays==="both",N=n.tunnelWays==="bike"||n.tunnelWays==="both",C=-a*.5+(P?3.5:1),I=a*.5-(N?3.5:1),D=(C+I)*.5,U=f.some(([O,Y])=>(M.length+b.length)*.5>=O&&(M.length+b.length)*.5<Y);if(n.interior==="rail"){R(C,I,.018,.018,6777195);let O=se(n);for(let Y=0;Y<O;Y++){let J=Sn(n,Y);for(let W=Math.ceil(M.length/1.6)*1.6;W<b.length;W+=1.6){let X=tt(Q(i,W),J);e.box(X.x,X.y+.02,X.z,.23,.14,2.52,X.angle,7493964)}for(let W of[-1,1]){let X=J+W*.72;R(X-.075,X+.075,.24,.24,12040631),R(X,X,.05,.24,5594468)}}}else{Math.floor(M.length/4)%2===0&&R(D-.12,D+.12,.045,.045,16773072);for(let O of[C+.28,I-.28])R(O-.09,O+.09,.045,.045,16117211)}P&&(R(-a*.5,C,.2,.2,13289145),R(C,C,0,.2,9999754)),N&&(R(I,a*.5,.2,.2,11888721),R(I,I,0,.2,9597532),R(I+.2,I+.3,.23,.23,16772046));let k=(O,Y,J,W)=>{let X=A(O,Y,J);return[X[0]+Math.cos(O.angle)*W,X[1],X[2]+Math.sin(O.angle)*W]};for(let O=1;O<y.length;O++){let[Y,J]=y[O-1],[W,X]=y[O],[j,Z]=v[O-1],[it,et]=v[O];if(!U){R(Y,W,J,X,O===1||O===y.length-1?4870747:3160644),R(j,it,Z,et,9016474);for(let[K,ht]of[[M,-1],[b,1]]){if(ht<0?S!==1:S!==i.length-1)continue;let[vt,St]=_[O-1],[Gt,jt]=_[O],Rt=ht*1.35;e.quad(k(K,Y,J,Rt),k(K,W,X,Rt),k(K,Gt,jt,Rt),k(K,vt,St,Rt),O%3===0?13357518:11779518),e.quad(k(K,Y,J,Rt),A(K,Y,J),A(K,W,X),k(K,W,X,Rt),5530475),e.quad(k(K,vt,St,Rt),k(K,Gt,jt,Rt),A(K,Gt,jt),A(K,vt,St),9608863),e.quad(A(K,vt,St),A(K,Gt,jt),A(K,it,et),A(K,j,Z),8622225)}}}for(let O of[-1,1]){if(U){let it=O*a*.506,et=K=>{let ht=A(K,it,0);return ht[1]=Math.max(K.y+.7,H(t,ht[0],ht[2])+.18),ht};e.quad(A(M,it,0),A(b,it,0),et(b),et(M),9213085);continue}let Y=O*a*.506;R(Y,Y,0,a*.155,9016216),R(Y,Y,a*.155,a*.17,14988642),(O<0?!P:!N)&&(R(O*(a*.5-.92),O*a*.51,.17,.17,10266282),R(O*(a*.5-.92),O*(a*.5-.92),0,.17,6450806));let J=it=>[a*.503*O*Math.cos(it),a*(.25+.394*Math.sin(it))],[W,X]=J(Math.PI/4),[j,Z]=J(Math.PI/3);R(W,j,X,Z,2240055),S%3===1&&R(z(W,j,.32)-O*.02,z(W,j,.68)-O*.02,z(X,Z,.32)-.04,z(X,Z,.68)-.04,16773062)}}}if(n.base==="solid"||n.base==="slope")for(let S of[i[0],i.at(-1)]){let M=[-1,1].map(T=>tt(S,T*($(n,T)+.7))),b=[-1,1].map(T=>tt(S,T*($(n,T)+.7+(n.base==="slope"?(S.y-S.ground)*1.25:0))));e.quad([M[0].x,S.y,M[0].z],[M[1].x,S.y,M[1].z],[b[1].x,H(t,b[1].x,b[1].z)-.35,b[1].z],[b[0].x,H(t,b[0].x,b[0].z)-.35,b[0].z],10000265)}(n.kind==="road"||u)&&Lh(t,e,n,i,m,h,c);for(let S of Yn(n,i,m)){let M=S.divider;e.box(M.x,M.y+.1,M.z,5.6,.07,.19,M.angle,16774349),e.box(S.x+2.25*Math.cos(S.angle),S.y+.13,S.z+2.25*Math.sin(S.angle),.32,.18,1.55,S.angle,16172642)}if(n.kind==="road")for(let S of m){let M=S.links.find(b=>b.route===n);if(!(S.kind==="crossing"||S.continuation))for(let b of[-1,1]){let T=M.at+b*(S.radius+1.6);if(T<1.6||T>i.at(-1).length-1.6)continue;let E=Q(i,T);if(n.signals&&Vi(n,M.at,i.at(-1).length)){let R=n.traffic==="left"?b:-b;Bo(e,tt(E,R*(n.w/2+1.23)),b)}let A=(R,L,P,N,C,I)=>{let D=(U,k)=>[L.x+U*Math.cos(I)-k*Math.sin(I),L.y+.18,L.z+U*Math.sin(I)+k*Math.cos(I)];e.paint(n,R,D(-C/2,P-N/2),D(-C/2,P+N/2),D(C/2,P+N/2),D(C/2,P-N/2),15658718)};if(n.crosswalk!==!1&&qn(t,n,i,T))if(n.textures?.crosswalk)A("crosswalk",E,0,a*.86,2.4,E.angle);else{let R=Math.max(4,Math.round(a*.7));for(let L=0;L<R;L++)A("crosswalk",E,((L+.5)/R-.5)*a*.88,a*.43/R,2.1,E.angle)}if(n.arrows||n.textures?.sign){let R=T+b*4.5;if(R<2||R>i.at(-1).length-2)continue;let L=Q(i,R),P=L.angle+(b>0?Math.PI:0),{forward:N,back:C,count:I}=Je(n);for(let D=0;D<(b>0?C:N);D++){let U=tt(L,Jr(n,-b,D));if(n.textures?.sign)A("sign",U,0,Math.min(2.6,a/I*.85),3.8,P);else{A("sign",U,0,.32,2.9,P);for(let k of[-1,1]){let O=tt({...U,angle:P},k*.39);A("sign",{...O,x:O.x+Math.cos(P),z:O.z+Math.sin(P)},0,.3,1.26,P-k*.78)}}}}}}for(let S of m)if(S.links[0].route===n){if(S.kind==="crossing"){let M=S.links.find(T=>T.route.kind==="road"),b=Q(c.get(M.route),M.at).angle;for(let T of[-1,1]){let E=($(M.route,T)+1.4)*T,A=-T*(S.radius+2),R=S.x+A*Math.cos(b)-E*Math.sin(b),L=S.z+A*Math.sin(b)+E*Math.cos(b);e.box(R,S.y-1,L,.23,4.6,.23,b,3686467);for(let P of[-1,1]){let N=(C,I)=>[R-C*Math.sin(b),S.y+3+I+P*C*.75,L+C*Math.cos(b)];e.quad(N(-.76,-.105),N(.76,-.105),N(.76,.105),N(-.76,.105),P===1?16381676:14897985)}}}else if(S.kind==="railcross")e.box(S.x,S.y+.38,S.z,3,.24,.9,S.angle,3620676);else if(S.kind!=="switch"){let M=Ki(c,S),b=[S.x,S.y+.018,S.z];for(let T=0;T<M.length;T++){let E=M[T],A=M[(T+1)%M.length];if(E.route===A.route&&!S.continuation||(A.angle-E.angle+2*Math.PI)%(2*Math.PI)>Math.PI+.32&&!S.continuation)continue;let L=tt(E.p,E.dir*Wt(E.route,E.dir)),P=tt(A.p,-A.dir*Wt(A.route,-A.dir)),N=Math.min(G(L,P)*.43,S.radius*.65),C=$i(L,P,E.angle,A.angle,N);for(let I=1;I<C.length;I++){let D=C[I-1],U=C[I];e.tri(b,[U.x,U.y+.012,U.z],[D.x,D.y+.012,D.z],5397344);let k=tt(D,-.7),O=tt(U,-.7);e.quad([D.x,D.y+.012,D.z],[U.x,U.y+.012,U.z],[O.x,O.y+.18,O.z],[k.x,k.y+.18,k.z],12171436)}}}}}var lr=new Map;function Uh(r,t,e){let n=new Map;for(let i of e.objects)if(i.kind==="tree"){let s=i.style<.79?Math.floor(i.style/.79*6):i.style<.9?6:7;n.has(s)||n.set(s,[]),n.get(s).push(i)}for(let[i,s]of n){if(!lr.has(i)){let l=new Bi("forest");vh(l,{kind:"tree",x:0,z:0,w:10,d:10,h:20,angle:0,style:[.045,.18,.3,.44,.56,.73,.85,.96][i]},0),lr.set(i,l.mesh())}let c=lr.get(i),o=new fn(c.geometry,c.material,s.length);o.name="forest",o.castShadow=o.receiveShadow=!0;let h=new yt,a=new F;s.forEach((l,u)=>{h.makeRotationY(-l.angle).scale(a.set(l.w/10,l.h/20,l.w/10)),h.setPosition(l.x,H(e,l.x,l.z),l.z),o.setMatrixAt(u,h)}),r.add(o),t.set(o,s.map((l,u)=>({entity:l,end:u+1})))}}function Nh(r){let t=r.children.filter(p=>p instanceof fn&&p.name==="forest"),e=t.reduce((p,d)=>p+d.geometry.getAttribute("position").count*d.count,0);if(!e)return;let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),c=0,o=new yt,h=new nt,a=new F;for(let p of t){let d=p.geometry.attributes;for(let x=0;x<p.count;x++){p.getMatrixAt(x,o),h.getNormalMatrix(o),s.set(d.color.array,c);for(let m=0;m<d.position.count;m++)a.fromBufferAttribute(d.position,m).applyMatrix4(o).toArray(n,c),a.fromBufferAttribute(d.normal,m).applyNormalMatrix(h).toArray(i,c)}r.remove(p)}let l=new ke;l.setAttribute("position",new It(n,3)),l.setAttribute("normal",new It(i,3)),l.setAttribute("color",new It(s,3));let u=new Te(l,t[0].material);u.name="forest",r.add(u)}function ur(r,t=!1){Do(r);let e=[],n=new Fn,i=new Map,s=new Map,c=Object.fromEntries(Object.keys(zo).map(g=>[g,new Bi(g)]));for(let g of r.routes)g.kind!=="river"&&g.kind!=="foot"&&g.kind!=="bike"&&s.set(g,wt(r,g));let{junctions:o,clearances:h}=Xe(s,r.settings.size/1e3),a=jr(s,o),l=Jn(s,o),u=new Map,p=Xn(r,s,u),d=new Map;for(let g of r.objects)g.kind==="station"&&d.set(g,Th(r,g,s));Eh(p,d),bh(p,c.terrain,c.water,r,d);let x=je(r,s,o,p,u);for(let g of r.routes){if(g.kind==="river")continue;if(g.kind==="foot"||g.kind==="bike"){let y=u.get(g);if(Ph(c.paths,p,g,y),Ch(c.paths,g,y),g.lamps||g.signals){let v=y.at(-1).length;for(let w=Math.min(12,v/2);w<v;w+=25)g.lamps&&Vi(g,w,v)&&Oo(c.paths,g,tt(Q(y,w),g.w*.5+.35),e);if(g.signals){let w=-20;for(let S of y)S.length-w<14||!Vi(g,S.length,v)||(o.some(M=>G(M,S)<M.radius+2)||r.routes.some(M=>M.kind==="road"&&Math.abs(Ye(M,S))<1.6))&&(Bo(c.paths,tt(S,g.w*.5+.35),1),w=S.length)}}c.paths.end(g);continue}let f=c[No(g)],_=s.get(g);if((g.kind==="road"||g.kind==="rail")&&(g.left||g.right)){for(let y of l)if(y.route===g)for(let v=1;v<y.points.length;v++){let w=y.points[v-1],S=y.points[v],M=(b,T,E=.18)=>{let A=tt(b,T);return[A.x,A.y+E,A.z]};for(let b of[-1,1]){let T=b*1.5,E=A=>{let R=M(A,T);return R[1]=Math.min(A.y-.12,H(p,R[0],R[2])-.12),R};c.paths.quad(M(w,T),M(S,T),E(S),E(w),10065806)}c.paths.quad(M(w,-1.5,.2),M(w,-1.32,.2),M(S,-1.32,.2),M(S,-1.5,.2),16313299),c.paths.quad(M(w,-1.5),M(w,1.5),M(S,1.5),M(S,-1.5),y.kind==="bike"?10835271:13223351)}Ih(c.paths,g,_,o),c.paths.end(g)}Dh(e,p,f,g,_,o,s,h.get(g),a.get(g)),f.end(g)}for(let g of r.shapes??[])if(g.shape==="grassland"||g.shape==="park"||g.shape==="court"){let f=g.shape==="court"?c.paths:c.forest,_=Ct(g.seed??1),y=Qi(r);Kn(p,g,(v,w)=>{if(!(p.heights[w]<.5||y.some(S=>Ce(v,S)))){if(g.shape==="court"){if(!st(r,v.x+V,v.z+V))return;let S=[[0,0],[0,V],[V,V],[V,0]].map(([b,T])=>({x:v.x+b,z:v.z+T}));if(!S.every(b=>Ce(b,g)))return;let M=b=>{let T=S[b];return[T.x,H(p,T.x,T.z)+.058,T.z]};f.tri(M(0),M(1),M(3),12630700),f.tri(M(3),M(1),M(2),12630700);return}for(let S=0;S<6;S++){let M=v.x+(_()-.5)*V,b=v.z+(_()-.5)*V;if(_()>(g.cover??75)*.01||!Ce({x:M,z:b},g)||y.some(A=>Ce({x:M,z:b},A))||!st(r,M,b))continue;let T=H(p,M,b);if(T<=.2)continue;let E=.2+_()*.42;f.tri([M-.25,T-.06,b],[M+.25,T-.06,b],[M+.12,T+E,b],_()<.12?16768417:7378760)}}}),f.end(g)}let m=r.objects.some(g=>gt(g.kind))?ti(p):void 0;for(let g of r.objects){if(m&&gt(g.kind)){let y=c.forest;m(g,(v,w,S,M)=>y.tri(v,w,S,M)),y.end(g);continue}if(g.kind==="stop"&&(g.offset??0)>1.5){let y=c.road,v=H(r,g.x,g.z)+(g.offset??0),w=Math.max(2,Math.ceil(g.w/18));for(let S=0;S<w;S++)for(let M of[-1,1]){let b=(S/(w-1)-.5)*g.w*.8,T=M*g.d*.31,E=g.x+b*Math.cos(g.angle)-T*Math.sin(g.angle),A=g.z+b*Math.sin(g.angle)+T*Math.cos(g.angle),R=Math.min(v-.1,H(r,E,A)-.35);y.box(E,R,A,1.5,v-R,1.5,g.angle,11120297)}y.box(g.x,v-1.6,g.z,g.w,1.6,g.d,g.angle,12105904),y.end(g)}let f=c[No(g)],_=H(r,g.x,g.z)+(g.offset??0);if(g.kind!=="tree"){if(g.kind==="parking"){Rh(f,p,g,s),f.end(g);continue}{let y=x.doors.get(g),v=g.kind==="lamp"||ie(g)||g.kind==="bench"||g.kind==="signpost"?H(p,g.x,g.z)+(g.offset??0):_;if(g.kind==="lamp"&&e.push({x:g.x-Math.sin(g.angle)*2*g.d,y:v+g.h*.96,z:g.z+Math.cos(g.angle)*2*g.d,angle:g.angle,id:g.id??"",layer:"buildings"}),g.kind==="station")Ah(f,d.get(g));else if(g.kind==="stop"&&g.attached){let w=r.routes.find(b=>b.kind==="road"&&b.id===g.attached),S=w&&Hn(w,s.get(w),g),M=S&&Math.abs(S.gap-g.d/2)<1.8&&Math.cos(S.angle-g.angle)*S.side<-.97;hr(f,g,M?S.y-1:v,y,M?Math.max(0,S.gap-g.d/2):0)}else hr(f,g,v,y);y&&Sh(p,f,c.paths,g,y),c.paths.end(g)}f.end(g)}}for(let g of Object.values(c)){for(let[_,y]of g.textures){if(!y.pos.length)continue;let v=y.mesh();v.userData.paint=_,n.add(v),i.set(v,y.ranges)}if(!g.pos.length)continue;let f=g.mesh(g.name==="forest");f.name==="forest"&&(f.userData.planting=!0),n.add(f),i.set(f,g.ranges)}return Uh(n,i,p),t&&Nh(n),{root:n,ownership:i,tracks:s,paths:u,junctions:o,access:x,graded:p,lights:e,stations:d}}var Vo={resident:"Bewohner",staff:"Angestellte",vendor:"Verkauf",quest:"Questgeber",visitor:"Besuch"},zh=r=>dt(r)&&(r.role==="home"||r.role==="npc"),Fh=r=>dt(r)&&r.role!=="decor";var Hi=2,Gi=class{constructor(t,e,n=[],i=je(t,e,n)){this.access=i;this.offset=ot(t).min,this.north=ot(t).north;let s=this.cols=500*ot(t).cols+1;this.rows=500*ot(t).rows+1,this.count=s*this.rows,this.steps=[1,-1,s,-s,s+1,s-1,-s+1,-s-1],this.floor=new Float32Array(this.count),this.cost=new Float32Array(this.count),this.stairs=new Uint8Array(this.count),this.components=new Int32Array(this.count);for(let o=0;o<this.count;o++){let h=this.floor[o]=H(t,this.xCoord(o%this.cols),this.zCoord(Math.floor(o/this.cols)));this.cost[o]=0}let c=(o,h,a)=>{let l=this.xCell(o.x-h),u=this.xCell(o.x+h),p=this.zCell(o.z-h),d=this.zCell(o.z+h);for(let x=p;x<=d;x++)for(let m=l;m<=u;m++)a(x*this.cols+m,this.xCoord(m),this.zCoord(x))};for(let{a:o,b:h,width:a,stairs:l,crossing:u}of i.spans){let p=h.x-o.x,d=h.z-o.z,x=Math.hypot(p,d);if(!x)continue;let m=Math.max(1.7,a*.5);c(o,x+m,(g,f,_)=>{let y=((f-o.x)*p+(_-o.z)*d)/(x*x),v=B(y);if(Math.hypot(f-o.x-v*p,_-o.z-v*d)>m)return;let w=z(o.y,h.y,v);this.cost[g]&&(y<0||y>1||this.floor[g]>w+.6)||(this.stairs[g]=l?1:0,this.floor[g]=w,this.cost[g]=u?1.15:1)})}for(let o of t.objects)this.items.set(o.id,o),!(!dt(o)||["plaza","parking","stop"].includes(o.kind))&&c(o,Math.hypot(o.w,o.d)*.5+2,(h,a,l)=>{Zt(o,{x:a,z:l},.9)&&(this.cost[h]=0)})}access;north;rows;zCell=t=>B(Math.round((t-this.north)/Hi),0,this.rows-1);zCoord=t=>t*Hi+this.north;cols;count;offset;steps;xCell=t=>B(Math.round((t-this.offset)/Hi),0,this.cols-1);xCoord=t=>t*Hi+this.offset;floor;cost;items=new Map;trips=new Map;stairs;point(t){return{x:this.xCoord(t%this.cols),z:this.zCoord(Math.floor(t/this.cols)),y:this.floor[t]}}entrance(t){let e=this.access.doors.get(t)?.link;if(!e)return-1;let{x:n,z:i}=e,s=-1,c=2.4;for(let o=this.zCell(i-3);o<=this.zCell(i+3);o++)for(let h=this.xCell(n-3);h<=this.xCell(n+3);h++){let a=o*this.cols+h,l=Math.hypot(this.xCoord(h)-n,this.zCoord(o)-i);this.cost[a]&&l<c&&Math.abs(e.y-this.floor[a])<1.8&&(c=l,s=a)}return s}components;componentCount=0;labels=new Map;component(t){if(this.labels.has(t))return this.labels.get(t);let e=this.entrance(t);if(e>=0&&!this.components[e]){let i=++this.componentCount,s=[e];for(this.components[e]=i;s.length;){let c=s.pop();for(let o of this.steps){let h=c+o;!this.components[h]&&this.stepDistance(c,h)&&(this.components[h]=i,s.push(h))}}}let n=e<0?0:this.components[e];return this.labels.set(t,n),n}connected(t,e){return!!this.component(t)&&this.component(t)===this.component(e)}stepDistance(t,e){if(!this.cost[e]||Math.abs(t%this.cols-e%this.cols)>1)return 0;let n=Math.abs(t-e)!==this.cols&&Math.abs(t-e)!==1;if(n&&(!this.cost[t-t%this.cols+e%this.cols]||!this.cost[e-e%this.cols+t%this.cols]))return 0;let i=n?Math.SQRT2:1;return Math.abs(this.floor[t]-this.floor[e])>(this.stairs[t]&&this.stairs[e]?2.3:1.55)*i?0:i}trip(t){let e=t.home+"/"+t.goal,n=this.trips.get(e);if(n)return n;let i=this.items.get(t.home),s=this.items.get(t.goal),c=i&&zh(i)?this.entrance(i):-1,o=s&&Fh(s)?this.entrance(s):-1,h=i&&this.access.doors.get(i),a=s&&this.access.doors.get(s),l=c>=0&&o>=0&&i!==s?this.route(c,o):[];if(l.length&&h?.link&&a?.link){l.unshift(h.step,...h.approach??[],h.link),l.push(a.link,...(a.approach??[]).slice().reverse(),a.step);for(let d=l.length-1;d>0;d--)G(l[d],l[d-1])<.001&&Math.abs(l[d].y-l[d-1].y)<.001&&l.splice(d,1)}let u=0;for(let d=1;d<l.length;d++)u+=Math.hypot(G(l[d],l[d-1]),l[d].y-l[d-1].y);let p={home:c>=0?h?.step:void 0,goal:o>=0?a?.step:void 0,path:l,length:u,issue:i?c<0?"Gehweg am Haus fehlt":s?o<0?"Gehweg am Ziel fehlt":i===s?"Anderes Ziel w\xE4hlen":l.length?"":"Gehwege getrennt":"Ziel zuweisen":"Zuhause zuweisen"};return this.trips.size>=256&&this.trips.clear(),this.trips.set(e,p),p}route(t,e){let n=new Float32Array(this.count).fill(1/0),i=new Int32Array(this.count),s=new Uint8Array(this.count),c=[],o=(a,l)=>{let u=c.length;for(;u;){let p=u-1>>1;if(c[p][1]<=l)break;c[u]=c[p],u=p}c[u]=[a,l]},h=()=>{let[a]=c[0],l=c.pop();if(c.length){let u=0;for(;u*2+1<c.length;){let p=u*2+1;if(p+1<c.length&&c[p+1][1]<c[p][1]&&p++,c[p][1]>=l[1])break;c[u]=c[p],u=p}c[u]=l}return a};for(n[t]=0,o(t,0);c.length;){let a=h();if(!s[a]){if(s[a]=1,a===e){let l=[this.point(e)];for(let u=e;u!==t;)u=i[u],l.push(this.point(u));return l.reverse()}for(let l of this.steps){let u=a+l,p=this.stepDistance(a,u);if(!p||s[u])continue;let d=Math.abs(this.floor[a]-this.floor[u]),x=n[a]+p*(this.cost[a]+this.cost[u])*.5+d*.6;x>=n[u]||(i[u]=a,n[u]=x,o(u,x+Math.hypot(u%this.cols-e%this.cols,Math.floor(u/this.cols)-Math.floor(e/this.cols))))}}}return[]}};function fr(r,t,e=0,n=r.geometry.getAttribute("position").count){let i=r.geometry.getAttribute("position"),s=r.userData.original??r.geometry.getAttribute("color"),c=new Uint8Array((n-e)*16),o=new DataView(c.buffer);for(let u=e;u<n;u++){let p=(u-e)*16;o.setFloat32(p,i.getX(u)*t,!0),o.setFloat32(p+4,i.getZ(u)*t,!0),o.setFloat32(p+8,i.getY(u)*t,!0),c[p+12]=Math.round(s.getX(u)*255),c[p+13]=Math.round(s.getY(u)*255),c[p+14]=Math.round(s.getZ(u)*255),c[p+15]=255}let h="";for(let u=0;u<c.length;u+=16384)h+=String.fromCharCode(...c.subarray(u,u+16384));let a=r.geometry.getAttribute("uv"),l=a?Array.from({length:n-e},(u,p)=>({X:a.getX(e+p),Y:a.getY(e+p)})):void 0;return{Layer:r.name,Buffer:btoa(h),MaterialKey:r.userData.paint??r.name,UVs:l}}function dr(r,t){let e=r.settings.size/10,n=(m,g,f)=>({X:m*e,Y:g*e,Z:f*e}),i=[],s=new Map(r.routes.map((m,g)=>[m,g])),c=(m,g,f,_,y,v,w,S=[0,0,0],M=[],b=0)=>{let T=(Math.imul(Math.round(g*1e3),2654435761)^Math.imul(Math.round(f*1e3),1597334677)^Math.round(b*99991)^r.settings.seed)>>>1,E=w>=0?v==="Base"||v==="Entrance"||v==="Doorstep"||v==="WalkConnection"||v==="Roof"?r.objects[w]:r.routes[w]:void 0,A=E&&"x"in E?E:void 0;return{ObjectId:E?.id??"",Label:A?.label??"",Usage:A?.role??"",Architecture:A?.architecture??"",Roof:A?.roof??"auto",Slot:m,SocketName:v,OwnerIndex:w,Seed:T,Position:n(g,f,_),Yaw:y*180/Math.PI,Size:n(S[0],S[1],S[2]),Links:M}};for(let[m,g]of r.objects.entries()){if(gt(g.kind))continue;let f=H(["tree","lamp","bench","signpost","parking","house","shop","tower"].includes(g.kind)?t.graded:r,g.x,g.z)+(g.offset??0);i.push(c(g.kind,g.x,g.z,f,g.angle,"Base",m,[g.w,g.d,g.h],[],g.style));let _=t.access.doors.get(g);if(!_)continue;let{door:y,step:v,link:w,angle:S}=_;i.push(c("doorstep",v.x,v.z,v.y,S,"Doorstep",m)),w&&i.push(c("walkConnection",w.x,w.z,w.y,S,"WalkConnection",m,[],[s.get(_.route)])),i.push(c("entrance",y.x,y.z,y.y,S,"Entrance",m)),i.push(c("roof",g.x,g.z,f+g.h,g.angle,"Roof",m))}for(let m of t.junctions)i.push({...c(m.kind,m.x,m.z,m.y,m.angle,"Junction",-1,[0,0,0],m.links.map(g=>s.get(g.route))),Distances:m.links.map(g=>g.at*e)});let o=r.routes.map((m,g)=>{let f=m.kind==="river"?m.points.map((_,y)=>{let v=m.points[Math.max(y-1,0)],w=m.points[Math.min(y+1,m.points.length-1)];return{x:_.x,z:_.z,y:0,ground:H(r,_.x,_.z),angle:Math.atan2(w.z-v.z,w.x-v.x),length:0}}):t.tracks.get(m)??t.paths.get(m)??Ge(r,m).profile;for(let _ of["Start","End"]){let y=_==="Start"?f[0]:f.at(-1);i.push(c(m.kind+"End",y.x,y.z,y.y,y.angle+(_==="Start"?Math.PI:0),_,g))}if(m.kind==="road"||m.kind==="rail"){for(let y of Yn(m,f,t.junctions))i.push(c("parkingBay",y.x,y.z,y.y+.18,y.angle,"Parking",g));let _=(m.kind==="road"?2800:4200)/e;if(m.kind==="rail")for(let y=_/2;y<f.at(-1).length;y+=_){if(t.junctions.some(w=>w.links.some(S=>S.route===m&&Math.abs(S.at-y)<w.radius+3)))continue;let v=tt(Q(f,y),$(m,1)+.45);i.push(c("catenary",v.x,v.z,v.y+.2,v.angle,"Side",g))}}if(m.lamps&&m.id)for(let _ of t.lights){if(_.id!==m.id)continue;let y=_.angle-Math.PI;i.push(c("streetlight",_.x-2.16*Math.sin(y),_.z+2.16*Math.cos(y),_.y-6.58,y,"Side",g))}return{RouteId:m.id??"",...m.yard?{StationOwner:m.yard}:{},...m.accessFor?{AccessFor:m.accessFor}:{},...m.harbor?{HarborPart:m.harbor,DeckHeightCm:(m.deck??0)*e}:{},Region:m.region??r.settings.country??"de",Traffic:m.traffic??"right",Limit:m.limit??(m.kind==="rail"?80:50),...m.kind==="rail"?{TrainCars:m.cars??3,Stations:qr(r,m).map(({o:_,f:y,lane:v})=>({ObjectId:_.id,Label:_.label??"",Track:v+1,DistanceCm:y*f.at(-1).length*e,DwellSeconds:_.dwell??8}))}:{},Marking:m.line??"dash",Crosswalk:m.crosswalk!==!1,Arrows:m.arrows!==!1,Lamps:!!m.lamps,Signals:!!m.signals,FixtureRange:[m.lightFrom??0,m.lightTo??100],...m.trail?{Trail:m.trail,TrailSeed:m.seed}:{},...m.kind==="tunnel"?{Interior:m.interior??"road",BoreTracks:m.interior==="rail"?se(m):0,Ways:m.tunnelWays??"none",OpenSections:!!m.openCuts}:{},Kind:m.kind,Width:m.w*e,PointWidths:m.kind==="river"?m.points.map(_=>(_.width??m.w)*e):[],Depth:(m.depth??0)*e,Shore:m.shore??"natural",BeachWidth:(m.beach??12)*e,BankWidth:(m.bank??0)*e,ForwardLines:m.kind==="road"?Je(m).forward:0,Lines:m.kind==="rail"?m.tracks??1:m.kind==="road"?m.lanes??2:1,Support:m.base??"auto",Branch:!!m.branch,Left:m.left??"none",Right:m.right??"none",Parking:m.parking??"none",ParkingAngle:m.parkAngle??45,Points:f.map(_=>n(_.x,_.z,_.y))}}),h=r.people?.length?new Gi(r,t.tracks,t.junctions,t.access):void 0,a=m=>n(m.x,m.z,m.y),l=(r.people??[]).map(m=>{let g=h.trip(m);return{CharacterId:m.id,Label:m.name,Role:m.role,Avatar:m.avatar,HomeId:m.home,GoalId:m.goal,HeightCm:m.cm,SpeedCm:m.speed,StartHour:m.start,EndHour:m.end,Enabled:m.enabled,HasSpawn:!!g.home,HasGoal:!!g.goal&&!!g.path.length,Spawn:g.home?a(g.home):void 0,Destination:g.goal?a(g.goal):void 0,PreviewPath:g.path.map(a)}}),u=t.root.children.filter(m=>m.userData.planting||!["buildings","forest"].includes(m.name)).map(m=>fr(m,e)),p=[],d=[];for(let m of t.root.children){if(m.name!=="buildings")continue;let g=0;for(let{end:f,entity:_}of t.ownership.get(m)??[]){let{id:y,kind:v}=_;y&&f>g&&(["station","parking","bench","lamp","signpost","stop"].includes(v)?p.push({...fr(m,e,g*3,f*3),Layer:v,MaterialKey:v,OwnerId:y}):["house","shop","tower","konbini","fuel","plaza"].includes(v)&&d.push({mesh:m,start:g,end:f,id:y,kind:v})),g=f}}let x=965e3-[...u,...p].reduce((m,g)=>m+g.Buffer.length/64,0);for(let{mesh:m,start:g,end:f,id:_,kind:y}of d)f-g>x||(x-=f-g,p.push({...fr(m,e,g*3,f*3),Layer:y,MaterialKey:y,OwnerId:_}));return{Format:"levelbox-ue-1",MapName:r.name,Hour:r.hour??14,Tiles:{...ot(r),left:r.tiles?.left??0,right:r.tiles?.right??0,top:r.tiles?.top??0,bottom:r.tiles?.bottom??0,plots:r.tiles?.plots},Lights:Uo(r,t.lights),Characters:l,Images:r.images??{},Quests:(r.quests??[]).map(m=>({QuestId:m.id,Label:m.name,Steps:m.steps,Objectives:m.notes??[],Description:m.description??""})),Seed:r.settings.seed,Routes:o,Sockets:i,Surfaces:[...u,...p]}}function pr(r){try{if(r.length>32e6)throw Error();let t=JSON.parse(r),e=t.settings;String(t.format)==="mapform-1"&&(t.format="levelbox-1");let n=(f,_,y)=>Number.isFinite(f)&&f===B(f,_,y);if(t.tiles!==void 0){if(!t.tiles)throw Error();let{left:f,right:_,top:y=0,bottom:v=0,plots:w}=t.tiles;if(t.tiles.settings!==void 0){if(!t.tiles.settings||typeof t.tiles.settings!="object"||Array.isArray(t.tiles.settings))throw Error();for(let[S,M]of Object.entries(t.tiles.settings))if(!/^-?\d+,-?\d+$/.test(S)||!M||typeof M!="object"||M.seed!==void 0&&!n(M.seed,0,999999)||M.land!==void 0&&!["coast","mountains","valley","flat"].includes(M.land)||[M.density,M.relief,M.water].some(b=>b!==void 0&&!n(b,0,100))||[M.trees,M.houses,M.roads].some(b=>b!==void 0&&typeof b!="boolean"))throw Error()}if(![f,_,y,v].every(S=>Number.isInteger(S)&&S>=0)||(1+f+_)*(1+y+v)>25||ot(t).count>9||w&&(!Array.isArray(w)||!w.some(([S,M])=>!S&&!M)||new Set(w.map(S=>S.join(","))).size!==w.length||!w.every(S=>Array.isArray(S)&&S.length===2&&S.every(Number.isInteger)&&n(S[0],-f,_)&&n(S[1],-y,v))))throw Error()}if(t.hour!==void 0&&!n(t.hour,0,24))throw Error();let{min:i,max:s,nx:c,north:o,south:h,nz:a}=ot(t),l=({x:f,z:_})=>n(f,i-1,s+1)&&n(_,o-1,h+1),u=({w:f})=>n(f,1,100);if(t.format!=="levelbox-1"||typeof t.name!="string"||t.name.length>64||!["flat","coast","valley","mountains"].includes(e.land)||![500,1e3,2e3,4e3].includes(e.size)||typeof e.town!="boolean"||![e.relief,e.density,e.water].every(f=>n(f,0,100))||!n(e.seed,0,999999)||t.heights.length!==(a+1)*(c+1)||!t.heights.every(f=>n(f,-36,390))||e.maxSlope!==void 0&&!n(e.maxSlope,5,50)||t.ground!==void 0&&(t.ground.length!==t.heights.length||!t.ground.every(f=>n(f,-36,390)))||t.routes.some(f=>f.kind==="river")!==!!t.ground||t.routes.length>1e3||t.objects.length>15e3||!t.objects.every(f=>(f.dwell===void 0||f.kind==="station"&&n(f.dwell,0,120)||f.kind==="stop"&&n(f.dwell,4,30))&&(f.taxi===void 0||f.kind==="stop"&&typeof f.taxi=="boolean")&&(f.face===void 0||typeof f.face=="string"&&Object.hasOwn(Gr,f.face))&&(f.doorOffset===void 0||n(f.doorOffset,-75,75))&&l(f)&&n(f.w,.1,gt(f.kind)?320:100)&&n(f.h,.1,200)&&n(f.d,.1,gt(f.kind)?320:100)&&(f.assetScale===void 0||n(f.assetScale,.1,8))&&(f.yawOffset===void 0||n(f.yawOffset,-7,7))&&(f.crop===void 0||typeof f.crop=="string"&&Object.hasOwn(Vr,f.crop))&&(f.meadow===void 0||typeof f.meadow=="string"&&Object.hasOwn(Hr,f.meadow))&&(f.cover===void 0||n(f.cover,0,100))&&(f.rowGap===void 0||n(f.rowGap,2,12))&&n(f.angle,-50,50)&&n(f.style,0,1)&&(f.offset===void 0||n(f.offset,-500,500))&&["house","tower","shop","plaza","stop","station","tree","field","meadow","hedge","parking","fuel","konbini","bench","signpost","lamp","rock"].includes(f.kind)&&!("points"in f))||!t.routes.every(f=>["road","pier","tunnel","rail","foot","bike","river"].includes(f.kind)&&[f.left,f.right].every(_=>_===void 0||(f.kind==="road"||f.kind==="rail")&&typeof _=="string"&&Object.hasOwn(is,_))&&(f.railings===void 0||f.kind==="foot"&&["none","left","right","both"].includes(f.railings))&&(f.stairs===void 0||f.kind==="foot"&&typeof f.stairs=="string"&&Object.hasOwn(Br,f.stairs))&&(f.grade===void 0||n(f.grade,1,100))&&(f.lift===void 0||n(f.lift,0,20))&&(f.base===void 0||typeof f.base=="string"&&Object.hasOwn(kr,f.base))&&(f.parking===void 0||typeof f.parking=="string"&&Object.hasOwn(Or,f.parking))&&(f.parkAngle===void 0||[30,45,60,90].includes(f.parkAngle))&&(f.cars===void 0||f.kind==="rail"&&[1,2,3,4,5,6].includes(f.cars))&&(f.tracks===void 0||[1,2,3,4].includes(f.tracks))&&(f.branch===void 0||typeof f.branch=="boolean")&&(f.spacing===void 0||n(f.spacing,5,100))&&[f.startHeight,f.endHeight].every(_=>_===void 0||n(_,0,60))&&(f.kind==="river"?!!f.knots&&n(f.w,Ze,bn)&&n(f.bank??18,6,64)&&n(f.beach??0,0,80)&&["natural","sand","rock","meadow"].includes(f.shore??"natural")&&n(f.depth??12,2,34)&&f.points.every(_=>_.width===void 0||n(_.width,Ze,bn)):u(f))&&f.points.length>=2&&f.points.every(l)))throw Error();let p=0;for(let f of t.routes)for(let _=1;_<f.points.length;_++){let y=f.points[_],v=f.points[_-1];p+=1+Math.hypot(y.x-v.x,y.z-v.z)/4}if(p>5e4)throw Error();let d=f=>typeof f=="string"&&/^[a-zA-Z0-9]{1,48}$/.test(f);if(!n(e.datum??12,3,80)||!n(e.coastWidth??52,4,150)||!n(e.cliffs??18,0,100)||t.maskedTrees&&(!Array.isArray(t.maskedTrees)||t.maskedTrees.length>15e3||t.maskedTrees.some(f=>f.kind!=="tree"||f.zone!==void 0&&!d(f.zone)||!l(f)||!n(f.w,.1,100)||!n(f.d,.1,100)||!n(f.h,.1,200)||!Number.isFinite(f.style)||!Number.isFinite(f.angle)))||t.shapes&&(!Array.isArray(t.shapes)||t.shapes.length>120||!t.shapes.every(f=>f.id&&d(f.id)&&f.kind==="foot"&&["ridge","park","court","pond","district","woods","grassland","clearing"].includes(f.shape??"")&&n(f.w,1,350)&&n(f.rise??70,0,460)&&n(f.cover??75,0,100)&&Array.isArray(f.points)&&f.points.length>=2&&f.points.length<=66e3&&f.points.every(l)&&Array.isArray(f.knots)&&f.knots.length>=(f.shape==="ridge"?2:3)&&f.knots.length<=512&&f.knots.every(_=>l(_)&&n(_.peak??0,0,460)&&[_.incoming,_.outgoing].every(y=>y===void 0||n(y.x,-1e3,1e3)&&n(y.z,-1e3,1e3)))))||t.landDelta&&(!Array.isArray(t.landDelta)||t.landDelta.length>t.heights.length||t.landDelta.some(([f,_])=>!Number.isInteger(f)||f<0||f>=t.heights.length||!n(_,-427,427))))throw Error();let x=f=>typeof f=="string"&&f.length<=60,m=new Set;for(let f of[...t.routes,...t.objects,...t.shapes??[]]){if(f.id){if(!d(f.id)||m.has(f.id))throw Error();m.add(f.id)}if("zone"in f&&f.zone!==void 0&&!d(f.zone)||"generatedPlot"in f&&f.generatedPlot!==void 0&&(!Array.isArray(f.generatedPlot)||f.generatedPlot.length!==2||!f.generatedPlot.every(Number.isInteger))||f.architecture&&!Object.hasOwn(ns,f.architecture))throw Error()}for(let f of t.objects)if(f.extra!==void 0&&(f.kind!=="station"||![0,1,2,3].includes(f.extra))||f.lines!==void 0&&(f.kind!=="station"||!Array.isArray(f.lines)||f.lines.length>6||!f.lines.every(d)||new Set(f.lines).size!==f.lines.length)||f.parent!==void 0&&!d(f.parent)||f.attached!==void 0&&!d(f.attached)||f.label!==void 0&&!x(f.label)||f.source&&!d(f.source)||f.role&&!Object.hasOwn(zr,f.role))throw Error();for(let f of t.routes){if(f.boreTracks!==void 0&&(f.kind!=="tunnel"||![1,2,3,4].includes(f.boreTracks))||f.interior!==void 0&&(f.kind!=="tunnel"||!["rail","road"].includes(f.interior))||f.tunnelWays!==void 0&&!["none","foot","bike","both"].includes(f.tunnelWays)||f.shape||!n(f.lightFrom??0,0,100)||!n(f.lightTo??100,0,100)||f.trail&&!["hike","dirt"].includes(f.trail)||f.seed!==void 0&&!n(f.seed,0,4294967295))throw Error();let _=f.recipe;if(_&&(!f.trail||!f.group||!d(f.group)||!n(_.seed,0,999999)||!n(_.branches,0,6)||!Number.isInteger(_.branches)||!["hike","dirt"].includes(_.trail)||typeof _.benches!="boolean"||!n(_.w,1,16)||!Array.isArray(_.stops)||_.stops.length<2||_.stops.length>32||!_.stops.every(l))||f.yard!==void 0&&(f.kind!=="rail"||!d(f.yard)||!t.objects.some(y=>y.kind==="station"&&y.id===f.yard))||f.accessFor!==void 0&&(f.kind!=="foot"||!d(f.accessFor))||f.deck!==void 0&&(f.kind!=="pier"||!n(f.deck,0,400))||f.harbor!==void 0&&(f.kind!=="pier"||!["quay","pier","finger","breakwater"].includes(f.harbor)))throw Error()}if(t.reference&&(!l(t.reference)||!n(t.reference.cm,120,225)||!n(t.reference.yaw,0,360))||t.islands!==void 0&&!Array.isArray(t.islands))throw Error();for(let f of t.islands??[]){let{cells:_,knots:y,planted:v,cleared:w}=f;if(!Array.isArray(_)||_.length%3||_.length>t.heights.length*3||!Array.isArray(y)||y.length<3||y.length>512||!Array.isArray(v)||v.length>15e3||!v.every(l)||!Array.isArray(w)||w.length>15e3)throw Error();for(let S=0;S<_.length;S+=3)if(!Number.isInteger(_[S])||!n(_[S],0,t.heights.length-1)||!n(_[S+1],-36,390)||!n(_[S+2],-36,390))throw Error();for(let S of y){if(!l(S))throw Error();for(let M of[S.incoming,S.outgoing])if(M&&(!n(M.x,-1001,1001)||!n(M.z,-1001,1001)))throw Error()}for(let S of w)if(S.kind!=="tree"||"points"in S||!l(S)||!u(S)||!n(S.h,1,200)||!n(S.d,1,100)||!n(S.angle,-50,50)||!Number.isFinite(S.style)||S.id!==void 0&&!d(S.id))throw Error()}let g=(t.islands??[]).map(f=>f.recipe);t.islandRecipe!==void 0&&g.push(t.islandRecipe);for(let f of g)if(!Number.isInteger(f.seed)||!n(f.seed,0,999999)||!n(f.variation,0,100)||!n(f.trees,0,100)||!n(f.peak,5,180)||!n(f.beach,4,50)||!Array.isArray(f.outline)||f.outline.length<3||f.outline.length>512||!f.outline.every(l))throw Error();if(t.people!==void 0){if(!Array.isArray(t.people)||t.people.length>128)throw Error();for(let f of t.people){if(!d(f.id)||m.has(f.id)||!x(f.name)||!f.name.trim()||typeof f.avatar!="string"||!/^[a-zA-Z][a-zA-Z0-9_]{0,47}$/.test(f.avatar)||typeof f.enabled!="boolean"||typeof f.role!="string"||!Object.hasOwn(Vo,f.role)||![f.home,f.goal].every(_=>_===""||d(_))||!n(f.cm,120,225)||!n(f.speed,50,350)||![f.start,f.end].every(_=>Number.isInteger(_)&&n(_,0,23)))throw Error();m.add(f.id)}}if(t.quests&&!Array.isArray(t.quests))throw Error();for(let f of t.quests??[])if(!d(f.id)||!x(f.name)||!Array.isArray(f.steps)||!f.steps.every(d)||f.notes!==void 0&&(!Array.isArray(f.notes)||f.notes.length!==f.steps.length||f.notes.some(_=>typeof _!="string"||_.length>200))||f.description!==void 0&&(typeof f.description!="string"||f.description.length>500))throw Error();if(e.country&&!Object.hasOwn(es,e.country)||e.styleSet&&!Object.hasOwn(ns,e.styleSet))throw Error();for(let[f,_]of Object.entries(t.images??{}))if(!d(f)||typeof _!="string"||!/^data:image\/(png|webp|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(_))throw Error();for(let f of[...t.routes,...Object.values(t.profiles??{})]){if(f.lanes!==void 0&&(!Number.isInteger(f.lanes)||!n(f.lanes,1,8))||f.forwardLanes!==void 0&&(!Number.isInteger(f.forwardLanes)||!n(f.forwardLanes,1,Math.max(1,(f.lanes??2)-1)))||f.region&&!Object.hasOwn(es,f.region)||f.limit!==void 0&&!n(f.limit,1,200))throw Error();if(f.knots){if(!Array.isArray(f.knots)||f.knots.length<2||f.knots.length>5e3)throw Error();for(let _ of f.knots){if(!l(_)||_.width!==void 0&&!n(_.width,Ze,bn))throw Error();for(let y of[_.incoming,_.outgoing])if(y&&(!n(y.x,-1001,1001)||!n(y.z,-1001,1001)))throw Error()}}for(let[_,y]of Object.entries(f.textures??{}))if(!Object.hasOwn(Fr,_)||!d(y)||!t.images?.[y])throw Error()}for(let[f,_]of Object.entries(t.profiles??{}))if(!x(f)||!n(_.w,1,100)||_.lanes===void 0||[_.left,_.right].some(y=>y!==void 0&&!Object.hasOwn(is,y)))throw Error();if(t.routes.some(f=>f.points.every(_=>_.x===f.points[0].x&&_.z===f.points[0].z)))throw Error();return t}catch{throw Error("Ung\xFCltige oder zu gro\xDFe Level Box-Datei.")}}var At=require("node:fs"),Ho=require("node:zlib");function Go(r,t){let{min:n,north:i,cols:s,rows:c}=ot(r),o=512*s,h=512*c,a=o*3+1,l=Buffer.alloc(a*h),u=(f,_,y,v,w)=>{if(f<0||_<0||f>=o||_>=h)return;let S=_*a+1+3*f;l[S]=Math.max(0,Math.min(y,255)),l[S+1]=Math.max(0,Math.min(v,255)),l[S+2]=Math.max(0,Math.min(w,255))};for(let f=0;f<h;f++)for(let _=0;_<o;_++){let y=1e3*_/512+n,v=1e3*f/512+i;if(!st(r,y,v)){u(_,f,28,34,41);continue}let w=H(r,y,v),S=Math.max(-36,Math.min(42,(w-H(r,y-4,v-4))*5)),M=Math.min(1,w/90),b=Math.max(0,Math.min(1,(w-70)/80)),T=Math.floor(w/16)!==Math.floor(H(r,y-1,v-1)/16)?-16:0,E=S+T;w<=0?u(_,f,30,Math.max(70,132+w*2),Math.max(108,158+w*2)):w<2.1?u(_,f,200,192,145):u(_,f,98+60*M+45*b+E,138+9*M+48*b+E,95+25*M+65*b+E)}let p=f=>Math.round((f/r.settings.size/100-i/1e3)*512),d=f=>Math.round((f/r.settings.size/100-n/1e3)*512);if(r.objects.some(f=>gt(f.kind))){let f=ti(r),_=([y,,v])=>[(y-n)*512/1e3,(v-i)*512/1e3];for(let y of r.objects)gt(y.kind)&&f(y,(v,w,S,M)=>{let[b,T]=_(v),[E,A]=_(w),[R,L]=_(S),P=E-b,N=A-T,C=R-b,I=L-T,D=P*I-N*C;if(!(Math.abs(D)<1e-5))for(let U=Math.ceil(Math.min(T,A,L));U<=Math.max(T,A,L);U++)for(let k=Math.ceil(Math.min(b,E,R));k<=Math.max(b,E,R);k++){let O=((k-b)*I-(U-T)*C)/D,Y=(P*(U-T)-N*(k-b))/D;O>=0&&Y>=0&&O+Y<=1&&u(k,U,M>>16,M>>8&255,M&255)}})}let x=(f,_,y,v)=>{for(let w=-y;w<=y;w++)for(let S=-y;S<=y;S++)u(f+w,_+S,...v)};for(let f of t.Sockets)if(f.SocketName==="Base"){let _=f.Slot==="tree";x(d(f.Position.X),p(f.Position.Y),_?1:2,_?[47,95,72]:[244,193,118])}for(let f of t.Routes)if(f.Kind!=="river")for(let _=1;_<f.Points.length;_++){let y=f.Points[_-1],v=f.Points[_],w=d(y.X),S=p(y.Y),M=d(v.X)-w,b=p(v.Y)-S,T=Math.max(1,Math.abs(M),Math.abs(b));for(let E=0;E<=T;E++)x(Math.round(w+E*M/T),Math.round(S+E*b/T),1,[239,241,222])}let m=f=>{let _=Buffer.alloc(4);return _.writeUInt32BE(f>>>0),_},g=(f,_)=>{let y=-1,v=Buffer.concat([Buffer.from(f),_]);for(let w of v){y^=w;for(let S=0;S<8;S++)y=y>>>1^(y&1?3988292384:0)}return Buffer.concat([m(_.length),v,m(~y)])};return Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),g("IHDR",Buffer.concat([m(o),m(h),Buffer.from([8,2,0,0,0])])),g("IDAT",(0,Ho.deflateSync)(l)),g("IEND",Buffer.alloc(0))])}var Ht=process.argv[2],de={...vn,...JSON.parse((0,At.readFileSync)(Ht+"/settings.json","utf8").replace(/^\uFEFF/,""))};if(!["coast","valley","mountains","flat"].includes(de.land)||![500,1e3,2e3,4e3].includes(de.size))throw Error("Invalid terrain or size");for(let r of["seed","relief","water","density","maxSlope"])if(!Number.isInteger(de[r])||de[r]<0||de[r]>(r==="seed"?999999:100))throw Error("Invalid "+r);Math.random=Ct(de.seed^19522);var ct=(0,At.existsSync)(Ht+"/source.json")?pr((0,At.readFileSync)(Ht+"/source.json","utf8")):Xr(de,"Level Box \xB7 "+de.land+" "+de.seed);if((0,At.existsSync)(Ht+"/edits.json")){let r=structuredClone(ct),t=JSON.parse((0,At.readFileSync)(Ht+"/edits.json","utf8"));for(let i of t){let s=ct.routes.find(a=>a.id===i.id);if(!s||!["river","road","rail","foot","bike","pier"].includes(s.kind))throw Error("Route nicht gefunden");let c=Zi(s),o=i.points;if(o.length<2||o.length>2048)throw Error("Ung\xFCltige Spline");let h=c.length===o.length;s.knots=o.map(({x:a,z:l},u)=>{if(!Number.isFinite(a)||!Number.isFinite(l)||a<ot(ct).min-.01||a>ot(ct).max+.01||l<ot(ct).north-.01||l>ot(ct).south+.01)throw Error("Kontrollpunkt au\xDFerhalb der Karte");if(u&&Math.hypot(a-o[u-1].x,l-o[u-1].z)<.02)throw Error("Doppelte Kontrollpunkte");let p=c[Math.round(u*(c.length-1)/(o.length-1))];return{x:a,z:l,...h?{incoming:p.incoming,outgoing:p.outgoing}:{},...s.kind==="river"?{width:p.width??s.w}:{}}}),h||(s.smooth=!0),ee(s)}$n(ct),ct.routes=ct.routes.filter(i=>!i.yard);let e=new Map(ct.routes.filter(i=>i.kind==="road"||i.kind==="rail").map(i=>[i,wt(ct,i)]));if(Qr(ct,Xe(e,ct.settings.size/1e3).junctions),Zn(ct,r)<0)throw Error("Kein freier Bauplatz nach Spline-\xC4nderung");let n=to(ct,r);if(n)throw Error(n);pr(JSON.stringify(ct))}if(process.argv.includes("--preview")){let r=ct.settings.size/10,t=ct.routes.map(i=>({Kind:i.kind,Points:i.points.map(s=>({X:s.x*r,Y:s.z*r}))})),e=ct.objects.filter(i=>!gt(i.kind)).map(i=>({Slot:i.kind,SocketName:"Base",Position:{X:i.x*r,Y:i.z*r}}));(0,At.writeFileSync)(Ht+"/Map.levelbox.json",JSON.stringify(ct)),(0,At.writeFileSync)(Ht+"/Preview.png",Go(ct,{Routes:t,Sockets:e}));let n=ct.objects.filter(i=>i.kind==="tree").length;(0,At.writeFileSync)(Ht+"/Summary.json",JSON.stringify({trees:n,buildings:e.length-n,plots:ct.objects.length-e.length,routes:t.length})),process.exit(0)}var Wi=ur(ct),pe=dr(ct,Wi);pe.LevelBoxGenerator={version:2,settings:ct.settings};var $t=ct.settings.size/10;for(let[r,t]of ct.routes.entries()){let e=pe.Routes[r],n=Zi(t);e.Controls=n.map(i=>{let s=e.Points[0],c=1/0;for(let o of e.Points){let h=Math.hypot(o.X-i.x*$t,o.Y-i.z*$t);h<c&&(c=h,s=o)}return{X:i.x*$t,Y:i.z*$t,Z:t.kind==="river"?0:s.Z}})}for(let r of pe.Sockets){if(r.SocketName!=="Base")continue;let t=ct.objects[r.OwnerIndex];if(!t||t.kind==="station"||Math.abs(t.offset??0)>.001)continue;if(t.kind==="lamp"){r.Size.X=.38*$t*t.w,r.Size.Y=t.h*.225*$t;continue}if(t.kind==="tree"){r.Position.Z=H(Wi.graded,t.x,t.z)*$t-3;continue}if(!["house","shop","tower","station","stop","fuel","konbini"].includes(t.kind))continue;let e=1/0,n=-1/0,i=Math.min(32,Math.max(6,Math.ceil(Math.max(t.w,t.d)/2)));for(let o=0;o<=i;o++)for(let h=0;h<=i;h++){let a=t.w*(o/i-.5),l=t.d*(h/i-.5),u=H(Wi.graded,t.x+a*Math.cos(t.angle)-l*Math.sin(t.angle),t.z+l*Math.cos(t.angle)+a*Math.sin(t.angle))*$t;e=Math.min(e,u),n=Math.max(n,u)}let s=Math.max(e,Math.min(n,H(Wi.graded,t.x,t.z)*$t+32)),c=s+1-r.Position.Z;r.Position.Z=s+1,r.FoundationZ=e-Math.max(18,$t*.4);for(let o of pe.Sockets)o.ObjectId===r.ObjectId&&["Entrance","Roof"].includes(o.SocketName)&&(o.Position.Z+=c)}var mr={tiles:ot(ct).count,lights:pe.Lights.length,plots:ct.objects.filter(r=>gt(r.kind)).length,trees:0,buildings:0,routes:ct.routes.length,triangles:0};for(let r of pe.Sockets)r.SocketName==="WalkConnection"&&(r.Size={X:0,Y:0,Z:0}),r.SocketName==="Base"&&mr[r.Slot==="tree"?"trees":"buildings"]++;for(let r of pe.Surfaces)mr.triangles+=Buffer.from(r.Buffer,"base64").length/48;(0,At.writeFileSync)(Ht+"/Map.levelbox.json",JSON.stringify(ct));(0,At.writeFileSync)(Ht+"/Map.levelbox.ue.json",JSON.stringify(pe));(0,At.writeFileSync)(Ht+"/Preview.png",Go(ct,pe));(0,At.writeFileSync)(Ht+"/Summary.json",JSON.stringify(mr));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
