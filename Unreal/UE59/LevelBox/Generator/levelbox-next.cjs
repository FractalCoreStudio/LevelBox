"use strict";var Fs=(c,t,e)=>()=>{if(e)throw e[0];try{return c&&(t=c(c=0)),t}catch(n){throw e=[n],n}};function gn(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pt[c&255]+pt[c>>8&255]+pt[c>>16&255]+pt[c>>24&255]+"-"+pt[t&255]+pt[t>>8&255]+"-"+pt[t>>16&15|64]+pt[t>>24&255]+"-"+pt[e&63|128]+pt[e>>8&255]+"-"+pt[e>>16&255]+pt[e>>24&255]+pt[n&255]+pt[n>>8&255]+pt[n>>16&255]+pt[n>>24&255]).toLowerCase()}function Y(c,t,e){return Math.max(t,Math.min(e,c))}function ho(c,t){return(c%t+t)%t}function Ci(c,t,e){return(1-e)*c+e*t}function Qe(c,t){switch(t.constructor){case Float32Array:return c;case Uint32Array:return c/4294967295;case Uint16Array:return c/65535;case Uint8Array:return c/255;case Int32Array:return Math.max(c/2147483647,-1);case Int16Array:return Math.max(c/32767,-1);case Int8Array:return Math.max(c/127,-1);default:throw new Error("Invalid component type.")}}function yt(c,t){switch(t.constructor){case Float32Array:return c;case Uint32Array:return Math.round(c*4294967295);case Uint16Array:return Math.round(c*65535);case Uint8Array:return Math.round(c*255);case Int32Array:return Math.round(c*2147483647);case Int16Array:return Math.round(c*32767);case Int8Array:return Math.round(c*127);default:throw new Error("Invalid component type.")}}function Lr(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}function us(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function fs(c){c in lr||(lr[c]=!0,console.warn(c))}function uo(){let c={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Hn&&(i.r=Gt(i.r),i.g=Gt(i.g),i.b=Gt(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Hn&&(i.r=Fe(i.r),i.g=Fe(i.g),i.b=Fe(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ts?as:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),c.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),c.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return c.define({[os]:{primaries:t,whitePoint:n,transfer:as,toXYZ:hr,fromXYZ:ur,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:n,transfer:Hn,toXYZ:hr,fromXYZ:ur,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),c}function Gt(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function Fe(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}function Li(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?Xn.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ui(c,t,e,n,i){for(let s=0,o=c.length-3;s<=o;s+=3){ue.fromArray(c,s);let r=i.x*Math.abs(ue.x)+i.y*Math.abs(ue.y)+i.z*Math.abs(ue.z),a=t.dot(ue),u=e.dot(ue),h=n.dot(ue);if(Math.max(-Math.max(a,u,h),Math.min(a,u,h))>r)return!1}return!0}function Yi(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}function To(c,t,e,n,i,s,o,r){let a;if(t.side===Tr?a=n.intersectTriangle(o,s,i,!0,r):a=n.intersectTriangle(i,s,o,t.side===Gn,r),a===null)return null;On.copy(r),On.applyMatrix4(c.matrixWorld);let u=e.ray.origin.distanceTo(On);return u<e.near||u>e.far?null:{distance:u,point:On.clone(),object:c}}function Bn(c,t,e,n,i,s,o,r,a,u){c.getVertexPosition(r,Dn),c.getVertexPosition(a,Un),c.getVertexPosition(u,Nn);let h=To(c,t,e,n,Dn,Un,Nn,br);if(h){let d=new C;ie.getBarycoord(br,Dn,Un,Nn,d),i&&(h.uv=ie.getInterpolatedAttribute(i,r,a,u,d,new ht)),s&&(h.uv1=ie.getInterpolatedAttribute(s,r,a,u,d,new ht)),o&&(h.normal=ie.getInterpolatedAttribute(o,r,a,u,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let l={a:r,b:a,c:u,normal:new C,materialIndex:0};ie.getNormal(Dn,Un,Nn,l.normal),h.face=l,h.barycoord=d}return h}function Ur(c){let t={};for(let e in c){t[e]={};for(let n in c[e]){let i=c[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function gt(c){let t={};for(let e=0;e<c.length;e++){let n=Ur(c[e]);for(let i in n)t[i]=n[i]}return t}function kn(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function Ao(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}var Gn,Tr,ps,ji,$i,Ki,Qi,ms,gs,xs,ln,_s,ys,vs,Ms,bs,Ss,ts,an,es,ns,Er,Ar,Rr,ws,Cr,Pr,hn,Wn,Vn,is,ss,rs,Ir,Ts,Et,os,as,Hn,de,cs,ls,cn,hs,pe,pt,th,lo,ht,Wt,C,Pi,cr,G,Ii,lr,hr,ur,Tt,Te,Xn,fo,qn,po,Di,me,Oe,Ut,Bt,Ct,Sn,Ee,Ae,Re,Kt,Qt,he,tn,wn,Tn,ue,mo,en,Ni,ge,zt,Fi,En,te,Oi,An,Bi,Yn,dt,Ce,Pt,go,xo,ee,Rn,Mt,fr,dr,xe,Zn,_o,pr,Pe,kt,Cn,nn,yo,vo,mr,gr,xr,_r,Mo,Ie,zi,Xt,It,Vt,ki,Ht,Le,De,yr,Vi,Hi,Gi,Wi,Xi,qi,ie,Dr,ne,Pn,tt,mt,bo,un,Jn,ot,In,So,vt,jn,$n,se,wo,wt,Zi,Ue,bt,sn,lt,_e,vr,fe,Ln,Mr,Dn,Un,Nn,Ji,Fn,br,On,re,fn,Kn,dn,Ne,Sr,zn,wr,Eo,rn,on,Be,pn,ye,Qn,ti,ei,St,oe,ni,ii,si,mn,ae,ri,oi,Nr,ai,Es,Ro,As,Co,Po,Io,Lo,Do,Uo,No,ds,K,eh,Rs=Fs(()=>{Gn=0,Tr=1,ps=2,ji=1,$i=100,Ki=204,Qi=205,ms=0,gs=1,xs=2,ln=3,_s=4,ys=5,vs=6,Ms=7,bs=0,Ss=300,ts=1e3,an=1001,es=1002,ns=1003,Er=1006,Ar=1008,Rr=1009,ws=1015,Cr=1023,Pr=1028,hn=2300,Wn=2301,Vn=2302,is=2400,ss=2401,rs=2402,Ir=0,Ts="",Et="srgb",os="srgb-linear",as="linear",Hn="srgb",de=7680,cs=519,ls=35044,cn=2e3,hs=2001,pe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=Math.PI/180,lo=180/Math.PI;ht=class c{constructor(t=0,e=0){c.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Y(this.x,t.x,e.x),this.y=Y(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Y(this.x,t,e),this.y=Y(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Y(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,r){let a=n[i+0],u=n[i+1],h=n[i+2],d=n[i+3],l=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(r===0){t[e+0]=a,t[e+1]=u,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=l,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(d!==m||a!==l||u!==f||h!==p){let g=1-r,y=a*l+u*f+h*p+d*m,M=y>=0?1:-1,x=1-y*y;if(x>Number.EPSILON){let v=Math.sqrt(x),S=Math.atan2(v,y*M);g=Math.sin(g*S)/v,r=Math.sin(r*S)/v}let _=r*M;if(a=a*g+l*_,u=u*g+f*_,h=h*g+p*_,d=d*g+m*_,g===1-r){let v=1/Math.sqrt(a*a+u*u+h*h+d*d);a*=v,u*=v,h*=v,d*=v}}t[e]=a,t[e+1]=u,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let r=n[i],a=n[i+1],u=n[i+2],h=n[i+3],d=s[o],l=s[o+1],f=s[o+2],p=s[o+3];return t[e]=r*p+h*d+a*f-u*l,t[e+1]=a*p+h*l+u*d-r*f,t[e+2]=u*p+h*f+r*l-a*d,t[e+3]=h*p-r*d-a*l-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,r=Math.cos,a=Math.sin,u=r(n/2),h=r(i/2),d=r(s/2),l=a(n/2),f=a(i/2),p=a(s/2);switch(o){case"XYZ":this._x=l*h*d+u*f*p,this._y=u*f*d-l*h*p,this._z=u*h*p+l*f*d,this._w=u*h*d-l*f*p;break;case"YXZ":this._x=l*h*d+u*f*p,this._y=u*f*d-l*h*p,this._z=u*h*p-l*f*d,this._w=u*h*d+l*f*p;break;case"ZXY":this._x=l*h*d-u*f*p,this._y=u*f*d+l*h*p,this._z=u*h*p+l*f*d,this._w=u*h*d-l*f*p;break;case"ZYX":this._x=l*h*d-u*f*p,this._y=u*f*d+l*h*p,this._z=u*h*p-l*f*d,this._w=u*h*d+l*f*p;break;case"YZX":this._x=l*h*d+u*f*p,this._y=u*f*d+l*h*p,this._z=u*h*p-l*f*d,this._w=u*h*d-l*f*p;break;case"XZY":this._x=l*h*d-u*f*p,this._y=u*f*d-l*h*p,this._z=u*h*p+l*f*d,this._w=u*h*d+l*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],u=e[2],h=e[6],d=e[10],l=n+r+d;if(l>0){let f=.5/Math.sqrt(l+1);this._w=.25/f,this._x=(h-a)*f,this._y=(s-u)*f,this._z=(o-i)*f}else if(n>r&&n>d){let f=2*Math.sqrt(1+n-r-d);this._w=(h-a)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+u)/f}else if(r>d){let f=2*Math.sqrt(1+r-n-d);this._w=(s-u)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+d-n-r);this._w=(o-i)/f,this._x=(s+u)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Y(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,r=e._x,a=e._y,u=e._z,h=e._w;return this._x=n*h+o*r+i*u-s*a,this._y=i*h+o*a+s*r-n*u,this._z=s*h+o*u+n*a-i*r,this._w=o*h-n*r-i*a-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,r=o*t._w+n*t._x+i*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let a=1-r*r;if(a<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let u=Math.sqrt(a),h=Math.atan2(u,r),d=Math.sin((1-e)*h)/u,l=Math.sin(e*h)/u;return this._w=o*d+this._w*l,this._x=n*d+this._x*l,this._y=i*d+this._y*l,this._z=s*d+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class c{constructor(t=0,e=0,n=0){c.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,r=t.z,a=t.w,u=2*(o*i-r*n),h=2*(r*e-s*i),d=2*(s*n-o*e);return this.x=e+a*u+o*d-r*h,this.y=n+a*h+r*u-s*d,this.z=i+a*d+s*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Y(this.x,t.x,e.x),this.y=Y(this.y,t.y,e.y),this.z=Y(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Y(this.x,t,e),this.y=Y(this.y,t,e),this.z=Y(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,r=e.y,a=e.z;return this.x=i*a-s*r,this.y=s*o-n*a,this.z=n*r-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pi.copy(this).projectOnVector(t),this.sub(Pi)}reflect(t){return this.sub(Pi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Y(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pi=new C,cr=new Wt,G=class c{constructor(t,e,n,i,s,o,r,a,u){c.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,r,a,u)}set(t,e,n,i,s,o,r,a,u){let h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=s,h[5]=a,h[6]=n,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],r=n[3],a=n[6],u=n[1],h=n[4],d=n[7],l=n[2],f=n[5],p=n[8],m=i[0],g=i[3],y=i[6],M=i[1],x=i[4],_=i[7],v=i[2],S=i[5],w=i[8];return s[0]=o*m+r*M+a*v,s[3]=o*g+r*x+a*S,s[6]=o*y+r*_+a*w,s[1]=u*m+h*M+d*v,s[4]=u*g+h*x+d*S,s[7]=u*y+h*_+d*w,s[2]=l*m+f*M+p*v,s[5]=l*g+f*x+p*S,s[8]=l*y+f*_+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],r=t[5],a=t[6],u=t[7],h=t[8];return e*o*h-e*r*u-n*s*h+n*r*a+i*s*u-i*o*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],r=t[5],a=t[6],u=t[7],h=t[8],d=h*o-r*u,l=r*a-h*s,f=u*s-o*a,p=e*d+n*l+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=d*m,t[1]=(i*u-h*n)*m,t[2]=(r*n-i*o)*m,t[3]=l*m,t[4]=(h*e-i*a)*m,t[5]=(i*s-r*e)*m,t[6]=f*m,t[7]=(n*a-u*e)*m,t[8]=(o*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,r){let a=Math.cos(s),u=Math.sin(s);return this.set(n*a,n*u,-n*(a*o+u*r)+o+t,-i*u,i*a,-i*(-u*o+a*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Ii.makeScale(t,e)),this}rotate(t){return this.premultiply(Ii.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ii.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ii=new G;lr={};hr=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ur=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt=uo();Xn=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Te===void 0&&(Te=us("canvas")),Te.width=t.width,Te.height=t.height;let i=Te.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Te}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Gt(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gt(e[n]/255)*255):e[n]=Gt(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fo=0,qn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?s.push(Li(i[o].image)):s.push(Li(i[o]))}else s=Li(i);n.url=s}return e||(t.images[this.uuid]=n),n}};po=0,Di=new C,me=class c extends pe{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,n=an,i=an,s=Er,o=Ar,r=Cr,a=Rr,u=c.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=gn(),this.name="",this.source=new qn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=r,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Di).x}get height(){return this.source.getSize(Di).y}get depth(){return this.source.getSize(Di).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ss)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case es:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case es:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};me.DEFAULT_IMAGE=null;me.DEFAULT_MAPPING=Ss;me.DEFAULT_ANISOTROPY=1;Oe=class c{constructor(t=0,e=0,n=0,i=1){c.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=t.elements,u=a[0],h=a[4],d=a[8],l=a[1],f=a[5],p=a[9],m=a[2],g=a[6],y=a[10];if(Math.abs(h-l)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+l)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(u+f+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(u+1)/2,_=(f+1)/2,v=(y+1)/2,S=(h+l)/4,w=(d+m)/4,b=(p+g)/4;return x>_&&x>v?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=S/n,s=w/n):_>v?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=S/i,s=b/i):v<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(v),n=w/s,i=b/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(l-h)*(l-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-m)/M,this.z=(l-h)/M,this.w=Math.acos((u+f+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Y(this.x,t.x,e.x),this.y=Y(this.y,t.y,e.y),this.z=Y(this.z,t.z,e.z),this.w=Y(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Y(this.x,t,e),this.y=Y(this.y,t,e),this.z=Y(this.z,t,e),this.w=Y(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ut=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ct.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ct.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ct.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Ct):Ct.fromBufferAttribute(s,o),Ct.applyMatrix4(t.matrixWorld),this.expandByPoint(Ct);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sn.copy(n.boundingBox)),Sn.applyMatrix4(t.matrixWorld),this.union(Sn)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ct),Ct.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tn),wn.subVectors(this.max,tn),Ee.subVectors(t.a,tn),Ae.subVectors(t.b,tn),Re.subVectors(t.c,tn),Kt.subVectors(Ae,Ee),Qt.subVectors(Re,Ae),he.subVectors(Ee,Re);let e=[0,-Kt.z,Kt.y,0,-Qt.z,Qt.y,0,-he.z,he.y,Kt.z,0,-Kt.x,Qt.z,0,-Qt.x,he.z,0,-he.x,-Kt.y,Kt.x,0,-Qt.y,Qt.x,0,-he.y,he.x,0];return!Ui(e,Ee,Ae,Re,wn)||(e=[1,0,0,0,1,0,0,0,1],!Ui(e,Ee,Ae,Re,wn))?!1:(Tn.crossVectors(Kt,Qt),e=[Tn.x,Tn.y,Tn.z],Ui(e,Ee,Ae,Re,wn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ct).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ct).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bt=[new C,new C,new C,new C,new C,new C,new C,new C],Ct=new C,Sn=new Ut,Ee=new C,Ae=new C,Re=new C,Kt=new C,Qt=new C,he=new C,tn=new C,wn=new C,Tn=new C,ue=new C;mo=new Ut,en=new C,Ni=new C,ge=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mo.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;en.subVectors(t,this.center);let e=en.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(en,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ni.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(en.copy(t.center).add(Ni)),this.expandByPoint(en.copy(t.center).sub(Ni))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zt=new C,Fi=new C,En=new C,te=new C,Oi=new C,An=new C,Bi=new C,Yn=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zt.copy(this.origin).addScaledVector(this.direction,e),zt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fi.copy(t).add(e).multiplyScalar(.5),En.copy(e).sub(t).normalize(),te.copy(this.origin).sub(Fi);let s=t.distanceTo(e)*.5,o=-this.direction.dot(En),r=te.dot(this.direction),a=-te.dot(En),u=te.lengthSq(),h=Math.abs(1-o*o),d,l,f,p;if(h>0)if(d=o*a-r,l=o*r-a,p=s*h,d>=0)if(l>=-p)if(l<=p){let m=1/h;d*=m,l*=m,f=d*(d+o*l+2*r)+l*(o*d+l+2*a)+u}else l=s,d=Math.max(0,-(o*l+r)),f=-d*d+l*(l+2*a)+u;else l=-s,d=Math.max(0,-(o*l+r)),f=-d*d+l*(l+2*a)+u;else l<=-p?(d=Math.max(0,-(-o*s+r)),l=d>0?-s:Math.min(Math.max(-s,-a),s),f=-d*d+l*(l+2*a)+u):l<=p?(d=0,l=Math.min(Math.max(-s,-a),s),f=l*(l+2*a)+u):(d=Math.max(0,-(o*s+r)),l=d>0?s:Math.min(Math.max(-s,-a),s),f=-d*d+l*(l+2*a)+u);else l=o>0?-s:s,d=Math.max(0,-(o*l+r)),f=-d*d+l*(l+2*a)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fi).addScaledVector(En,l),f}intersectSphere(t,e){zt.subVectors(t.center,this.origin);let n=zt.dot(this.direction),i=zt.dot(zt)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),r=n-o,a=n+o;return a<0?null:r<0?this.at(a,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,r,a,u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,l=this.origin;return u>=0?(n=(t.min.x-l.x)*u,i=(t.max.x-l.x)*u):(n=(t.max.x-l.x)*u,i=(t.min.x-l.x)*u),h>=0?(s=(t.min.y-l.y)*h,o=(t.max.y-l.y)*h):(s=(t.max.y-l.y)*h,o=(t.min.y-l.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(r=(t.min.z-l.z)*d,a=(t.max.z-l.z)*d):(r=(t.max.z-l.z)*d,a=(t.min.z-l.z)*d),n>a||r>i)||((r>n||n!==n)&&(n=r),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zt)!==null}intersectTriangle(t,e,n,i,s){Oi.subVectors(e,t),An.subVectors(n,t),Bi.crossVectors(Oi,An);let o=this.direction.dot(Bi),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;te.subVectors(this.origin,t);let a=r*this.direction.dot(An.crossVectors(te,An));if(a<0)return null;let u=r*this.direction.dot(Oi.cross(te));if(u<0||a+u>o)return null;let h=-r*te.dot(Bi);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class c{constructor(t,e,n,i,s,o,r,a,u,h,d,l,f,p,m,g){c.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,r,a,u,h,d,l,f,p,m,g)}set(t,e,n,i,s,o,r,a,u,h,d,l,f,p,m,g){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=i,y[1]=s,y[5]=o,y[9]=r,y[13]=a,y[2]=u,y[6]=h,y[10]=d,y[14]=l,y[3]=f,y[7]=p,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ce.setFromMatrixColumn(t,0).length(),s=1/Ce.setFromMatrixColumn(t,1).length(),o=1/Ce.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),r=Math.sin(n),a=Math.cos(i),u=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let l=o*h,f=o*d,p=r*h,m=r*d;e[0]=a*h,e[4]=-a*d,e[8]=u,e[1]=f+p*u,e[5]=l-m*u,e[9]=-r*a,e[2]=m-l*u,e[6]=p+f*u,e[10]=o*a}else if(t.order==="YXZ"){let l=a*h,f=a*d,p=u*h,m=u*d;e[0]=l+m*r,e[4]=p*r-f,e[8]=o*u,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=f*r-p,e[6]=m+l*r,e[10]=o*a}else if(t.order==="ZXY"){let l=a*h,f=a*d,p=u*h,m=u*d;e[0]=l-m*r,e[4]=-o*d,e[8]=p+f*r,e[1]=f+p*r,e[5]=o*h,e[9]=m-l*r,e[2]=-o*u,e[6]=r,e[10]=o*a}else if(t.order==="ZYX"){let l=o*h,f=o*d,p=r*h,m=r*d;e[0]=a*h,e[4]=p*u-f,e[8]=l*u+m,e[1]=a*d,e[5]=m*u+l,e[9]=f*u-p,e[2]=-u,e[6]=r*a,e[10]=o*a}else if(t.order==="YZX"){let l=o*a,f=o*u,p=r*a,m=r*u;e[0]=a*h,e[4]=m-l*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-u*h,e[6]=f*d+p,e[10]=l-m*d}else if(t.order==="XZY"){let l=o*a,f=o*u,p=r*a,m=r*u;e[0]=a*h,e[4]=-d,e[8]=u*h,e[1]=l*d+m,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=r*h,e[10]=m*d+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(go,t,xo)}lookAt(t,e,n){let i=this.elements;return Mt.subVectors(t,e),Mt.lengthSq()===0&&(Mt.z=1),Mt.normalize(),ee.crossVectors(n,Mt),ee.lengthSq()===0&&(Math.abs(n.z)===1?Mt.x+=1e-4:Mt.z+=1e-4,Mt.normalize(),ee.crossVectors(n,Mt)),ee.normalize(),Rn.crossVectors(Mt,ee),i[0]=ee.x,i[4]=Rn.x,i[8]=Mt.x,i[1]=ee.y,i[5]=Rn.y,i[9]=Mt.y,i[2]=ee.z,i[6]=Rn.z,i[10]=Mt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],r=n[4],a=n[8],u=n[12],h=n[1],d=n[5],l=n[9],f=n[13],p=n[2],m=n[6],g=n[10],y=n[14],M=n[3],x=n[7],_=n[11],v=n[15],S=i[0],w=i[4],b=i[8],A=i[12],T=i[1],E=i[5],R=i[9],P=i[13],I=i[2],D=i[6],N=i[10],B=i[14],O=i[3],X=i[7],H=i[11],Q=i[15];return s[0]=o*S+r*T+a*I+u*O,s[4]=o*w+r*E+a*D+u*X,s[8]=o*b+r*R+a*N+u*H,s[12]=o*A+r*P+a*B+u*Q,s[1]=h*S+d*T+l*I+f*O,s[5]=h*w+d*E+l*D+f*X,s[9]=h*b+d*R+l*N+f*H,s[13]=h*A+d*P+l*B+f*Q,s[2]=p*S+m*T+g*I+y*O,s[6]=p*w+m*E+g*D+y*X,s[10]=p*b+m*R+g*N+y*H,s[14]=p*A+m*P+g*B+y*Q,s[3]=M*S+x*T+_*I+v*O,s[7]=M*w+x*E+_*D+v*X,s[11]=M*b+x*R+_*N+v*H,s[15]=M*A+x*P+_*B+v*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],r=t[5],a=t[9],u=t[13],h=t[2],d=t[6],l=t[10],f=t[14],p=t[3],m=t[7],g=t[11],y=t[15];return p*(+s*a*d-i*u*d-s*r*l+n*u*l+i*r*f-n*a*f)+m*(+e*a*f-e*u*l+s*o*l-i*o*f+i*u*h-s*a*h)+g*(+e*u*d-e*r*f-s*o*d+n*o*f+s*r*h-n*u*h)+y*(-i*r*h-e*a*d+e*r*l+i*o*d-n*o*l+n*a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],r=t[5],a=t[6],u=t[7],h=t[8],d=t[9],l=t[10],f=t[11],p=t[12],m=t[13],g=t[14],y=t[15],M=d*g*u-m*l*u+m*a*f-r*g*f-d*a*y+r*l*y,x=p*l*u-h*g*u-p*a*f+o*g*f+h*a*y-o*l*y,_=h*m*u-p*d*u+p*r*f-o*m*f-h*r*y+o*d*y,v=p*d*a-h*m*a-p*r*l+o*m*l+h*r*g-o*d*g,S=e*M+n*x+i*_+s*v;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=M*w,t[1]=(m*l*s-d*g*s-m*i*f+n*g*f+d*i*y-n*l*y)*w,t[2]=(r*g*s-m*a*s+m*i*u-n*g*u-r*i*y+n*a*y)*w,t[3]=(d*a*s-r*l*s-d*i*u+n*l*u+r*i*f-n*a*f)*w,t[4]=x*w,t[5]=(h*g*s-p*l*s+p*i*f-e*g*f-h*i*y+e*l*y)*w,t[6]=(p*a*s-o*g*s-p*i*u+e*g*u+o*i*y-e*a*y)*w,t[7]=(o*l*s-h*a*s+h*i*u-e*l*u-o*i*f+e*a*f)*w,t[8]=_*w,t[9]=(p*d*s-h*m*s-p*n*f+e*m*f+h*n*y-e*d*y)*w,t[10]=(o*m*s-p*r*s+p*n*u-e*m*u-o*n*y+e*r*y)*w,t[11]=(h*r*s-o*d*s-h*n*u+e*d*u+o*n*f-e*r*f)*w,t[12]=v*w,t[13]=(h*m*i-p*d*i+p*n*l-e*m*l-h*n*g+e*d*g)*w,t[14]=(p*r*i-o*m*i-p*n*a+e*m*a+o*n*g-e*r*g)*w,t[15]=(o*d*i-h*r*i+h*n*a-e*d*a-o*n*l+e*r*l)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,r=t.y,a=t.z,u=s*o,h=s*r;return this.set(u*o+n,u*r-i*a,u*a+i*r,0,u*r+i*a,h*r+n,h*a-i*o,0,u*a-i*r,h*a+i*o,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,r=e._z,a=e._w,u=s+s,h=o+o,d=r+r,l=s*u,f=s*h,p=s*d,m=o*h,g=o*d,y=r*d,M=a*u,x=a*h,_=a*d,v=n.x,S=n.y,w=n.z;return i[0]=(1-(m+y))*v,i[1]=(f+_)*v,i[2]=(p-x)*v,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(l+y))*S,i[6]=(g+M)*S,i[7]=0,i[8]=(p+x)*w,i[9]=(g-M)*w,i[10]=(1-(l+m))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ce.set(i[0],i[1],i[2]).length(),o=Ce.set(i[4],i[5],i[6]).length(),r=Ce.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Pt.copy(this);let u=1/s,h=1/o,d=1/r;return Pt.elements[0]*=u,Pt.elements[1]*=u,Pt.elements[2]*=u,Pt.elements[4]*=h,Pt.elements[5]*=h,Pt.elements[6]*=h,Pt.elements[8]*=d,Pt.elements[9]*=d,Pt.elements[10]*=d,e.setFromRotationMatrix(Pt),n.x=s,n.y=o,n.z=r,this}makePerspective(t,e,n,i,s,o,r=cn,a=!1){let u=this.elements,h=2*s/(e-t),d=2*s/(n-i),l=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(a)p=s/(o-s),m=o*s/(o-s);else if(r===cn)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(r===hs)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return u[0]=h,u[4]=0,u[8]=l,u[12]=0,u[1]=0,u[5]=d,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,s,o,r=cn,a=!1){let u=this.elements,h=2/(e-t),d=2/(n-i),l=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(a)p=1/(o-s),m=o/(o-s);else if(r===cn)p=-2/(o-s),m=-(o+s)/(o-s);else if(r===hs)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return u[0]=h,u[4]=0,u[8]=0,u[12]=l,u[1]=0,u[5]=d,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ce=new C,Pt=new dt,go=new C(0,0,0),xo=new C(1,1,1),ee=new C,Rn=new C,Mt=new C,fr=new dt,dr=new Wt,xe=class c{constructor(t=0,e=0,n=0,i=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],r=i[8],a=i[1],u=i[5],h=i[9],d=i[2],l=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Y(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(l,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Y(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(a,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Y(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Y(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(l,f),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Y(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Y(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,u),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dr.setFromEuler(this),this.setFromQuaternion(dr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xe.DEFAULT_ORDER="XYZ";Zn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_o=0,pr=new C,Pe=new Wt,kt=new dt,Cn=new C,nn=new C,yo=new C,vo=new Wt,mr=new C(1,0,0),gr=new C(0,1,0),xr=new C(0,0,1),_r={type:"added"},Mo={type:"removed"},Ie={type:"childadded",child:null},zi={type:"childremoved",child:null},Xt=class c extends pe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new C,e=new xe,n=new Wt,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new G}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.multiply(Pe),this}rotateOnWorldAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.premultiply(Pe),this}rotateX(t){return this.rotateOnAxis(mr,t)}rotateY(t){return this.rotateOnAxis(gr,t)}rotateZ(t){return this.rotateOnAxis(xr,t)}translateOnAxis(t,e){return pr.copy(t).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mr,t)}translateY(t){return this.translateOnAxis(gr,t)}translateZ(t){return this.translateOnAxis(xr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cn.copy(t):Cn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kt.lookAt(nn,Cn,this.up):kt.lookAt(Cn,nn,this.up),this.quaternion.setFromRotationMatrix(kt),i&&(kt.extractRotation(i.matrixWorld),Pe.setFromRotationMatrix(kt),this.quaternion.premultiply(Pe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_r),Ie.child=t,this.dispatchEvent(Ie),Ie.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mo),zi.child=t,this.dispatchEvent(zi),zi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kt.multiply(t.parent.matrixWorld)),t.applyMatrix4(kt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_r),Ie.child=t,this.dispatchEvent(Ie),Ie.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,t,yo),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,vo,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(r=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(r,a){return r[a.uuid]===void 0&&(r[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let a=r.shapes;if(Array.isArray(a))for(let u=0,h=a.length;u<h;u++){let d=a[u];s(t.shapes,d)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let a=0,u=this.material.length;a<u;a++)r.push(s(t.materials,this.material[a]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let a=this.animations[r];i.animations.push(s(t.animations,a))}}if(e){let r=o(t.geometries),a=o(t.materials),u=o(t.textures),h=o(t.images),d=o(t.shapes),l=o(t.skeletons),f=o(t.animations),p=o(t.nodes);r.length>0&&(n.geometries=r),a.length>0&&(n.materials=a),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),l.length>0&&(n.skeletons=l),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(r){let a=[];for(let u in r){let h=r[u];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Xt.DEFAULT_UP=new C(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;It=new C,Vt=new C,ki=new C,Ht=new C,Le=new C,De=new C,yr=new C,Vi=new C,Hi=new C,Gi=new C,Wi=new Oe,Xi=new Oe,qi=new Oe,ie=class c{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),It.subVectors(t,e),i.cross(It);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){It.subVectors(i,e),Vt.subVectors(n,e),ki.subVectors(t,e);let o=It.dot(It),r=It.dot(Vt),a=It.dot(ki),u=Vt.dot(Vt),h=Vt.dot(ki),d=o*u-r*r;if(d===0)return s.set(0,0,0),null;let l=1/d,f=(u*a-r*h)*l,p=(o*h-r*a)*l;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ht)===null?!1:Ht.x>=0&&Ht.y>=0&&Ht.x+Ht.y<=1}static getInterpolation(t,e,n,i,s,o,r,a){return this.getBarycoord(t,e,n,i,Ht)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Ht.x),a.addScaledVector(o,Ht.y),a.addScaledVector(r,Ht.z),a)}static getInterpolatedAttribute(t,e,n,i,s,o){return Wi.setScalar(0),Xi.setScalar(0),qi.setScalar(0),Wi.fromBufferAttribute(t,e),Xi.fromBufferAttribute(t,n),qi.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wi,s.x),o.addScaledVector(Xi,s.y),o.addScaledVector(qi,s.z),o}static isFrontFacing(t,e,n,i){return It.subVectors(n,e),Vt.subVectors(t,e),It.cross(Vt).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return It.subVectors(this.c,this.b),Vt.subVectors(this.a,this.b),It.cross(Vt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return c.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,r;Le.subVectors(i,n),De.subVectors(s,n),Vi.subVectors(t,n);let a=Le.dot(Vi),u=De.dot(Vi);if(a<=0&&u<=0)return e.copy(n);Hi.subVectors(t,i);let h=Le.dot(Hi),d=De.dot(Hi);if(h>=0&&d<=h)return e.copy(i);let l=a*d-h*u;if(l<=0&&a>=0&&h<=0)return o=a/(a-h),e.copy(n).addScaledVector(Le,o);Gi.subVectors(t,s);let f=Le.dot(Gi),p=De.dot(Gi);if(p>=0&&f<=p)return e.copy(s);let m=f*u-a*p;if(m<=0&&u>=0&&p<=0)return r=u/(u-p),e.copy(n).addScaledVector(De,r);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return yr.subVectors(s,i),r=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(yr,r);let y=1/(g+m+l);return o=m*y,r=l*y,e.copy(n).addScaledVector(Le,o).addScaledVector(De,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ne={h:0,s:0,l:0},Pn={h:0,s:0,l:0};tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Et){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Tt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Tt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Tt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Tt.workingColorSpace){if(t=ho(t,1),e=Y(e,0,1),n=Y(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Yi(o,s,t+1/3),this.g=Yi(o,s,t),this.b=Yi(o,s,t-1/3)}return Tt.colorSpaceToWorking(this,i),this}setStyle(t,e=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Et){let n=Dr[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gt(t.r),this.g=Gt(t.g),this.b=Gt(t.b),this}copyLinearToSRGB(t){return this.r=Fe(t.r),this.g=Fe(t.g),this.b=Fe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Et){return Tt.workingToColorSpace(mt.copy(this),t),Math.round(Y(mt.r*255,0,255))*65536+Math.round(Y(mt.g*255,0,255))*256+Math.round(Y(mt.b*255,0,255))}getHexString(t=Et){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Tt.workingColorSpace){Tt.workingToColorSpace(mt.copy(this),e);let n=mt.r,i=mt.g,s=mt.b,o=Math.max(n,i,s),r=Math.min(n,i,s),a,u,h=(r+o)/2;if(r===o)a=0,u=0;else{let d=o-r;switch(u=h<=.5?d/(o+r):d/(2-o-r),o){case n:a=(i-s)/d+(i<s?6:0);break;case i:a=(s-n)/d+2;break;case s:a=(n-i)/d+4;break}a/=6}return t.h=a,t.s=u,t.l=h,t}getRGB(t,e=Tt.workingColorSpace){return Tt.workingToColorSpace(mt.copy(this),e),t.r=mt.r,t.g=mt.g,t.b=mt.b,t}getStyle(t=Et){Tt.workingToColorSpace(mt.copy(this),t);let e=mt.r,n=mt.g,i=mt.b;return t!==Et?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ne),this.setHSL(ne.h+t,ne.s+e,ne.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ne),t.getHSL(Pn);let n=Ci(ne.h,Pn.h,e),i=Ci(ne.s,Pn.s,e),s=Ci(ne.l,Pn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mt=new tt;tt.NAMES=Dr;bo=0,un=class extends pe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=ji,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ki,this.blendDst=Qi,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=de,this.stencilZFail=de,this.stencilZPass=de,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ki&&(n.blendSrc=this.blendSrc),this.blendDst!==Qi&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ln&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==de&&(n.stencilFail=this.stencilFail),this.stencilZFail!==de&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==de&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let r in s){let a=s[r];delete a.metadata,o.push(a)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jn=class extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xe,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ot=new C,In=new ht,So=0,vt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:So++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ls,this.updateRanges=[],this.gpuType=ws,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXY(e,In.x,In.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.applyMatrix3(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.applyMatrix4(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.applyNormalMatrix(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.transformDirection(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qe(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qe(e,this.array)),e}setX(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qe(e,this.array)),e}setY(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qe(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qe(e,this.array)),e}setW(t,e){return this.normalized&&(e=yt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yt(e,this.array),n=yt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=yt(e,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=yt(e,this.array),n=yt(n,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ls&&(t.usage=this.usage),t}},jn=class extends vt{constructor(t,e,n){super(new Uint16Array(t),e,n)}},$n=class extends vt{constructor(t,e,n){super(new Uint32Array(t),e,n)}},se=class extends vt{constructor(t,e,n){super(new Float32Array(t),e,n)}},wo=0,wt=new dt,Zi=new Xt,Ue=new C,bt=new Ut,sn=new Ut,lt=new C,_e=class c extends pe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lr(t)?$n:jn)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new G().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wt.makeRotationFromQuaternion(t),this.applyMatrix4(wt),this}rotateX(t){return wt.makeRotationX(t),this.applyMatrix4(wt),this}rotateY(t){return wt.makeRotationY(t),this.applyMatrix4(wt),this}rotateZ(t){return wt.makeRotationZ(t),this.applyMatrix4(wt),this}translate(t,e,n){return wt.makeTranslation(t,e,n),this.applyMatrix4(wt),this}scale(t,e,n){return wt.makeScale(t,e,n),this.applyMatrix4(wt),this}lookAt(t){return Zi.lookAt(t),Zi.updateMatrix(),this.applyMatrix4(Zi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ue).negate(),this.translate(Ue.x,Ue.y,Ue.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ut);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];bt.setFromBufferAttribute(s),this.morphTargetsRelative?(lt.addVectors(this.boundingBox.min,bt.min),this.boundingBox.expandByPoint(lt),lt.addVectors(this.boundingBox.max,bt.max),this.boundingBox.expandByPoint(lt)):(this.boundingBox.expandByPoint(bt.min),this.boundingBox.expandByPoint(bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(bt.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let r=e[s];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(lt.addVectors(bt.min,sn.min),bt.expandByPoint(lt),lt.addVectors(bt.max,sn.max),bt.expandByPoint(lt)):(bt.expandByPoint(sn.min),bt.expandByPoint(sn.max))}bt.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)lt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(lt));if(e)for(let s=0,o=e.length;s<o;s++){let r=e[s],a=this.morphTargetsRelative;for(let u=0,h=r.count;u<h;u++)lt.fromBufferAttribute(r,u),a&&(Ue.fromBufferAttribute(t,u),lt.add(Ue)),i=Math.max(i,n.distanceToSquared(lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),r=[],a=[];for(let b=0;b<n.count;b++)r[b]=new C,a[b]=new C;let u=new C,h=new C,d=new C,l=new ht,f=new ht,p=new ht,m=new C,g=new C;function y(b,A,T){u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,T),l.fromBufferAttribute(s,b),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,T),h.sub(u),d.sub(u),f.sub(l),p.sub(l);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(E),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),r[b].add(m),r[A].add(m),r[T].add(m),a[b].add(g),a[A].add(g),a[T].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,A=M.length;b<A;++b){let T=M[b],E=T.start,R=T.count;for(let P=E,I=E+R;P<I;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let x=new C,_=new C,v=new C,S=new C;function w(b){v.fromBufferAttribute(i,b),S.copy(v);let A=r[b];x.copy(A),x.sub(v.multiplyScalar(v.dot(A))).normalize(),_.crossVectors(S,A);let E=_.dot(a[b])<0?-1:1;o.setXYZW(b,x.x,x.y,x.z,E)}for(let b=0,A=M.length;b<A;++b){let T=M[b],E=T.start,R=T.count;for(let P=E,I=E+R;P<I;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let i=new C,s=new C,o=new C,r=new C,a=new C,u=new C,h=new C,d=new C;if(t)for(let l=0,f=t.count;l<f;l+=3){let p=t.getX(l+0),m=t.getX(l+1),g=t.getX(l+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),r.fromBufferAttribute(n,p),a.fromBufferAttribute(n,m),u.fromBufferAttribute(n,g),r.add(h),a.add(h),u.add(h),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let l=0,f=e.count;l<f;l+=3)i.fromBufferAttribute(e,l+0),s.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(l+0,h.x,h.y,h.z),n.setXYZ(l+1,h.x,h.y,h.z),n.setXYZ(l+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)lt.fromBufferAttribute(t,e),lt.normalize(),t.setXYZ(e,lt.x,lt.y,lt.z)}toNonIndexed(){function t(r,a){let u=r.array,h=r.itemSize,d=r.normalized,l=new u.constructor(a.length*h),f=0,p=0;for(let m=0,g=a.length;m<g;m++){r.isInterleavedBufferAttribute?f=a[m]*r.data.stride+r.offset:f=a[m]*h;for(let y=0;y<h;y++)l[p++]=u[f++]}return new vt(l,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,n=this.index.array,i=this.attributes;for(let r in i){let a=i[r],u=t(a,n);e.setAttribute(r,u)}let s=this.morphAttributes;for(let r in s){let a=[],u=s[r];for(let h=0,d=u.length;h<d;h++){let l=u[h],f=t(l,n);a.push(f)}e.morphAttributes[r]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,a=o.length;r<a;r++){let u=o[r];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let u in a)a[u]!==void 0&&(t[u]=a[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let u=n[a];t.data.attributes[a]=u.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let u=this.morphAttributes[a],h=[];for(let d=0,l=u.length;d<l;d++){let f=u[d];h.push(f.toJSON(t.data))}h.length>0&&(i[a]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let h=i[u];this.setAttribute(u,h.clone(e))}let s=t.morphAttributes;for(let u in s){let h=[],d=s[u];for(let l=0,f=d.length;l<f;l++)h.push(d[l].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=new dt,fe=new Yn,Ln=new ge,Mr=new C,Dn=new C,Un=new C,Nn=new C,Ji=new C,Fn=new C,br=new C,On=new C,re=class extends Xt{constructor(t=new _e,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let r=this.morphTargetInfluences;if(s&&r){Fn.set(0,0,0);for(let a=0,u=s.length;a<u;a++){let h=r[a],d=s[a];h!==0&&(Ji.fromBufferAttribute(d,t),o?Fn.addScaledVector(Ji,h):Fn.addScaledVector(Ji.sub(e),h))}e.add(Fn)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ln.copy(n.boundingSphere),Ln.applyMatrix4(s),fe.copy(t.ray).recast(t.near),!(Ln.containsPoint(fe.origin)===!1&&(fe.intersectSphere(Ln,Mr)===null||fe.origin.distanceToSquared(Mr)>(t.far-t.near)**2))&&(vr.copy(s).invert(),fe.copy(t.ray).applyMatrix4(vr),!(n.boundingBox!==null&&fe.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fe)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,r=s.index,a=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,l=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,m=l.length;p<m;p++){let g=l[p],y=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(r.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,v=x;_<v;_+=3){let S=r.getX(_),w=r.getX(_+1),b=r.getX(_+2);i=Bn(this,y,t,n,u,h,d,S,w,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(r.count,f.start+f.count);for(let g=p,y=m;g<y;g+=3){let M=r.getX(g),x=r.getX(g+1),_=r.getX(g+2);i=Bn(this,o,t,n,u,h,d,M,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,m=l.length;p<m;p++){let g=l[p],y=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,v=x;_<v;_+=3){let S=_,w=_+1,b=_+2;i=Bn(this,y,t,n,u,h,d,S,w,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,y=m;g<y;g+=3){let M=g,x=g+1,_=g+2;i=Bn(this,o,t,n,u,h,d,M,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};fn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kn=class extends me{constructor(t=null,e=1,n=1,i,s,o,r,a,u=ns,h=ns,d,l){super(null,o,r,a,u,h,i,s,d,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dn=class extends vt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ne=new dt,Sr=new dt,zn=[],wr=new Ut,Eo=new dt,rn=new re,on=new ge,Be=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Eo)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ut),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ne),wr.copy(t.boundingBox).applyMatrix4(Ne),this.boundingBox.union(wr)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ge),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ne),on.copy(t.boundingSphere).applyMatrix4(Ne),this.boundingSphere.union(on)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[o+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(rn.geometry=this.geometry,rn.material=this.material,rn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),on.copy(this.boundingSphere),on.applyMatrix4(n),t.ray.intersectsSphere(on)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ne),Sr.multiplyMatrices(n,Ne),rn.matrixWorld=Sr,rn.raycast(t,zn);for(let o=0,r=zn.length;o<r;o++){let a=zn[o];a.instanceId=s,a.object=this,e.push(a)}zn.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(i*this.count),i,this.count,Pr,ws));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let r=this.geometry.morphTargetsRelative?1:1-o,a=i*t;s[a]=r,s.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pn=class extends un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ir,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xe,this.combine=bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};ye=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let r=e[1];t<r&&(n=2,s=r);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let r=n+o>>>1;t<e[r]?o=r:n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qn=class extends ye{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:is,endingEnd:is}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,r=i[s],a=i[o];if(r===void 0)switch(this.getSettings_().endingStart){case ss:s=t,r=2*e-n;break;case rs:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ss:o=t,a=2*n-e;break;case rs:o=1,a=n+i[1]-i[0];break;default:o=t-1,a=e}let u=(n-e)*.5,h=this.valueSize;this._weightPrev=u/(e-r),this._weightNext=u/(a-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,a=t*r,u=a-r,h=this._offsetPrev,d=this._offsetNext,l=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,y=-l*g+2*l*m-l*p,M=(1+l)*g+(-1.5-2*l)*m+(-.5+l)*p+1,x=(-1-f)*g+(1.5+f)*m+.5*p,_=f*g-f*m;for(let v=0;v!==r;++v)s[v]=y*o[h+v]+M*o[u+v]+x*o[a+v]+_*o[d+v];return s}},ti=class extends ye{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,a=t*r,u=a-r,h=(n-e)/(i-e),d=1-h;for(let l=0;l!==r;++l)s[l]=o[u+l]*d+o[a+l]*h;return s}},ei=class extends ye{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},St=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kn(e,this.TimeBufferType),this.values=kn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kn(t.times,Array),values:kn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ei(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ti(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qn(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hn:e=this.InterpolantFactoryMethodDiscrete;break;case Wn:e=this.InterpolantFactoryMethodLinear;break;case Vn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hn;case this.InterpolantFactoryMethodLinear:return Wn;case this.InterpolantFactoryMethodSmooth:return Vn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let r=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*r,o*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let r=0;r!==s;r++){let a=n[r];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,a),t=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,a,o),t=!1;break}o=a}if(i!==void 0&&Ao(i))for(let r=0,a=i.length;r!==a;++r){let u=i[r];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vn,s=t.length-1,o=1;for(let r=1;r<s;++r){let a=!1,u=t[r],h=t[r+1];if(u!==h&&(r!==1||u!==t[0]))if(i)a=!0;else{let d=r*n,l=d-n,f=d+n;for(let p=0;p!==n;++p){let m=e[d+p];if(m!==e[l+p]||m!==e[f+p]){a=!0;break}}}if(a){if(r!==o){t[o]=t[r];let d=r*n,l=o*n;for(let f=0;f!==n;++f)e[l+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let r=s*n,a=o*n,u=0;u!==n;++u)e[a+u]=e[r+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};St.prototype.ValueTypeName="";St.prototype.TimeBufferType=Float32Array;St.prototype.ValueBufferType=Float32Array;St.prototype.DefaultInterpolation=Wn;oe=class extends St{constructor(t,e,n){super(t,e,n)}};oe.prototype.ValueTypeName="bool";oe.prototype.ValueBufferType=Array;oe.prototype.DefaultInterpolation=hn;oe.prototype.InterpolantFactoryMethodLinear=void 0;oe.prototype.InterpolantFactoryMethodSmooth=void 0;ni=class extends St{constructor(t,e,n,i){super(t,e,n,i)}};ni.prototype.ValueTypeName="color";ii=class extends St{constructor(t,e,n,i){super(t,e,n,i)}};ii.prototype.ValueTypeName="number";si=class extends ye{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,a=(n-e)/(i-e),u=t*r;for(let h=u+r;u!==h;u+=4)Wt.slerpFlat(s,0,o,u-r,o,u,a);return s}},mn=class extends St{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new si(this.times,this.values,this.getValueSize(),t)}};mn.prototype.ValueTypeName="quaternion";mn.prototype.InterpolantFactoryMethodSmooth=void 0;ae=class extends St{constructor(t,e,n){super(t,e,n)}};ae.prototype.ValueTypeName="string";ae.prototype.ValueBufferType=Array;ae.prototype.DefaultInterpolation=hn;ae.prototype.InterpolantFactoryMethodLinear=void 0;ae.prototype.InterpolantFactoryMethodSmooth=void 0;ri=class extends St{constructor(t,e,n,i){super(t,e,n,i)}};ri.prototype.ValueTypeName="vector";oi=class{constructor(t,e,n){let i=this,s=!1,o=0,r=0,a,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){r++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,r),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,r),o===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){let d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,l=u.length;d<l;d+=2){let f=u[d],p=u[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nr=new oi,ai=class{constructor(t){this.manager=t!==void 0?t:Nr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";Es="\\[\\]\\.:\\/",Ro=new RegExp("["+Es+"]","g"),As="[^"+Es+"]",Co="[^"+Es.replace("\\.","")+"]",Po=/((?:WC+[\/:])*)/.source.replace("WC",As),Io=/(WCOD+)?/.source.replace("WCOD",Co),Lo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",As),Do=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",As),Uo=new RegExp("^"+Po+Io+Lo+Do+"$"),No=["material","materials","bones","map"],ds=class{constructor(t,e,n){let i=n||K.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},K=class c{constructor(t,e,n){this.path=e,this.parsedPath=n||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,n):new c(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ro,"")}static parseTrackName(t){let e=Uo.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);No.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let r=s[o];if(r.name===e||r.uuid===e)return r;let a=n(r.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[i];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};K.Composite=ds;K.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};K.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};K.prototype.GetterByBindingType=[K.prototype._getValue_direct,K.prototype._getValue_array,K.prototype._getValue_arrayElement,K.prototype._getValue_toArray];K.prototype.SetterByBindingTypeAndVersioning=[[K.prototype._setValue_direct,K.prototype._setValue_direct_setNeedsUpdate,K.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[K.prototype._setValue_array,K.prototype._setValue_array_setNeedsUpdate,K.prototype._setValue_array_setMatrixWorldNeedsUpdate],[K.prototype._setValue_arrayElement,K.prototype._setValue_arrayElement_setNeedsUpdate,K.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[K.prototype._setValue_fromArray,K.prototype._setValue_fromArray_setNeedsUpdate,K.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];eh=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var Fo,Oo,Bo,zo,ko,Vo,Ho,Go,Wo,Xo,qo,Yo,Zo,Jo,jo,$o,Ko,Qo,ta,ea,na,ia,sa,ra,oa,aa,ca,la,ha,ua,fa,da,pa,ma,ga,xa,_a,ya,va,Ma,ba,Sa,wa,Ta,Ea,Aa,Ra,Ca,Pa,Ia,La,Da,Ua,Na,Fa,Oa,Ba,za,ka,Va,Ha,Ga,Wa,Xa,qa,Ya,Za,Ja,ja,$a,Ka,Qa,tc,ec,nc,ic,sc,rc,oc,ac,cc,lc,hc,uc,fc,dc,pc,mc,gc,xc,_c,yc,vc,Mc,bc,Sc,wc,Tc,Ec,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Uc,Nc,Fc,Oc,Bc,zc,kc,Vc,Hc,Gc,Wc,Xc,qc,Yc,Zc,Jc,jc,$c,Kc,Qc,tl,el,nl,il,sl,rl,ol,al,cl,ll,hl,ul,fl,dl,pl,q,U,Fr,ve,ze,cg,lg,hg,ug,fg,Or=Fs(()=>{Rs();Rs();Fo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oo=`#ifdef USE_ALPHAHASH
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
#endif`,Bo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ko=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ho=`#ifdef USE_AOMAP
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
#endif`,Go=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wo=`#ifdef USE_BATCHING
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
#endif`,Xo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jo=`#ifdef USE_IRIDESCENCE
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
#endif`,jo=`#ifdef USE_BUMPMAP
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
#endif`,$o=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ta=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ea=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,na=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ia=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sa=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ra=`#define PI 3.141592653589793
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
} // validated`,oa=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,aa=`vec3 transformedNormal = objectNormal;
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
#endif`,ca=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,la=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ha=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ua=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fa="gl_FragColor = linearToOutputTexel( gl_FragColor );",da=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pa=`#ifdef USE_ENVMAP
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
#endif`,ma=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ga=`#ifdef USE_ENVMAP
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
#endif`,xa=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_a=`#ifdef USE_ENVMAP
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
#endif`,ya=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,va=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ma=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ba=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sa=`#ifdef USE_GRADIENTMAP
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
}`,wa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ta=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ea=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Aa=`uniform bool receiveShadow;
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
#endif`,Ra=`#ifdef USE_ENVMAP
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
#endif`,Ca=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ia=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,La=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Da=`PhysicalMaterial material;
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
#endif`,Ua=`struct PhysicalMaterial {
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
}`,Na=`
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
#endif`,Fa=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ba=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,za=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ka=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Va=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ha=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ga=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xa=`#if defined( USE_POINTS_UV )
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
#endif`,qa=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ya=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Za=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ja=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ja=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$a=`#ifdef USE_MORPHTARGETS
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
#endif`,Ka=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qa=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ic=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sc=`#ifdef USE_NORMALMAP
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
#endif`,rc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ac=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_c=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vc=`float getShadowMask() {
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
}`,Mc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bc=`#ifdef USE_SKINNING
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
#endif`,Sc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wc=`#ifdef USE_SKINNING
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
#endif`,Tc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ec=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ac=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cc=`#ifdef USE_TRANSMISSION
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
#endif`,Pc=`#ifdef USE_TRANSMISSION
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
#endif`,Ic=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fc=`uniform sampler2D t2D;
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
}`,Oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vc=`#include <common>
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
}`,Hc=`#if DEPTH_PACKING == 3200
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
}`,Gc=`#define DISTANCE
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
}`,Wc=`#define DISTANCE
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
}`,Xc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yc=`uniform float scale;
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
}`,Zc=`uniform vec3 diffuse;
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
}`,Jc=`#include <common>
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
}`,jc=`uniform vec3 diffuse;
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
}`,$c=`#define LAMBERT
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
}`,Kc=`#define LAMBERT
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
}`,Qc=`#define MATCAP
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
}`,tl=`#define MATCAP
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
}`,el=`#define NORMAL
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
}`,nl=`#define NORMAL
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
}`,il=`#define PHONG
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
}`,sl=`#define PHONG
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
}`,rl=`#define STANDARD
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
}`,ol=`#define STANDARD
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
}`,al=`#define TOON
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
}`,cl=`#define TOON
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
}`,ll=`uniform float size;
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
}`,hl=`uniform vec3 diffuse;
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
}`,ul=`#include <common>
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
}`,fl=`uniform vec3 color;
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
}`,dl=`uniform float rotation;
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
}`,pl=`uniform vec3 diffuse;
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
}`,q={alphahash_fragment:Fo,alphahash_pars_fragment:Oo,alphamap_fragment:Bo,alphamap_pars_fragment:zo,alphatest_fragment:ko,alphatest_pars_fragment:Vo,aomap_fragment:Ho,aomap_pars_fragment:Go,batching_pars_vertex:Wo,batching_vertex:Xo,begin_vertex:qo,beginnormal_vertex:Yo,bsdfs:Zo,iridescence_fragment:Jo,bumpmap_pars_fragment:jo,clipping_planes_fragment:$o,clipping_planes_pars_fragment:Ko,clipping_planes_pars_vertex:Qo,clipping_planes_vertex:ta,color_fragment:ea,color_pars_fragment:na,color_pars_vertex:ia,color_vertex:sa,common:ra,cube_uv_reflection_fragment:oa,defaultnormal_vertex:aa,displacementmap_pars_vertex:ca,displacementmap_vertex:la,emissivemap_fragment:ha,emissivemap_pars_fragment:ua,colorspace_fragment:fa,colorspace_pars_fragment:da,envmap_fragment:pa,envmap_common_pars_fragment:ma,envmap_pars_fragment:ga,envmap_pars_vertex:xa,envmap_physical_pars_fragment:Ra,envmap_vertex:_a,fog_vertex:ya,fog_pars_vertex:va,fog_fragment:Ma,fog_pars_fragment:ba,gradientmap_pars_fragment:Sa,lightmap_pars_fragment:wa,lights_lambert_fragment:Ta,lights_lambert_pars_fragment:Ea,lights_pars_begin:Aa,lights_toon_fragment:Ca,lights_toon_pars_fragment:Pa,lights_phong_fragment:Ia,lights_phong_pars_fragment:La,lights_physical_fragment:Da,lights_physical_pars_fragment:Ua,lights_fragment_begin:Na,lights_fragment_maps:Fa,lights_fragment_end:Oa,logdepthbuf_fragment:Ba,logdepthbuf_pars_fragment:za,logdepthbuf_pars_vertex:ka,logdepthbuf_vertex:Va,map_fragment:Ha,map_pars_fragment:Ga,map_particle_fragment:Wa,map_particle_pars_fragment:Xa,metalnessmap_fragment:qa,metalnessmap_pars_fragment:Ya,morphinstance_vertex:Za,morphcolor_vertex:Ja,morphnormal_vertex:ja,morphtarget_pars_vertex:$a,morphtarget_vertex:Ka,normal_fragment_begin:Qa,normal_fragment_maps:tc,normal_pars_fragment:ec,normal_pars_vertex:nc,normal_vertex:ic,normalmap_pars_fragment:sc,clearcoat_normal_fragment_begin:rc,clearcoat_normal_fragment_maps:oc,clearcoat_pars_fragment:ac,iridescence_pars_fragment:cc,opaque_fragment:lc,packing:hc,premultiplied_alpha_fragment:uc,project_vertex:fc,dithering_fragment:dc,dithering_pars_fragment:pc,roughnessmap_fragment:mc,roughnessmap_pars_fragment:gc,shadowmap_pars_fragment:xc,shadowmap_pars_vertex:_c,shadowmap_vertex:yc,shadowmask_pars_fragment:vc,skinbase_vertex:Mc,skinning_pars_vertex:bc,skinning_vertex:Sc,skinnormal_vertex:wc,specularmap_fragment:Tc,specularmap_pars_fragment:Ec,tonemapping_fragment:Ac,tonemapping_pars_fragment:Rc,transmission_fragment:Cc,transmission_pars_fragment:Pc,uv_pars_fragment:Ic,uv_pars_vertex:Lc,uv_vertex:Dc,worldpos_vertex:Uc,background_vert:Nc,background_frag:Fc,backgroundCube_vert:Oc,backgroundCube_frag:Bc,cube_vert:zc,cube_frag:kc,depth_vert:Vc,depth_frag:Hc,distanceRGBA_vert:Gc,distanceRGBA_frag:Wc,equirect_vert:Xc,equirect_frag:qc,linedashed_vert:Yc,linedashed_frag:Zc,meshbasic_vert:Jc,meshbasic_frag:jc,meshlambert_vert:$c,meshlambert_frag:Kc,meshmatcap_vert:Qc,meshmatcap_frag:tl,meshnormal_vert:el,meshnormal_frag:nl,meshphong_vert:il,meshphong_frag:sl,meshphysical_vert:rl,meshphysical_frag:ol,meshtoon_vert:al,meshtoon_frag:cl,points_vert:ll,points_frag:hl,shadow_vert:ul,shadow_frag:fl,sprite_vert:dl,sprite_frag:pl},U={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Fr={basic:{uniforms:gt([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:gt([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new tt(0)}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:gt([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:gt([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:gt([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new tt(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:gt([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:gt([U.points,U.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:gt([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:gt([U.common,U.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:gt([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:gt([U.sprite,U.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distanceRGBA:{uniforms:gt([U.common,U.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distanceRGBA_vert,fragmentShader:q.distanceRGBA_frag},shadow:{uniforms:gt([U.lights,U.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Fr.physical={uniforms:gt([Fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};ve=(1+Math.sqrt(5))/2,ze=1/ve,cg=[new C(-ve,ze,0),new C(ve,ze,0),new C(-ze,0,ve),new C(ze,0,ve),new C(0,ve,-ze),new C(0,ve,ze),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],lg=new Float32Array(16),hg=new Float32Array(9),ug=new Float32Array(4),fg={[ms]:gs,[xs]:vs,[_s]:Ms,[ln]:ys,[gs]:ms,[vs]:xs,[Ms]:_s,[ys]:ln}});function qe(c,t=0){let e=c*.51+t,n=c*.25,i=[[-e,-.28]];for(let s=0;s<=12;s++){let o=Math.PI*s/12;i.push([-e*Math.cos(o),n+(c*.4+t)*Math.sin(o)])}return i.push([e,-.28]),i}var Ot=(c,t)=>Math.max(0,z(c,t.x,t.z))+1;function Os(c){let t=[];for(let e of c.routes){if(e.kind!=="tunnel")continue;let n=e.points[0],i=e.points.at(-1),s=e.points.reduce((a,u,h)=>h?a+V(u,e.points[h-1]):0,0);if(!s)continue;let o=(Ot(c,i)-Ot(c,n))/s,r=Ot(c,n);for(let a=1;a<e.points.length;a++){let u=e.points[a-1],h=e.points[a],d=V(u,h);if(!d)continue;let l=(h.x-u.x)/d,f=(h.z-u.z)/d,p=([v,,S])=>(v-u.x)*l+(S-u.z)*f,m=([v,,S])=>(S-u.z)*l-(v-u.x)*f,g=r,y=v=>v[1]-g-o*p(v);r+=d*o;let M=[p,v=>d-p(v),v=>y(v)+.14],x=qe(e.w);for(let v=1;v<x.length;v++){let[S,w]=x[v-1],[b,A]=x[v];M.push(T=>(b-S)*(w-y(T))+(A-w)*(m(T)-S))}let _=.52*e.w;t.push({planes:M,minX:Math.min(u.x,h.x)-_,maxX:Math.max(u.x,h.x)+_,minZ:Math.min(u.z,h.z)-_,maxZ:Math.max(u.z,h.z)+_})}}return t}function Zr(c,t){if(t.some(n=>c.every(i=>n(i.p)<0)))return[c];let e=[];for(let n of t){let i=[],s=[];for(let o=0;o<c.length;o++){let r=c[o],a=c[(o+1)%c.length],u=n(r.p),h=n(a.p);if(u<=0&&i.push(r),u>=0&&s.push(r),u*h<0){let d=u/(u-h),l={p:r.p.map((f,p)=>L(f,a.p[p],d)),c:r.c.clone().lerp(a.c,d)};i.push(l),s.push(l)}}if(i.length>=3&&e.push(i),s.length<3)break;c=s}return e}function Bs(c,t,e,n,i,s,o,r){let a=Math.min(t[0],e[0],n[0]),u=Math.max(t[0],e[0],n[0]),h=Math.min(t[2],e[2],n[2]),d=Math.max(t[2],e[2],n[2]),l;for(let f of c)u<f.minX||a>f.maxX||d<f.minZ||h>f.maxZ||(l??=[[{p:t,c:i},{p:e,c:s},{p:n,c:o}]],l=l.flatMap(p=>Zr(p,f.planes)));if(!l)return!1;for(let f of l)for(let p=2;p<f.length;p++){let[m,g,y]=[f[0],f[p-1],f[p]];Math.abs((g.p[0]-m.p[0])*(y.p[2]-m.p[2])-(g.p[2]-m.p[2])*(y.p[0]-m.p[0]))>1e-8&&r(m,g,y)}return!0}function xi(c,t,e){let n=c.length-1;return c.map((i,s)=>{if(s===0||s===n)return t[s];let o=0,r=0,a=(h,d,l)=>{let f=l*Math.max(0,1-((d-i.length)/e)**2)**3;r+=f,o+=h*f};for(let h=s;h>=0&&i.length-c[h].length<e;h--)u(h);for(let h=s+1;h<=n&&c[h].length-i.length<e;h++)u(h);function u(h){let d=(c[Math.min(n,h+1)].length-c[Math.max(0,h-1)].length)/2;a(t[h],c[h].length,d),i.length<e&&a(2*t[0]-t[h],-c[h].length,d),c[n].length-i.length<e&&a(2*t[n]-t[h],2*c[n].length-c[h].length,d)}return r?o/r:t[s]})}var Ye=c=>{let t=F(c);return t*t*(3-2*t)},_i=c=>c.kind==="rail"?.093:.185;function zs(c,t,e){if(c.length<2)return;let n=c.length-1,i=c[n].length,s=_i(t),o=c.map(l=>Math.max(3.2,l.ground+1)),r=l=>L(t.startHeight??0,t.endHeight??0,l/i)/e;if(t.base==="bridge"){for(let l of c)l.y=L(o[0],o[n],l.length/i)+r(l.length),l.bridge=!0;return}for(let l=1;l<n;l++){if(c[l].ground>=2)continue;let f=l-1;for(;l<n&&c[l].ground<2;)l++;for(let p=f+1;p<l;p++)o[p]=L(o[f],o[l],(c[p].length-c[f].length)/(c[l].length-c[f].length))}let a=t.kind==="rail"?54:32,u=xi(c,o,a),h=u.slice();for(let l of[1,-1])for(let f=l===1?1:n-1;f>=0&&f<=n;f+=l){let p=Math.abs(c[f].length-c[f-l].length)*s;u[f]=Math.max(u[f],u[f-l]-p),h[f]=Math.min(h[f],h[f-l]+p)}let d=xi(c,u.map((l,f)=>Math.max(3.2,L(h[f],l,.32))),a);c.forEach((l,f)=>{l.y=d[f]+r(l.length)}),ks(c,t)}function ks(c,t){if(t.base==="bridge"||t.base==="solid"||t.base==="slope")return;let e=-1;for(let n of c)n.bridge=!1;for(let n=0;n<c.length;n++){let i=c[n];if(i.ground>0&&i.y-i.ground<6)continue;let s=n,o=!1;for(;s>0&&c[s-1].y-c[s-1].ground>2.7;)s--;for(;n<c.length&&(c[n].ground<=0||c[n].y-c[n].ground>2.7);)c[n].ground<=0&&(o=!0),n++;if(!(!o&&c[n-1].length-c[s].length<18)){e>=0&&c[s].length-c[e].length<15&&(s=e);for(let r=s;r<n;r++)c[r].bridge=!0;e=n-1}}}function Vs(c,t){let e=new Map;for(let n of t){let i=0,s=0;for(let{route:o,at:r}of n.links){let a=c.get(o),u=n.radius+3;e.has(o)||e.set(o,[]),e.get(o).push({node:n,at:r,run:u});let h=o.base==="bridge"?8:o.kind==="rail"?2:1;for(let d of a)Math.abs(d.length-r)<u&&(i+=d.y*h,s+=h)}s&&(n.y=i/s)}for(let n of e.values())n.sort((i,s)=>i.at-s.at);for(let n=0;n<64;n++){let i=0;for(let[s,o]of e)for(let r=1;r<o.length;r++){let a=o[r-1],u=o[r],h=Math.max(0,u.at-a.at-a.run-u.run)*_i(s)*.64,d=u.node.y-a.node.y,l=(d-F(d,-h,h))/2;i=Math.max(i,Math.abs(l)),a.node.y+=l,u.node.y-=l}if(i<1e-5)break}for(let[n,i]of e){let s=c.get(n),o=s.map(h=>h.y),r=n.kind==="rail"?82:51,a=0;for(let[h,d]of s.entries()){for(;a<i.length&&i[a].at<d.length;)a++;let l=i[a-1],f=i[a],p=l?d.length-l.at-l.run:1/0,m=f?f.at-d.length-f.run:1/0;if(p<=0||m<=0){d.y=p<m?l.node.y:f.node.y;continue}let g=(y,M)=>Ye(M/Math.max(r,Math.abs(o[h]-y.node.y)*1.6/_i(n)));if(l&&f){let y=L(l.node.y,f.node.y,Ye(p/(p+m)));d.y=L(y,o[h],g(l,p)*g(f,m))}else{let y=l??f,M=l?s.at(-1).length-l.at-l.run:f.at-f.run,x=Math.min(p,m),_=l?n.endHeight:n.startHeight;d.y=L(y.node.y,o[h],_?Math.max(g(y,x),Ye(x/M)):g(y,x))}}let u=xi(s,s.map(h=>h.y),n.kind==="rail"?29:23);s.forEach((h,d)=>{h.y=u[d]}),ks(s,n)}}function Hs(c,t){let e={...c,heights:c.heights.slice()},n=new Float64Array(c.heights.length).fill(1/0),{min:i,nx:s}=J(c),o=h=>F(Math.round((h-i)/k),0,s),r=h=>F(Math.round((h+500)/k),0,st);for(let[h,d]of t){if(h.kind!=="road"&&h.kind!=="rail")continue;let l=Z(h,-1)+.7,f=Z(h,1)+.7,p=Math.max(l,f)+k*1.56;for(let m=1;m<d.length;m++){let g=d[m-1],y=d[m],M=y.x-g.x,x=y.z-g.z,_=Math.hypot(M,x);if(_)for(let v=r(g.z-p);v<=r(g.z+p);v++)for(let S=o(g.x-p);S<=o(g.x+p);S++){let w=v*(s+1)+S,b=c.heights[w];if(b<=0)continue;let A=S*k+i-g.x,T=v*k-500-g.z,E=(A*M+T*x)/_;if(E<-k*1.55||E>_+k*1.55)continue;let R=(T*M-A*x)/_,P=Math.max(0,Math.abs(R)-(R<0?l:f)),I=Math.hypot(P,E-F(E,0,_));if(I>k*1.55)continue;let D=L(g.y,y.y,F(E/_)),N=Ye((I-k*1.27)/(k*.28)),B=L(D-.92,b,N);if(B>=n[w])continue;n[w]=B;let X=g.bridge||y.bridge||h.base==="bridge"?Math.min(b,B):F(b,L(D-1.35,b,N),B);e.heights[w]=X}}}for(let[h,d]of t)if(h.kind==="road"||h.kind==="rail")for(let l of d){let f=Z(h,1)+.8,p=-Z(h,-1)-.8,m=Math.ceil((f-p)/2);for(let g=0;g<=m;g++){let y=L(p,f,g/m),M=F(Math.floor((l.x-y*Math.sin(l.angle)-i)/k),0,s-1),x=F(Math.floor((l.z+y*Math.cos(l.angle)+500)/k),0,st-1);for(let _ of[0,1,s+1,s+2]){let v=x*(s+1)+M+_;e.heights[v]=Math.min(e.heights[v],l.y-.45)}}}let a=e.heights.slice(),u=new Float64Array(a.length).fill(1/0);for(let h of c.objects){if(!["house","tower","shop","konbini","fuel","station","stop"].includes(h.kind)||Math.abs(h.offset??0)>.001)continue;let d=Math.hypot(h.w,h.d)*.5+3*k,l=Math.cos(h.angle),f=Math.sin(h.angle),p=[],m=[];for(let y=r(h.z-d);y<=r(h.z+d);y++)for(let M=o(h.x-d);M<=o(h.x+d);M++){let x=M*k+i-h.x,_=y*k-500-h.z,v=y*(s+1)+M,S=Math.abs(l*x+f*_)-h.w/2,w=Math.abs(l*_-f*x)-h.d/2,b=Math.hypot(Math.max(0,S),Math.max(0,w))+Math.min(0,Math.max(S,w));b>k*2.35||e.heights[v]<=0||(b<=k*.8&&m.push(e.heights[v]),p.push({id:v,d:b}))}if(!m.length)continue;m.sort((y,M)=>y-M);let g=m[Math.floor((m.length-1)*.36)];for(let{id:y,d:M}of p){if(M>=u[y])continue;u[y]=M;let x=e.heights[y],_=Ye((M-k*1.12)/(k*1.23)),v=L(g,x,_);a[y]=Number.isFinite(n[y])?Math.min(x,v):v}}return e.heights=a,e}function Ze(c,t){let e=t.kind==="road"||t.kind==="rail",n=Jt(t.points,e?2.45:3.8),i=c.settings.size/1e3,s=[];for(let a=0;a<n.length;a++){let u=n[a],h=n[Math.max(0,a-1)],d=n[Math.min(a+1,n.length-1)],l=V(h,u)||1,f=V(u,d)||1,p=Math.atan2((d.z-u.z)/f+(u.z-h.z)/l,(d.x-u.x)/f+(u.x-h.x)/l),m=z(c,u.x,u.z),g=Math.max(m+1,5);s.push({...u,ground:m,angle:p,y:g,length:a?s[a-1].length+V(h,u):0})}let o=s[0],r=s.at(-1);for(let a of s){let u=a.length/(r.length||1);t.kind==="tunnel"?a.y=L(Ot(c,o),Ot(c,r),u):t.kind==="pier"&&(a.y=Math.max(o.ground+1,a.ground+.7,4))}if(e){let a=Math.max(Z(t,-1),Z(t,1))+.8,u=s.map((h,d)=>{let l=d,f=d,p=Math.min(a*.55,9);for(;l>0&&h.length-s[l].length<p;)l--;for(;f<s.length-1&&s[f].length-h.length<p;)f++;return Math.atan2(s[f].z-s[l].z,s[f].x-s[l].x)});for(let h=1;h<u.length;h++){let d=u[h]-u[h-1];u[h]=u[h-1]+Math.atan2(Math.sin(d),Math.cos(d))}for(let h=0;h<8;h++)for(let d=1;d<u.length;d++){let l=(s[d].length-s[d-1].length)*.9/a,f=u[d]-u[d-1],p=(f-Math.max(-l,Math.min(l,f)))/2;u[d]-=p,u[d-1]+=p}s.forEach((h,d)=>h.angle=u[d]),zs(s,t,i)}return s}function ft(c,t){let e=0,n=c.length-1;for(;e+1<n;){let r=e+n>>1;c[r].length<t?e=r:n=r}let i=c[e],s=c[n],o=(t-i.length)/(s.length-i.length||1);return{x:L(i.x,s.x,o),z:L(i.z,s.z,o),y:L(i.y,s.y,o),ground:L(i.ground,s.ground,o),length:t,angle:i.angle+o*Math.atan2(Math.sin(s.angle-i.angle),Math.cos(s.angle-i.angle)),bridge:o<.5?i.bridge:s.bridge}}function rt(c,t){return{...c,x:c.x-Math.sin(c.angle)*t,z:c.z+Math.cos(c.angle)*t}}var yi=(c,t)=>c.kind==="pier"||c.base==="bridge"||!!t.bridge&&(!c.base||c.base==="auto");function Gs(c,t){let e=new Map,n=new Map,i=[],s=(r,a)=>r.x*a.z-r.z*a.x,o=(r,a)=>({x:r.x-a.x,z:r.z-a.z});for(let[r,a]of c)if(!(r.kind!=="rail"&&r.kind!=="road"))for(let u=1;u<a.length;u++){let h=a[u-1],d=a[u],l={a:h,b:d,route:r},f=o(d,h),p=new Set;for(let m=Math.floor((Math.min(h.x,d.x)-.01)/16);m<=Math.floor((Math.max(h.x,d.x)+.01)/16);m++)for(let g=Math.floor((Math.min(h.z,d.z)-.01)/16);g<=Math.floor((Math.max(h.z,d.z)+.01)/16);g++){let y=m+g*128,M=n.get(y)??[];for(let x of M){if(x.route===r||p.has(x))continue;p.add(x);let _=o(x.b,x.a),v=o(x.a,h),S=s(f,_),w,b;if(Math.abs(S)<1e-7){if(r.kind!==x.route.kind)continue;w=h===a[0]?0:d===a.at(-1)?1:-1;let O=c.get(x.route);if(b=x.a===O[0]?0:x.b===O.at(-1)?1:-1,w<0||b<0||V(w?d:h,b?x.b:x.a)>.001||(f.x*_.x+f.z*_.z)*(w===b?1:-1)>=0)continue}else w=s(v,_)/S,b=s(v,f)/S;if(w<-1e-5||w>1.00001||b<-1e-5||b>1.00001)continue;let A=L(h.y,d.y,w),T=L(x.a.y,x.b.y,b),E=[{route:r,at:L(h.length,d.length,w)},{route:x.route,at:L(x.a.length,x.b.length,b)}],R=(O,X)=>L(O.startHeight??0,O.endHeight??0,X/(c.get(O).at(-1).length||1)),P=Math.abs(R(r,E[0].at)-R(x.route,E[1].at))>1.8;if(Math.abs(A-T)*t>1.8&&(P||r.base==="bridge"||x.route.base==="bridge")){if(Math.abs(S)<1e-7)continue;let O=E[A>T?0:1],X=E[A>T?1:0].route,H=Math.abs(S)/(V(h,d)*V(x.a,x.b)),Q=Math.sqrt(Math.max(0,1-H*H)),W=(Math.max(Z(X,-1),Z(X,1))+2.5+.33*O.route.w*Q)/H,j=e.get(O.route)??[],$=j.find(nt=>Math.abs(nt.at-O.at)<.01);$?$.radius=Math.max($.radius,W):j.push({at:O.at,radius:W}),e.set(O.route,j);continue}let I={x:L(h.x,d.x,w),z:L(h.z,d.z,w)},D=Math.max(A,T),N=i.find(O=>V(O,I)<.65&&Math.abs(O.y-D)*t<1.8);if(N){for(let O of E)N.links.some(X=>X.route===O.route)||N.links.push(O);continue}let B=Math.max(...E.flatMap(({route:O})=>[Z(O,-1),Z(O,1)]))+3.5;i.push({...I,y:D,radius:B,links:E,angle:Math.atan2(_.z,_.x),kind:"junction"})}M.push(l),n.set(y,M)}}for(let r of i){let a=r.links.filter(h=>h.route.kind==="rail").length,u=r.links.reduce((h,d)=>h+(Math.min(d.at,c.get(d.route).at(-1).length-d.at)<.5?1:2),0);if(u===2&&a!==1&&(r.continuation=!0),!a&&r.links.length===2&&!r.continuation){let h=r.links.map(f=>ft(c.get(f.route),f.at).angle),d=Math.acos(Math.min(1,Math.abs(Math.cos(h[0]-h[1]))))*.5,l=r.radius-3.5;r.radius=Math.max(r.radius,Math.min(r.radius*2.35,l/Math.tan(d)+3.5))}r.kind=a&&a<r.links.length?"crossing":a?u<4?"switch":"railcross":u>=4?"junction":r.links.some(h=>h.route.branch)?"exit":"fork"}Vs(c,i);for(let r of i)for(let{route:a,at:u}of r.links){let h=c.get(a);for(let d of[u-r.radius,u+r.radius]){if(d<=0||d>=h.at(-1).length)continue;let l=h.findIndex(f=>f.length>=d);l>0&&Math.min(h[l].length-d,d-h[l-1].length)>.001&&h.splice(l,0,ft(h,d))}}return{junctions:i,clearances:e}}function xn(c,t,e){let n=[],i=(c.parkAngle??45)*Math.PI/180,s=3.1/Math.sin(i);for(let o of[-1,1])if(Zt(c,o))for(let r=5;r<t.at(-1).length-5;r+=s){if(e.some(d=>d.links.some(l=>l.route===c&&Math.abs(l.at-r)<d.radius+5)))continue;let a=ft(t,r),u=rt(a,o*(c.w/2+3.75)),h=rt(ft(t,r+s/2),o*(c.w/2+3.75));h.angle+=o*i,n.push({...u,divider:h,angle:u.angle+o*i})}return n}var Je=c=>c.kind==="road"||c.kind==="rail",$t=c=>["shop","house","tower","konbini","fuel","station","parking","stop","plaza"].includes(c.kind);function Jr(c){return{region:c,traffic:["jp","gb"].includes(c)?"left":"right",limit:c==="jp"?40:c==="gb"?48:c==="us"?56:50,w:c==="jp"?10:c==="us"?18:c==="gb"?12:14,lanes:2,forwardLanes:1,left:"foot",right:"foot",parking:"none",parkAngle:45,line:c==="us"?"double":c==="jp"?"solid":"dash",arrows:!0,crosswalk:!0,lamps:!1}}var Mi=()=>Math.random().toString(36).slice(2,12);function Ws(c){for(let t of c.routes)t.id??="r"+Mi();for(let t of c.objects)t.id??="o"+Mi(),$t(t)&&(t.role??=t.kind==="shop"||t.kind==="konbini"?"shop":t.kind==="house"||t.kind==="tower"?"home":"service")}function Xs(c,t=2.2){if(c.length<=2)return c.map(({x:i,z:s})=>({x:i,z:s}));let e=new Set([0,c.length-1]),n=[[0,c.length-1]];for(;n.length;){let[i,s]=n.pop(),o=t,r=0,a={kind:"road",points:[c[i],c[s]],w:1};for(let u=i+1;u<s;u++){let h=_t(c[u],a).d;h>o&&(o=h,r=u)}r&&(e.add(r),n.push([i,r],[r,s]))}return c.filter((i,s)=>e.has(s)).map(({x:i,z:s})=>({x:i,z:s}))}function Si(c){return c.knots??Xs(c.points)}function _n(c,t,e,n=!0){let i=c[t],s=e==="incoming"?-1:1,o=c[t+s]??i,r=n?c[t-s]??i:i,a=V(i,o)/Math.max(.001,3*V(r,o)),u=i[e]??{x:(o.x-r.x)*a,z:(o.z-r.z)*a};return{x:i.x+u.x,z:i.z+u.z}}function jr(c,t,e,n=!0){let i=c[t],s=c[t+1],o=_n(c,t,"outgoing",n),r=_n(c,t+1,"incoming",n),a=1-e,u=h=>F(i[h]*a**3+3*o[h]*e*a*a+3*r[h]*e*e*a+s[h]*e**3,h==="x"?Math.min(-500,i.x,s.x):-500,h==="x"?Math.max(500,i.x,s.x):500);return{x:u("x"),z:u("z")}}function ce(c){let t=c.knots,e=[{x:t[0].x,z:t[0].z}];c.kind==="river"&&(e[0].width=t[0].width??c.w);for(let n=0;n<t.length-1;n++){let i=t[n],s=t[n+1],o=V(i,s)+V(i,_n(t,n,"outgoing",c.smooth))+V(s,_n(t,n+1,"incoming",c.smooth)),r=i.outgoing||s.incoming||c.smooth!==!1&&(t.length>2||c.kind==="river")?F(Math.ceil(o/7),6,128):1;for(let a=1;a<=r;a++){let u=jr(t,n,a/r,c.smooth);if(c.kind==="river"){let h=a/r;u.width=L(i.width??c.w,s.width??c.w,c.smooth===!1?h:h*h*(3-2*h))}V(e.at(-1),u)>.003&&e.push(u)}}c.points=e}function $r(c,t,e,n=!1){c.knots=n?Xs(t):t.map(({x:i,z:s})=>({x:i,z:s})),c.smooth=e,ce(c)}function jt(c,t,e){let n=t.points.at(e),i=t.points.at(e===0?1:-2);if(!n||!i)return!1;let s=Math.atan2(n.z-i.z,n.x-i.x),o=e===0?-1:1,r=z(c,n.x,n.z);if(r<2)return!1;for(let a of[-1,1]){let u=a*(Z(t,o*a)+1),h=z(c,n.x-u*Math.sin(s),n.z+u*Math.cos(s));if(h<.7||Math.abs(r-h)>Math.max(4,Math.abs(u)*.48))return!1}return!0}function Kr(c,t){if(t.points.length<2)return!1;if(!jt(c,t,0)||!jt(c,t,-1)){let e=Jt(t.points,3),n=0,i=e.length-1,s=(o,r)=>jt(c,{...t,points:[e[o],e[r]]},0);for(;n<i&&!s(n,n+1);)n++;for(;i>n&&!jt(c,{...t,points:[e[i-1],e[i]]},-1);)i--;if(i<=n||V(e[n],e[i])<4)return!1;t.points=e.slice(n,i+1),delete t.knots}return!0}function qs(c){return c.points.reduce((t,e,n)=>n?t+V(e,c.points[n-1]):0,0)}function bi(c,t){let e=0,n=0,i=1/0;for(let s=1;s<c.points.length;s++){let o=c.points[s-1],r=c.points[s],a=_t(t,{...c,points:[o,r]});a.d<i&&(n=e+V(o,a.point),i=a.d),e+=V(o,r)}return n/(e||1)}function Ys(c,t){let e=t*qs(c);for(let n=1;n<c.points.length;n++){let i=c.points[n-1],s=c.points[n],o=V(i,s);if(e<=o||n===c.points.length-1)return{x:i.x+(s.x-i.x)*e/(o||1),z:i.z+(s.z-i.z)*e/(o||1),angle:Math.atan2(s.z-i.z,s.x-i.x)};e-=o}throw Error("Strecke ist zu kurz")}function Qr(c,t,e,n=10){if(!Je(t))return;let i=(s,o,r)=>{let a={x:r.x,z:r.z};s.points[o===0?0:s.points.length-1]=a,s.knots&&(Object.assign(s.knots.at(o),a),ce(s))};for(let s of[0,-1]){let o=t.points.at(s),r=n,a;for(let u of c.routes){if(t===u||t.kind!==u.kind)continue;let h=_t(o,u);h.d<r&&(!e||_t(o,e).d>.01||h.d<.01)&&(r=h.d,a=h.point)}a&&r>1e-4&&i(t,s,a)}if(!(!e||t.points.length<2)){for(let s of c.routes)if(!(t===s||t.kind!==s.kind))for(let o of[0,-1]){let r=s.points.at(o);_t(r,e).d<.02&&_t(r,t).d>.02&&i(s,o,Ys(t,bi(e,r)))}}}function to(c){let t=st+1,e=new Set;c.heights.forEach((n,i)=>{if(n>0||e.has(i))return;let s=[i];e.add(i);let o=!1;for(let r of s){(r%t===0||r%t===st||r<t||r>=st*t)&&(o=!0);for(let a of[r-1,r+1,r-t,r+t])!e.has(a)&&c.heights[a]<=0&&(e.add(a),s.push(a))}if(!o&&s.length<165&&s.some(r=>c.routes.some(a=>vn(a,{x:r%t*k-500,z:Math.floor(r/t)*k-500})<k)))for(let r of s)c.heights[r]=2.5})}function Zs(c){c.routes.forEach((t,e)=>{t.id="r"+c.settings.seed+"a"+e}),to(c),c.routes=c.routes.filter(t=>{if(!Je(t))return!0;if(t.kind==="road"&&(t.left="foot",t.right="foot"),!Kr(c,t))return!1;let e=t.points;$r(t,e,!0,!0),(!jt(c,t,0)||!jt(c,t,-1))&&(t.points=e,delete t.knots);let{w:n,left:i,right:s,parking:o,...r}=Jr(c.settings.country??"de");return Object.assign(t,r,{frontage:"mixed",architecture:c.settings.styleSet}),qs(t)>16});for(let t of c.routes){if(!Je(t))continue;let e=structuredClone(t);Qr(c,t,void 0,18),(!jt(c,t,0)||!jt(c,t,-1))&&Object.assign(t,e)}}function je(c,t,e=0){let n=Math.cos(c.angle),i=Math.sin(c.angle),s=t.x-c.x,o=t.z-c.z;return Math.abs(s*n+o*i)<c.w/2+e&&Math.abs(o*n-s*i)<c.d/2+e}function Js(c,t,e){if(!Je(t)&&t.kind!=="tunnel")return!1;let n=Math.cos(c.angle),i=Math.sin(c.angle),s=r=>(r.x-c.x)*n+(r.z-c.z)*i,o=r=>(r.z-c.z)*n-(r.x-c.x)*i;for(let r=1;r<t.points.length;r++){let a=t.points[r-1],u=t.points[r],h=u.x-a.x,d=u.z-a.z,l=(c.z-a.z)*h-(c.x-a.x)*d<0?-1:1,f=Z(t,l)+(c.source?1.7:.65),p=s(a),m=o(a),g=s(u)-p,y=o(u)-m,M=c.w/2+f,x=c.d/2+f;if(!(Math.abs(p+g/2)>M+Math.abs(g)/2||Math.abs(m+y/2)>x+Math.abs(y)/2)&&!(Math.abs(p*y-m*g)>M*Math.abs(y)+x*Math.abs(g))){if(e&&t.kind==="tunnel"&&t.points.length===2){let _=(v,S)=>{let w=F(((v-a.x)*h+(S-a.z)*d)/(h*h+d*d||1));return z(e,v,S)>L(Ot(e,a),Ot(e,u),w)+.65*t.w+1};if(_(c.x,c.z)&&[-1,1].every(v=>[-1,1].every(S=>_(c.x+(v*c.w*n-S*c.d*i)/2,c.z+(v*c.w*i+S*c.d*n)/2))))continue}return!0}}return!1}function vi(c,t){let e=!!t.attached&&(t.offset??0)>1;if(t.x<J(c).min||t.x>J(c).max||Math.abs(t.z)>500||!e&&z(c,t.x,t.z)<1)return!1;for(let n of[-1,1])for(let i of[-1,1]){let s=t.x+(n*t.w*Math.cos(t.angle)-i*t.d*Math.sin(t.angle))/2,o=t.z+(i*t.d*Math.cos(t.angle)+n*t.w*Math.sin(t.angle))/2;if(Math.max(Math.abs(s),Math.abs(o))>501||!e&&z(c,s,o)<.4)return!1}return!c.routes.some(n=>Js(t,n,c))}function yn(c,t){let e=new Map(t?.routes.map(r=>[r.id,r])),n=new Set(c.routes.filter(r=>{let a=e.get(r.id);return a&&(JSON.stringify(r.points)!==JSON.stringify(a.points)||Z(a,-1)!==Z(r,-1)||Z(a,1)!==Z(r,1)||r.base!==a.base||r.startHeight!==a.startHeight||r.endHeight!==a.endHeight)})),i=[],s=new Set,o=0;for(let r of[...c.objects].sort((a,u)=>+!!a.source-+!!u.source)){if(!$t(r))continue;let a=r.source??r.attached,u=a?c.routes.find(f=>f.id===a):void 0,h=u?e.get(u.id):void 0,d={...r};if(u&&h&&n.has(u)){let f=_t(r,h),p=(r.z-f.point.z)*Math.cos(f.angle)-(r.x-f.point.x)*Math.sin(f.angle)>0?1:-1,m=bi(h,r),g=Ys(u,m),y=p*(Z(u,p)+r.d/2+(r.attached?1.5:4));Object.assign(r,{x:g.x-y*Math.sin(g.angle),z:g.z+y*Math.cos(g.angle),angle:g.angle+(p>0?Math.PI:0)})}if(u&&r.attached&&(r.kind==="station"||r.kind==="stop")){let f=Ze(c,u);r.offset=ft(f,bi(u,r)*f.at(-1).length).y-z(c,r.x,r.z)-.65}let l=()=>vi(c,r)&&!i.some(f=>V(r,f)<(Math.max(r.w,r.d)+Math.max(f.w,f.d))*.49);if(!vi(c,r)||r.source&&!l()){let f=!1;for(let p=1;p<=10&&!f;p++)for(let m=0;m<16;m++){let g=m*Math.PI/8,y={...r,x:r.x+p*6*Math.cos(g),z:r.z+p*6*Math.sin(g)};if(!(!vi(c,y)||i.some(M=>V(y,M)<(Math.max(y.w,y.d)+Math.max(M.w,M.d))*.55))){Object.assign(r,y),f=!0;break}}if(!f){if(!r.source||r.label||c.quests?.some(p=>p.steps.includes(r.id))||c.people?.some(p=>p.home===r.id||p.goal===r.id))return-1;s.add(r);continue}}V(r,d)>.05&&o++,i.push(r)}return c.objects=c.objects.filter(r=>!s.has(r)&&(r.kind!=="tree"||wi(c,r,r.w)&&!i.some(a=>je(a,r,r.w*.22))&&!c.routes.some(a=>Je(a)&&vn(a,r)<r.w*.24||a.kind==="tunnel"&&Js(r,a,c)))),o}var we=12,$e=180;function js(c){if(!["coast","valley"].includes(c.land)||c.water<8)return;let t=c.seed===Ke.seed?0:Dt(c.seed)()*6.28,e=Math.round(F(53+(c.water-35)*.95,we,100)),n={id:"river"+c.seed,kind:"river",w:e,depth:13,bank:26,smooth:!0,knots:[],points:[]};for(let i=-500;i<=(c.land==="coast"?400:500);i+=50){let s=20+Math.sin(i/89+t)*75+Math.sin(i/44+.5*t)*18;s+=27*Lt(s,i,121,c.seed);let o=c.land==="coast"?F((i-140)/222):0,r=Math.round(F(e+12*Lt(s,i,96,c.seed)+110*o*o*(3-2*o),we,$e));n.knots.push({x:s,z:i,width:r})}return no(n,14)||ce(n),n}function eo(c,t,e,n){let i=c.points[t-1],s=c.points[t],o=s.x-i.x,r=s.z-i.z,a=F(((e-i.x)*o+(n-i.z)*r)/(o*o+r*r||1));return{radius:L(i.width??c.w,s.width??c.w,a)*.5,d:Math.hypot(e-i.x-a*o,n-i.z-a*r)}}function Mn(c){let t=c.routes.filter(i=>i.kind==="river");if(!t.length){c.ground&&(c.heights=c.ground,delete c.ground);return}let e=c.ground??=c.heights.slice(),n=c.heights=e.slice();for(let i of t)Ti(c,i,(s,o,r)=>{let a=e[s],u=i.bank??18,h=i.depth??12,d=i.shore==="sand"?i.beach??12:0,l=F((o-d)/u),f=Math.min(a,.35+Math.max(0,o)*.09),p=o<=0?-h*(1-((o+r)/r)**2):d>0?L(f,a,l*l*(3-2*l)):i.shore==="rock"?a*Math.sqrt(l):a*l*(2-l),m=p;if(o>0&&i.shore&&i.shore!=="natural"){let{nx:g,min:y}=J(c),M=y+s%(g+1)*k,x=Math.floor(s/(g+1))*k-500,_=F(o/u),v=1;for(let S of c.routes)if(S.kind==="road"||S.kind==="rail")for(let w of[S.points[0],S.points.at(-1)])v=Math.min(v,F((Math.hypot(w.x-M,w.z-x)-S.w-28)/15));m=L(a*_*(2-_),p,v)}m<n[s]&&(n[s]=Math.round(m*100)/100)})}function Ti(c,t,e){let{min:n,nx:i}=J(c),s=(t.bank??18)+(t.shore==="sand"?t.beach??12:0);for(let o=1;o<t.points.length;o++){let r=t.points[o-1],a=t.points[o],u=Math.max(r.width??t.w,a.width??t.w)*.5+s,h=(g,y)=>Math.max(0,Math.ceil((Math.min(g,y)-u+500)/k)),d=(g,y)=>Math.min(st,Math.floor((Math.max(g,y)+u+500)/k)),l=Math.max(0,Math.ceil((Math.min(r.x,a.x)-u-n)/k)),f=Math.min(i,Math.floor((Math.max(r.x,a.x)+u-n)/k)),p=h(r.z,a.z),m=d(r.z,a.z);for(let g=p;g<=m;g++)for(let y=l;y<=f;y++){let M=g*(i+1)+y,{d:x,radius:_}=eo(t,o,y*k+n,g*k-500);x<_+s&&e(M,x-_,_)}}}function no(c,t=12){let e=c.knots;if(e.length<3)return 0;let n=new Set([0,e.length-1]),i=[[0,e.length-1]];for(;i.length;){let[s,o]=i.pop(),r=e[s],a=e[o],u=a.x-r.x,h=a.z-r.z,d=t,l=-1;for(let f=s+1;f<o;f++){let p=e[f],m=F(((p.x-r.x)*u+(p.z-r.z)*h)/(u*u+h*h||1)),g=Math.hypot(p.x-r.x-m*u,p.z-r.z-m*h),y=Math.abs((p.width??c.w)-L(r.width??c.w,a.width??c.w,m))/2,M=g+y;M>d&&(d=M,l=f)}l>0&&(n.add(l),i.push([s,l],[l,o]))}if(n.size===e.length)return 0;c.knots=e.filter((s,o)=>n.has(o));for(let s=0;s<e.length;s++)n.has(s)&&(n.has(s-1)||delete e[s].incoming,n.has(s+1)||delete e[s].outgoing);return ce(c),e.length-n.size}var Ei={de:"Deutschland",jp:"Japan",gb:"Gro\xDFbritannien",us:"USA",fr:"Frankreich"},Ai={modern:"Modern",alpine:"Alpin",japan:"Japan",med:"Mediterran",brick:"Backstein"},Ks={decor:"Kulisse",home:"Bewohnbar",npc:"NPC-Geb\xE4ude",shop:"Gesch\xE4ft",quest:"Questort",service:"Infrastruktur"},Qs={surface:"Fahrbahn",stripe:"Fahrstreifen",sign:"Pfeile & Zeichen",crosswalk:"Zebrastreifen",walk:"Gehweg"},st=180,k=1e3/st,tr={auto:"Automatisch",bridge:"Br\xFCcke",solid:"Fundament",slope:"B\xF6schung"},er={none:"Keine",left:"Links",right:"Rechts",both:"Beidseitig"},Ri={none:"Keine",foot:"Gehweg",bike:"Radweg",both:"Rad + Gehweg"},nr={auto:"Automatisch",manual:"Treppe",off:"Stufenlos"},ir=15,io=c=>c==="both"?6:c==="foot"||c==="bike"?3:0,Zt=(c,t)=>c.parking==="both"||c.parking===(t<0?"left":"right"),so=(c,t)=>c.w/2+io(t<0?c.left:c.right),Z=(c,t)=>so(c,t)+(Zt(c,t)?6.5:0),sr={auto:"Automatisch",front:"Vorne",right:"Rechts",back:"Hinten",left:"Links"},Ke={land:"coast",seed:28471,size:1e3,relief:65,water:35,density:55,maxSlope:32,town:!0,country:"de",styleSet:"modern"};var F=(c,t=0,e=1)=>Math.max(t,Math.min(c,e)),L=(c,t,e)=>c+(t-c)*e,V=(c,t)=>Math.hypot(c.x-t.x,c.z-t.z);function Dt(c){return()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296)}function bn(c,t,e){let n=Math.imul(c,1836311903)^Math.imul(t,2971215073)^Math.imul(e,1234567);return n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/2147483648-1}function le(c){let t=F(c);return t*t*(3-2*t)}function Lt(c,t,e,n){c/=e,t/=e;let i=Math.floor(c),s=Math.floor(t),o=le(c-i),r=le(t-s);return L(L(bn(i,s,n),bn(i+1,s,n),o),L(bn(i,s+1,n),bn(i+1,s+1,n),o),r)}function J(c){let t=c.tiles?.left??0,e=c.tiles?.right??0;return{min:-500-t*1e3,max:500+e*1e3,nx:st*(1+t+e),count:1+t+e,center:(e-t)*500}}function z(c,t,e){let{min:n,nx:i}=J(c),s=F((t-n)/k,0,i-1e-5),o=F((e+500)/k,0,st-1e-5),r=Math.floor(s),a=Math.floor(o),u=a*(i+1)+r,h=s-r,d=o-a,l=c.heights;return h+d<=1?l[u]+(l[u+1]-l[u])*h+(l[u+i+1]-l[u])*d:l[u+i+2]+(l[u+i+1]-l[u+i+2])*(1-h)+(l[u+1]-l[u+i+2])*(1-d)}function ro(c,t=!1){let{seed:e,land:n}=c,i=Dt(e),s=e===Ke.seed?0:i()*6.28,o=[],r=(u,h,d,l)=>o.push([u+(i()-.5)*95,h+(i()-.5)*85,d,l*(.86+.25*i())]);if(n==="coast")r(-388,-318,306,150),r(-220,-398,271,211),r(-90,-330,185,118),r(283,-419,275,138),r(452,-277,188,78),r(-487,34,201,57),r(-356,339,139,32);else if(n==="valley")for(let u=0;u<5;u++)for(let h of[-1,1])r(h*(383+i()*80),u*223-441,250+i()*100,94+i()*105);else if(n==="mountains")for(let u=0;u<17;u++){let h=u/17*Math.PI*2;r(Math.cos(h)*431,Math.sin(h)*429,207+i()*155,123+i()*166)}let a=[];for(let u=0;u<=st;u++)for(let h=0;h<=st;h++){let d=h*k-500,l=u*k-500,f=_=>Lt(d,l,_,e),p=f(26)*.55+f(13)*.3+f(7)*.15,m=f(145)*.55+f(65)*.32+p*.32,g=0;for(let[_,v,S,w]of o){let b=F(1-Math.hypot(d-_,l-v)/S);g=Math.max(g,b**1.45*w)}let y=g*(1+.53*m+.11*p)+le(g/48)*(17*f(62)+6*p),x=12+m*10+5*f(234)+p*1.1+(y+5*m)*c.relief/65;if(n==="flat")x=12;else if(n==="mountains"){let _=Math.hypot((d-100)*1.12,l+133)-113+f(63)*15+m*23;x=L(-17,x,le((_+62)/113))}else{if(t){let _=20+Math.sin(l/89+s)*75+Math.sin(l/44+.5*s)*18+27*f(121),v=n==="coast"?le((l-140)/222):0,S=Math.abs(d-_)-27-7*m-63*v;x=L(-13,x,le((S+21)/52))}if(n==="coast"){let _=Math.min(293-l+65*Math.sin(d/107+.35+s)+42*f(125)+p*11,423-d+62*Math.sin(l/137+s)+26*m);x=L(-27+m*11,x,le((_+96)/153))}}a.push(+F(x+(35-c.water)*.48,-36,360).toFixed(2))}return a}function _t(c,t){let e=1/0,n=t.points[0],i=0;for(let s=1;s<t.points.length;s++){let o=t.points[s-1],r=t.points[s],a=r.x-o.x,u=r.z-o.z,h=F(((c.x-o.x)*a+(c.z-o.z)*u)/(a*a+u*u||1)),d=o.x+a*h,l=o.z+u*h,f=(d-c.x)**2+(l-c.z)**2;f<e&&(n={x:d,z:l},e=f,i=Math.atan2(u,a))}return{point:n,d:Math.sqrt(e),angle:i}}function vn(c,t){let e=_t(t,c),n=(t.z-e.point.z)*Math.cos(e.angle)-(t.x-e.point.x)*Math.sin(e.angle);return e.d-Z(c,n)}var rr=(c,t,e)=>c.routes.some(n=>n.kind!=="river"&&vn(n,t)<e),or=(c,t,e)=>c.objects.some(n=>n.kind!=="tree"&&(n.x-t.x)**2+(n.z-t.z)**2<(Math.max(n.d,n.w)*.56+e)**2);function Jt(c,t=4){let e=[c[0]];for(let n=1;n<c.length;n++){let i=c[n-1],s=c[n],o=Math.ceil(V(i,s)/t);for(let r=1;r<=o;r++)e.push({x:L(i.x,s.x,r/o),z:L(i.z,s.z,r/o)})}return e}function oo(c){let t=c;for(let e=0;e<3;e++){let n=[t[0]];for(let i=1;i<t.length;i++){let s=t[i-1],o=t[i];for(let r of[.25,.75])n.push({x:L(s.x,o.x,r),z:L(s.z,o.z,r)})}n.push(t[t.length-1]),t=n}return t}function wi(c,t,e){let n=z(c,t.x,t.z),i=F(e*.46,3.8,10),s=Math.tan((c.settings.maxSlope??32)*Math.PI/180);if(n<=.8||t.x-i<J(c).min||t.x+i>J(c).max||Math.abs(t.z)+i>500)return!1;for(let o of[i*.38,i])for(let r=0;r<8;r++){let a=r*Math.PI/4,u=z(c,t.x+Math.cos(a)*o,t.z+Math.sin(a)*o);if(u<=.3||Math.abs(u-n)>s*o)return!1}return!0}function ao(c,t,e){let n=9+e()*17;wi(c,t,n*.5)&&c.objects.push({...t,kind:"tree",w:n*.5,d:n*.5,h:n,angle:e()*6.28,style:e()})}function $s(c,t,e,n="mixed",i){let s=Jt(t.points,3);for(let o of[1,-1]){let r=12;for(let a=1;a<s.length;a++){let u=s[a-1],h=s[a];if(r-=V(u,h),r>0)continue;let d=Math.atan2(h.z-u.z,h.x-u.x),l=11+e()*10,f=12+e()*8,p=Z(t,o)+4+f*.5,m=h.x-Math.sin(d)*o*p,g=h.z+Math.cos(d)*o*p,y=i?V({x:m,z:g},i):180;if(r=l+3+3*e(),Math.max(Math.abs(m),Math.abs(g))>478||z(c,m,g)<6||z(c,m,g)>31||i&&y>238||rr(c,{x:m,z:g},Math.max(l,f)*.51+1)||or(c,{x:m,z:g},l*.46)||e()<.06)continue;let M=y<104&&e()<.32;c.objects.push({kind:n==="mixed"?M?"tower":e()<.14?"shop":"house":n,source:t.id,architecture:t.architecture??c.settings.styleSet,x:m,z:g,w:l,d:f,h:M?30+e()*30:n==="shop"?10:9+e()*(y<131?20:11),style:e(),angle:d+(o>0?Math.PI:0)})}}}function co(c){let t=Dt(c.settings.seed),e=c.settings.land==="coast",n=c.settings.land==="flat",i=(s,o=14,r=!0,a="road")=>{let u=s.map(([d,l])=>({x:d,z:l})),h=r?oo(u):u;if(a==="road"){if(z(c,h[0].x,h[0].z)<3||z(c,h.at(-1).x,h.at(-1).z)<3){h=Jt(h,5);for(let d=0;d<2;d++){for(;h.length&&z(c,h[0].x,h[0].z)<3;)h.shift();h.reverse()}}if(h.length<2)return}c.routes.push({kind:a,w:o,points:h})};if(e)i([[-500,240],[-371,174],[-328,109],[-292,47],[-205,27],[-76,27],[63,27],[143,27],[236,72],[312,34],[340,-67],[280,-188],[320,-278],[500,-312]],18),i([[-214,27],[-214,-137],[-200,-199],[-80,-228],[40,-287],[87,-400],[58,-500]],14),i([[-303,52],[-316,-38],[-246,-122],[-148,-119],[-48,-114],[74,-115],[207,-132],[292,-155]],13),i([[-372,174],[-226,181],[-91,193],[24,138],[174,139],[237,162],[276,251],[257,354]],13),i([[142,139],[142,27],[142,-66],[183,-128],[239,-239],[246,-339]],14),i([[236,72],[236,-52],[266,-145]],11),i([[151,-43],[332,-43]],10,!1),i([[-214,27],[-214,181]],13,!1),i([[-130,-116],[-130,186]],12,!1),i([[-298,104],[-43,104]],11,!1),i([[-297,-47],[-130,-47]],11,!1),i([[-77,27],[-77,104]],11,!1),i([[-213,181],[-217,245],[-260,302]],11,!0,"pier");else{i([[-80,-500],[-114,-331],[-240,-193],[-176,-57],[-176,168],[-59,262],[-109,393],[-60,500]],17),i([[-405,224],[-289,110],[-185,75],[288,75],[322,0],[263,-323]],16),i([[-212,-126],[-96,-143],[69,-56],[204,-36],[203,173],[129,213],[-175,169]],13);for(let s of[-96,-23,121])i([[s,s===121?-43:s===-96?-130:-100],[s,s<0?180:206]],12,!1);i([[-181,-9],[201,-9]],12,!1),n&&i([[-500,-245],[500,-245]],12,!1)}Zs(c);for(let s of c.routes)s.kind==="road"&&$s(c,s,t,"mixed",{x:-148,z:35});if(e)for(let s of c.routes.slice(0,7))$s(c,s,t,"mixed",{x:233,z:-19})}function ar(c,t="Unbenannte Karte"){let e={format:"levelbox-1",settings:{...c},name:t,heights:ro(c),routes:[],objects:[]},n=js(c);if(n&&(e.routes.push(n),Mn(e),e.routes.pop()),c.town){let r=e.ground?e.heights.slice():void 0;co(e),r&&e.ground&&e.heights.forEach((a,u)=>{a!==r[u]&&(e.ground[u]=a)}),yn(e)}n&&e.routes.push(n);let i=Dt(c.seed),{density:s,seed:o}=c;for(let r=0;r<s*119;r++){let a=i()*990-495,u=i()*990-495,h=z(e,a,u);h<5||h>115+i()*28||Lt(a,u,87,o+7)+Lt(a,u,34,o+8)*.62+Lt(a,u,14,o+9)*.28<.38-s*.005-(h>24?.18:0)&&i()>.05||rr(e,{x:a,z:u},6)||or(e,{x:a,z:u},6)||ao(e,{x:a,z:u},i)}return e.objects.forEach((r,a)=>{r.id="o"+o+"a"+a}),Ws(e),e}function gl(c,t,e=0){let n=e,i=1/0;for(let s of c.routes){if(!["road","foot","bike"].includes(s.kind))continue;let o=_t(t,s),r=Math.max(0,o.d-s.w/2);r>=i||(i=r,n=o.d<.001?o.angle:Math.atan2(t.x-o.point.x,o.point.z-t.z))}return n}function Br(c){for(let t of c.objects)t.kind==="lamp"&&(t.angle=gl(c,t,t.angle))}var xl=c=>1-F(Math.sin((c-6)*Math.PI/12)*2.7+.23);function zr(c,t){let e=c.settings.size/10;return t.map((n,i)=>({SourceId:n.id,Index:i,Type:"Point",Position:{X:n.x*e,Y:n.z*e,Z:n.y*e},Yaw:n.angle*180/Math.PI,TemperatureK:3e3,IntensityCd:420,RadiusCm:Math.max(800,e*14),NightFactor:xl(c.hour??14)}))}function Me(c,t){let e=t<0?c.left:c.right;return(e==="both"?["bike","foot"]:e&&e!=="none"?[e]:[]).map((i,s)=>({kind:i,offset:c.w/2+.7+(Zt(c,t)?6.5:0)+s*3}))}function ci(c,t,e,n,i){let s=c.links.find(o=>o.route===t);return!s||Math.abs((e.length+n.length)/2-s.at)>=c.radius||c.kind==="crossing"||c.kind==="switch"||c.kind==="railcross"?!1:c.continuation?!0:c.links.some(o=>{if(o===s)return!1;let r=o.route.points,a=V(r[0],c)<.75,u=V(r.at(-1),c)<.75;if(!a&&!u)return!0;let h=a?r[1]:r.at(-2);return i*((h.z-c.z)*Math.cos(e.angle)-(h.x-c.x)*Math.sin(e.angle))>0})}function li(c,t){let e=[];for(let n of t){if(!["junction","fork","exit"].includes(n.kind))continue;let i=n.links.flatMap(({route:s,at:o})=>{let r=c.get(s);return[-1,1].flatMap(a=>{let u=o+a*n.radius;if(u<0||u>r.at(-1).length)return[];let h=ft(r,u);return[{route:s,p:h,dir:a,angle:Math.atan2(h.z-n.z,h.x-n.x)}]})}).sort((s,o)=>s.angle-o.angle);for(let s=0;s<i.length;s++){let o=i[s],r=i[(s+1)%i.length];if(o.route===r.route)continue;let a=(r.angle-o.angle+2*Math.PI)%(2*Math.PI);if(!(a<.68||a>Math.PI+.2))for(let u of Me(o.route,o.dir)){let h=Me(r.route,-r.dir).find(g=>g.kind===u.kind);if(!h)continue;let d=rt(o.p,o.dir*(u.offset+1.5)),l=rt(r.p,-r.dir*(h.offset+1.5)),f=V(d,l);if(f<.1||f>n.radius*2.7)continue;let p=Math.min(f*.43,n.radius*.65),m=[];for(let g=0;g<=8;g++){let y=g/8,M=1-y,x=(S,w)=>L(d[S],l[S],y*y*(3-2*y))-3*y*M*p*(M*w(o.angle)+y*w(r.angle)),_=x("x",Math.cos),v=x("z",Math.sin);m.push({...d,x:_,z:v,y:L(d.y,l.y,y),angle:0})}m.forEach((g,y)=>{let M=m[Math.max(0,y-1)],x=m[Math.min(8,y+1)];g.angle=y===0?o.angle+Math.PI:y===8?r.angle:Math.atan2(x.z-M.z,x.x-M.x)}),e.push({route:o.route,kind:u.kind,points:m,origin:n,inner:u.kind===Me(o.route,o.dir)[0]?.kind})}}}return e}function ke(c,t){let e=Jt(t.points,2.5),n=[],i=c.settings.size/1e3;for(let u=0;u<e.length;u++){let h=e[u],d=e[Math.max(0,u-1)],l=e[Math.min(e.length-1,u+1)],f=Math.atan2(l.z-d.z,l.x-d.x),p=Math.sin(f)*t.w/2,m=Math.cos(f)*t.w/2,g=z(c,h.x,h.z),y=Math.max(.6,g,z(c,h.x+p,h.z-m),z(c,h.x-p,h.z+m))+.26,M=u?n[u-1].length+V(e[u-1],h):0;n.push({...h,y,ground:g,length:M,angle:f,grade:0,steps:0})}let s=n.at(-1).length,o=t.kind==="foot"&&t.stairs==="manual",r=0,a=0;for(let u=1;u<n.length;u++){let h=n[u-1],d=n[u],l=d.length-h.length;if(l<1e-6)continue;o&&(d.y+=(t.lift??0)*d.length/(s*i));let f=Math.abs(d.y-h.y)*i;d.grade=100*f/(l*i),a=Math.max(a,d.grade),t.kind==="foot"&&f>1e-5&&(o||t.stairs!=="off"&&d.grade+1e-6>=(t.grade??ir))&&(d.steps=Math.max(1,Math.min(Math.round(f/.17),Math.floor(l*i/.2))),r+=d.steps)}return{profile:n,length:s*i,maxGrade:a,steps:r}}var Cs=c=>["shop","tower","house"].includes(c.kind),Vr={front:0,right:-Math.PI/2,back:Math.PI,left:Math.PI/2};function kr(c,t,e,n=t.doorOffset??0){let i=e==="left"||e==="right",s=t.angle+Vr[e],o=-Math.sin(s),r=Math.cos(s),a=n/100*(i?t.d:t.w)/2,u=(i?t.w:t.d)/2,h=z(c,t.x,t.z)+(t.offset??0)+(["stop","station","plaza"].includes(t.kind)?1.05:.63),d={x:t.x+o*u+r*a,z:t.z+r*u-o*a,y:h};return{door:d,angle:s,face:e,offset:n,step:{x:d.x+o,z:d.z+r,y:h},length:0}}function hi(c,t,e,n=c){let i=new Map,s=[];for(let a of c.routes){if(a.kind==="foot"||a.kind==="pier"){let l=a.kind==="foot"?ke(c,a).profile:t.get(a);for(let f=1;f<l.length;f++){let p=l[f-1],m=l[f];s.push({route:a,a:p,b:m,width:a.w,stairs:"steps"in m&&!!m.steps})}}if(a.kind!=="road"&&a.kind!=="rail")continue;let u=t.get(a),h=e.filter(l=>l.links.some(f=>f.route===a)),d=[];for(let l of[-1,1]){let f=Me(a,l).find(g=>g.kind==="foot");if(!f)continue;let p=l*(f.offset+1.5);d.push(p);let m=u.map(g=>({...rt(g,p),y:g.y+.18}));for(let g=1;g<u.length;g++)h.some(y=>ci(y,a,u[g-1],u[g],l))||s.push({a:m[g-1],b:m[g],width:3,route:a})}if(!(a.kind==="rail"||a.crosswalk===!1||d.length<2))for(let l of h){if(l.kind==="crossing"||l.continuation)continue;let f=l.links.find(p=>p.route===a);for(let p of[-1,1]){let m=f.at+p*(l.radius+1.6);if(m<1.6||m>u.at(-1).length-1.6)continue;let g=ft(u,m);g.y+=.18,s.push({a:rt(g,d[0]),b:rt(g,d[1]),width:2.4,route:a,crossing:!0})}}}for(let a of li(t,e))if(a.kind==="foot"){let u=a.points.map(h=>({...h,y:h.y+.18}));for(let h=1;h<u.length;h++)s.push({route:a.route,a:u[h-1],b:u[h],width:3})}let o=c.objects.filter($t),r=c.routes.filter(a=>a.kind==="road"||a.kind==="rail");for(let a of o){let u=32+Math.hypot(a.w,a.d)/2,h=s.filter(y=>!y.crossing&&Math.abs(a.x-y.a.x)<u&&Math.abs(a.z-y.a.z)<u),d=o.filter(y=>y!==a&&V(a,y)<u+Math.hypot(y.w,y.d)/2),l=r.filter(y=>_t(a,y).d<u+y.w/2),f=a.face&&a.face!=="auto"?[a.face]:Object.keys(Vr),p=1/0,m=kr(c,a,f[0]),g=a.doorOffset===void 0?[0,-35,35,-65,65]:[a.doorOffset];for(let y of g){if(y!==0&&m.link&&m.offset===0)break;for(let M of f){let x=kr(c,a,M,y),_=x.step;for(let v of h){let{a:S,b:w}=v,b=w.x-S.x,A=w.z-S.z,T=F(((_.x-S.x)*b+(_.z-S.z)*A)/(b*b+A*A||1)),E={x:S.x+T*b,z:S.z+T*A,y:L(S.y,w.y,T)},R=V(_,E),P=R+(M==="front"?0:1.75)+((a.source||a.attached)&&v.route.id!==(a.source??a.attached)?6:0);if(P>=p||R>26||Math.abs(E.y-_.y)>.75+R*.34||-(E.x-_.x)*Math.sin(x.angle)+(E.z-_.z)*Math.cos(x.angle)<R*.28)continue;let D=!0,N=Math.max(1,Math.ceil(R));for(let O=0;O<=N;O++){let X=L(_.x,E.x,O/N),H=L(_.z,E.z,O/N),Q={x:X,z:H},at=Math.min(z(c,X,H),z(n,X,H));if(X<J(c).min||X>J(c).max||Math.abs(H)>500||at<.1||at>L(_.y,E.y,O/N)+.12||d.some(W=>je(W,Q,.95))||l.some(W=>_t(Q,W).d<W.w/2+.38)){D=!1;break}}if(!D)continue;p=P;let B={..._,y:L(_.y,E.y,1/(1+R))};m={...x,step:B,link:E,route:v.route,length:R+1}}}}i.set(a,m)}return{doors:i,spans:s}}function Ve(c){let t=c.lanes??2,e=t===1?1:F(c.forwardLanes??Math.ceil(t/2),1,t-1),n=t===1?1:t-e,i=c.traffic==="left";return{count:t,forward:e,back:n,divider:i?e:n}}function Hr(c,t,e){let{count:n,forward:i,back:s}=Ve(c);return(c.traffic==="left"?-1:1)*t*c.w*(.5-(e%(t>0?i:s)+.5)/n)}Or();var He=c=>new tt(c),Ps=new Map;function At(c){return typeof c!="number"?c:(Ps.has(c)||Ps.set(c,He(c)),Ps.get(c))}var Wr={terrain:"Gel\xE4nde",water:"Gew\xE4sser",road:"Stra\xDFen & Stege",paths:"Geh- & Radwege",rail:"Bahnstrecken",buildings:"Bebauung",forest:"Vegetation"},Gr=c=>c.kind==="river"?"water":c.kind==="foot"||c.kind==="bike"?"paths":c.kind==="tree"?"forest":c.kind==="rail"?"rail":"points"in c?"road":"buildings",ui=class c{constructor(t){this.name=t}name;uv=[];textures=new Map;tex(t,e){let n=t.textures?.[e];if(!n)return this;let i=e+"_"+n;return this.textures.has(i)||this.textures.set(i,new c(this.name)),this.textures.get(i)}paint(t,e,n,i,s,o,r,a=0,u=1){let h=this.tex(t,e);if(h===this){this.quad(n,i,s,o,r);return}h.quad(n,i,s,o,16777215),h.uv.push(0,a,1,a,1,u,1,u,0,u,0,a)}pos=[];rgb=[];ranges=[];vertex(t,e){this.pos.push(...t);let n=At(e);this.rgb.push(F(n.r),F(n.g),F(n.b))}tri(t,e,n,i,s=i,o=i){this.vertex(t,i),this.vertex(e,s),this.vertex(n,o)}quad(t,e,n,i,s){this.tri(t,e,n,s),this.tri(n,i,t,s)}end(t){for(let e of this.textures.values())e.end(t);this.ranges.push({end:this.pos.length/9,entity:t})}mesh(){let t=new _e;if(t.setAttribute("position",new se(this.pos,3)),t.setAttribute("color",new se(this.rgb,3)),this.uv.length&&t.setAttribute("uv",new se(this.uv,2)),t.computeVertexNormals(),this.name==="terrain"||this.name==="forest"){let i=t.getAttribute("normal"),s=t.getAttribute("position"),o=new Map,r=a=>this.name==="terrain"?Math.round(s.getX(a)*1e4)*2e7+Math.round(s.getZ(a)*1e4):Math.round(s.getX(a)*5e3)*1e9+Math.round(s.getZ(a)*5e3)*3e4+Math.round(s.getY(a)*5e3);for(let a=0;a<s.count;a++){if(this.name==="terrain"&&i.getY(a)<=.001)continue;let u=r(a),h=o.get(u)??new C;h.x+=i.getX(a),h.y+=i.getY(a),h.z+=i.getZ(a),o.set(u,h)}for(let a of o.values())a.normalize();for(let a=0;a<s.count;a++){if(this.name==="terrain"&&i.getY(a)<=.001)continue;let u=o.get(r(a));i.setXYZ(a,u.x,u.y,u.z)}}let e=new pn({vertexColors:!0,side:ps}),n=new re(t,e);return n.name=this.name,n.receiveShadow=!0,n.castShadow=this.name!=="water",n}box(t,e,n,i,s,o,r,a,u=a){let h=Math.cos(r),d=Math.sin(r),l=(m,g,y)=>[t+h*m-d*g,e+y,n+d*m+h*g],f=[l(-i/2,-o/2,0),l(-i/2,o/2,0),l(i/2,o/2,0),l(i/2,-o/2,0)],p=f.map(([m,g,y])=>[m,g+s,y]);this.quad(p[0],p[1],p[2],p[3],u),this.quad(f[3],f[2],f[1],f[0],a);for(let m=0;m<4;m++){let g=(m+1)%4;this.quad(f[m],f[g],p[g],p[m],a)}}};function _l(c,t,e){let n=c.settings.seed,i=Dt(n),s=[],o=[],r=[],a=[],{min:u,nx:h,max:d}=J(c),l=new Float32Array(c.heights.length),f=new Uint32Array(c.heights.length);for(let x of c.routes)x.kind==="river"&&x.shore&&x.shore!=="natural"&&Ti(c,x,(_,v)=>{let S=x.shore==="sand"?x.beach??12:x.bank??18,w=F((S-v)/k);w>l[_]&&(l[_]=w,f[_]=x.shore==="sand"?15386764:x.shore==="rock"?7829878:7971428)});let p=new Float32Array((st+1)*(h+1));for(let x of c.objects){let _=x.kind==="tree"?x.h*.52:Math.hypot(x.w,x.d)*.65;for(let v=Math.max(0,Math.floor((x.z+500-_)/k));v<=Math.min(st,(x.z+500+_)/k);v++)for(let S=Math.max(0,Math.floor((x.x-u-_)/k));S<=Math.min(h,(x.x-u+_)/k);S++){let w=Math.hypot(S*k+u-x.x,v*k-500-x.z);w<_&&(p[v*(h+1)+S]+=.56*(1-w/_))}}for(let x=0;x<=st;x++)for(let _=0;_<=h;_++){let v=_*k+u,S=x*k-500,w=x*(h+1)+_,b=c.heights[w],A=Lt(v,S,60,n+20),T=Lt(v,S,17,n+3),E=(Math.abs(b-c.heights[_===h?w-1:w+1])+Math.abs(b-c.heights[x===st?w-h-1:w+h+1]))/k,R=F((b+A*14-27)/80),P=F((E-.8)*.82+(b-90)/93+A*.46),I=He(8954487).lerp(At(12764562),F(.27+.6*A+.18*T)).lerp(At(5536102),F(R+T*.14+A*.4)).lerp(At(8751494),P).lerp(At(13684416),F((b+T*12-85)/108)).lerp(At(16447725),F((b+A*20-160)/35));I.lerp(At(15061913),F((5.5+T*1.1-b)/3)),I.lerp(At(16772547),F((2-b)/1.8)),l[w]&&b>=0&&I.lerp(At(f[w]),l[w]*.92),I.multiplyScalar((.985+.018*i()+T*.045)*(1-Math.min(.53,p[w]))),s.push([v,b,S]),r.push(I),o.push([v,0,S]),a.push(He(2187647).lerp(At(3444379),F(1+b/25)).lerp(At(7716279),F(1+b/9)).lerp(At(12180684),F((b+1.6)/2.6)).multiplyScalar(.95+A*.06+T*.05+i()*.06))}let m=Os(c),g=(x,_,v)=>t.tri(x.p,_.p,v.p,x.c,_.c,v.c);function y(x,_,v){(!m.length||!Bs(m,s[x],s[_],s[v],r[x],r[_],r[v],g))&&t.tri(s[x],s[_],s[v],r[x],r[_],r[v]);let S=[x,_,v],w=[],b=[];for(let A=0;A<3;A++){let T=S[A],E=S[(A+1)%3],R=s[T],P=s[E],I=R[1],D=P[1];if(I<0&&(w.push([R[0],.025,R[2]]),b.push(a[T])),I<0!=D<0){let N=I/(I-D);w.push([L(R[0],P[0],N),.025,L(R[2],P[2],N)]),b.push(a[T].clone().lerp(a[E],N))}}for(let A=2;A<w.length;A++)e.tri(w[0],w[A-1],w[A],b[0],b[A-1],b[A])}function M(x,_){let v=s[x],S=s[_],w=(A,T)=>[A[0],T,A[2]],b=(A,T)=>w(A,Math.max(-41,A[1]-T));if(t.quad(v,S,b(S,4),b(v,4),v[1]>5?7439181:12757622),t.quad(b(v,4),b(S,4),b(S,10),b(v,10),9008730),t.quad(b(v,10),b(S,10),w(S,-44),w(v,-44),6575944),t.quad(w(v,-44),w(S,-44),w(S,-49),w(v,-49),4603705),v[1]<0||S[1]<0){let A=w(v,v[1]),T=w(S,S[1]);if(v[1]>0||S[1]>0){let E=[L(v[0],S[0],v[1]/(v[1]-S[1])),0,L(v[2],S[2],v[1]/(v[1]-S[1]))];v[1]<0?e.tri(o[x],E,A,2133422):e.tri(E,o[_],T,2133422)}else e.tri(o[x],o[_],T,2526894,2526894,1596537),e.tri(T,A,o[x],1596537,1596537,2526894)}}for(let x=0;x<st;x++)for(let _=0;_<h;_++){let v=x*(h+1)+_,S=v+1,w=v+h+1,b=w+1;y(v,w,S),y(w,b,S),_||M(v,w),x||M(S,v),_===h-1&&M(b,S),x===st-1&&M(w,b)}t.quad([u,-49,-500],[d,-49,-500],[d,-49,500],[u,-49,500],4472117)}function yl(c,t,e){let{x:n,z:i,h:s,style:o,angle:r}=t,a=o<.79,u=t.w*(a?.52:.69),h=He(a?1457974:4813902).lerp(He(a?5734760:9677149),a?o*1.21:(o-.79)*4.65),d=(m,g,y)=>Array.from({length:y},(M,x)=>[n+Math.cos(r+x*2*Math.PI/y)*m,e+s*g,i+Math.sin(r+x*2*Math.PI/y)*m]),l=d(t.w*.047,-.21,7),f=d(t.w*.022,.65,7);for(let m=0;m<7;m++){let g=(m+1)%7;c.quad(l[m],f[m],f[g],l[g],6310194)}let p=Dt(123+Math.floor(o*1e4));if(a)for(let g=0;g<6;g++){let y=u*(1-g*.148),M=r+g*2.39,x=.16+g*.126,_=[n,e+s*Math.min(1,x+.29-g*.016),i],v=[n,e+s*(x+.026),i],S=[],w=[];for(let T=0;T<14;T++){let E=(T%2?.61:1)*(.87+.25*p()),R=(T+p()*.23)*2*Math.PI/14+M,P=y*E*Math.cos(R),I=y*E*Math.sin(R);S.push([n+P,e+s*(x+.038*(1-E)+p()*.05),i+I]),w.push([n+P*.61,e+s*(x+.13-.008*g+p()*.024),i+I*.61])}let b=h.clone().multiplyScalar(.67+g*.107),A=b.clone().multiplyScalar(.46);for(let T=0;T<14;T++){let E=(T+1)%14,R=b.clone().multiplyScalar(.85+.42*p());c.tri(S[E],v,S[T],A),c.tri(S[T],w[T],S[E],b,R,b),c.tri(S[E],w[T],w[E],b,R,R),c.tri(w[T],_,w[E],R,b,R)}}else for(let m=0;m<8;m++){let g=r+m*2.4,y=m===7?0:u*(.47+.13*p()),M=n+Math.sin(g)*y,x=i+Math.cos(g)*y,_=e+s*(m===7?.794:.49+m*.041+.05*p()),v=s*(m===7?.206:.17+p()*.07),S=u*(m===7?.68:.48+.11*p()),w=8,b=[-.62,.07,.72].map(R=>Array.from({length:w},(P,I)=>{let D=g+(I+R*.45)*2*Math.PI/w,N=S*Math.sqrt(1-R*R)*(.89+.2*p());return[M+Math.cos(D)*N,_+(R+.14*p()-.07)*v,x+Math.sin(D)*N]})),A=h.clone().multiplyScalar(.69+.063*m),T=A.clone().multiplyScalar(.55),E=A.clone().multiplyScalar(1.27);for(let R=0;R<w;R++){let P=(R+1)%w;c.tri(b[0][R],b[0][P],[M,_-v,x],T);for(let I=0;I<2;I++){let D=b[I],N=b[I+1],B=I?A:T,O=I?E:A;c.tri(D[R],N[R],D[P],B,O,B),c.tri(D[P],N[R],N[P],B,O,O)}c.tri(b[2][R],[M,_+v,x],b[2][P],E)}}}function vl(c,t,e,n,i){let{door:s,angle:o,step:r,link:a}=i;if(Cs(n)){let g=-Math.sin(o),y=Math.cos(o),M=(w,b,A,T,E,R,P,I=P)=>t.box(s.x+y*w+g*A,s.y+b,s.z-g*w+y*A,T,E,R,o,P,I),x=n.kind==="shop",_=Math.min(n.w,n.d,x?2.45:1.75),v=3162442;M(0,0,.045,_,2.44,.24,2371640),M(0,.09,.18,_-.22,2.22,.05,x?5404294:9462087),M(0,1.99,.211,_-.28,.25,.04,10864335),M(0,.12,.222,.065,1.87,.036,v);for(let w of[-1,1])M(w*_*.22,x?.24:.74,.214,_*.37,x?1.67:1.17,.03,4283240),M(w*_*.22,1.53,.237,_*.37,.38,.015,7574686),M(w*.12,.85,.29,.036,.47,.055,16177569),M(w*_*.55,1.76,.083,.15,.4,.15,v),M(w*_*.55,1.84,.17,.1,.24,.051,16768146);let S=_+(x?1.75:.93);M(0,2.47,.66,S,.15,1.52,v,6321531),M(0,2.4,.63,S-.18,.065,1.36,12751970),x&&M(0,2.3,1.45,S,.31,.11,11293494),M(0,-.045,.39,_+.35,.065,.66,10130052,12300961)}if(!a)return;let u=V(r,a),h=s.z-r.z,d=r.x-s.x,l=u>.001?(r.z-a.z)/u:h,f=u>.001?(a.x-r.x)/u:d,p=1/(1+l*h+f*d),m=(g,y)=>{let M=V(g,y);if(M<.001)return;let x=(_,v)=>[_.x+v*(_===r?(h+l)*p:(g.z-y.z)/M),_.y+.032,_.z+v*(_===r?(d+f)*p:(y.x-g.x)/M)];e.quad(x(g,-1),x(g,1),x(y,1),x(y,-1),14077369);for(let _ of[-1,1]){let v=x(g,_),S=x(y,_),w=A=>{let T=L(v[0],S[0],A),E=L(v[2],S[2],A);return[T,Math.min(L(v[1],S[1],A)-.3,z(c,T,E)-.48),E]},b=Math.max(1,Math.ceil(M/3));for(let A=0;A<b;A++){let T=P=>[L(v[0],S[0],P),L(v[1],S[1],P),L(v[2],S[2],P)],E=A/b,R=(A+1)/b;e.quad(T(E),T(R),w(R),w(E),10788240)}}};m(s,r),m(r,a),e.end(n)}function Ml(c){let t=c.architecture??"modern";if(!Cs(c)||!(c.roof==="gable"||c.roof!=="flat"&&c.kind==="house"&&(t==="modern"?c.style<.39:t!=="japan"||c.style<.82)))return;let e=t==="japan"?.84:.46,n=c.w/2+e,i=c.d/2+e;return{L:n,D:i,peak:c.h+i*(t==="japan"?.38:.5),inset:t==="japan"?Math.min(n*.58,i*.75):0}}function bl(c,t,e,n){let{x:i,z:s,w:o,h:r,d:a,kind:u,angle:h,style:d}=t,l=(f,p,m,g,y,M,x,_=x)=>c.box(i+Math.cos(h)*f-Math.sin(h)*m,e+p,s+Math.sin(h)*f+Math.cos(h)*m,g,y,M,h,x,_);if(u==="lamp"){l(0,0,0,.24,r,.24,4214874),l(0,r,1,.28,.2,2.2,4214874),l(0,r-.23,2,.8,.25,1.3,16768146);return}if(u==="bench"){for(let f of[-.35,.35])l(o*f,0,0,.2,r*.54,a*.7,3424843);for(let f=-1;f<=1;f++)l(0,r*.53,f*a*.32,o,.12,a*.28,11434064);l(0,r*.76,-a*.48,o,r*.48,.12,9790022);return}if(u==="signpost"){l(0,0,0,.15,r,.15,6844538),l(0,r*.5,0,o,r*.5,.16,15592679),l(0,r*.55,.1,o*.89,r*.4,.05,2255496),l(0,r*.72,.14,o*.58,.07,.07,16053224);return}if(u==="rock"){for(let f=0;f<8;f++){let p=(m,g)=>[i+Math.cos(h+m*Math.PI/4)*o*g,e+r*(g===.5?-.22:.59+.15*Math.sin(m*3)),s+Math.sin(h+m*Math.PI/4)*a*g];c.quad(p(f,.5),p(f,.34),p(f+1,.34),p(f+1,.5),8225148),c.tri(p(f,.34),[i,e+r,s],p(f+1,.34),9672081)}return}if(u==="parking"||u==="fuel"||u==="konbini"){l(0,-3,0,o,3.54,a,9673109,6581879);let f=16183258,p=4547705,m=15657694;for(let M of[-1,1])l(M*(o*.5-.2),.54,0,.4,.18,a,13750984);l(0,.54,-a*.5+.2,o,.18,.4,13750984);let g=(M,x,_,v,S)=>{let w=Math.max(1,Math.floor(_/3.2));for(let b=0;b<=w;b++)l(M-_/2+_*b/w,.55,x,.15,.06,v,f);l(M,.55,x+S*v*.5,_,.06,.17,f);for(let b=0;b<w;b++)l(M-_/2+_*(b+.5)/w,.56,x+S*v*.35,_/w*.56,.21,.33,16106324)},y=(M,x,_)=>{l(M,.54,x,.28,3,.28,5594208),l(M,2.4,x,2.8,2.8,.4,_);for(let[v,S,w,b]of[[-.55,3.8,.32,1.9],[.05,4.6,1.23,.3],[.05,3.7,1.23,.3],[.56,4.15,.3,1]])l(M+v,S-b/2,x+.22,w,b,.07,m)};if(u==="parking"){let M=Math.min(5.5,a*.31);if(g(0,-a*.46+M/2,o*.9,M,-1),a>14&&o>=18)for(let x of[-1,1])g(x*o*.3,a*.46-M/2,o*.3,M,1);y(-o*.43,a*.44,2255278)}else if(u==="fuel"){l(0,.56,-a*.36,o*.54,r*.48,a*.21,m),l(0,r*.14,-a*.25,o*.46,r*.28,.23,p),l(0,r*.48,-a*.36,o*.58,.5,a*.24,14048312);for(let M of[-1,1]){let x=M*o*.235;l(x,.55,a*.1,2.7,.3,a*.33,m),l(x,.8,a*.1,.85,r-.8,.85,12371133);for(let _ of[-1,1]){let v=a*(.1+_*.118);l(x,.85,v,1.3,1.9,1,14836279),l(x,1.7,v,1.4,.7,1.05,3425875)}}l(0,r-.8,a*.1,o*.78,.84,a*.5,16117732),l(0,r-.57,a*.1,o*.795,.38,a*.512,15558454),l(-o*.415,.54,a*.39,1,r*.74,.8,5464683),l(-o*.415,r*.57,a*.39,3,r*.35,.96,15623988);for(let M of[.64,.73,.82])l(-o*.415,r*M,a*.39,2.15,.22,1,m)}else{l(0,.54,-a*.2,o*.87,r-.65,a*.48,m),l(0,r*.17,a*.04,o*.78,r*.5,.34,p);for(let M=-3;M<=3;M++)l(M*o*.11,r*.16,a*.05,.23,r*.52,.28,m);l(0,.56,a*.055,o*.14,r*.61,.48,9027270),l(0,r*.68,-a*.19,o*.93,r*.22,a*.58,m);for(let[M,x]of[1284485,16362049,15292982].entries())l(0,r*(.7+.058*M),a*.106,o*.93,r*.05,.26,x);l(0,r-.14,-a*.2,o*.93,.25,a*.54,m),l(o*.22,r+.11,-a*.22,o*.18,.75,a*.13,10924721);for(let M of[-1,1])g(M*o*.277,a*.3,o*.32,Math.min(5,a*.3),-1)}return}if(u==="station"){l(0,-1,0,o,2,a,12631738,14670022),l(0,1,a*.43,o,.1,.6,16763717),l(-o*.26,1,-a*.13,o*.35,r*.68,a*.54,15328211),l(-o*.26,r*.25,a*.15,o*.3,r*.32,.4,4550791);for(let f=0;f<5;f++)l(o*(f*.126-.03),1,.4,.6,r-.95,.6,5594976);l(0,r,0,o*.99,.64,a*.75,5470344),l(0,r+.64,0,o*.99,.12,a*.62,9023154);for(let f=0;f<3;f++)l(o*(f*.14+.06),1,-a*.18,o*.085,.92,1.3,10054729);return}if(u==="stop"){l(0,-1,0,o,2,a,13289661),l(0,1,-a*.38,o*.9,r*.75,.6,6787988);for(let f of[-1,1])l(o*.4*f,1,a*.33,.5,r*.75,.5,4806759);l(0,r*.75+1,0,o,1,a,14916687)}else if(u==="plaza"){l(0,-3,0,o,4,a,13091247,14933710),l(0,1,0,o*.85,.12,a*.85,13091246);for(let f of[-1,1])for(let p of[-1,1])l(o*.34*f,1,a*.34*p,o*.14,.8,1.3,9598300)}else{let f=t.architecture??"modern",[p,m,g]={modern:[14606297,6714749,6979719],alpine:[15260612,7885899,9594699],japan:[14342090,4345433,5521976],med:[15918542,12414286,5403253],brick:[11695970,5527649,14537924]}[f],y=He(p).multiplyScalar(.9+d*.13),M=F(Math.round(r/3.65),1,24),x=(r-.6)/M,_=f==="japan"||f==="alpine",v=u==="tower",S=_?6901312:f==="brick"?12429715:15328986;if(l(0,-4,0,o+.54,4.52,a+.54,9868426,12630702),l(0,.49,0,o+.16,.32,a+.16,8947582),l(0,.74,0,o,Math.max(.15,r-.74),a,y),t.windows!==!1)for(let[b,A]of["front","left","back","right"].entries()){let T=h+b*Math.PI/2,E=Math.cos(T),R=Math.sin(T),P=b%2?a:o,I=(b%2?o:a)/2,D=(W,j,$)=>[i+E*W-R*(I+$),e+j,s+R*W+E*(I+$)],N=(W,j,$,nt,Ft,ct,it,ut=it)=>{let[be,Ge,Se]=D(W,j,$);c.box(be,Ge,Se,nt,Ft,ct,T,it,ut)},B=(W,j,$,nt,Ft,ct,it=ct)=>{let ut=D(W-nt/2,j,$),be=D(W+nt/2,j,$),Ge=D(W-nt/2,j+Ft,$),Se=D(W+nt/2,j+Ft,$);c.tri(ut,be,Se,ct,ct,it),c.tri(ut,Se,Ge,ct,it,it)},O=n?.face===A,X=(n?.offset??0)*P/200,H=F(Math.floor(P/(v?3.7:4.7)),2,6),Q=(P-.75)/H,at=f==="modern"&&d>.34;if(at&&P>6){let W=b%2===0?1:-1;N(W*(P/2-.29),.8,.075,.52,r-.8,.22,S)}for(let W=0;W<M;W++){let j=.61+x*W,$=u==="shop"&&!W,nt=j+x*($?.092:.246),Ft=x*($?.62:v?.65:.54);for(let ct=0;ct<H;ct++){let it=(ct-(H-1)/2)*Q,ut=Q*($?.88:v?.81:_?.64:.68);if(!W&&O&&Math.abs(it-X)<ut/2+($?1.28:1.03))continue;let be=(ct*41+W*7+b+Math.floor(d*101))%9===1,Ge=be?12627342:3427418,Se=be?12627342:(ct+W)%3===1?7836833:9612466;if(B(it,nt,.026,ut,Ft,1977654),B(it,nt+.092,.044,ut-.16,Ft-.19,Ge,Se),B(it,nt+.077,.061,.071,Ft-.132,3950411),ut>2.25&&B(it,nt+Ft*.69,.07,ut-.12,.056,3293770),!v){let We=nt-.045,Xe=ut/2+.088;c.quad(D(it+Xe,We,.02),D(it-Xe,We,.02),D(it-Xe,We,.27),D(it+Xe,We,.27),S),B(it,We-.085,.27,Xe*2,.09,_?g:11315615)}}if(W&&(_||v)&&N(0,j-.17,.13,P+.27,.19,.32,_?g:8688026),W&&b%2===0&&P>=9&&(_||f==="med"||at&&d>.53)&&(!v||W%3===0)){let ct=_?P*.83:Q*1.39,it=_?0:(d>.7?1:-1)*(P/2-ct/2-.7);N(it,j-.12,.66,ct,.16,1.48,S,12827043),N(it,j+.09,1.28,ct-.16,.72,.072,_?9005397:7836311);for(let ut of[-1,1])N(it+ut*(ct/2-.1),j+.04,.68,.085,.87,1.25,S);N(it,j+.91,1.28,ct,.08,.105,g);for(let ut=1;ut<4;ut++)B(it+(ut/4-.5)*ct,j,1.331,.066,.94,g)}}}let w=Ml(t);if(w){let b=(D,N,B)=>[i+Math.cos(h)*D-Math.sin(h)*B,e+N,s+Math.sin(h)*D+Math.cos(h)*B],{L:A,D:T,peak:E,inset:R}=w,P=b(-A+R,E,0),I=b(A-R,E,0);for(let D of[-1,1]){let N=b(-A,r,D*T),B=b(A,r,D*T);D>0?c.quad(B,I,P,N,m):c.quad(N,P,I,B,m),l(0,r-.19,D*T,2*A,.19,.22,g),R?c.tri(b(D*A,r,T),D>0?I:P,b(D*A,r,-T),m):c.tri(b(D*o/2,r,T),b(D*o/2,E,0),b(D*o/2,r,-T),y)}l(0,E-.08,0,(A-R)*2+.14,.21,.32,g),d<.28&&(l(o*.26,r,-a*.21,.98,E-r+.52,.95,12096380),l(o*.26,E+.51,-a*.21,1.2,.19,1.16,4081741))}else{l(0,r-.26,0,o+.48,.35,a+.48,S,8685701);for(let b of[-1,1])l(0,r+.08,b*a/2,o+.32,.42,.29,S),l(b*o/2,r+.08,0,.29,.42,a-.29,S);if(d>.47&&o>5&&a>5&&(l(o*.13,r+.09,a*.18,o*.32,1.92,a*.26,14145745),l(o*.13,r+2,a*.18,o*.32+.36,.19,a*.26+.36,g,8819349),l(o*.13,r+.24,a*.31,1,1.58,.1,g)),d<.72&&o>7&&a>7)for(let b of[-.22,-.06]){l(-o*.18,r+.2,a*b,o*.4,.26,a*.14,3753300,5533056);for(let A=-1;A<=1;A++)l(o*(-.18+A*.1),r+.46,a*b,.055,.045,a*.14,11319740)}}}}function Sl(c,t,e){let n=t.kind==="bike",i=t.w/2;for(let s=1;s<e.length;s++){let o=e[s-1],r=e[s],a=(h,d,l)=>[L(o.x-Math.sin(o.angle)*d,r.x-Math.sin(r.angle)*d,h),l,L(o.z+Math.cos(o.angle)*d,r.z+Math.cos(r.angle)*d,h)],u=r.steps||1;for(let h=0;h<u;h++){let d=h/u,l=(h+1)/u,f=L(o.y,r.y,d),p=L(o.y,r.y,l),m=r.steps?Math.max(f,p):f,g=r.steps?m:p,y=(M,x,_,v)=>c.quad(a(d,M,m+_),a(d,x,m+_),a(l,x,g+_),a(l,M,g+_),v);y(-i,i,0,n?11489346:r.steps?15063745:14272681);for(let M of[-1,1]){let x=i*M,_=v=>Math.max(-.25,L(o.ground,r.ground,v)-.35);c.quad(a(d,x,m),a(l,x,g),a(l,x,_(l)),a(d,x,_(d)),8750976),n&&y(x*.85,x*.92,.035,16116695)}if(r.steps){let M=p>f?d:l;c.quad(a(M,-i,f),a(M,i,f),a(M,i,p),a(M,-i,p),9010800);let x=L(M,p>f?l:d,.16);c.quad(a(M,-i,m+.012),a(M,i,m+.012),a(x,i,m+.012),a(x,-i,m+.012),11905422)}n&&s%3!==0&&y(-.075,.075,.035,16773071)}}}function wl(c,t,e,n){for(let i of[-1,1])for(let{kind:s,offset:o}of Me(t,i))for(let r=1;r<e.length;r++){let a=e[r-1],u=e[r];if(n.some(l=>ci(l,t,a,u,i)))continue;let h=(l,f,p)=>[l.x-i*(o+f)*Math.sin(l.angle),l.y+p,l.z+i*(o+f)*Math.cos(l.angle)],d=(l,f,p,m,g)=>i>0?c.quad(h(a,l,f),h(a,p,m),h(u,p,m),h(u,l,f),g):c.quad(h(a,p,m),h(a,l,f),h(u,l,f),h(u,p,m),g);if(s==="foot"?c.paint(t,"walk",h(a,i>0?0:3,.18),h(a,i>0?3:0,.18),h(u,i>0?3:0,.18),h(u,i>0?0:3,.18),13223351,a.length/3,u.length/3):d(0,.18,3,.18,10835271),s==="foot"&&!t.textures?.walk){for(let l=Math.ceil(a.length/2)*2;l<u.length;l+=2){let f=(y,M)=>{let x=(y-a.length)/(u.length-a.length),_=h(a,M,.186),v=h(u,M,.186);return[L(_[0],v[0],x),L(_[1],v[1],x),L(_[2],v[2],x)]},p=Math.min(l+.024,u.length),m=i>0?0:2.82,g=2.82-m;c.quad(f(l,m),f(l,g),f(p,g),f(p,m),11250078)}d(1.38,.187,1.403,.187,11250078)}o===t.w*.5+.7+(Zt(t,i)?6.5:0)&&d(0,.18,0,-.52,10722962),d(3,.18,3,-1.7,9671050),d(2.82,.2,3,.2,16313299),s==="bike"&&r%3&&d(1.43,.22,1.57,.22,16772574)}}function Tl(c,t,e,n,i,s,o,r=[]){let{w:a,kind:u}=n,h=u==="rail",d=u==="pier",l=u==="tunnel",f=t.settings.size/1e3,p=s.filter(x=>x.links.some(_=>_.route===n)),m=qe(a,1.18),g=qe(a),y=qe(a,.54),M=0;for(let x=1;x<i.length;x++){let _=i[x-1],v=i[x],S=(yi(n,_)||yi(n,v))&&!l,w=p.find(T=>Math.abs(T.links.find(E=>E.route===n).at-(_.length+v.length)*.5)<T.radius),b=(T,E,R)=>[T.x-Math.sin(T.angle)*E,T.y+R,T.z+Math.cos(T.angle)*E],A=(T,E,R,P,I)=>T<=E?e.quad(b(_,T,R),b(_,E,P),b(v,E,P),b(v,T,R),I):e.quad(b(_,E,P),b(_,T,R),b(v,T,R),b(v,E,P),I);if(h||d){let T=w?.kind==="crossing"?-.06:0;A(-a/2,a/2,T,T,h?10524040:12620901)}else e.paint(n,"surface",b(_,-a/2,0),b(_,a/2,0),b(v,a/2,0),b(v,-a/2,0),5397344,_.length/a,v.length/a);for(let T of[-1,1]){let E=T*a/2,R=T*(Z(n,T)+.7);if(w||A(E,E,0,-1.7,9737617),w||A(E,E+T*.7,0,.18,12171436),!w&&Zt(n,T)&&(A(E+T*.35,E+T*7.2,.09,.09,7831169),A(E+T*7.2,E+T*7.2,.1,-1.7,8685186)),S&&!d&&!w&&(A(R,R,-1.66,.16,9674661),A(R,R,.15,1.55,14342088),A(R,R-T*.65,1.55,1.55,16315102)),n.base==="solid"||n.base==="slope"){let P=I=>{let D=Math.max(0,I.y-I.ground),[N,,B]=b(I,R+(n.base==="slope"?T*D*1.25:0),0);return[N,z(t,N,B)-.35,B]};e.quad(b(_,R,.04),b(v,R,.04),P(v),P(_),n.base==="solid"?10065804:8825169)}}if(S&&A(-Z(n,-1)-.65,Z(n,1)+.65,-1.65,-1.65,11317420),h){let T=n.tracks??1,E=a/T;for(let R=0;R<T;R++){let P=-a/2+E*(R+.5);if(w?.kind!=="crossing")for(let I=Math.ceil(_.length/2.5)*2.5;I<v.length;I+=2.5){let D=rt(ft(i,I),P);e.box(D.x,D.y,D.z,.76,.22,E*.83,D.angle,6641998)}for(let I of[-1,1]){let D=P+I*E*.22,N=X=>{let H=p.find(Q=>Q.kind==="crossing"&&V(Q,X)<Q.radius+5);return H?.045+.305*F((V(H,X)-H.radius)/5):.35},B=D-E*.035,O=D+E*.035;e.quad(b(_,B,N(_)),b(_,O,N(_)),b(v,O,N(v)),b(v,B,N(v)),3753290);for(let X of[B,O])e.quad(b(_,X,N(_)),b(_,X,0),b(v,X,0),b(v,X,N(v)),5002069)}}}else if(d)e.box(_.x,_.y,_.z,1,.25,a*.94,_.angle,10516818);else if(!w&&n.line!=="off"){let{count:T,divider:E}=Ve(n);for(let R=1;R<T;R++){let P=a*(R/T-.5),I=R===E,D=I&&(n.line==="solid"||n.line==="double"),N=10*Math.floor((_.length+5)/10),B=D?_.length:Math.max(_.length,N),O=D?v.length:Math.min(v.length,N+5);if(O<=B)continue;let X=(Q,at)=>{let W=(Q-_.length)/(v.length-_.length),j=b(_,at,.09),$=b(v,at,.09);return[L(j[0],$[0],W),L(j[1],$[1],W),L(j[2],$[2],W)]},H=I&&n.line!=="double"?.18:.12;for(let Q of I&&n.line==="double"?[-.28,.28]:[0]){let at=P+Q;e.paint(n,"stripe",X(B,at-H),X(B,at+H),X(O,at+H),X(O,at-H),D&&n.region!=="gb"?15645280:16052696,B/5,O/5)}}}if(S&&!r.some(T=>Math.abs(_.length-T.at)<=T.radius)&&(_.length>=M||x===i.length-1&&_.length>M-(n.spacing??24)*.6/f)){M=_.length+(n.spacing??(d?13:24))/f;for(let T of[-1,1]){let[E,R,P]=b(_,T*a*.33,0),I=Math.min(R-1,z(t,E,P)-1);R-I>1.65&&e.box(E,I,P,2.4,R-I-1.42,2.4,_.angle,d?7689285:12961471)}}if(n.lamps&&!w&&Math.floor(_.length/32)!==Math.floor(v.length/32)){let T=rt(_,Z(n,1)+.3);e.box(T.x,T.y,T.z,.24,7,.24,T.angle,4740960);let E=rt(T,-1.6);e.box(E.x,T.y+6.85,E.z,.62,.22,3.4,T.angle,4543330);let R=rt(T,-2.62);e.box(R.x,T.y+6.65,R.z,.64,.2,1.3,T.angle,16768666),c.push({x:R.x,y:T.y+6.58,z:R.z,angle:T.angle+Math.PI,id:n.id??"",layer:"road"})}if(l){let T=(E,R,P,I)=>{let D=b(E,R,P);return[D[0]+Math.cos(E.angle)*I,D[1],D[2]+Math.sin(E.angle)*I]};for(let E=1;E<g.length;E++){let[R,P]=g[E-1],[I,D]=g[E],[N,B]=y[E-1],[O,X]=y[E];A(R,I,P,D,E===1||E===g.length-1?4870747:3160644),A(N,O,B,X,9016474);for(let[H,Q]of[[_,-1],[v,1]]){if(Q<0?x!==1:x!==i.length-1)continue;let[at,W]=m[E-1],[j,$]=m[E],nt=Q*1.35;e.quad(T(H,R,P,nt),T(H,I,D,nt),T(H,j,$,nt),T(H,at,W,nt),E%3===0?13357518:11779518),e.quad(T(H,R,P,nt),b(H,R,P),b(H,I,D),T(H,I,D,nt),5530475),e.quad(T(H,at,W,nt),T(H,j,$,nt),b(H,j,$),b(H,at,W),9608863),e.quad(b(H,at,W),b(H,j,$),b(H,O,X),b(H,N,B),8622225)}}for(let E of[-1,1]){let R=E*a*.506;A(R,R,0,a*.155,9016216),A(R,R,a*.155,a*.17,14988642),A(a*.425*E,a*.425*E,0,.2,6450806),A(a*.425*E,a*.51*E,.2,.2,10266282),A(a*.385*E,a*.396*E,.061,.061,16182224);let P=O=>[a*.503*E*Math.cos(O),a*(.25+.394*Math.sin(O))],[I,D]=P(Math.PI/4),[N,B]=P(Math.PI/3);A(I,N,D,B,2240055),x%3===1&&A(L(I,N,.32)-E*.02,L(I,N,.68)-E*.02,L(D,B,.32)-.04,L(D,B,.68)-.04,16773062)}}}if(n.base==="solid"||n.base==="slope")for(let x of[i[0],i.at(-1)]){let _=[-1,1].map(S=>rt(x,S*(Z(n,S)+.7))),v=[-1,1].map(S=>rt(x,S*(Z(n,S)+.7+(n.base==="slope"?(x.y-x.ground)*1.25:0))));e.quad([_[0].x,x.y,_[0].z],[_[1].x,x.y,_[1].z],[v[1].x,z(t,v[1].x,v[1].z)-.35,v[1].z],[v[0].x,z(t,v[0].x,v[0].z)-.35,v[0].z],10000265)}for(let x of xn(n,i,p)){let _=x.divider;e.box(_.x,_.y+.1,_.z,5.6,.07,.19,_.angle,16774349),e.box(x.x+2.25*Math.cos(x.angle),x.y+.13,x.z+2.25*Math.sin(x.angle),.32,.18,1.55,x.angle,16172642)}if(n.kind==="road")for(let x of p){let _=x.links.find(v=>v.route===n);if(!(x.kind==="crossing"||x.continuation))for(let v of[-1,1]){let S=_.at+v*(x.radius+1.6);if(S<1.6||S>i.at(-1).length-1.6)continue;let w=ft(i,S),b=(A,T,E,R,P,I)=>{let D=(N,B)=>[T.x+N*Math.cos(I)-B*Math.sin(I),T.y+.18,T.z+N*Math.sin(I)+B*Math.cos(I)];e.paint(n,A,D(-P/2,E-R/2),D(-P/2,E+R/2),D(P/2,E+R/2),D(P/2,E-R/2),15658718)};if(n.crosswalk!==!1)if(n.textures?.crosswalk)b("crosswalk",w,0,a*.86,2.4,w.angle);else{let A=Math.max(4,Math.round(a*.7));for(let T=0;T<A;T++)b("crosswalk",w,((T+.5)/A-.5)*a*.88,a*.43/A,2.1,w.angle)}if(n.arrows||n.textures?.sign){let A=S+v*4.5;if(A<2||A>i.at(-1).length-2)continue;let T=ft(i,A),E=T.angle+(v>0?Math.PI:0),{forward:R,back:P,count:I}=Ve(n);for(let D=0;D<(v>0?P:R);D++){let N=rt(T,Hr(n,-v,D));if(n.textures?.sign)b("sign",N,0,Math.min(2.6,a/I*.85),3.8,E);else{b("sign",N,0,.32,2.9,E);for(let B of[-1,1]){let O=rt({...N,angle:E},B*.39);b("sign",{...O,x:O.x+Math.cos(E),z:O.z+Math.sin(E)},0,.3,1.26,E-B*.78)}}}}}}for(let x of p)if(x.links[0].route===n)if(x.kind==="crossing"){let _=x.links.find(S=>S.route.kind==="road"),v=ft(o.get(_.route),_.at).angle;for(let S of[-1,1]){let w=(Z(_.route,S)+1.4)*S,b=-S*(x.radius+2),A=x.x+b*Math.cos(v)-w*Math.sin(v),T=x.z+b*Math.sin(v)+w*Math.cos(v);e.box(A,x.y-1,T,.23,4.6,.23,v,3686467);for(let E of[-1,1]){let R=(P,I)=>[A-P*Math.sin(v),x.y+3+I+E*P*.75,T+P*Math.cos(v)];e.quad(R(-.76,-.105),R(.76,-.105),R(.76,.105),R(-.76,.105),E===1?16381676:14897985)}}}else if(x.kind==="switch"||x.kind==="railcross")e.box(x.x,x.y+.38,x.z,3,.24,.9,x.angle,3620676);else{let _=Math.max(...x.links.map(S=>S.route.w))*.505,v=S=>[x.x+Math.cos(S)*_,x.y+.035,x.z+Math.sin(S)*_];for(let S=0;S<24;S++)e.tri([x.x,x.y+.035,x.z],v((S+1)*Math.PI/12),v(S*Math.PI/12),5397344)}}var Is=new Map;function El(c,t,e){let n=new Map;for(let i of e.objects)if(i.kind==="tree"){let s=i.style<.79?Math.floor(i.style/.79*6):i.style<.9?6:7;n.has(s)||n.set(s,[]),n.get(s).push(i)}for(let[i,s]of n){if(!Is.has(i)){let h=new ui("forest");yl(h,{kind:"tree",x:0,z:0,w:10,d:10,h:20,angle:0,style:[.045,.18,.3,.44,.56,.73,.85,.96][i]},0),Is.set(i,h.mesh())}let o=Is.get(i),r=new Be(o.geometry,o.material,s.length);r.name="forest",r.castShadow=r.receiveShadow=!0;let a=new dt,u=new C;s.forEach((h,d)=>{a.makeRotationY(-h.angle).scale(u.set(h.w/10,h.h/20,h.w/10)),a.setPosition(h.x,z(e,h.x,h.z),h.z),r.setMatrixAt(d,a)}),c.add(r),t.set(r,s.map((h,d)=>({entity:h,end:d+1})))}}function Al(c){let t=c.children.filter(l=>l instanceof Be&&l.name==="forest"),e=t.reduce((l,f)=>l+f.geometry.getAttribute("position").count*f.count,0);if(!e)return;let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),o=0,r=new dt,a=new G,u=new C;for(let l of t){let f=l.geometry.attributes;for(let p=0;p<l.count;p++){l.getMatrixAt(p,r),a.getNormalMatrix(r),s.set(f.color.array,o);for(let m=0;m<f.position.count;m++)u.fromBufferAttribute(f.position,m).applyMatrix4(r).toArray(n,o),u.fromBufferAttribute(f.normal,m).applyNormalMatrix(a).toArray(i,o)}c.remove(l)}let h=new _e;h.setAttribute("position",new vt(n,3)),h.setAttribute("normal",new vt(i,3)),h.setAttribute("color",new vt(s,3));let d=new re(h,t[0].material);d.name="forest",c.add(d)}function Ls(c,t=!1){Br(c);let e=[],n=new fn,i=new Map,s=new Map,o=Object.fromEntries(Object.keys(Wr).map(l=>[l,new ui(l)]));for(let l of c.routes)l.kind!=="river"&&l.kind!=="foot"&&l.kind!=="bike"&&s.set(l,Ze(c,l));let{junctions:r,clearances:a}=Gs(s,c.settings.size/1e3),u=li(s,r),h=Hs(c,s);_l(h,o.terrain,o.water);let d=hi(c,s,r,h);for(let l of c.routes){if(l.kind==="river")continue;if(l.kind==="foot"||l.kind==="bike"){let{profile:m}=ke(c,l);Sl(o.paths,l,m),o.paths.end(l);continue}let f=o[Gr(l)],p=s.get(l);if((l.kind==="road"||l.kind==="rail")&&(l.left||l.right)){for(let m of u)if(m.route===l)for(let g=1;g<m.points.length;g++){let y=m.points[g-1],M=m.points[g],x=(_,v)=>{let S=rt(_,v);return[S.x,S.y+.18,S.z]};if(m.inner){let _=m.origin,v=S=>{let w=rt(S,1.52);return[w.x,S.y-.055,w.z]};o.road.tri([_.x,_.y-.055,_.z],v(M),v(y),5397344)}o.paths.quad(x(y,-1.5),x(y,1.5),x(M,1.5),x(M,-1.5),m.kind==="bike"?10835271:13223351)}wl(o.paths,l,p,r),o.paths.end(l)}Tl(e,h,f,l,p,r,s,a.get(l)),f.end(l)}for(let l of c.objects){if((l.kind==="station"||l.kind==="stop")&&(l.offset??0)>1.5){let m=l.kind==="station"?o.rail:o.road,g=z(c,l.x,l.z)+(l.offset??0),y=Math.max(2,Math.ceil(l.w/18));for(let M=0;M<y;M++)for(let x of[-1,1]){let _=(M/(y-1)-.5)*l.w*.8,v=x*l.d*.31,S=l.x+_*Math.cos(l.angle)-v*Math.sin(l.angle),w=l.z+_*Math.sin(l.angle)+v*Math.cos(l.angle),b=Math.min(g-.1,z(c,S,w)-.35);m.box(S,b,w,1.5,g-b,1.5,l.angle,11120297)}m.box(l.x,g-1.6,l.z,l.w,1.6,l.d,l.angle,12105904),m.end(l)}let f=o[Gr(l)],p=z(c,l.x,l.z)+(l.offset??0);if(l.kind!=="tree"){{let m=d.doors.get(l),g=l.kind==="lamp"?z(h,l.x,l.z)+(l.offset??0):p;l.kind==="lamp"&&e.push({x:l.x-Math.sin(l.angle)*2,y:g+l.h-.28,z:l.z+Math.cos(l.angle)*2,angle:l.angle,id:l.id??"",layer:"buildings"}),bl(f,l,g,m),m&&vl(h,f,o.paths,l,m)}f.end(l)}}for(let l of Object.values(o)){for(let[p,m]of l.textures){if(!m.pos.length)continue;let g=m.mesh();g.userData.paint=p,n.add(g),i.set(g,m.ranges)}if(!l.pos.length)continue;let f=l.mesh();n.add(f),i.set(f,l.ranges)}return El(n,i,h),t&&Al(n),{root:n,ownership:i,tracks:s,junctions:r,access:d,graded:h,lights:e}}var Xr={resident:"Bewohner",staff:"Angestellte",vendor:"Verkauf",quest:"Questgeber",visitor:"Besuch"},Rl=c=>$t(c)&&(c.role==="home"||c.role==="npc"),Cl=c=>$t(c)&&c.role!=="decor";var pi=2,fi=c=>F(Math.round((c+500)/pi),0,500),di=c=>c*pi-500,mi=class{constructor(t,e,n=[],i=hi(t,e,n)){this.access=i;this.offset=J(t).min;let s=this.cols=500*J(t).count+1;this.count=s*501,this.steps=[1,-1,s,-s,s+1,s-1,-s+1,-s-1],this.floor=new Float32Array(this.count),this.cost=new Float32Array(this.count),this.stairs=new Uint8Array(this.count),this.components=new Int32Array(this.count);for(let r=0;r<this.count;r++){let a=this.floor[r]=z(t,this.xCoord(r%this.cols),di(Math.floor(r/this.cols)));this.cost[r]=0}let o=(r,a,u)=>{let h=this.xCell(r.x-a),d=this.xCell(r.x+a),l=fi(r.z-a),f=fi(r.z+a);for(let p=l;p<=f;p++)for(let m=h;m<=d;m++)u(p*this.cols+m,this.xCoord(m),di(p))};for(let{a:r,b:a,width:u,stairs:h,crossing:d}of i.spans){let l=a.x-r.x,f=a.z-r.z,p=Math.hypot(l,f);if(!p)continue;let m=Math.max(1.7,u*.5);o(r,p+m,(g,y,M)=>{let x=((y-r.x)*l+(M-r.z)*f)/(p*p),_=F(x);if(Math.hypot(y-r.x-_*l,M-r.z-_*f)>m)return;let v=L(r.y,a.y,_);this.cost[g]&&(x<0||x>1||this.floor[g]>v+.6)||(this.stairs[g]=h?1:0,this.floor[g]=v,this.cost[g]=d?1.15:1)})}for(let r of t.objects)this.items.set(r.id,r),!(!$t(r)||["plaza","parking","stop"].includes(r.kind))&&o(r,Math.hypot(r.w,r.d)*.5+2,(a,u,h)=>{je(r,{x:u,z:h},.9)&&(this.cost[a]=0)})}access;cols;count;offset;steps;xCell=t=>F(Math.round((t-this.offset)/pi),0,this.cols-1);xCoord=t=>t*pi+this.offset;floor;cost;items=new Map;trips=new Map;stairs;point(t){return{x:this.xCoord(t%this.cols),z:di(Math.floor(t/this.cols)),y:this.floor[t]}}entrance(t){let e=this.access.doors.get(t)?.link;if(!e)return-1;let{x:n,z:i}=e,s=-1,o=2.4;for(let r=fi(i-3);r<=fi(i+3);r++)for(let a=this.xCell(n-3);a<=this.xCell(n+3);a++){let u=r*this.cols+a,h=Math.hypot(this.xCoord(a)-n,di(r)-i);this.cost[u]&&h<o&&Math.abs(e.y-this.floor[u])<1.8&&(o=h,s=u)}return s}components;componentCount=0;labels=new Map;component(t){if(this.labels.has(t))return this.labels.get(t);let e=this.entrance(t);if(e>=0&&!this.components[e]){let i=++this.componentCount,s=[e];for(this.components[e]=i;s.length;){let o=s.pop();for(let r of this.steps){let a=o+r;!this.components[a]&&this.stepDistance(o,a)&&(this.components[a]=i,s.push(a))}}}let n=e<0?0:this.components[e];return this.labels.set(t,n),n}connected(t,e){return!!this.component(t)&&this.component(t)===this.component(e)}stepDistance(t,e){if(!this.cost[e]||Math.abs(t%this.cols-e%this.cols)>1)return 0;let n=Math.abs(t-e)!==this.cols&&Math.abs(t-e)!==1;if(n&&(!this.cost[t-t%this.cols+e%this.cols]||!this.cost[e-e%this.cols+t%this.cols]))return 0;let i=n?Math.SQRT2:1;return Math.abs(this.floor[t]-this.floor[e])>(this.stairs[t]&&this.stairs[e]?2.3:1.55)*i?0:i}trip(t){let e=t.home+"/"+t.goal,n=this.trips.get(e);if(n)return n;let i=this.items.get(t.home),s=this.items.get(t.goal),o=i&&Rl(i)?this.entrance(i):-1,r=s&&Cl(s)?this.entrance(s):-1,a=i&&this.access.doors.get(i),u=s&&this.access.doors.get(s),h=o>=0&&r>=0&&i!==s?this.route(o,r):[];if(h.length&&a?.link&&u?.link){h.unshift(a.step,a.link),h.push(u.link,u.step);for(let f=h.length-1;f>0;f--)V(h[f],h[f-1])<.001&&Math.abs(h[f].y-h[f-1].y)<.001&&h.splice(f,1)}let d=0;for(let f=1;f<h.length;f++)d+=Math.hypot(V(h[f],h[f-1]),h[f].y-h[f-1].y);let l={home:o>=0?a?.step:void 0,goal:r>=0?u?.step:void 0,path:h,length:d,issue:i?o<0?"Gehweg am Haus fehlt":s?r<0?"Gehweg am Ziel fehlt":i===s?"Anderes Ziel w\xE4hlen":h.length?"":"Gehwege getrennt":"Ziel zuweisen":"Zuhause zuweisen"};return this.trips.size>=256&&this.trips.clear(),this.trips.set(e,l),l}route(t,e){let n=new Float32Array(this.count).fill(1/0),i=new Int32Array(this.count),s=new Uint8Array(this.count),o=[],r=(u,h)=>{let d=o.length;for(;d;){let l=d-1>>1;if(o[l][1]<=h)break;o[d]=o[l],d=l}o[d]=[u,h]},a=()=>{let[u]=o[0],h=o.pop();if(o.length){let d=0;for(;d*2+1<o.length;){let l=d*2+1;if(l+1<o.length&&o[l+1][1]<o[l][1]&&l++,o[l][1]>=h[1])break;o[d]=o[l],d=l}o[d]=h}return u};for(n[t]=0,r(t,0);o.length;){let u=a();if(!s[u]){if(s[u]=1,u===e){let h=[this.point(e)];for(let d=e;d!==t;)d=i[d],h.push(this.point(d));return h.reverse()}for(let h of this.steps){let d=u+h,l=this.stepDistance(u,d);if(!l||s[d])continue;let f=Math.abs(this.floor[u]-this.floor[d]),p=n[u]+l*(this.cost[u]+this.cost[d])*.5+f*.6;p>=n[d]||(i[d]=u,n[d]=p,r(d,p+Math.hypot(d%this.cols-e%this.cols,Math.floor(d/this.cols)-Math.floor(e/this.cols))))}}}return[]}};function Pl(c,t){let e=c.geometry.getAttribute("position"),n=c.geometry.getAttribute("color"),i=new Uint8Array(e.count*16),s=new DataView(i.buffer);for(let u=0;u<e.count;u++){let h=u*16;s.setFloat32(h,e.getX(u)*t,!0),s.setFloat32(h+4,e.getZ(u)*t,!0),s.setFloat32(h+8,e.getY(u)*t,!0),i[h+12]=Math.round(n.getX(u)*255),i[h+13]=Math.round(n.getY(u)*255),i[h+14]=Math.round(n.getZ(u)*255),i[h+15]=255}let o="";for(let u=0;u<i.length;u+=16384)o+=String.fromCharCode(...i.subarray(u,u+16384));let r=c.geometry.getAttribute("uv"),a=r?Array.from({length:r.count},(u,h)=>({X:r.getX(h),Y:r.getY(h)})):void 0;return{Layer:c.name,Buffer:btoa(o),MaterialKey:c.userData.paint??c.name,UVs:a}}function Ds(c,t){let e=c.settings.size/10,n=(l,f,p)=>({X:l*e,Y:f*e,Z:p*e}),i=[],s=new Map(c.routes.map((l,f)=>[l,f])),o=(l,f,p,m,g,y,M,x=[0,0,0],_=[],v=0)=>{let S=(Math.imul(Math.round(f*1e3),2654435761)^Math.imul(Math.round(p*1e3),1597334677)^Math.round(v*99991)^c.settings.seed)>>>1,w=M>=0?y==="Base"||y==="Entrance"||y==="Doorstep"||y==="WalkConnection"||y==="Roof"?c.objects[M]:c.routes[M]:void 0,b=w&&"x"in w?w:void 0;return{ObjectId:w?.id??"",Label:b?.label??"",Usage:b?.role??"",Architecture:b?.architecture??"",Roof:b?.roof??"auto",Slot:l,SocketName:y,OwnerIndex:M,Seed:S,Position:n(f,p,m),Yaw:g*180/Math.PI,Size:n(x[0],x[1],x[2]),Links:_}};for(let[l,f]of c.objects.entries()){let p=z(f.kind==="tree"||f.kind==="lamp"?t.graded:c,f.x,f.z)+(f.offset??0);i.push(o(f.kind,f.x,f.z,p,f.angle,"Base",l,[f.w,f.d,f.h],[],f.style));let m=t.access.doors.get(f);if(!m)continue;let{door:g,step:y,link:M,angle:x}=m;i.push(o("doorstep",y.x,y.z,y.y,x,"Doorstep",l)),M&&i.push(o("walkConnection",M.x,M.z,M.y,x,"WalkConnection",l,[],[s.get(m.route)])),i.push(o("entrance",g.x,g.z,g.y,x,"Entrance",l)),i.push(o("roof",f.x,f.z,p+f.h,f.angle,"Roof",l))}for(let l of t.junctions)i.push({...o(l.kind,l.x,l.z,l.y,l.angle,"Junction",-1,[0,0,0],l.links.map(f=>s.get(f.route))),Distances:l.links.map(f=>f.at*e)});let r=c.routes.map((l,f)=>{let p=l.kind==="river"?l.points.map((m,g)=>{let y=l.points[Math.max(g-1,0)],M=l.points[Math.min(g+1,l.points.length-1)];return{x:m.x,z:m.z,y:0,ground:z(c,m.x,m.z),angle:Math.atan2(M.z-y.z,M.x-y.x),length:0}}):t.tracks.get(l)??ke(c,l).profile;for(let m of["Start","End"]){let g=m==="Start"?p[0]:p.at(-1);i.push(o(l.kind+"End",g.x,g.z,g.y,g.angle+(m==="Start"?Math.PI:0),m,f))}if(l.kind==="road"||l.kind==="rail"){for(let g of xn(l,p,t.junctions))i.push(o("parkingBay",g.x,g.z,g.y+.18,g.angle,"Parking",f));let m=(l.kind==="road"?2800:4200)/e;for(let g=m/2;g<p.at(-1).length;g+=m){if(t.junctions.some(M=>M.links.some(x=>x.route===l&&Math.abs(x.at-g)<M.radius+3)))continue;let y=rt(ft(p,g),Z(l,1)+.45);i.push(o(l.kind==="road"?"streetlight":"catenary",y.x,y.z,y.y+.2,y.angle,"Side",f))}}return{RouteId:l.id??"",Region:l.region??c.settings.country??"de",Traffic:l.traffic??"right",Limit:l.limit??50,Marking:l.line??"dash",Crosswalk:l.crosswalk!==!1,Arrows:l.arrows!==!1,Lamps:!!l.lamps,Kind:l.kind,Width:l.w*e,PointWidths:l.kind==="river"?l.points.map(m=>(m.width??l.w)*e):[],Depth:(l.depth??0)*e,Shore:l.shore??"natural",BeachWidth:(l.beach??12)*e,BankWidth:(l.bank??0)*e,ForwardLines:l.kind==="road"?Ve(l).forward:0,Lines:l.kind==="rail"?l.tracks??1:l.kind==="road"?l.lanes??2:1,Support:l.base??"auto",Branch:!!l.branch,Left:l.left??"none",Right:l.right??"none",Parking:l.parking??"none",ParkingAngle:l.parkAngle??45,Points:p.map(m=>n(m.x,m.z,m.y))}}),a=c.people?.length?new mi(c,t.tracks,t.junctions,t.access):void 0,u=l=>n(l.x,l.z,l.y),h=(c.people??[]).map(l=>{let f=a.trip(l);return{CharacterId:l.id,Label:l.name,Role:l.role,Avatar:l.avatar,HomeId:l.home,GoalId:l.goal,HeightCm:l.cm,SpeedCm:l.speed,StartHour:l.start,EndHour:l.end,Enabled:l.enabled,HasSpawn:!!f.home,HasGoal:!!f.goal&&!!f.path.length,Spawn:f.home?u(f.home):void 0,Destination:f.goal?u(f.goal):void 0,PreviewPath:f.path.map(u)}}),d=t.root.children.filter(l=>!["buildings","forest"].includes(l.name)).map(l=>Pl(l,e));return{Format:"levelbox-ue-1",MapName:c.name,Hour:c.hour??14,Tiles:{...J(c),left:c.tiles?.left??0,right:c.tiles?.right??0},Lights:zr(c,t.lights),Characters:h,Images:c.images??{},Quests:(c.quests??[]).map(l=>({QuestId:l.id,Label:l.name,Steps:l.steps,Objectives:l.notes??[],Description:l.description??""})),Seed:c.settings.seed,Routes:r,Sockets:i,Surfaces:d}}function Us(c){try{if(c.length>32e6)throw Error();let t=JSON.parse(c),e=t.settings;String(t.format)==="mapform-1"&&(t.format="levelbox-1");let n=(f,p,m)=>Number.isFinite(f)&&f===F(f,p,m);if(t.tiles!==void 0&&(!t.tiles||![t.tiles.left,t.tiles.right].every(f=>Number.isInteger(f)&&f>=0)||J(t).count>5)||t.hour!==void 0&&!n(t.hour,0,24))throw Error();let{min:i,max:s,nx:o}=J(t),r=({x:f,z:p})=>n(f,i-1,s+1)&&n(p,-501,501),a=({w:f})=>n(f,1,100);if(t.format!=="levelbox-1"||typeof t.name!="string"||t.name.length>64||!["flat","coast","valley","mountains"].includes(e.land)||![500,1e3,2e3,4e3].includes(e.size)||typeof e.town!="boolean"||![e.relief,e.density,e.water].every(f=>n(f,0,100))||!n(e.seed,0,999999)||t.heights.length!==(st+1)*(o+1)||!t.heights.every(f=>n(f,-36,390))||e.maxSlope!==void 0&&!n(e.maxSlope,5,50)||t.ground!==void 0&&(t.ground.length!==t.heights.length||!t.ground.every(f=>n(f,-36,390)))||t.routes.some(f=>f.kind==="river")!==!!t.ground||t.routes.length>1e3||t.objects.length>15e3||!t.objects.every(f=>(f.face===void 0||typeof f.face=="string"&&Object.hasOwn(sr,f.face))&&(f.doorOffset===void 0||n(f.doorOffset,-75,75))&&r(f)&&a(f)&&n(f.h,1,200)&&n(f.d,1,100)&&n(f.angle,-50,50)&&n(f.style,0,1)&&(f.offset===void 0||n(f.offset,-500,500))&&["house","tower","shop","plaza","stop","station","tree","parking","fuel","konbini","bench","signpost","lamp","rock"].includes(f.kind)&&!("points"in f))||!t.routes.every(f=>["road","pier","tunnel","rail","foot","bike","river"].includes(f.kind)&&[f.left,f.right].every(p=>p===void 0||(f.kind==="road"||f.kind==="rail")&&typeof p=="string"&&Object.hasOwn(Ri,p))&&(f.stairs===void 0||f.kind==="foot"&&typeof f.stairs=="string"&&Object.hasOwn(nr,f.stairs))&&(f.grade===void 0||n(f.grade,1,100))&&(f.lift===void 0||n(f.lift,0,20))&&(f.base===void 0||typeof f.base=="string"&&Object.hasOwn(tr,f.base))&&(f.parking===void 0||typeof f.parking=="string"&&Object.hasOwn(er,f.parking))&&(f.parkAngle===void 0||[30,45,60,90].includes(f.parkAngle))&&(f.tracks===void 0||[1,2,3,4].includes(f.tracks))&&(f.branch===void 0||typeof f.branch=="boolean")&&(f.spacing===void 0||n(f.spacing,5,100))&&[f.startHeight,f.endHeight].every(p=>p===void 0||n(p,0,60))&&(f.kind==="river"?!!f.knots&&n(f.w,we,$e)&&n(f.bank??18,6,64)&&n(f.beach??0,0,80)&&["natural","sand","rock","meadow"].includes(f.shore??"natural")&&n(f.depth??12,2,34)&&f.points.every(p=>p.width===void 0||n(p.width,we,$e)):a(f))&&f.points.length>=2&&f.points.every(r)))throw Error();let u=0;for(let f of t.routes)for(let p=1;p<f.points.length;p++){let m=f.points[p],g=f.points[p-1];u+=1+Math.hypot(m.x-g.x,m.z-g.z)/4}if(u>5e4)throw Error();let h=f=>typeof f=="string"&&/^[a-zA-Z0-9]{1,48}$/.test(f),d=f=>typeof f=="string"&&f.length<=60,l=new Set;for(let f of[...t.routes,...t.objects]){if(f.id){if(!h(f.id)||l.has(f.id))throw Error();l.add(f.id)}if(f.architecture&&!Object.hasOwn(Ai,f.architecture))throw Error()}for(let f of t.objects)if(f.attached!==void 0&&!h(f.attached)||f.label!==void 0&&!d(f.label)||f.source&&!h(f.source)||f.role&&!Object.hasOwn(Ks,f.role))throw Error();if(t.reference&&(!r(t.reference)||!n(t.reference.cm,120,225)||!n(t.reference.yaw,0,360)))throw Error();if(t.islandRecipe!==void 0){let f=t.islandRecipe;if(!Number.isInteger(f.seed)||!n(f.seed,0,999999)||!n(f.variation,0,100)||!n(f.trees,0,100)||!n(f.peak,5,180)||!n(f.beach,4,50)||!Array.isArray(f.outline)||f.outline.length<3||f.outline.length>512||!f.outline.every(r))throw Error()}if(t.people!==void 0){if(!Array.isArray(t.people)||t.people.length>128)throw Error();for(let f of t.people){if(!h(f.id)||l.has(f.id)||!d(f.name)||!f.name.trim()||typeof f.avatar!="string"||!/^[a-zA-Z][a-zA-Z0-9_]{0,47}$/.test(f.avatar)||typeof f.enabled!="boolean"||typeof f.role!="string"||!Object.hasOwn(Xr,f.role)||![f.home,f.goal].every(p=>p===""||h(p))||!n(f.cm,120,225)||!n(f.speed,50,350)||![f.start,f.end].every(p=>Number.isInteger(p)&&n(p,0,23)))throw Error();l.add(f.id)}}if(t.quests&&!Array.isArray(t.quests))throw Error();for(let f of t.quests??[])if(!h(f.id)||!d(f.name)||!Array.isArray(f.steps)||!f.steps.every(h)||f.notes!==void 0&&(!Array.isArray(f.notes)||f.notes.length!==f.steps.length||f.notes.some(p=>typeof p!="string"||p.length>200))||f.description!==void 0&&(typeof f.description!="string"||f.description.length>500))throw Error();if(e.country&&!Object.hasOwn(Ei,e.country)||e.styleSet&&!Object.hasOwn(Ai,e.styleSet))throw Error();for(let[f,p]of Object.entries(t.images??{}))if(!h(f)||typeof p!="string"||!/^data:image\/(png|webp|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(p))throw Error();for(let f of[...t.routes,...Object.values(t.profiles??{})]){if(f.lanes!==void 0&&(!Number.isInteger(f.lanes)||!n(f.lanes,1,8))||f.forwardLanes!==void 0&&(!Number.isInteger(f.forwardLanes)||!n(f.forwardLanes,1,Math.max(1,(f.lanes??2)-1)))||f.region&&!Object.hasOwn(Ei,f.region)||f.limit!==void 0&&!n(f.limit,1,200))throw Error();if(f.knots){if(!Array.isArray(f.knots)||f.knots.length<2||f.knots.length>5e3)throw Error();for(let p of f.knots){if(!r(p)||p.width!==void 0&&!n(p.width,we,$e))throw Error();for(let m of[p.incoming,p.outgoing])if(m&&(!n(m.x,-1001,1001)||!n(m.z,-1001,1001)))throw Error()}}for(let[p,m]of Object.entries(f.textures??{}))if(!Object.hasOwn(Qs,p)||!h(m)||!t.images?.[m])throw Error()}for(let[f,p]of Object.entries(t.profiles??{}))if(!d(f)||!n(p.w,1,100)||p.lanes===void 0||[p.left,p.right].some(m=>m!==void 0&&!Object.hasOwn(Ri,m)))throw Error();if(t.routes.some(f=>f.points.every(p=>p.x===f.points[0].x&&p.z===f.points[0].z)))throw Error();return t}catch{throw Error("Ung\xFCltige oder zu gro\xDFe Level Box-Datei.")}}var xt=require("node:fs"),qr=require("node:zlib");function Yr(c,t){let{min:n,count:i}=J(c),s=512*i,o=s*3+1,r=Buffer.alloc(o*512),a=(p,m,g,y,M)=>{if(p<0||m<0||p>=s||m>=512)return;let x=m*o+1+3*p;r[x]=Math.max(0,Math.min(g,255)),r[x+1]=Math.max(0,Math.min(y,255)),r[x+2]=Math.max(0,Math.min(M,255))};for(let p=0;p<512;p++)for(let m=0;m<s;m++){let g=1e3*m/512+n,y=1e3*p/512-500,M=z(c,g,y),x=Math.max(-36,Math.min(42,(M-z(c,g-4,y-4))*5)),_=Math.min(1,M/90),v=Math.max(0,Math.min(1,(M-70)/80)),S=Math.floor(M/16)!==Math.floor(z(c,g-1,y-1)/16)?-16:0,w=x+S;M<=0?a(m,p,30,Math.max(70,132+M*2),Math.max(108,158+M*2)):M<2.1?a(m,p,200,192,145):a(m,p,98+60*_+45*v+w,138+9*_+48*v+w,95+25*_+65*v+w)}let u=p=>Math.round((p/c.settings.size/100+.5)*511),h=p=>Math.round((p/c.settings.size/100-n/1e3)*512),d=(p,m,g,y)=>{for(let M=-g;M<=g;M++)for(let x=-g;x<=g;x++)a(p+M,m+x,...y)};for(let p of t.Sockets)if(p.SocketName==="Base"){let m=p.Slot==="tree";d(h(p.Position.X),u(p.Position.Y),m?1:2,m?[47,95,72]:[244,193,118])}for(let p of t.Routes)if(p.Kind!=="river")for(let m=1;m<p.Points.length;m++){let g=p.Points[m-1],y=p.Points[m],M=h(g.X),x=u(g.Y),_=h(y.X)-M,v=u(y.Y)-x,S=Math.max(1,Math.abs(_),Math.abs(v));for(let w=0;w<=S;w++)d(Math.round(M+w*_/S),Math.round(x+w*v/S),1,[239,241,222])}let l=p=>{let m=Buffer.alloc(4);return m.writeUInt32BE(p>>>0),m},f=(p,m)=>{let g=-1,y=Buffer.concat([Buffer.from(p),m]);for(let M of y){g^=M;for(let x=0;x<8;x++)g=g>>>1^(g&1?3988292384:0)}return Buffer.concat([l(m.length),y,l(~g)])};return Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),f("IHDR",Buffer.concat([l(s),l(512),Buffer.from([8,2,0,0,0])])),f("IDAT",(0,qr.deflateSync)(r)),f("IEND",Buffer.alloc(0))])}var Rt=process.argv[2],qt={...Ke,...JSON.parse((0,xt.readFileSync)(Rt+"/settings.json","utf8").replace(/^\uFEFF/,""))};if(!["coast","valley","mountains","flat"].includes(qt.land)||![500,1e3,2e3,4e3].includes(qt.size))throw Error("Invalid terrain or size");for(let c of["seed","relief","water","density","maxSlope"])if(!Number.isInteger(qt[c])||qt[c]<0||qt[c]>(c==="seed"?999999:100))throw Error("Invalid "+c);Math.random=Dt(qt.seed^19522);var et=(0,xt.existsSync)(Rt+"/source.json")?Us((0,xt.readFileSync)(Rt+"/source.json","utf8")):ar(qt,"Level Box \xB7 "+qt.land+" "+qt.seed);if((0,xt.existsSync)(Rt+"/edits.json")){let c=structuredClone(et),t=JSON.parse((0,xt.readFileSync)(Rt+"/edits.json","utf8"));for(let e of t){let n=et.routes.find(o=>o.id===e.id);if(!n||!["river","road","rail","foot","bike","pier"].includes(n.kind))throw Error("Route nicht gefunden");let i=Si(n),s=e.points;if(s.length<2||s.length>2048)throw Error("Ung\xFCltige Spline");n.knots=s.map(({x:o,z:r},a)=>{if(!Number.isFinite(o)||!Number.isFinite(r)||o<J(et).min-.01||o>J(et).max+.01||Math.abs(r)>500.01)throw Error("Kontrollpunkt au\xDFerhalb der Karte");if(a&&Math.hypot(o-s[a-1].x,r-s[a-1].z)<.02)throw Error("Doppelte Kontrollpunkte");let u=i[Math.round(a*(i.length-1)/(s.length-1))];return{x:o,z:r,...n.kind==="river"?{width:u.width??n.w}:{}}}),n.smooth=!0,ce(n)}if(Mn(et),yn(et,c)<0)throw Error("Kein freier Bauplatz nach Spline-\xC4nderung");Us(JSON.stringify(et))}if(process.argv.includes("--preview")){let c=et.settings.size/10,t=et.routes.map(i=>({Kind:i.kind,Points:i.points.map(s=>({X:s.x*c,Y:s.z*c}))})),e=et.objects.map(i=>({Slot:i.kind,SocketName:"Base",Position:{X:i.x*c,Y:i.z*c}}));(0,xt.writeFileSync)(Rt+"/Map.levelbox.json",JSON.stringify(et)),(0,xt.writeFileSync)(Rt+"/Preview.png",Yr(et,{Routes:t,Sockets:e}));let n=et.objects.filter(i=>i.kind==="tree").length;(0,xt.writeFileSync)(Rt+"/Summary.json",JSON.stringify({trees:n,buildings:et.objects.length-n,routes:t.length})),process.exit(0)}var gi=Ls(et),Yt=Ds(et,gi);Yt.LevelBoxGenerator={version:2,settings:et.settings};var Nt=et.settings.size/10;for(let[c,t]of et.routes.entries()){let e=Yt.Routes[c],n=Si(t);e.Controls=n.map(i=>{let s=e.Points[0],o=1/0;for(let r of e.Points){let a=Math.hypot(r.X-i.x*Nt,r.Y-i.z*Nt);a<o&&(o=a,s=r)}return{X:i.x*Nt,Y:i.z*Nt,Z:t.kind==="river"?0:s.Z}})}for(let c of Yt.Sockets){if(c.SocketName!=="Base")continue;let t=et.objects[c.OwnerIndex];if(!t||Math.abs(t.offset??0)>.001)continue;if(t.kind==="lamp"){c.Size.X=.38*Nt,c.Size.Y=t.h*.225*Nt;continue}if(t.kind==="tree"){c.Position.Z=z(gi.graded,t.x,t.z)*Nt-3;continue}if(!["house","shop","tower","station","stop","fuel","konbini"].includes(t.kind))continue;let e=1/0,n=-1/0,i=Math.min(32,Math.max(6,Math.ceil(Math.max(t.w,t.d)/2)));for(let r=0;r<=i;r++)for(let a=0;a<=i;a++){let u=t.w*(r/i-.5),h=t.d*(a/i-.5),d=z(gi.graded,t.x+u*Math.cos(t.angle)-h*Math.sin(t.angle),t.z+h*Math.cos(t.angle)+u*Math.sin(t.angle))*Nt;e=Math.min(e,d),n=Math.max(n,d)}let s=Math.max(e,Math.min(n,z(gi.graded,t.x,t.z)*Nt+32)),o=s+1-c.Position.Z;c.Position.Z=s+1,c.FoundationZ=e-Math.max(18,Nt*.4);for(let r of Yt.Sockets)r.ObjectId===c.ObjectId&&["Entrance","Roof"].includes(r.SocketName)&&(r.Position.Z+=o)}var Ns={tiles:J(et).count,lights:Yt.Lights.length,trees:0,buildings:0,routes:et.routes.length,triangles:0};for(let c of Yt.Sockets)c.SocketName==="WalkConnection"&&(c.Size={X:0,Y:0,Z:0}),c.SocketName==="Base"&&Ns[c.Slot==="tree"?"trees":"buildings"]++;for(let c of Yt.Surfaces)Ns.triangles+=Buffer.from(c.Buffer,"base64").length/48;(0,xt.writeFileSync)(Rt+"/Map.levelbox.json",JSON.stringify(et));(0,xt.writeFileSync)(Rt+"/Map.levelbox.ue.json",JSON.stringify(Yt));(0,xt.writeFileSync)(Rt+"/Preview.png",Yr(et,Yt));(0,xt.writeFileSync)(Rt+"/Summary.json",JSON.stringify(Ns));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
