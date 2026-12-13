const t=`var ex=Object.defineProperty;var nx=(kn,cn,Tn)=>cn in kn?ex(kn,cn,{enumerable:!0,configurable:!0,writable:!0,value:Tn}):kn[cn]=Tn;var je=(kn,cn,Tn)=>nx(kn,typeof cn!="symbol"?cn+"":cn,Tn);(function(){"use strict";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kn="170",cn={ROTATE:0,DOLLY:1,PAN:2},Tn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wu=0,qc=1,Tu=2,Yc=1,Au=2,Zn=3,Hn=0,Ze=1,He=2,hi=0,qi=1,jc=2,Zc=3,Kc=4,Cu=5,Ti=100,Ru=101,Pu=102,Du=103,Lu=104,Iu=200,Uu=201,Nu=202,Fu=203,Oo=204,Bo=205,Ou=206,Bu=207,zu=208,ku=209,Hu=210,Vu=211,Gu=212,Wu=213,Xu=214,zo=0,ko=1,Ho=2,Yi=3,Vo=4,Go=5,Wo=6,Xo=7,Jc=0,$u=1,qu=2,Vn=0,Yu=1,ju=2,Zu=3,$o=4,Ku=5,Ju=6,Qu=7,Qc=300,ji=301,Zi=302,qo=303,Yo=304,_r=306,jo=1e3,Ai=1001,Zo=1002,An=1003,td=1004,xr=1005,Cn=1006,Ko=1007,Ci=1008,Kn=1009,tl=1010,el=1011,zs=1012,Jo=1013,Ri=1014,Jn=1015,Ki=1016,Qo=1017,ta=1018,Ji=1020,nl=35902,il=1021,sl=1022,Rn=1023,rl=1024,ol=1025,Qi=1026,ts=1027,al=1028,ea=1029,cl=1030,na=1031,ia=1033,vr=33776,yr=33777,Mr=33778,br=33779,sa=35840,ra=35841,oa=35842,aa=35843,ca=36196,la=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,_a=37814,xa=37815,va=37816,ya=37817,Ma=37818,ba=37819,Sa=37820,Ea=37821,Sr=36492,wa=36494,Ta=36495,ll=36283,Aa=36284,Ca=36285,Ra=36286,ed=3200,nd=3201,hl=0,id=1,ui="",tn="srgb",Pi="srgb-linear",Er="linear",Me="srgb",es=7680,ul=519,sd=512,rd=513,od=514,dl=515,ad=516,cd=517,ld=518,hd=519,Pa=35044,fl="300 es",Qn=2e3,wr=2001;class Di{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tr=Math.PI/180,Da=180/Math.PI;function di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dd={DEG2RAD:Tr};class qt{constructor(t=0,e=0){qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,c=this.y-t.y;return this.x=r*n-c*s+t.x,this.y=r*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class le{constructor(t,e,n,s,r,c,a,o,l){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,o,l)}set(t,e,n,s,r,c,a,o,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=c,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[3],o=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],M=s[1],v=s[4],_=s[7],E=s[2],w=s[5],A=s[8];return r[0]=c*x+a*M+o*E,r[3]=c*m+a*v+o*w,r[6]=c*f+a*_+o*A,r[1]=l*x+h*M+d*E,r[4]=l*m+h*v+d*w,r[7]=l*f+h*_+d*A,r[2]=u*x+p*M+g*E,r[5]=u*m+p*v+g*w,r[8]=u*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],o=t[6],l=t[7],h=t[8];return e*c*h-e*a*l-n*r*h+n*a*o+s*r*l-s*c*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],o=t[6],l=t[7],h=t[8],d=h*c-a*l,u=a*o-h*r,p=l*r-c*o,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*c)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*o-l*e)*x,t[8]=(c*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,c,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*c+l*a)+c+t,-s*l,s*o,-s*(-l*c+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ia=new le;function pl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){const i=Ar("canvas");return i.style.display="block",i}const ml={};function ks(i){i in ml||(ml[i]=!0,console.warn(i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function md(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pe={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?Er:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const gl=[.64,.33,.3,.6,.15,.06],_l=[.2126,.7152,.0722],xl=[.3127,.329],vl=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[Pi]:{primaries:gl,whitePoint:xl,transfer:Er,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:_l,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:gl,whitePoint:xl,transfer:Me,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:_l,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});let is;class _d{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=Ar("canvas")),is.width=t.width,is.height=t.height;const n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=ti(r[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xd=0;class Ml{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,a=s.length;c<a;c++)s[c].isDataTexture?r.push(Ua(s[c].image)):r.push(Ua(s[c]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_d.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;class en extends Di{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=Ai,s=Ai,r=Cn,c=Ci,a=Rn,o=Kn,l=en.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=di(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jo:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jo:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null,en.DEFAULT_MAPPING=Qc,en.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,l=o[0],h=o[4],d=o[8],u=o[1],p=o[5],g=o[9],x=o[2],m=o[6],f=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(p+1)/2,E=(f+1)/2,w=(h+u)/4,A=(d+x)/4,P=(g+m)/4;return v>_&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=A/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yd extends Di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const c=n.count;for(let a=0;a<c;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ml(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends yd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bl extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Md extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,c,a){let o=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[c+0],p=r[c+1],g=r[c+2],x=r[c+3];if(a===0){t[e+0]=o,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||o!==u||l!==p||h!==g){let m=1-a;const f=o*u+l*p+h*g+d*x,M=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const E=Math.sqrt(v),w=Math.atan2(E,f*M);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const _=a*M;if(o=o*m+u*_,l=l*m+p*_,h=h*m+g*_,d=d*m+x*_,m===1-a){const E=1/Math.sqrt(o*o+l*l+h*h+d*d);o*=E,l*=E,h*=E,d*=E}}t[e]=o,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,c){const a=n[s],o=n[s+1],l=n[s+2],h=n[s+3],d=r[c],u=r[c+1],p=r[c+2],g=r[c+3];return t[e]=a*g+h*d+o*p-l*u,t[e+1]=o*g+h*u+l*d-a*p,t[e+2]=l*g+h*p+a*u-o*d,t[e+3]=h*g-a*d-o*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,c=t._order,a=Math.cos,o=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=o(n/2),p=o(s/2),g=o(r/2);switch(c){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],c=e[1],a=e[5],o=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-l)*p,this._z=(c-s)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-o)/p,this._x=.25*p,this._y=(s+c)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+c)/p,this._y=.25*p,this._z=(o+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(c-s)/p,this._x=(r+l)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,c=t._w,a=e._x,o=e._y,l=e._z,h=e._w;return this._x=n*h+c*a+s*l-r*o,this._y=s*h+c*o+r*a-n*l,this._z=r*h+c*l+n*o-s*a,this._w=c*h-n*a-s*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,c=this._w;let a=c*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const p=1-e;return this._w=p*c+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=c*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,c=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,c=t.y,a=t.z,o=t.w,l=2*(c*s-a*n),h=2*(a*e-r*s),d=2*(r*n-c*e);return this.x=e+o*l+c*d-a*h,this.y=n+o*h+a*l-r*d,this.z=s+o*d+r*h-c*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,c=e.x,a=e.y,o=e.z;return this.x=s*o-r*a,this.y=r*c-n*o,this.z=n*a-s*c,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new D,Sl=new vn;class Fe{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let c=0,a=r.count;c<a;c++)t.isMesh===!0?t.getVertexPosition(c,Pn):Pn.fromBufferAttribute(r,c),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}const s=t.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Rr.subVectors(this.max,Hs),ss.subVectors(t.a,Hs),rs.subVectors(t.b,Hs),os.subVectors(t.c,Hs),fi.subVectors(rs,ss),pi.subVectors(os,rs),Li.subVectors(ss,os);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Li.z,Li.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Li.z,0,-Li.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Li.y,Li.x,0];return!Fa(e,ss,rs,os,Rr)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,ss,rs,os,Rr))?!1:(Pr.crossVectors(fi,pi),e=[Pr.x,Pr.y,Pr.z],Fa(e,ss,rs,os,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ei=[new D,new D,new D,new D,new D,new D,new D,new D],Pn=new D,Cr=new Fe,ss=new D,rs=new D,os=new D,fi=new D,pi=new D,Li=new D,Hs=new D,Rr=new D,Pr=new D,Ii=new D;function Fa(i,t,e,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){Ii.fromArray(i,r);const a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),o=t.dot(Ii),l=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(o,l,h),Math.min(o,l,h))>a)return!1}return!0}const bd=new Fe,Vs=new D,Oa=new D;class Gs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,c=t.length;r<c;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Oa)),this.expandByPoint(Vs.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ni=new D,Ba=new D,Dr=new D,mi=new D,za=new D,Lr=new D,ka=new D;class Ws{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ba.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Ba);const r=t.distanceTo(e)*.5,c=-this.direction.dot(Dr),a=mi.dot(this.direction),o=-mi.dot(Dr),l=mi.lengthSq(),h=Math.abs(1-c*c);let d,u,p,g;if(h>0)if(d=c*o-a,u=c*a-o,g=r*h,d>=0)if(u>=-g)if(u<=g){const x=1/h;d*=x,u*=x,p=d*(d+c*u+2*a)+u*(c*d+u+2*o)+l}else u=r,d=Math.max(0,-(c*u+a)),p=-d*d+u*(u+2*o)+l;else u=-r,d=Math.max(0,-(c*u+a)),p=-d*d+u*(u+2*o)+l;else u<=-g?(d=Math.max(0,-(-c*r+a)),u=d>0?-r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+l):(d=Math.max(0,-(c*r+a)),u=d>0?r:Math.min(Math.max(-r,-o),r),p=-d*d+u*(u+2*o)+l);else u=c>0?-r:r,d=Math.max(0,-(c*u+a)),p=-d*d+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ba).addScaledVector(Dr,u),p}intersectSphere(t,e){ni.subVectors(t.center,this.origin);const n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;const c=Math.sqrt(r-s),a=n-c,o=n+c;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,c,a,o;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,c=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,c=(t.min.y-u.y)*h),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),d>=0?(a=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),n>o||a>s)||((a>n||n!==n)&&(n=a),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){za.subVectors(e,t),Lr.subVectors(n,t),ka.crossVectors(za,Lr);let c=this.direction.dot(ka),a;if(c>0){if(s)return null;a=1}else if(c<0)a=-1,c=-c;else return null;mi.subVectors(this.origin,t);const o=a*this.direction.dot(Lr.crossVectors(mi,Lr));if(o<0)return null;const l=a*this.direction.dot(za.cross(mi));if(l<0||o+l>c)return null;const h=-a*mi.dot(ka);return h<0?null:this.at(h/c,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,c,a,o,l,h,d,u,p,g,x,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,o,l,h,d,u,p,g,x,m)}set(t,e,n,s,r,c,a,o,l,h,d,u,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=c,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),c=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,c=Math.cos(n),a=Math.sin(n),o=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=c*h,p=c*d,g=a*h,x=a*d;e[0]=o*h,e[4]=-o*d,e[8]=l,e[1]=p+g*l,e[5]=u-x*l,e[9]=-a*o,e[2]=x-u*l,e[6]=g+p*l,e[10]=c*o}else if(t.order==="YXZ"){const u=o*h,p=o*d,g=l*h,x=l*d;e[0]=u+x*a,e[4]=g*a-p,e[8]=c*l,e[1]=c*d,e[5]=c*h,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=c*o}else if(t.order==="ZXY"){const u=o*h,p=o*d,g=l*h,x=l*d;e[0]=u-x*a,e[4]=-c*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=c*h,e[9]=x-u*a,e[2]=-c*l,e[6]=a,e[10]=c*o}else if(t.order==="ZYX"){const u=c*h,p=c*d,g=a*h,x=a*d;e[0]=o*h,e[4]=g*l-p,e[8]=u*l+x,e[1]=o*d,e[5]=x*l+u,e[9]=p*l-g,e[2]=-l,e[6]=a*o,e[10]=c*o}else if(t.order==="YZX"){const u=c*o,p=c*l,g=a*o,x=a*l;e[0]=o*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=c*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){const u=c*o,p=c*l,g=a*o,x=a*l;e[0]=o*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=c*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,Ed)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),gi.crossVectors(n,pn),gi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),gi.crossVectors(n,pn)),gi.normalize(),Ir.crossVectors(pn,gi),s[0]=gi.x,s[4]=Ir.x,s[8]=pn.x,s[1]=gi.y,s[5]=Ir.y,s[9]=pn.y,s[2]=gi.z,s[6]=Ir.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[4],o=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],M=n[3],v=n[7],_=n[11],E=n[15],w=s[0],A=s[4],P=s[8],b=s[12],y=s[1],L=s[5],U=s[9],C=s[13],N=s[2],B=s[6],z=s[10],W=s[14],V=s[3],Q=s[7],st=s[11],yt=s[15];return r[0]=c*w+a*y+o*N+l*V,r[4]=c*A+a*L+o*B+l*Q,r[8]=c*P+a*U+o*z+l*st,r[12]=c*b+a*C+o*W+l*yt,r[1]=h*w+d*y+u*N+p*V,r[5]=h*A+d*L+u*B+p*Q,r[9]=h*P+d*U+u*z+p*st,r[13]=h*b+d*C+u*W+p*yt,r[2]=g*w+x*y+m*N+f*V,r[6]=g*A+x*L+m*B+f*Q,r[10]=g*P+x*U+m*z+f*st,r[14]=g*b+x*C+m*W+f*yt,r[3]=M*w+v*y+_*N+E*V,r[7]=M*A+v*L+_*B+E*Q,r[11]=M*P+v*U+_*z+E*st,r[15]=M*b+v*C+_*W+E*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],c=t[1],a=t[5],o=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*o*d-s*l*d-r*a*u+n*l*u+s*a*p-n*o*p)+x*(+e*o*p-e*l*u+r*c*u-s*c*p+s*l*h-r*o*h)+m*(+e*l*d-e*a*p-r*c*d+n*c*p+r*a*h-n*l*h)+f*(-s*a*h-e*o*d+e*a*u+s*c*d-n*c*u+n*o*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],o=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],M=d*m*l-x*u*l+x*o*p-a*m*p-d*o*f+a*u*f,v=g*u*l-h*m*l-g*o*p+c*m*p+h*o*f-c*u*f,_=h*x*l-g*d*l+g*a*p-c*x*p-h*a*f+c*d*f,E=g*d*o-h*x*o-g*a*u+c*x*u+h*a*m-c*d*m,w=e*M+n*v+s*_+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=M*A,t[1]=(x*u*r-d*m*r-x*s*p+n*m*p+d*s*f-n*u*f)*A,t[2]=(a*m*r-x*o*r+x*s*l-n*m*l-a*s*f+n*o*f)*A,t[3]=(d*o*r-a*u*r-d*s*l+n*u*l+a*s*p-n*o*p)*A,t[4]=v*A,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*A,t[6]=(g*o*r-c*m*r-g*s*l+e*m*l+c*s*f-e*o*f)*A,t[7]=(c*u*r-h*o*r+h*s*l-e*u*l-c*s*p+e*o*p)*A,t[8]=_*A,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*f-e*d*f)*A,t[10]=(c*x*r-g*a*r+g*n*l-e*x*l-c*n*f+e*a*f)*A,t[11]=(h*a*r-c*d*r-h*n*l+e*d*l+c*n*p-e*a*p)*A,t[12]=E*A,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*A,t[14]=(g*a*s-c*x*s-g*n*o+e*x*o+c*n*m-e*a*m)*A,t[15]=(c*d*s-h*a*s+h*n*o-e*d*o-c*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,c=t.x,a=t.y,o=t.z,l=r*c,h=r*a;return this.set(l*c+n,l*a-s*o,l*o+s*a,0,l*a+s*o,h*a+n,h*o-s*c,0,l*o-s*a,h*o+s*c,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,c){return this.set(1,n,r,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,c=e._y,a=e._z,o=e._w,l=r+r,h=c+c,d=a+a,u=r*l,p=r*h,g=r*d,x=c*h,m=c*d,f=a*d,M=o*l,v=o*h,_=o*d,E=n.x,w=n.y,A=n.z;return s[0]=(1-(x+f))*E,s[1]=(p+_)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(u+f))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=as.set(s[0],s[1],s[2]).length();const c=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);const l=1/r,h=1/c,d=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,e.setFromRotationMatrix(Dn),n.x=r,n.y=c,n.z=a,this}makePerspective(t,e,n,s,r,c,a=Qn){const o=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let p,g;if(a===Qn)p=-(c+r)/(c-r),g=-2*c*r/(c-r);else if(a===wr)p=-c/(c-r),g=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=h,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=g,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,c,a=Qn){const o=this.elements,l=1/(e-t),h=1/(n-s),d=1/(c-r),u=(e+t)*l,p=(n+s)*h;let g,x;if(a===Qn)g=(c+r)*d,x=-2*d;else if(a===wr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-p,o[2]=0,o[6]=0,o[10]=x,o[14]=-g,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const as=new D,Dn=new he,Sd=new D(0,0,0),Ed=new D(1,1,1),gi=new D,Ir=new D,pn=new D,El=new he,wl=new vn;class Xn{constructor(t=0,e=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],c=s[4],a=s[8],o=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-c,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-c,l));break;case"YZX":this._z=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Ha{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wd=0;const Tl=new D,cs=new vn,ii=new he,Ur=new D,Xs=new D,Td=new D,Ad=new vn,Al=new D(1,0,0),Cl=new D(0,1,0),Rl=new D(0,0,1),Pl={type:"added"},Cd={type:"removed"},ls={type:"childadded",child:null},Va={type:"childremoved",child:null};class Ie extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new D,e=new Xn,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new le}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Xs,Ur,this.up):ii.lookAt(Ur,Xs,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ii),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){const d=o[l];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(r(t.materials,this.material[o]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const o=this.animations[a];s.animations.push(r(t.animations,o))}}if(e){const a=c(t.geometries),o=c(t.materials),l=c(t.textures),h=c(t.images),d=c(t.shapes),u=c(t.skeletons),p=c(t.animations),g=c(t.nodes);a.length>0&&(n.geometries=a),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function c(a){const o=[];for(const l in a){const h=a[l];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new D(0,1,0),Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new D,si=new D,Ga=new D,ri=new D,hs=new D,us=new D,Dl=new D,Wa=new D,Xa=new D,$a=new D,qa=new Se,Ya=new Se,ja=new Se;class Oe{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),si.subVectors(n,e),Ga.subVectors(t,e);const c=Ln.dot(Ln),a=Ln.dot(si),o=Ln.dot(Ga),l=si.dot(si),h=si.dot(Ga),d=c*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(l*o-a*h)*u,g=(c*h-a*o)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,r,c,a,o){return this.getBarycoord(t,e,n,s,ri)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ri.x),o.addScaledVector(c,ri.y),o.addScaledVector(a,ri.z),o)}static getInterpolatedAttribute(t,e,n,s,r,c){return qa.setScalar(0),Ya.setScalar(0),ja.setScalar(0),qa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(qa,r.x),c.addScaledVector(Ya,r.y),c.addScaledVector(ja,r.z),c}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),si.subVectors(t,e),Ln.cross(si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Oe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Oe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let c,a;hs.subVectors(s,n),us.subVectors(r,n),Wa.subVectors(t,n);const o=hs.dot(Wa),l=us.dot(Wa);if(o<=0&&l<=0)return e.copy(n);Xa.subVectors(t,s);const h=hs.dot(Xa),d=us.dot(Xa);if(h>=0&&d<=h)return e.copy(s);const u=o*d-h*l;if(u<=0&&o>=0&&h<=0)return c=o/(o-h),e.copy(n).addScaledVector(hs,c);$a.subVectors(t,r);const p=hs.dot($a),g=us.dot($a);if(g>=0&&p<=g)return e.copy(r);const x=p*l-o*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(us,a);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Dl.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Dl,a);const f=1/(m+x+u);return c=x*f,a=u*f,e.copy(n).addScaledVector(hs,c).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ll={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class re{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=ud(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,c=2*n-r;this.r=Za(c,r,t+1/3),this.g=Za(c,r,t),this.b=Za(c,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let r;const c=s[1],a=s[2];switch(c){case"rgb":case"rgba":if(r=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\\#([A-Fa-f\\d]+)$/.exec(t)){const r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=Ll[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return pe.fromWorkingColorSpace(Je.copy(this),t),Math.round(We(Je.r*255,0,255))*65536+Math.round(We(Je.g*255,0,255))*256+Math.round(We(Je.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,c=Math.max(n,s,r),a=Math.min(n,s,r);let o,l;const h=(a+c)/2;if(a===c)o=0,l=0;else{const d=c-a;switch(l=h<=.5?d/(c+a):d/(2-c-a),c){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=tn){pe.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==tn?\`color(\${t} \${e.toFixed(3)} \${n.toFixed(3)} \${s.toFixed(3)})\`:\`rgb(\${Math.round(e*255)},\${Math.round(n*255)},\${Math.round(s*255)})\`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Nr);const n=La(_i.h,Nr.h,e),s=La(_i.s,Nr.s,e),r=La(_i.l,Nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new re;re.NAMES=Ll;let Rd=0;class Ui extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=di(),this.name="",this.blending=qi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(\`THREE.Material: parameter '\${e}' has value of undefined.\`);continue}const s=this[e];if(s===void 0){console.warn(\`THREE.Material: '\${e}' is not a property of THREE.\${this.type}.\`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const c=[];for(const a in r){const o=r[a];delete o.metadata,c.push(o)}return c}if(e){const r=s(t.textures),c=s(t.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xi extends Ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $s=Pd();function Pd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){const l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}const r=new Uint32Array(2048),c=new Uint32Array(64),a=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,h=0;for(;!(l&8388608);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[o]=l|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)c[o]=o<<23;c[31]=1199570944,c[32]=2147483648;for(let o=33;o<63;++o)c[o]=2147483648+(o-32<<23);c[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(a[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:c,offsetTable:a}}function Dd(i){const t=i>>10;return $s.uint32View[0]=$s.mantissaTable[$s.offsetTable[t]+(i&1023)]+$s.exponentTable[t],$s.floatView[0]}const Ld={fromHalfFloat:Dd},Ue=new D,Fr=new qt;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class Il extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ul extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xe extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Id=0;const yn=new he,Ka=new Ie,ds=new D,mn=new Fe,qs=new Fe,Ge=new D;class ln extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pl(t)?Ul:Il)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const c=t[s];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,c=e.length;r<c;r++){const a=e[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(mn.min,qs.min),mn.expandByPoint(Ge),Ge.addVectors(mn.max,qs.max),mn.expandByPoint(Ge)):(mn.expandByPoint(qs.min),mn.expandByPoint(qs.max))}mn.getCenter(n);let s=0;for(let r=0,c=t.count;r<c;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,c=e.length;r<c;r++){const a=e[r],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),o&&(ds.fromBufferAttribute(t,l),Ge.add(ds)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const c=this.getAttribute("tangent"),a=[],o=[];for(let P=0;P<n.count;P++)a[P]=new D,o[P]=new D;const l=new D,h=new D,d=new D,u=new qt,p=new qt,g=new qt,x=new D,m=new D;function f(P,b,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),p.sub(u),g.sub(u);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(x),a[b].add(x),a[y].add(x),o[P].add(m),o[b].add(m),o[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,b=M.length;P<b;++P){const y=M[P],L=y.start,U=y.count;for(let C=L,N=L+U;C<N;C+=3)f(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const v=new D,_=new D,E=new D,w=new D;function A(P){E.fromBufferAttribute(s,P),w.copy(E);const b=a[P];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),_.crossVectors(w,b);const L=_.dot(o[P])<0?-1:1;c.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,b=M.length;P<b;++P){const y=M[P],L=y.start,U=y.count;for(let C=L,N=L+U;C<N;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,c=new D,a=new D,o=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),c.fromBufferAttribute(e,m),h.subVectors(c,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),o.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),c.fromBufferAttribute(e,u+2),h.subVectors(c,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,o){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(o.length*h);let p=0,g=0;for(let x=0,m=o.length;x<m;x++){a.isInterleavedBufferAttribute?p=o[x]*a.data.stride+a.offset:p=o[x]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new Ve(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,n=this.index.array,s=this.attributes;for(const a in s){const o=s[a],l=t(o,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const o=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],p=t(u,n);o.push(p)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let a=0,o=c.length;a<o;a++){const l=c[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const l in o)o[l]!==void 0&&(t[l]=o[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const l=n[o];t.data.attributes[o]=l.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const l=this.morphAttributes[o],h=[];for(let d=0,u=l.length;d<u;d++){const p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const c=t.groups;for(let l=0,h=c.length;l<h;l++){const d=c[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new he,Ni=new Ws,Or=new Gs,Fl=new D,Br=new D,zr=new D,kr=new D,Ja=new D,Hr=new D,Ol=new D,Vr=new D;class de extends Ie{constructor(t=new ln,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let o=0,l=r.length;o<l;o++){const h=a[o],d=r[o];h!==0&&(Ja.fromBufferAttribute(d,t),c?Hr.addScaledVector(Ja,h):Hr.addScaledVector(Ja.sub(e),h))}e.add(Hr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Or.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Or,Fl)===null||Ni.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Nl.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s;const r=this.geometry,c=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(c))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=c[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,E=v;_<E;_+=3){const w=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);s=Gr(this,f,t,n,l,h,d,w,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Gr(this,c,t,n,l,h,d,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(c))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=c[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,E=v;_<E;_+=3){const w=_,A=_+1,P=_+2;s=Gr(this,f,t,n,l,h,d,w,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=m,v=m+1,_=m+2;s=Gr(this,c,t,n,l,h,d,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ud(i,t,e,n,s,r,c,a){let o;if(t.side===Ze?o=n.intersectTriangle(c,r,s,!0,a):o=n.intersectTriangle(s,r,c,t.side===Hn,a),o===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Vr);return l<e.near||l>e.far?null:{distance:l,point:Vr.clone(),object:i}}function Gr(i,t,e,n,s,r,c,a,o,l){i.getVertexPosition(a,Br),i.getVertexPosition(o,zr),i.getVertexPosition(l,kr);const h=Ud(i,t,e,n,Br,zr,kr,Ol);if(h){const d=new D;Oe.getBarycoord(Ol,Br,zr,kr,d),s&&(h.uv=Oe.getInterpolatedAttribute(s,a,o,l,d,new qt)),r&&(h.uv1=Oe.getInterpolatedAttribute(r,a,o,l,d,new qt)),c&&(h.normal=Oe.getInterpolatedAttribute(c,a,o,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:o,c:l,normal:new D,materialIndex:0};Oe.getNormal(Br,zr,kr,u.normal),h.face=u,h.barycoord=d}return h}class fs extends ln{constructor(t=1,e=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};const a=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);const o=[],l=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,c,r,0),g("z","y","x",1,-1,n,e,-t,c,r,1),g("x","z","y",1,1,t,n,e,s,c,2),g("x","z","y",1,-1,t,n,-e,s,c,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function g(x,m,f,M,v,_,E,w,A,P,b){const y=_/A,L=E/P,U=_/2,C=E/2,N=w/2,B=A+1,z=P+1;let W=0,V=0;const Q=new D;for(let st=0;st<z;st++){const yt=st*L-C;for(let Et=0;Et<B;Et++){const ct=Et*y-U;Q[x]=ct*M,Q[m]=yt*v,Q[f]=N,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[f]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Et/A),d.push(1-st/P),W+=1}}for(let st=0;st<P;st++)for(let yt=0;yt<A;yt++){const Et=u+yt+B*st,ct=u+yt+B*(st+1),K=u+(yt+1)+B*(st+1),dt=u+(yt+1)+B*st;o.push(Et,ct,dt),o.push(ct,K,dt),V+=6}a.addGroup(p,V,b),p+=V,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=ps(i[e]);for(const s in n)t[s]=n[s]}return t}function Nd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Fd={clone:ps,merge:nn};var Od=\`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}\`,Bd=\`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}\`;class $n extends Ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zl extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new D,kl=new qt,Hl=new qt;class hn extends zl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,kl,Hl),e.subVectors(Hl,kl)}setViewOffset(t,e,n,s,r,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const o=c.fullWidth,l=c.fullHeight;r+=c.offsetX*s/o,e-=c.offsetY*n/l,s*=c.width/o,n*=c.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class zd extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(ms,gs,t,e);s.layers=this.layers,this.add(s);const r=new hn(ms,gs,t,e);r.layers=this.layers,this.add(r);const c=new hn(ms,gs,t,e);c.layers=this.layers,this.add(c);const a=new hn(ms,gs,t,e);a.layers=this.layers,this.add(a);const o=new hn(ms,gs,t,e);o.layers=this.layers,this.add(o);const l=new hn(ms,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,c,a,o]=e;for(const l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,c,a,o,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,c),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,o),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vl extends en{constructor(t,e,n,s,r,c,a,o,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ji,super(t,e,n,s,r,c,a,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kd extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:\`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			\`,fragmentShader:\`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			\`},s=new fs(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:hi});r.uniforms.tEquirect.value=e;const c=new de(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Cn),new zd(1,10,this).update(t,c),e.minFilter=a,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,n,s);t.setRenderTarget(r)}}const Qa=new D,Hd=new D,Vd=new le;class qn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qa.subVectors(n,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vd.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new Gs,Wr=new D;class tc{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,c=new qn){this.planes=[t,e,n,s,r,c]}set(t,e,n,s,r,c){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(c),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,r=s[0],c=s[1],a=s[2],o=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],M=s[13],v=s[14],_=s[15];if(n[0].setComponents(o-r,u-l,m-p,_-f).normalize(),n[1].setComponents(o+r,u+l,m+p,_+f).normalize(),n[2].setComponents(o+c,u+h,m+g,_+M).normalize(),n[3].setComponents(o-c,u-h,m-g,_-M).normalize(),n[4].setComponents(o-a,u-d,m-x,_-v).normalize(),e===Qn)n[5].setComponents(o+a,u+d,m+x,_+v).normalize();else if(e===wr)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gl(){let i=null,t=!1,e=null,n=null;function s(r,c){e(r,c),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gd(i){const t=new WeakMap;function e(a,o){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(o,u),i.bufferData(o,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,o,l){const h=o.array,d=o.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const o=t.get(a);o&&(i.deleteBuffer(o.buffer),t.delete(a))}function c(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,o));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,o),l.version=a.version}}return{get:s,remove:r,update:c}}class Xr extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,c=e/2,a=Math.floor(n),o=Math.floor(s),l=a+1,h=o+1,d=t/a,u=e/o,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const M=f*u-c;for(let v=0;v<l;v++){const _=v*d-r;g.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let M=0;M<a;M++){const v=M+l*f,_=M+l*(f+1),E=M+1+l*(f+1),w=M+1+l*f;p.push(v,_,w),p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Wd=\`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif\`,Xd=\`#ifdef USE_ALPHAHASH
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
#endif\`,$d=\`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif\`,qd=\`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif\`,Yd=\`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif\`,jd=\`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif\`,Zd=\`#ifdef USE_AOMAP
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
#endif\`,Kd=\`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif\`,Jd=\`#ifdef USE_BATCHING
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
#endif\`,Qd=\`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif\`,tf=\`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif\`,ef=\`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif\`,nf=\`float G_BlinnPhong_Implicit( ) {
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
} // validated\`,sf=\`#ifdef USE_IRIDESCENCE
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
#endif\`,rf=\`#ifdef USE_BUMPMAP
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
#endif\`,of=\`#if NUM_CLIPPING_PLANES > 0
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
#endif\`,af=\`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif\`,cf=\`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif\`,lf=\`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif\`,hf=\`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif\`,uf=\`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif\`,df=\`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif\`,ff=\`#if defined( USE_COLOR_ALPHA )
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
#endif\`,pf=\`#define PI 3.141592653589793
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
} // validated\`,mf=\`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif\`,gf=\`vec3 transformedNormal = objectNormal;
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
#endif\`,_f=\`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif\`,xf=\`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif\`,vf=\`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif\`,yf=\`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif\`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=\`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}\`,Sf=\`#ifdef USE_ENVMAP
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
#endif\`,Ef=\`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif\`,wf=\`#ifdef USE_ENVMAP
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
#endif\`,Tf=\`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif\`,Af=\`#ifdef USE_ENVMAP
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
#endif\`,Cf=\`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif\`,Rf=\`#ifdef USE_FOG
	varying float vFogDepth;
#endif\`,Pf=\`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif\`,Df=\`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif\`,Lf=\`#ifdef USE_GRADIENTMAP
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
}\`,If=\`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif\`,Uf=\`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;\`,Nf=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert\`,Ff=\`uniform bool receiveShadow;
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
#endif\`,Of=\`#ifdef USE_ENVMAP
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
#endif\`,Bf=\`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;\`,zf=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon\`,kf=\`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;\`,Hf=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong\`,Vf=\`PhysicalMaterial material;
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
#endif\`,Gf=\`struct PhysicalMaterial {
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
}\`,Wf=\`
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
#endif\`,Xf=\`#if defined( RE_IndirectDiffuse )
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
#endif\`,$f=\`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif\`,qf=\`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif\`,Yf=\`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif\`,jf=\`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif\`,Zf=\`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif\`,Kf=\`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif\`,Jf=\`#ifdef USE_MAP
	uniform sampler2D map;
#endif\`,Qf=\`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif\`,tp=\`#if defined( USE_POINTS_UV )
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
#endif\`,ep=\`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif\`,np=\`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif\`,ip=\`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif\`,sp=\`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif\`,rp=\`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif\`,op=\`#ifdef USE_MORPHTARGETS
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
#endif\`,ap=\`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif\`,cp=\`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;\`,lp=\`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif\`,hp=\`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif\`,up=\`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif\`,dp=\`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif\`,fp=\`#ifdef USE_NORMALMAP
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
#endif\`,pp=\`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif\`,mp=\`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif\`,gp=\`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif\`,_p=\`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif\`,xp=\`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );\`,vp=\`vec3 packNormalToRGB( const in vec3 normal ) {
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
}\`,yp=\`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif\`,Mp=\`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;\`,bp=\`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif\`,Sp=\`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif\`,Ep=\`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif\`,wp=\`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif\`,Tp=\`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif\`,Ap=\`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif\`,Cp=\`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif\`,Rp=\`float getShadowMask() {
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
}\`,Pp=\`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif\`,Dp=\`#ifdef USE_SKINNING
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
#endif\`,Lp=\`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif\`,Ip=\`#ifdef USE_SKINNING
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
#endif\`,Up=\`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif\`,Np=\`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif\`,Fp=\`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif\`,Op=\`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }\`,Bp=\`#ifdef USE_TRANSMISSION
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
#endif\`,zp=\`#ifdef USE_TRANSMISSION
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
#endif\`,kp=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif\`,Hp=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif\`,Vp=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif\`,Gp=\`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif\`;const ue={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:$d,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:jd,aomap_fragment:Zd,aomap_pars_fragment:Kd,batching_pars_vertex:Jd,batching_vertex:Qd,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:cf,clipping_planes_vertex:lf,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:df,color_vertex:ff,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:_f,displacementmap_vertex:xf,emissivemap_fragment:vf,emissivemap_pars_fragment:yf,colorspace_fragment:Mf,colorspace_pars_fragment:bf,envmap_fragment:Sf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:Af,fog_vertex:Cf,fog_pars_vertex:Rf,fog_fragment:Pf,fog_pars_fragment:Df,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:If,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Nf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:kf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:$f,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Zf,map_fragment:Kf,map_pars_fragment:Jf,map_particle_fragment:Qf,map_particle_pars_fragment:tp,metalnessmap_fragment:ep,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:op,morphtarget_vertex:ap,normal_fragment_begin:cp,normal_fragment_maps:lp,normal_pars_fragment:hp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:_p,opaque_fragment:xp,packing:vp,premultiplied_alpha_fragment:yp,project_vertex:Mp,dithering_fragment:bp,dithering_pars_fragment:Sp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Ap,shadowmap_vertex:Cp,shadowmask_pars_fragment:Rp,skinbase_vertex:Pp,skinning_pars_vertex:Dp,skinning_vertex:Lp,skinnormal_vertex:Ip,specularmap_fragment:Up,specularmap_pars_fragment:Np,tonemapping_fragment:Fp,tonemapping_pars_fragment:Op,transmission_fragment:Bp,transmission_pars_fragment:zp,uv_pars_fragment:kp,uv_pars_vertex:Hp,uv_vertex:Vp,worldpos_vertex:Gp,background_vert:\`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}\`,background_frag:\`uniform sampler2D t2D;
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
}\`,backgroundCube_vert:\`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}\`,backgroundCube_frag:\`#ifdef ENVMAP_TYPE_CUBE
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
}\`,cube_vert:\`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}\`,cube_frag:\`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}\`,depth_vert:\`#include <common>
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
}\`,depth_frag:\`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}\`,distanceRGBA_vert:\`#define DISTANCE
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
}\`,distanceRGBA_frag:\`#define DISTANCE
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
}\`,equirect_vert:\`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}\`,equirect_frag:\`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}\`,linedashed_vert:\`uniform float scale;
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
}\`,linedashed_frag:\`uniform vec3 diffuse;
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
}\`,meshbasic_vert:\`#include <common>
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
}\`,meshbasic_frag:\`uniform vec3 diffuse;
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
}\`,meshlambert_vert:\`#define LAMBERT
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
}\`,meshlambert_frag:\`#define LAMBERT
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
}\`,meshmatcap_vert:\`#define MATCAP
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
}\`,meshmatcap_frag:\`#define MATCAP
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
}\`,meshnormal_vert:\`#define NORMAL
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
}\`,meshnormal_frag:\`#define NORMAL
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
}\`,meshphong_vert:\`#define PHONG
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
}\`,meshphong_frag:\`#define PHONG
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
}\`,meshphysical_vert:\`#define STANDARD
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
}\`,meshphysical_frag:\`#define STANDARD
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
}\`,meshtoon_vert:\`#define TOON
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
}\`,meshtoon_frag:\`#define TOON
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
}\`,points_vert:\`uniform float size;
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
}\`,points_frag:\`uniform vec3 diffuse;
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
}\`,shadow_vert:\`#include <common>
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
}\`,shadow_frag:\`uniform vec3 color;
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
}\`,sprite_vert:\`uniform float rotation;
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
}\`,sprite_frag:\`uniform vec3 diffuse;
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
}\`},Nt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Yn={basic:{uniforms:nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:nn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:nn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new re(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:nn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:nn([Nt.points,Nt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:nn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:nn([Nt.common,Nt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:nn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:nn([Nt.sprite,Nt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:nn([Nt.common,Nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:nn([Nt.lights,Nt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Yn.physical={uniforms:nn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const $r={r:0,b:0,g:0},Oi=new Xn,Wp=new he;function Xp(i,t,e,n,s,r,c){const a=new re(0);let o=r===!0?0:1,l,h,d=null,u=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const _=g(M);_===null?f(a,o):_&&_.isColor&&(f(_,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,c):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===_r)?(h===void 0&&(h=new de(new fs(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:ps(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(v.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(Oi)),h.material.toneMapped=pe.getTransfer(_.colorSpace)!==Me,(d!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new de(new Xr(2,2),new $n({name:"BackgroundMaterial",uniforms:ps(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,v){M.getRGB($r,Bl(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,v,c)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),o=v,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:x,addToRenderList:m}}function $p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,c=!1;function a(y,L,U,C,N){let B=!1;const z=d(C,U,L);r!==z&&(r=z,l(r.object)),B=p(y,C,U,N),B&&g(y,C,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||c)&&(c=!1,_(y,L,U,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function o(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,L,U){const C=U.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let B=N[L.id];B===void 0&&(B={},N[L.id]=B);let z=B[C];return z===void 0&&(z=u(o()),B[C]=z),z}function u(y){const L=[],U=[],C=[];for(let N=0;N<e;N++)L[N]=0,U[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:C,object:y,attributes:{},index:null}}function p(y,L,U,C){const N=r.attributes,B=L.attributes;let z=0;const W=U.getAttributes();for(const V in W)if(W[V].location>=0){const st=N[V];let yt=B[V];if(yt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),st===void 0||st.attribute!==yt||yt&&st.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(y,L,U,C){const N={},B=L.attributes;let z=0;const W=U.getAttributes();for(const V in W)if(W[V].location>=0){let st=B[V];st===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));const yt={};yt.attribute=st,st&&st.data&&(yt.data=st.data),N[V]=yt,z++}r.attributes=N,r.attributesNum=z,r.index=C}function x(){const y=r.newAttributes;for(let L=0,U=y.length;L<U;L++)y[L]=0}function m(y){f(y,0)}function f(y,L){const U=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;U[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),N[y]!==L&&(i.vertexAttribDivisor(y,L),N[y]=L)}function M(){const y=r.newAttributes,L=r.enabledAttributes;for(let U=0,C=L.length;U<C;U++)L[U]!==y[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function v(y,L,U,C,N,B,z){z===!0?i.vertexAttribIPointer(y,L,U,N,B):i.vertexAttribPointer(y,L,U,C,N,B)}function _(y,L,U,C){x();const N=C.attributes,B=U.getAttributes(),z=L.defaultAttributeValues;for(const W in B){const V=B[W];if(V.location>=0){let Q=N[W];if(Q===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const st=Q.normalized,yt=Q.itemSize,Et=t.get(Q);if(Et===void 0)continue;const ct=Et.buffer,K=Et.type,dt=Et.bytesPerElement,Rt=K===i.INT||K===i.UNSIGNED_INT||Q.gpuType===Jo;if(Q.isInterleavedBufferAttribute){const vt=Q.data,At=vt.stride,xt=Q.offset;if(vt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)f(V.location+Pt,vt.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Pt=0;Pt<V.locationSize;Pt++)v(V.location+Pt,yt/V.locationSize,K,st,At*dt,(xt+yt/V.locationSize*Pt)*dt,Rt)}else{if(Q.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)f(V.location+vt,Q.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<V.locationSize;vt++)m(V.location+vt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let vt=0;vt<V.locationSize;vt++)v(V.location+vt,yt/V.locationSize,K,st,yt*dt,yt/V.locationSize*vt*dt,Rt)}}else if(z!==void 0){const st=z[W];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(V.location,st);break;case 3:i.vertexAttrib3fv(V.location,st);break;case 4:i.vertexAttrib4fv(V.location,st);break;default:i.vertexAttrib1fv(V.location,st)}}}}M()}function E(){P();for(const y in n){const L=n[y];for(const U in L){const C=L[U];for(const N in C)h(C[N].object),delete C[N];delete L[U]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const U in L){const C=L[U];for(const N in C)h(C[N].object),delete C[N];delete L[U]}delete n[y.id]}function A(y){for(const L in n){const U=n[L];if(U[y.id]===void 0)continue;const C=U[y.id];for(const N in C)h(C[N].object),delete C[N];delete U[y.id]}}function P(){b(),c=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function qp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function c(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function o(l,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)c(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=c,this.renderMultiDraw=a,this.renderMultiDrawInstances=o}function Yp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(A){return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!P)}function o(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=o(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:c,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function jp(i){const t=this;let e=null,n=0,s=!1,r=!1;const c=new qn,a=new le,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,v=M*4;let _=f.clippingState||null;o.value=_,_=h(g,u,v,p);for(let E=0;E!==v;++E)_[E]=e[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=o.value,g!==!0||m===null){const f=p+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)c.copy(d[v]).applyMatrix4(M,a),c.normal.toArray(m,_),m[_+3]=c.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Zp(i){let t=new WeakMap;function e(c,a){return a===qo?c.mapping=ji:a===Yo&&(c.mapping=Zi),c}function n(c){if(c&&c.isTexture){const a=c.mapping;if(a===qo||a===Yo)if(t.has(c)){const o=t.get(c).texture;return e(o,c.mapping)}else{const o=c.image;if(o&&o.height>0){const l=new kd(o.height);return l.fromEquirectangularTexture(i,c),t.set(c,l),c.addEventListener("dispose",s),e(l.texture,c.mapping)}else return null}}return c}function s(c){const a=c.target;a.removeEventListener("dispose",s);const o=t.get(a);o!==void 0&&(t.delete(a),o.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Wl extends zl{constructor(t=-1,e=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,c=n+t,a=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,c=r+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,c,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _s=4,Xl=[.125,.215,.35,.446,.526,.582],Bi=20,ec=new Wl,$l=new re;let nc=null,ic=0,sc=0,rc=!1;const zi=(1+Math.sqrt(5))/2,xs=1/zi,ql=[new D(-zi,xs,0),new D(zi,xs,0),new D(-xs,0,zi),new D(xs,0,zi),new D(0,zi,-xs),new D(0,zi,xs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class oc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ki,format:Rn,colorSpace:Pi,depthBuffer:!1},s=Yl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=Jp(r,t,e)}return s}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,ec)}_sceneToCubeUV(t,e,n,s){const a=new hn(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor($l),h.toneMapping=Vn,h.autoClear=!1;const p=new xi({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new de(new fs,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy($l),x=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(a.up.set(0,o[f],0),a.lookAt(l[f],0,0)):M===1?(a.up.set(0,0,o[f]),a.lookAt(0,l[f],0)):(a.up.set(0,o[f],0),a.lookAt(0,0,l[f]));const v=this._cubeSize;qr(s,M*v,f>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ji||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());const r=s?this._cubemapMaterial:this._equirectMaterial,c=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const o=this._cubeSize;qr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(c,ec)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const c=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ql[(s-r-1)%ql.length];this._blur(t,r-1,r,c,a)}e.autoClear=n}_blur(t,e,n,s,r){const c=this._pingPongRenderTarget;this._halfBlur(t,c,e,n,s,"latitudinal",r),this._halfBlur(c,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,c,a){const o=this._renderer,l=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new de(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bi;m>Bi&&console.warn(\`sigmaRadians, \${r}, is too large and will clip, as it requested \${m} samples when the maximum is set to \${Bi}\`);const f=[];let M=0;for(let A=0;A<Bi;++A){const P=A/x,b=Math.exp(-P*P/2);f.push(b),A===0?M+=b:A<m&&(M+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=c==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const _=this._sizeLods[s],E=3*_*(s>v-_s?s-v+_s:0),w=4*(this._cubeSize-_);qr(e,E,w,3*_,2*_),o.setRenderTarget(e),o.render(d,ec)}}function Kp(i){const t=[],e=[],n=[];let s=i;const r=i-_s+1+Xl.length;for(let c=0;c<r;c++){const a=Math.pow(2,s);e.push(a);let o=1/a;c>i-_s?o=Xl[c-i+_s-1]:c===0&&(o=0),n.push(o);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,M=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,P=w>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(b,x*g*w),v.set(u,m*g*w);const y=[w,w,w,w,w,w];_.set(y,f*g*w)}const E=new ln;E.setAttribute("position",new Ve(M,x)),E.setAttribute("uv",new Ve(v,m)),E.setAttribute("faceIndex",new Ve(_,f)),t.push(E),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yl(i,t,e){const n=new Wn(i,t,e);return n.texture.mapping=_r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jp(i,t,e){const n=new Float32Array(Bi),s=new D(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:\`\${i}.0\`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ac(),fragmentShader:\`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		\`,blending:hi,depthTest:!1,depthWrite:!1})}function jl(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:\`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		\`,blending:hi,depthTest:!1,depthWrite:!1})}function Zl(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:\`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		\`,blending:hi,depthTest:!1,depthWrite:!1})}function ac(){return\`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	\`}function Qp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const o=a.mapping,l=o===qo||o===Yo,h=o===ji||o===Zi;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new oc(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new oc(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let o=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&o++;return o===l}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:c}}function tm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function em(i,t,e,n){const s={},r=new WeakMap;function c(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const x=u.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}u.removeEventListener("dispose",c),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",c),s[u.id]=!0,e.memory.geometries++),u}function o(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){const u=[],p=d.index,g=d.attributes.position;let x=0;if(p!==null){const M=p.array;x=p.version;for(let v=0,_=M.length;v<_;v+=3){const E=M[v+0],w=M[v+1],A=M[v+2];u.push(E,w,w,A,A,E)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const E=v+0,w=v+1,A=v+2;u.push(E,w,w,A,A,E)}}else return;const m=new(pl(u)?Ul:Il)(u,1);m.version=x;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:o,getWireframeAttribute:h}}function nm(i,t,e){let n;function s(u){n=u}let r,c;function a(u){r=u.type,c=u.bytesPerElement}function o(u,p){i.drawElements(n,p,r,u*c),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*c,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/c,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*x[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function im(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,a){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,t,e){const n=new WeakMap,s=new Se;function r(c,a,o){const l=c.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*E*4*d),A=new bl(w,_,E,d);A.type=Jn,A.needsUpdate=!0;const P=v*4;for(let y=0;y<d;y++){const L=m[y],U=f[y],C=M[y],N=_*E*4*y;for(let B=0;B<L.count;B++){const z=B*P;p===!0&&(s.fromBufferAttribute(L,B),w[N+z+0]=s.x,w[N+z+1]=s.y,w[N+z+2]=s.z,w[N+z+3]=0),g===!0&&(s.fromBufferAttribute(U,B),w[N+z+4]=s.x,w[N+z+5]=s.y,w[N+z+6]=s.z,w[N+z+7]=0),x===!0&&(s.fromBufferAttribute(C,B),w[N+z+8]=s.x,w[N+z+9]=s.y,w[N+z+10]=s.z,w[N+z+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new qt(_,E)},n.set(a,u),a.addEventListener("dispose",b)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const g=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rm(i,t,e,n){let s=new WeakMap;function r(o){const l=n.render.frame,h=o.geometry,d=t.get(o,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){const u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function c(){s=new WeakMap}function a(o){const l=o.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:c}}class Kl extends en{constructor(t,e,n,s,r,c,a,o,l,h=Qi){if(h!==Qi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Ri),n===void 0&&h===ts&&(n=Ji),super(null,s,r,c,a,o,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=o!==void 0?o:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jl=new en,Ql=new Kl(1,1),th=new bl,eh=new Md,nh=new Vl,ih=[],sh=[],rh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function vs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),t!==0){n.toArray(r,0);for(let c=1,a=0;c!==t;++c)a+=e,i[c].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yr(i,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),ze(e,n)}}function um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),ze(e,n)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),ze(e,n)}}function fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function _m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ql.compareFunction=dl,r=Ql):r=Jl,e.setTexture2D(t||r,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eh,s)}function Sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nh,s)}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||th,s)}function wm(i){switch(i){case 5126:return om;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return xm;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return Em}}function Tm(i,t){i.uniform1fv(this.addr,t)}function Am(i,t){const e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Cm(i,t){const e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Rm(i,t){const e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function Pm(i,t){const e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){const e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lm(i,t){const e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Im(i,t){i.uniform1iv(this.addr,t)}function Um(i,t){i.uniform2iv(this.addr,t)}function Nm(i,t){i.uniform3iv(this.addr,t)}function Fm(i,t){i.uniform4iv(this.addr,t)}function Om(i,t){i.uniform1uiv(this.addr,t)}function Bm(i,t){i.uniform2uiv(this.addr,t)}function zm(i,t){i.uniform3uiv(this.addr,t)}function km(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||Jl,r[c])}function Vm(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||eh,r[c])}function Gm(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||nh,r[c])}function Wm(i,t,e){const n=this.cache,s=t.length,r=Yr(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||th,r[c])}function Xm(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Pm;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wm(e.type)}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xm(e.type)}}class Ym{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,c=s.length;r!==c;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const cc=/(\\w+)(\\])?(\\[|\\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function jm(i,t,e){const n=i.name,s=n.length;for(cc.lastIndex=0;;){const r=cc.exec(n),c=cc.lastIndex;let a=r[1];const o=r[2]==="]",l=r[3];if(o&&(a=a|0),l===void 0||l==="["&&c+2===s){ch(e,l===void 0?new $m(a,i,t):new qm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ym(a),ch(e,d)),e=d}}}class jr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),c=t.getUniformLocation(e,r.name);jm(r,c,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,c=e.length;r!==c;++r){const a=e[r],o=n[a.id];o.needsUpdate!==!1&&a.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const c=t[s];c.id in e&&n.push(c)}return n}}function lh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Zm=37297;let Km=0;function Jm(i,t){const e=i.split(\`
\`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let c=s;c<r;c++){const a=c+1;n.push(\`\${a===t?">":" "} \${a}: \${e[c]}\`)}return n.join(\`
\`)}const hh=new le;function Qm(i){pe._getMatrix(hh,pe.workingColorSpace,i);const t=\`mat3( \${hh.elements.map(e=>e.toFixed(4))} )\`;switch(pe.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\\d+)/.exec(s);if(r){const c=parseInt(r[1]);return e.toUpperCase()+\`

\`+s+\`

\`+Jm(i.getShaderSource(t),c)}else return s}function tg(i,t){const e=Qm(t);return[\`vec4 \${i}( vec4 value ) {\`,\`	return \${e[1]}( vec4( value.rgb * \${e[0]}, value.a ) );\`,"}"].join(\`
\`)}function eg(i,t){let e;switch(t){case Yu:e="Linear";break;case ju:e="Reinhard";break;case Zu:e="Cineon";break;case $o:e="ACESFilmic";break;case Ju:e="AgX";break;case Qu:e="Neutral";break;case Ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zr=new D;function ng(){pe.getLuminanceCoefficients(Zr);const i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",\`	const vec3 weights = vec3( \${i}, \${t}, \${e} );\`,"	return dot( weights, rgb );","}"].join(\`
\`)}function ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(\`
\`)}function sg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(\`
\`)}function rg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),c=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[c]={type:r.type,location:i.getAttribLocation(t,c),locationSize:a}}return e}function Ys(i){return i!==""}function dh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const og=/^[ \\t]*#include +<([\\w\\d./]+)>/gm;function lc(i){return i.replace(og,cg)}const ag=new Map;function cg(i,t){let e=ue[t];if(e===void 0){const n=ag.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}const lg=/#pragma unroll_loop_start\\s+for\\s*\\(\\s*int\\s+i\\s*=\\s*(\\d+)\\s*;\\s*i\\s*<\\s*(\\d+)\\s*;\\s*i\\s*\\+\\+\\s*\\)\\s*{([\\s\\S]+?)}\\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(lg,hg)}function hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\\[\\s*i\\s*\\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let t=\`precision \${i.precision} float;
	precision \${i.precision} int;
	precision \${i.precision} sampler2D;
	precision \${i.precision} samplerCube;
	precision \${i.precision} sampler3D;
	precision \${i.precision} sampler2DArray;
	precision \${i.precision} sampler2DShadow;
	precision \${i.precision} samplerCubeShadow;
	precision \${i.precision} sampler2DArrayShadow;
	precision \${i.precision} isampler2D;
	precision \${i.precision} isampler3D;
	precision \${i.precision} isamplerCube;
	precision \${i.precision} isampler2DArray;
	precision \${i.precision} usampler2D;
	precision \${i.precision} usampler3D;
	precision \${i.precision} usamplerCube;
	precision \${i.precision} usampler2DArray;
	\`;return i.precision==="highp"?t+=\`
#define HIGH_PRECISION\`:i.precision==="mediump"?t+=\`
#define MEDIUM_PRECISION\`:i.precision==="lowp"&&(t+=\`
#define LOW_PRECISION\`),t}function ug(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function dg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Zi:t="ENVMAP_TYPE_CUBE";break;case _r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function pg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jc:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case qu:t="ENVMAP_BLENDING_ADD";break}return t}function mg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function gg(i,t,e,n){const s=i.getContext(),r=e.defines;let c=e.vertexShader,a=e.fragmentShader;const o=ug(e),l=dg(e),h=fg(e),d=pg(e),u=mg(e),p=ig(e),g=sg(r),x=s.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+\`
\`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(\`
\`),m.length>0&&(m+=\`
\`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(\`
\`),f.length>0&&(f+=\`
\`)):(m=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",\`
\`].filter(Ys).join(\`
\`),f=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?ue.tonemapping_pars_fragment:"",e.toneMapping!==Vn?eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,tg("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",\`
\`].filter(Ys).join(\`
\`)),c=lc(c),c=dh(c,e),c=fh(c,e),a=lc(a),a=dh(a,e),a=fh(a,e),c=ph(c),a=ph(a),e.isRawShaderMaterial!==!0&&(M=\`#version 300 es
\`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(\`
\`)+\`
\`+m,f=["#define varying in",e.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(\`
\`)+\`
\`+f);const v=M+m+c,_=M+f+a,E=lh(s,s.VERTEX_SHADER,v),w=lh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(E).trim(),N=s.getShaderInfoLog(w).trim();let B=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,w);else{const W=uh(s,E,"vertex"),V=uh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+\`

Material Name: \`+L.name+\`
Material Type: \`+L.type+\`

Program Info Log: \`+U+\`
\`+W+\`
\`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(C===""||N==="")&&(z=!1);z&&(L.diagnostics={runnable:B,programLog:U,vertexShader:{log:C,prefix:m},fragmentShader:{log:N,prefix:f}})}s.deleteShader(E),s.deleteShader(w),P=new jr(s,x),b=rg(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Zm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}let _g=0;class xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new vg(t),e.set(t,n)),n}}class vg{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}}function yg(i,t,e,n,s,r,c){const a=new Ha,o=new xg,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":\`uv\${b}\`}function m(b,y,L,U,C){const N=U.fog,B=C.geometry,z=b.isMeshStandardMaterial?U.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),V=W&&W.mapping===_r?W.image.height:null,Q=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=st!==void 0?st.length:0;let Et=0;B.morphAttributes.position!==void 0&&(Et=1),B.morphAttributes.normal!==void 0&&(Et=2),B.morphAttributes.color!==void 0&&(Et=3);let ct,K,dt,Rt;if(Q){const xe=Yn[Q];ct=xe.vertexShader,K=xe.fragmentShader}else ct=b.vertexShader,K=b.fragmentShader,o.update(b),dt=o.getVertexShaderID(b),Rt=o.getFragmentShaderID(b);const vt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),xt=C.isInstancedMesh===!0,Pt=C.isBatchedMesh===!0,Dt=!!b.map,Gt=!!b.matcap,Xt=!!W,O=!!b.aoMap,ae=!!b.lightMap,Zt=!!b.bumpMap,te=!!b.normalMap,$=!!b.displacementMap,bt=!!b.emissiveMap,pt=!!b.metalnessMap,T=!!b.roughnessMap,S=b.anisotropy>0,k=b.clearcoat>0,tt=b.dispersion>0,rt=b.iridescence>0,nt=b.sheen>0,It=b.transmission>0,St=S&&!!b.anisotropyMap,Ct=k&&!!b.clearcoatMap,ee=k&&!!b.clearcoatNormalMap,Mt=k&&!!b.clearcoatRoughnessMap,Ut=rt&&!!b.iridescenceMap,Kt=rt&&!!b.iridescenceThicknessMap,Jt=nt&&!!b.sheenColorMap,kt=nt&&!!b.sheenRoughnessMap,oe=!!b.specularMap,ne=!!b.specularColorMap,_e=!!b.specularIntensityMap,H=It&&!!b.transmissionMap,Lt=It&&!!b.thicknessMap,ot=!!b.gradientMap,ft=!!b.alphaMap,J=b.alphaTest>0,Ft=!!b.alphaHash,ie=!!b.extensions;let Ae=Vn;b.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);const Le={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:ct,fragmentShader:K,defines:b.defines,customVertexShaderID:dt,customFragmentShaderID:Rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&C._colorsTexture!==null,instancing:xt,instancingColor:xt&&C.instanceColor!==null,instancingMorph:xt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Pi,alphaToCoverage:!!b.alphaToCoverage,map:Dt,matcap:Gt,envMap:Xt,envMapMode:Xt&&W.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:ae,bumpMap:Zt,normalMap:te,displacementMap:u&&$,emissiveMap:bt,normalMapObjectSpace:te&&b.normalMapType===id,normalMapTangentSpace:te&&b.normalMapType===hl,metalnessMap:pt,roughnessMap:T,anisotropy:S,anisotropyMap:St,clearcoat:k,clearcoatMap:Ct,clearcoatNormalMap:ee,clearcoatRoughnessMap:Mt,dispersion:tt,iridescence:rt,iridescenceMap:Ut,iridescenceThicknessMap:Kt,sheen:nt,sheenColorMap:Jt,sheenRoughnessMap:kt,specularMap:oe,specularColorMap:ne,specularIntensityMap:_e,transmission:It,transmissionMap:H,thicknessMap:Lt,gradientMap:ot,opaque:b.transparent===!1&&b.blending===qi&&b.alphaToCoverage===!1,alphaMap:ft,alphaTest:J,alphaHash:Ft,combine:b.combine,mapUv:Dt&&x(b.map.channel),aoMapUv:O&&x(b.aoMap.channel),lightMapUv:ae&&x(b.lightMap.channel),bumpMapUv:Zt&&x(b.bumpMap.channel),normalMapUv:te&&x(b.normalMap.channel),displacementMapUv:$&&x(b.displacementMap.channel),emissiveMapUv:bt&&x(b.emissiveMap.channel),metalnessMapUv:pt&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:St&&x(b.anisotropyMap.channel),clearcoatMapUv:Ct&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(b.sheenRoughnessMap.channel),specularMapUv:oe&&x(b.specularMap.channel),specularColorMapUv:ne&&x(b.specularColorMap.channel),specularIntensityMapUv:_e&&x(b.specularIntensityMap.channel),transmissionMapUv:H&&x(b.transmissionMap.channel),thicknessMapUv:Lt&&x(b.thicknessMap.channel),alphaMapUv:ft&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(te||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(Dt||ft),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:C.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Et,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Dt&&b.map.isVideoTexture===!0&&pe.getTransfer(b.map.colorSpace)===Me,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&pe.getTransfer(b.emissiveMap.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===He,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&b.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function f(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(M(y,b),v(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function v(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const y=g[b.type];let L;if(y){const U=Yn[y];L=Fd.clone(U.uniforms)}else L=b.uniforms;return L}function E(b,y){let L;for(let U=0,C=h.length;U<C;U++){const N=h[U];if(N.cacheKey===y){L=N,++L.usedTimes;break}}return L===void 0&&(L=new gg(i,y,b,r),h.push(L)),L}function w(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function A(b){o.remove(b)}function P(){o.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:P}}function Mg(){let i=new WeakMap;function t(c){return i.has(c)}function e(c){let a=i.get(c);return a===void 0&&(a={},i.set(c,a)),a}function n(c){i.delete(c)}function s(c,a,o){i.get(c)[a]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _h(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function c(d,u,p,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function a(d,u,p,g,x,m){const f=c(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function o(d,u,p,g,x,m){const f=c(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||bg),n.length>1&&n.sort(u||gh),s.length>1&&s.sort(u||gh)}function h(){for(let d=t,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:o,finish:h,sort:l}}function Sg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let c;return r===void 0?(c=new _h,i.set(n,[c])):s>=r.length?(c=new _h,r.push(c)):c=r[s],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function Eg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new re};break;case"SpotLight":e={position:new D,direction:new D,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Tg=0;function Ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cg(i){const t=new Eg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new he,c=new he;function a(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,M=0,v=0,_=0,E=0,w=0,A=0;l.sort(Ag);for(let b=0,y=l.length;b<y;b++){const L=l[b],U=L.color,C=L.intensity,N=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*C,d+=U.g*C,u+=U.b*C;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],C);A++}else if(L.isDirectionalLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,V=e.get(L);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=L.shadow.matrix,M++}n.directional[p]=z,p++}else if(L.isSpotLight){const z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(U).multiplyScalar(C),z.distance=N,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[x]=z;const W=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,W.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[x]=W.matrix,L.castShadow){const V=e.get(L);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=B,_++}x++}else if(L.isRectAreaLight){const z=t.get(L);z.color.copy(U).multiplyScalar(C),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const W=L.shadow,V=e.get(L);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(C),z.groundColor.copy(L.groundColor).multiplyScalar(C),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=A,n.version=Tg++)}function o(l,h){let d=0,u=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const v=l[f];if(v.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),c.identity(),r.copy(v.matrixWorld),r.premultiply(m),c.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(c),_.halfHeight.applyMatrix4(c),g++}else if(v.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:o,state:n}}function xh(i){const t=new Cg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function c(h){n.push(h)}function a(){t.setup(e)}function o(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:o,pushLight:r,pushShadow:c}}function Rg(i){let t=new WeakMap;function e(s,r=0){const c=t.get(s);let a;return c===void 0?(a=new xh(i),t.set(s,[a])):r>=c.length?(a=new xh(i),c.push(a)):a=c[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Pg extends Ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dg extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lg=\`void main() {
	gl_Position = vec4( position, 1.0 );
}\`,Ig=\`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}\`;function Ug(i,t,e){let n=new tc;const s=new qt,r=new qt,c=new Se,a=new Pg({depthPacking:nd}),o=new Dg,l={},h=e.maxTextureSize,d={[Hn]:Ze,[Ze]:Hn,[He]:He},u=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Lg,fragmentShader:Ig}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new de(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let f=this.type;this.render=function(w,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const C=f!==Zn&&this.type===Zn,N=f===Zn&&this.type!==Zn;for(let B=0,z=w.length;B<z;B++){const W=w[B],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||C===!0||N===!0){const yt=this.type!==Zn?{minFilter:An,magFilter:An}:{};V.map!==null&&V.map.dispose(),V.map=new Wn(s.x,s.y,yt),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const st=V.getViewportCount();for(let yt=0;yt<st;yt++){const Et=V.getViewport(yt);c.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),U.viewport(c),V.updateMatrices(W,yt),n=V.getFrustum(),_(A,P,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===Zn&&M(V,P),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,L)};function M(w,A){const P=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Wn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,P,u,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,P,p,x,null)}function v(w,A,P,b){let y=null;const L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)y=L;else if(y=P.isPointLight===!0?o:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=y.uuid,C=A.uuid;let N=l[U];N===void 0&&(N={},l[U]=N);let B=N[C];B===void 0&&(B=y.clone(),N[C]=B,A.addEventListener("dispose",E)),y=B}if(y.visible=A.visible,y.wireframe=A.wireframe,b===Zn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=i.properties.get(y);U.light=P}return y}function _(w,A,P,b,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const C=t.update(w),N=w.material;if(Array.isArray(N)){const B=C.groups;for(let z=0,W=B.length;z<W;z++){const V=B[z],Q=N[V.materialIndex];if(Q&&Q.visible){const st=v(w,Q,b,y);w.onBeforeShadow(i,w,A,P,C,st,V),i.renderBufferDirect(P,null,C,st,w,V),w.onAfterShadow(i,w,A,P,C,st,V)}}}else if(N.visible){const B=v(w,N,b,y);w.onBeforeShadow(i,w,A,P,C,B,null),i.renderBufferDirect(P,null,C,B,w,null),w.onAfterShadow(i,w,A,P,C,B,null)}}const U=w.children;for(let C=0,N=U.length;C<N;C++)_(U[C],A,P,b,y)}function E(w){w.target.removeEventListener("dispose",E);for(const P in l){const b=l[P],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Ng={[zo]:ko,[Ho]:Wo,[Vo]:Xo,[Yi]:Go,[ko]:zo,[Wo]:Ho,[Xo]:Vo,[Go]:Yi};function Fg(i,t){function e(){let H=!1;const Lt=new Se;let ot=null;const ft=new Se(0,0,0,0);return{setMask:function(J){ot!==J&&!H&&(i.colorMask(J,J,J,J),ot=J)},setLocked:function(J){H=J},setClear:function(J,Ft,ie,Ae,Le){Le===!0&&(J*=Ae,Ft*=Ae,ie*=Ae),Lt.set(J,Ft,ie,Ae),ft.equals(Lt)===!1&&(i.clearColor(J,Ft,ie,Ae),ft.copy(Lt))},reset:function(){H=!1,ot=null,ft.set(-1,0,0,0)}}}function n(){let H=!1,Lt=!1,ot=null,ft=null,J=null;return{setReversed:function(Ft){if(Lt!==Ft){const ie=t.get("EXT_clip_control");Lt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const Ae=J;J=null,this.setClear(Ae)}Lt=Ft},getReversed:function(){return Lt},setTest:function(Ft){Ft?vt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Ft){ot!==Ft&&!H&&(i.depthMask(Ft),ot=Ft)},setFunc:function(Ft){if(Lt&&(Ft=Ng[Ft]),ft!==Ft){switch(Ft){case zo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Ft}},setLocked:function(Ft){H=Ft},setClear:function(Ft){J!==Ft&&(Lt&&(Ft=1-Ft),i.clearDepth(Ft),J=Ft)},reset:function(){H=!1,ot=null,ft=null,J=null,Lt=!1}}}function s(){let H=!1,Lt=null,ot=null,ft=null,J=null,Ft=null,ie=null,Ae=null,Le=null;return{setTest:function(xe){H||(xe?vt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(xe){Lt!==xe&&!H&&(i.stencilMask(xe),Lt=xe)},setFunc:function(xe,on,Nn){(ot!==xe||ft!==on||J!==Nn)&&(i.stencilFunc(xe,on,Nn),ot=xe,ft=on,J=Nn)},setOp:function(xe,on,Nn){(Ft!==xe||ie!==on||Ae!==Nn)&&(i.stencilOp(xe,on,Nn),Ft=xe,ie=on,Ae=Nn)},setLocked:function(xe){H=xe},setClear:function(xe){Le!==xe&&(i.clearStencil(xe),Le=xe)},reset:function(){H=!1,Lt=null,ot=null,ft=null,J=null,Ft=null,ie=null,Ae=null,Le=null}}}const r=new e,c=new n,a=new s,o=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,v=null,_=null,E=null,w=null,A=new re(0,0,0),P=0,b=!1,y=null,L=null,U=null,C=null,N=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\\d)/.exec(V)[1]),z=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\\d)/.exec(V)[1]),z=W>=2);let Q=null,st={};const yt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),ct=new Se().fromArray(yt),K=new Se().fromArray(Et);function dt(H,Lt,ot,ft){const J=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(H,Ft),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ot;ie++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(Lt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return Ft}const Rt={};Rt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),c.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),c.setFunc(Yi),Zt(!1),te(qc),vt(i.CULL_FACE),O(hi);function vt(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function At(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function xt(H,Lt){return d[H]!==Lt?(i.bindFramebuffer(H,Lt),d[H]=Lt,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Pt(H,Lt){let ot=p,ft=!1;if(H){ot=u.get(Lt),ot===void 0&&(ot=[],u.set(Lt,ot));const J=H.textures;if(ot.length!==J.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ie=J.length;Ft<ie;Ft++)ot[Ft]=i.COLOR_ATTACHMENT0+Ft;ot.length=J.length,ft=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ot)}function Dt(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const Gt={[Ti]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};Gt[Du]=i.MIN,Gt[Lu]=i.MAX;const Xt={[Iu]:i.ZERO,[Uu]:i.ONE,[Nu]:i.SRC_COLOR,[Oo]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Gu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function O(H,Lt,ot,ft,J,Ft,ie,Ae,Le,xe){if(H===hi){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(vt(i.BLEND),x=!0),H!==Cu){if(H!==m||xe!==b){if((f!==Ti||_!==Ti)&&(i.blendEquation(i.FUNC_ADD),f=Ti,_=Ti),xe)switch(H){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,v=null,E=null,w=null,A.set(0,0,0),P=0,m=H,b=xe}return}J=J||Lt,Ft=Ft||ot,ie=ie||ft,(Lt!==f||J!==_)&&(i.blendEquationSeparate(Gt[Lt],Gt[J]),f=Lt,_=J),(ot!==M||ft!==v||Ft!==E||ie!==w)&&(i.blendFuncSeparate(Xt[ot],Xt[ft],Xt[Ft],Xt[ie]),M=ot,v=ft,E=Ft,w=ie),(Ae.equals(A)===!1||Le!==P)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Le),A.copy(Ae),P=Le),m=H,b=!1}function ae(H,Lt){H.side===He?At(i.CULL_FACE):vt(i.CULL_FACE);let ot=H.side===Ze;Lt&&(ot=!ot),Zt(ot),H.blending===qi&&H.transparent===!1?O(hi):O(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),r.setMask(H.colorWrite);const ft=H.stencilWrite;a.setTest(ft),ft&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function te(H){H!==wu?(vt(i.CULL_FACE),H!==L&&(H===qc?i.cullFace(i.BACK):H===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),L=H}function $(H){H!==U&&(z&&i.lineWidth(H),U=H)}function bt(H,Lt,ot){H?(vt(i.POLYGON_OFFSET_FILL),(C!==Lt||N!==ot)&&(i.polygonOffset(Lt,ot),C=Lt,N=ot)):At(i.POLYGON_OFFSET_FILL)}function pt(H){H?vt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function T(H){H===void 0&&(H=i.TEXTURE0+B-1),Q!==H&&(i.activeTexture(H),Q=H)}function S(H,Lt,ot){ot===void 0&&(Q===null?ot=i.TEXTURE0+B-1:ot=Q);let ft=st[ot];ft===void 0&&(ft={type:void 0,texture:void 0},st[ot]=ft),(ft.type!==H||ft.texture!==Lt)&&(Q!==ot&&(i.activeTexture(ot),Q=ot),i.bindTexture(H,Lt||Rt[H]),ft.type=H,ft.texture=Lt)}function k(){const H=st[Q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Jt(H){ct.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ct.copy(H))}function kt(H){K.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function oe(H,Lt){let ot=l.get(Lt);ot===void 0&&(ot=new WeakMap,l.set(Lt,ot));let ft=ot.get(H);ft===void 0&&(ft=i.getUniformBlockIndex(Lt,H.name),ot.set(H,ft))}function ne(H,Lt){const ft=l.get(Lt).get(H);o.get(Lt)!==ft&&(i.uniformBlockBinding(Lt,ft,H.__bindingPointIndex),o.set(Lt,ft))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,st={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,v=null,_=null,E=null,w=null,A=new re(0,0,0),P=0,b=!1,y=null,L=null,U=null,C=null,N=null,ct.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),c.reset(),a.reset()}return{buffers:{color:r,depth:c,stencil:a},enable:vt,disable:At,bindFramebuffer:xt,drawBuffers:Pt,useProgram:Dt,setBlending:O,setMaterial:ae,setFlipSided:Zt,setCullFace:te,setLineWidth:$,setPolygonOffset:bt,setScissorTest:pt,activeTexture:T,bindTexture:S,unbindTexture:k,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:Ut,texImage3D:Kt,updateUBOMapping:oe,uniformBlockBinding:ne,texStorage2D:ee,texStorage3D:Mt,texSubImage2D:nt,texSubImage3D:It,compressedTexSubImage2D:St,compressedTexSubImage3D:Ct,scissor:Jt,viewport:kt,reset:_e}}function vh(i,t,e,n){const s=Og(n);switch(e){case il:return i*t;case rl:return i*t;case ol:return i*t*2;case al:return i*t/s.components*s.byteLength;case ea:return i*t/s.components*s.byteLength;case cl:return i*t*2/s.components*s.byteLength;case na:return i*t*2/s.components*s.byteLength;case sl:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case ia:return i*t*4/s.components*s.byteLength;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case aa:return Math.max(i,16)*Math.max(t,8)/4;case sa:case oa:return Math.max(i,8)*Math.max(t,8)/2;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sr:case wa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ll:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(\`Unable to determine texture byte length for \${e} format.\`)}function Og(i){switch(i){case Kn:case tl:return{byteLength:1,components:1};case zs:case el:case Ki:return{byteLength:2,components:1};case Qo:case ta:return{byteLength:2,components:4};case Ri:case Jo:case Jn:return{byteLength:4,components:1};case nl:return{byteLength:4,components:3}}throw new Error(\`Unknown texture type \${i}.\`)}function Bg(i,t,e,n,s,r,c){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return p?new OffscreenCanvas(T,S):Ar("canvas")}function x(T,S,k){let tt=1;const rt=pt(T);if((rt.width>k||rt.height>k)&&(tt=k/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const nt=Math.floor(tt*rt.width),It=Math.floor(tt*rt.height);d===void 0&&(d=g(nt,It));const St=S?g(nt,It):d;return St.width=nt,St.height=It,St.getContext("2d").drawImage(T,0,0,nt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+nt+"x"+It+")."),St}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,S,k,tt,rt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let nt=S;if(S===i.RED&&(k===i.FLOAT&&(nt=i.R32F),k===i.HALF_FLOAT&&(nt=i.R16F),k===i.UNSIGNED_BYTE&&(nt=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(nt=i.R8UI),k===i.UNSIGNED_SHORT&&(nt=i.R16UI),k===i.UNSIGNED_INT&&(nt=i.R32UI),k===i.BYTE&&(nt=i.R8I),k===i.SHORT&&(nt=i.R16I),k===i.INT&&(nt=i.R32I)),S===i.RG&&(k===i.FLOAT&&(nt=i.RG32F),k===i.HALF_FLOAT&&(nt=i.RG16F),k===i.UNSIGNED_BYTE&&(nt=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(nt=i.RG8UI),k===i.UNSIGNED_SHORT&&(nt=i.RG16UI),k===i.UNSIGNED_INT&&(nt=i.RG32UI),k===i.BYTE&&(nt=i.RG8I),k===i.SHORT&&(nt=i.RG16I),k===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),k===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),k===i.UNSIGNED_INT&&(nt=i.RGB32UI),k===i.BYTE&&(nt=i.RGB8I),k===i.SHORT&&(nt=i.RGB16I),k===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),k===i.UNSIGNED_INT&&(nt=i.RGBA32UI),k===i.BYTE&&(nt=i.RGBA8I),k===i.SHORT&&(nt=i.RGBA16I),k===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),S===i.RGBA){const It=rt?Er:pe.getTransfer(tt);k===i.FLOAT&&(nt=i.RGBA32F),k===i.HALF_FLOAT&&(nt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(nt=It===Me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(T,S){let k;return T?S===null||S===Ri||S===Ji?k=i.DEPTH24_STENCIL8:S===Jn?k=i.DEPTH32F_STENCIL8:S===zs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===Ji?k=i.DEPTH_COMPONENT24:S===Jn?k=i.DEPTH_COMPONENT32F:S===zs&&(k=i.DEPTH_COMPONENT16),k}function E(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==An&&T.minFilter!==Cn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){const S=T.target;S.removeEventListener("dispose",w),P(S),S.isVideoTexture&&h.delete(S)}function A(T){const S=T.target;S.removeEventListener("dispose",A),y(S)}function P(T){const S=n.get(T);if(S.__webglInit===void 0)return;const k=T.source,tt=u.get(k);if(tt){const rt=tt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(T),Object.keys(tt).length===0&&u.delete(k)}n.remove(T)}function b(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const k=T.source,tt=u.get(k);delete tt[S.__cacheKey],c.memory.textures--}function y(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let rt=0;rt<S.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=T.textures;for(let tt=0,rt=k.length;tt<rt;tt++){const nt=n.get(k[tt]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),c.memory.textures--),n.remove(k[tt])}n.remove(T)}let L=0;function U(){L=0}function C(){const T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function N(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function B(T,S){const k=n.get(T);if(T.isVideoTexture&&$(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const tt=T.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,T,S);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function z(T,S){const k=n.get(T);if(T.version>0&&k.__version!==T.version){K(k,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function W(T,S){const k=n.get(T);if(T.version>0&&k.__version!==T.version){K(k,T,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function V(T,S){const k=n.get(T);if(T.version>0&&k.__version!==T.version){dt(k,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}const Q={[jo]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},st={[An]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},yt={[sd]:i.NEVER,[hd]:i.ALWAYS,[rd]:i.LESS,[dl]:i.LEQUAL,[od]:i.EQUAL,[ld]:i.GEQUAL,[ad]:i.GREATER,[cd]:i.NOTEQUAL};function Et(T,S){if(S.type===Jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Cn||S.magFilter===Ko||S.magFilter===xr||S.magFilter===Ci||S.minFilter===Cn||S.minFilter===Ko||S.minFilter===xr||S.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Q[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,st[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,st[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===An||S.minFilter!==xr&&S.minFilter!==Ci||S.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(T,S){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",w));const tt=S.source;let rt=u.get(tt);rt===void 0&&(rt={},u.set(tt,rt));const nt=N(S);if(nt!==T.__cacheKey){rt[nt]===void 0&&(rt[nt]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,k=!0),rt[nt].usedTimes++;const It=rt[T.__cacheKey];It!==void 0&&(rt[T.__cacheKey].usedTimes--,It.usedTimes===0&&b(S)),T.__cacheKey=nt,T.__webglTexture=rt[nt].texture}return k}function K(T,S,k){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);const rt=ct(T,S),nt=S.source;e.bindTexture(tt,T.__webglTexture,i.TEXTURE0+k);const It=n.get(nt);if(nt.version!==It.__version||rt===!0){e.activeTexture(i.TEXTURE0+k);const St=pe.getPrimaries(pe.workingColorSpace),Ct=S.colorSpace===ui?null:pe.getPrimaries(S.colorSpace),ee=S.colorSpace===ui||St===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Mt=x(S.image,!1,s.maxTextureSize);Mt=bt(S,Mt);const Ut=r.convert(S.format,S.colorSpace),Kt=r.convert(S.type);let Jt=v(S.internalFormat,Ut,Kt,S.colorSpace,S.isVideoTexture);Et(tt,S);let kt;const oe=S.mipmaps,ne=S.isVideoTexture!==!0,_e=It.__version===void 0||rt===!0,H=nt.dataReady,Lt=E(S,Mt);if(S.isDepthTexture)Jt=_(S.format===ts,S.type),_e&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Jt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,Mt.width,Mt.height,0,Ut,Kt,null));else if(S.isDataTexture)if(oe.length>0){ne&&_e&&e.texStorage2D(i.TEXTURE_2D,Lt,Jt,oe[0].width,oe[0].height);for(let ot=0,ft=oe.length;ot<ft;ot++)kt=oe[ot],ne?H&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,kt.width,kt.height,Ut,Kt,kt.data):e.texImage2D(i.TEXTURE_2D,ot,Jt,kt.width,kt.height,0,Ut,Kt,kt.data);S.generateMipmaps=!1}else ne?(_e&&e.texStorage2D(i.TEXTURE_2D,Lt,Jt,Mt.width,Mt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Ut,Kt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,Mt.width,Mt.height,0,Ut,Kt,Mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ne&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Jt,oe[0].width,oe[0].height,Mt.depth);for(let ot=0,ft=oe.length;ot<ft;ot++)if(kt=oe[ot],S.format!==Rn)if(Ut!==null)if(ne){if(H)if(S.layerUpdates.size>0){const J=vh(kt.width,kt.height,S.format,S.type);for(const Ft of S.layerUpdates){const ie=kt.data.subarray(Ft*J/kt.data.BYTES_PER_ELEMENT,(Ft+1)*J/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Ft,kt.width,kt.height,1,Ut,ie)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,kt.width,kt.height,Mt.depth,Ut,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Jt,kt.width,kt.height,Mt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,kt.width,kt.height,Mt.depth,Ut,Kt,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Jt,kt.width,kt.height,Mt.depth,0,Ut,Kt,kt.data)}else{ne&&_e&&e.texStorage2D(i.TEXTURE_2D,Lt,Jt,oe[0].width,oe[0].height);for(let ot=0,ft=oe.length;ot<ft;ot++)kt=oe[ot],S.format!==Rn?Ut!==null?ne?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,kt.width,kt.height,Ut,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Jt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?H&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,kt.width,kt.height,Ut,Kt,kt.data):e.texImage2D(i.TEXTURE_2D,ot,Jt,kt.width,kt.height,0,Ut,Kt,kt.data)}else if(S.isDataArrayTexture)if(ne){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Jt,Mt.width,Mt.height,Mt.depth),H)if(S.layerUpdates.size>0){const ot=vh(Mt.width,Mt.height,S.format,S.type);for(const ft of S.layerUpdates){const J=Mt.data.subarray(ft*ot/Mt.data.BYTES_PER_ELEMENT,(ft+1)*ot/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,Mt.width,Mt.height,1,Ut,Kt,J)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ut,Kt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,Mt.width,Mt.height,Mt.depth,0,Ut,Kt,Mt.data);else if(S.isData3DTexture)ne?(_e&&e.texStorage3D(i.TEXTURE_3D,Lt,Jt,Mt.width,Mt.height,Mt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ut,Kt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,Mt.width,Mt.height,Mt.depth,0,Ut,Kt,Mt.data);else if(S.isFramebufferTexture){if(_e)if(ne)e.texStorage2D(i.TEXTURE_2D,Lt,Jt,Mt.width,Mt.height);else{let ot=Mt.width,ft=Mt.height;for(let J=0;J<Lt;J++)e.texImage2D(i.TEXTURE_2D,J,Jt,ot,ft,0,Ut,Kt,null),ot>>=1,ft>>=1}}else if(oe.length>0){if(ne&&_e){const ot=pt(oe[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Jt,ot.width,ot.height)}for(let ot=0,ft=oe.length;ot<ft;ot++)kt=oe[ot],ne?H&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Ut,Kt,kt):e.texImage2D(i.TEXTURE_2D,ot,Jt,Ut,Kt,kt);S.generateMipmaps=!1}else if(ne){if(_e){const ot=pt(Mt);e.texStorage2D(i.TEXTURE_2D,Lt,Jt,ot.width,ot.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,Kt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Ut,Kt,Mt);m(S)&&f(tt),It.__version=nt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function dt(T,S,k){if(S.image.length!==6)return;const tt=ct(T,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);const nt=n.get(rt);if(rt.version!==nt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const It=pe.getPrimaries(pe.workingColorSpace),St=S.colorSpace===ui?null:pe.getPrimaries(S.colorSpace),Ct=S.colorSpace===ui||It===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const ee=S.isCompressedTexture||S.image[0].isCompressedTexture,Mt=S.image[0]&&S.image[0].isDataTexture,Ut=[];for(let ft=0;ft<6;ft++)!ee&&!Mt?Ut[ft]=x(S.image[ft],!0,s.maxCubemapSize):Ut[ft]=Mt?S.image[ft].image:S.image[ft],Ut[ft]=bt(S,Ut[ft]);const Kt=Ut[0],Jt=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),oe=v(S.internalFormat,Jt,kt,S.colorSpace),ne=S.isVideoTexture!==!0,_e=nt.__version===void 0||tt===!0,H=rt.dataReady;let Lt=E(S,Kt);Et(i.TEXTURE_CUBE_MAP,S);let ot;if(ee){ne&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,oe,Kt.width,Kt.height);for(let ft=0;ft<6;ft++){ot=Ut[ft].mipmaps;for(let J=0;J<ot.length;J++){const Ft=ot[J];S.format!==Rn?Jt!==null?ne?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J,0,0,Ft.width,Ft.height,Jt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J,oe,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J,0,0,Ft.width,Ft.height,Jt,kt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J,oe,Ft.width,Ft.height,0,Jt,kt,Ft.data)}}}else{if(ot=S.mipmaps,ne&&_e){ot.length>0&&Lt++;const ft=pt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,oe,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Mt){ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ut[ft].width,Ut[ft].height,Jt,kt,Ut[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,oe,Ut[ft].width,Ut[ft].height,0,Jt,kt,Ut[ft].data);for(let J=0;J<ot.length;J++){const ie=ot[J].image[ft].image;ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J+1,0,0,ie.width,ie.height,Jt,kt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J+1,oe,ie.width,ie.height,0,Jt,kt,ie.data)}}else{ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Jt,kt,Ut[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,oe,Jt,kt,Ut[ft]);for(let J=0;J<ot.length;J++){const Ft=ot[J];ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J+1,0,0,Jt,kt,Ft.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,J+1,oe,Jt,kt,Ft.image[ft])}}}m(S)&&f(i.TEXTURE_CUBE_MAP),nt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Rt(T,S,k,tt,rt,nt){const It=r.convert(k.format,k.colorSpace),St=r.convert(k.type),Ct=v(k.internalFormat,It,St,k.colorSpace),ee=n.get(S),Mt=n.get(k);if(Mt.__renderTarget=S,!ee.__hasExternalTextures){const Ut=Math.max(1,S.width>>nt),Kt=Math.max(1,S.height>>nt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,nt,Ct,Ut,Kt,S.depth,0,It,St,null):e.texImage2D(rt,nt,Ct,Ut,Kt,0,It,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,rt,Mt.__webglTexture,0,Zt(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,rt,Mt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(T,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const tt=S.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,nt=_(S.stencilBuffer,rt),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=Zt(S);te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,nt,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,T)}else{const tt=S.textures;for(let rt=0;rt<tt.length;rt++){const nt=tt[rt],It=r.convert(nt.format,nt.colorSpace),St=r.convert(nt.type),Ct=v(nt.internalFormat,It,St,nt.colorSpace),ee=Zt(S);k&&te(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Ct,S.width,S.height):te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(S.depthTexture);tt.__renderTarget=S,(!tt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);const rt=tt.__webglTexture,nt=Zt(S);if(S.depthTexture.format===Qi)te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===ts)te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function xt(T){const S=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const tt=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=tt}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");At(S.__webglFramebuffer,T)}else if(k){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),vt(S.__webglDepthbuffer[tt],T,!1);else{const rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),vt(S.__webglDepthbuffer,T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(T,S,k){const tt=n.get(T);S!==void 0&&Rt(tt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&xt(T)}function Dt(T){const S=T.texture,k=n.get(T),tt=n.get(S);T.addEventListener("dispose",A);const rt=T.textures,nt=T.isWebGLCubeRenderTarget===!0,It=rt.length>1;if(It||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,c.memory.textures++),nt){k.__webglFramebuffer=[];for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[St]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)k.__webglFramebuffer[St][Ct]=i.createFramebuffer()}else k.__webglFramebuffer[St]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let St=0;St<S.mipmaps.length;St++)k.__webglFramebuffer[St]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(It)for(let St=0,Ct=rt.length;St<Ct;St++){const ee=n.get(rt[St]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),c.memory.textures++)}if(T.samples>0&&te(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let St=0;St<rt.length;St++){const Ct=rt[St];k.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[St]);const ee=r.convert(Ct.format,Ct.colorSpace),Mt=r.convert(Ct.type),Ut=v(Ct.internalFormat,ee,Mt,Ct.colorSpace,T.isXRRenderTarget===!0),Kt=Zt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ut,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,k.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Et(i.TEXTURE_CUBE_MAP,S);for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)Rt(k.__webglFramebuffer[St][Ct],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ct);else Rt(k.__webglFramebuffer[St],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(S)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let St=0,Ct=rt.length;St<Ct;St++){const ee=rt[St],Mt=n.get(ee);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),Et(i.TEXTURE_2D,ee),Rt(k.__webglFramebuffer,T,ee,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(ee)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(St=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,tt.__webglTexture),Et(St,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)Rt(k.__webglFramebuffer[Ct],T,S,i.COLOR_ATTACHMENT0,St,Ct);else Rt(k.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,St,0);m(S)&&f(St),e.unbindTexture()}T.depthBuffer&&xt(T)}function Gt(T){const S=T.textures;for(let k=0,tt=S.length;k<tt;k++){const rt=S[k];if(m(rt)){const nt=M(T),It=n.get(rt).__webglTexture;e.bindTexture(nt,It),f(nt),e.unbindTexture()}}}const Xt=[],O=[];function ae(T){if(T.samples>0){if(te(T)===!1){const S=T.textures,k=T.width,tt=T.height;let rt=i.COLOR_BUFFER_BIT;const nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(T),St=S.length>1;if(St)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);const ee=n.get(S[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,rt,i.NEAREST),o===!0&&(Xt.length=0,O.length=0,Xt.push(i.COLOR_ATTACHMENT0+Ct),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Xt.push(nt),O.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);const ee=n.get(S[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&o){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Zt(T){return Math.min(s.maxSamples,T.samples)}function te(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $(T){const S=c.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function bt(T,S){const k=T.colorSpace,tt=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Pi&&k!==ui&&(pe.getTransfer(k)===Me?(tt!==Rn||rt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=te}function zg(i,t){function e(n,s=ui){let r;const c=pe.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return i.BYTE;if(n===el)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===sl)return i.RGB;if(n===Rn)return i.RGBA;if(n===rl)return i.LUMINANCE;if(n===ol)return i.LUMINANCE_ALPHA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===cl)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===vr||n===yr||n===Mr||n===br)if(c===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===la)return c===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===ba||n===Sa||n===Ea)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return c===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===wa||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sr)return c===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===Aa||n===Ca||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class kg extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ki extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hg={type:"move"};class hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,c=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){c=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ki;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Vg=\`
void main() {

	gl_Position = vec4( position, 1.0 );

}\`,Gg=\`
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

}\`;class Wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $n({vertexShader:Vg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Xr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends Di{constructor(t,e){super();const n=this;let s=null,r=1,c=null,a="local-floor",o=1,l=null,h=null,d=null,u=null,p=null,g=null;const x=new Wg,m=e.getContextAttributes();let f=null,M=null;const v=[],_=[],E=new qt;let w=null;const A=new hn;A.viewport=new Se;const P=new hn;P.viewport=new Se;const b=[A,P],y=new kg;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let dt=v[K];return dt===void 0&&(dt=new hc,v[K]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(K){let dt=v[K];return dt===void 0&&(dt=new hc,v[K]=dt),dt.getGripSpace()},this.getHand=function(K){let dt=v[K];return dt===void 0&&(dt=new hc,v[K]=dt),dt.getHandSpace()};function C(K){const dt=_.indexOf(K.inputSource);if(dt===-1)return;const Rt=v[dt];Rt!==void 0&&(Rt.update(K.inputSource,K.frame,l||c),Rt.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let K=0;K<v.length;K++){const dt=_[K];dt!==null&&(_[K]=null,v[K].disconnect(dt))}L=null,U=null,x.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,M=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||c},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){const dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Wn(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let dt=null,Rt=null,vt=null;m.depth&&(vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?ts:Qi,Rt=m.stencil?Ji:Ri);const At={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(At),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Wn(u.textureWidth,u.textureHeight,{format:Rn,type:Kn,depthTexture:new Kl(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,c=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(K){for(let dt=0;dt<K.removed.length;dt++){const Rt=K.removed[dt],vt=_.indexOf(Rt);vt>=0&&(_[vt]=null,v[vt].disconnect(Rt))}for(let dt=0;dt<K.added.length;dt++){const Rt=K.added[dt];let vt=_.indexOf(Rt);if(vt===-1){for(let xt=0;xt<v.length;xt++)if(xt>=_.length){_.push(Rt),vt=xt;break}else if(_[xt]===null){_[xt]=Rt,vt=xt;break}if(vt===-1)break}const At=v[vt];At&&At.connect(Rt)}}const z=new D,W=new D;function V(K,dt,Rt){z.setFromMatrixPosition(dt.matrixWorld),W.setFromMatrixPosition(Rt.matrixWorld);const vt=z.distanceTo(W),At=dt.projectionMatrix.elements,xt=Rt.projectionMatrix.elements,Pt=At[14]/(At[10]-1),Dt=At[14]/(At[10]+1),Gt=(At[9]+1)/At[5],Xt=(At[9]-1)/At[5],O=(At[8]-1)/At[0],ae=(xt[8]+1)/xt[0],Zt=Pt*O,te=Pt*ae,$=vt/(-O+ae),bt=$*-O;if(dt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(bt),K.translateZ($),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const pt=Pt+$,T=Dt+$,S=Zt-bt,k=te+(vt-bt),tt=Gt*Dt/T*pt,rt=Xt*Dt/T*pt;K.projectionMatrix.makePerspective(S,k,tt,rt,pt,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,dt){dt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(dt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let dt=K.near,Rt=K.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),y.near=P.near=A.near=dt,y.far=P.far=A.far=Rt,(L!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,U=y.far),A.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,y.layers.mask=A.layers.mask|P.layers.mask;const vt=K.parent,At=y.cameras;Q(y,vt);for(let xt=0;xt<At.length;xt++)Q(At[xt],vt);At.length===2?V(y,A,P):y.projectionMatrix.copy(A.projectionMatrix),st(K,y,vt)};function st(K,dt,Rt){Rt===null?K.matrix.copy(dt.matrixWorld):(K.matrix.copy(Rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(dt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Da*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(K){o=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let yt=null;function Et(K,dt){if(h=dt.getViewerPose(l||c),g=dt,h!==null){const Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let vt=!1;Rt.length!==y.cameras.length&&(y.cameras.length=0,vt=!0);for(let xt=0;xt<Rt.length;xt++){const Pt=Rt[xt];let Dt=null;if(p!==null)Dt=p.getViewport(Pt);else{const Xt=d.getViewSubImage(u,Pt);Dt=Xt.viewport,xt===0&&(t.setRenderTargetTextures(M,Xt.colorTexture,u.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(M))}let Gt=b[xt];Gt===void 0&&(Gt=new hn,Gt.layers.enable(xt),Gt.viewport=new Se,b[xt]=Gt),Gt.matrix.fromArray(Pt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Pt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),xt===0&&(y.matrix.copy(Gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),vt===!0&&y.cameras.push(Gt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const xt=d.getDepthInformation(Rt[0]);xt&&xt.isValid&&xt.texture&&x.init(t,xt,s.renderState)}}for(let Rt=0;Rt<v.length;Rt++){const vt=_[Rt],At=v[Rt];vt!==null&&At!==void 0&&At.update(vt,dt,l||c)}yt&&yt(K,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}const ct=new Gl;ct.setAnimationLoop(Et),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}}const Hi=new Xn,$g=new he;function qg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Bl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(c(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?o(m,f,M,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Hi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,M,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,t,e,n){let s={},r={},c=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const E=v.program;n.updateUBOMapping(M,E);const w=t.render.frame;r[M.id]!==w&&(u(M),r[M.id]=w)}function h(M){const v=d();M.__bindingPointIndex=v;const _=i.createBuffer(),E=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let M=0;M<a;M++)if(c.indexOf(M)===-1)return c.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=s[M.id],_=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,A=_.length;w<A;w++){const P=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,y=P.length;b<y;b++){const L=P[b];if(p(L,w,b,E)===!0){const U=L.__offset,C=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let B=0;B<C.length;B++){const z=C[B],W=x(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,U+N,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,v,_,E){const w=M.value,A=v+"_"+_;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const P=E[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return E[A]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(M){const v=M.uniforms;let _=0;const E=16;for(let A=0,P=v.length;A<P;A++){const b=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,L=b.length;y<L;y++){const U=b[y],C=Array.isArray(U.value)?U.value:[U.value];for(let N=0,B=C.length;N<B;N++){const z=C[N],W=x(z),V=_%E,Q=V%W.boundary,st=V+Q;_+=Q,st!==0&&E-st<W.storage&&(_+=E-st),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=W.storage}}}const w=_%E;return w>0&&(_+=E-w),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=c.indexOf(v.__bindingPointIndex);c.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);c=[],s={},r={}}return{bind:o,update:l,dispose:f}}class yh{constructor(t={}){const{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:c=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=c;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let E=!1,w=0,A=0,P=null,b=-1,y=null;const L=new Se,U=new Se;let C=null;const N=new re(0);let B=0,z=e.width,W=e.height,V=1,Q=null,st=null;const yt=new Se(0,0,z,W),Et=new Se(0,0,z,W);let ct=!1;const K=new tc;let dt=!1,Rt=!1;const vt=new he,At=new he,xt=new D,Pt=new Se,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Xt(){return P===null?V:1}let O=n;function ae(R,G){return e.getContext(R,G)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",\`three.js r\${kn}\`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),O===null){const G="webgl2";if(O=ae(G,R),O===null)throw ae(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Zt,te,$,bt,pt,T,S,k,tt,rt,nt,It,St,Ct,ee,Mt,Ut,Kt,Jt,kt,oe,ne,_e,H;function Lt(){Zt=new tm(O),Zt.init(),ne=new zg(O,Zt),te=new Yp(O,Zt,t,ne),$=new Fg(O,Zt),te.reverseDepthBuffer&&u&&$.buffers.depth.setReversed(!0),bt=new im(O),pt=new Mg,T=new Bg(O,Zt,$,pt,te,ne,bt),S=new Zp(_),k=new Qp(_),tt=new Gd(O),_e=new $p(O,tt),rt=new em(O,tt,bt,_e),nt=new rm(O,rt,tt,bt),Jt=new sm(O,te,T),Mt=new jp(pt),It=new yg(_,S,k,Zt,te,_e,Mt),St=new qg(_,pt),Ct=new Sg,ee=new Rg(Zt),Kt=new Xp(_,S,k,$,nt,p,o),Ut=new Ug(_,nt,te),H=new Yg(O,bt,te,$),kt=new qp(O,Zt,bt),oe=new nm(O,Zt,bt),bt.programs=It.programs,_.capabilities=te,_.extensions=Zt,_.properties=pt,_.renderLists=Ct,_.shadowMap=Ut,_.state=$,_.info=bt}Lt();const ot=new Xg(_,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const R=Zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(z,W,!1))},this.getSize=function(R){return R.set(z,W)},this.setSize=function(R,G,j=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,W=G,e.width=Math.floor(R*V),e.height=Math.floor(G*V),j===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(z*V,W*V).floor()},this.setDrawingBufferSize=function(R,G,j){z=R,W=G,V=j,e.width=Math.floor(R*j),e.height=Math.floor(G*j),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,G,j,et){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,G,j,et),$.viewport(L.copy(yt).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(Et)},this.setScissor=function(R,G,j,et){R.isVector4?Et.set(R.x,R.y,R.z,R.w):Et.set(R,G,j,et),$.scissor(U.copy(Et).multiplyScalar(V).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(R){$.setScissorTest(ct=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){st=R},this.getClearColor=function(R){return R.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(R=!0,G=!0,j=!0){let et=0;if(R){let X=!1;if(P!==null){const Tt=P.texture.format;X=Tt===ia||Tt===na||Tt===ea}if(X){const Tt=P.texture.type,Ot=Tt===Kn||Tt===Ri||Tt===zs||Tt===Ji||Tt===Qo||Tt===ta,wt=Kt.getClearColor(),Wt=Kt.getClearAlpha(),Qt=wt.r,ce=wt.g,$t=wt.b;Ot?(g[0]=Qt,g[1]=ce,g[2]=$t,g[3]=Wt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Qt,x[1]=ce,x[2]=$t,x[3]=Wt,O.clearBufferiv(O.COLOR,0,x))}else et|=O.COLOR_BUFFER_BIT}G&&(et|=O.DEPTH_BUFFER_BIT),j&&(et|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Ct.dispose(),ee.dispose(),pt.dispose(),S.dispose(),k.dispose(),nt.dispose(),_e.dispose(),H.dispose(),It.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",fr),ot.removeEventListener("sessionend",pr),Fn.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=bt.autoReset,G=Ut.enabled,j=Ut.autoUpdate,et=Ut.needsUpdate,X=Ut.type;Lt(),bt.autoReset=R,Ut.enabled=G,Ut.autoUpdate=j,Ut.needsUpdate=et,Ut.type=X}function Ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){const G=R.target;G.removeEventListener("dispose",ie),Ae(G)}function Ae(R){Le(R),pt.remove(R)}function Le(R){const G=pt.get(R).programs;G!==void 0&&(G.forEach(function(j){It.releaseProgram(j)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,et,X,Tt){G===null&&(G=Dt);const Ot=X.isMesh&&X.matrixWorld.determinant()<0,wt=No(R,G,j,et,X);$.setMaterial(et,Ot);let Wt=j.index,Qt=1;if(et.wireframe===!0){if(Wt=rt.getWireframeAttribute(j),Wt===void 0)return;Qt=2}const ce=j.drawRange,$t=j.attributes.position;let fe=ce.start*Qt,ye=(ce.start+ce.count)*Qt;Tt!==null&&(fe=Math.max(fe,Tt.start*Qt),ye=Math.min(ye,(Tt.start+Tt.count)*Qt)),Wt!==null?(fe=Math.max(fe,0),ye=Math.min(ye,Wt.count)):$t!=null&&(fe=Math.max(fe,0),ye=Math.min(ye,$t.count));const ve=ye-fe;if(ve<0||ve===1/0)return;_e.setup(X,et,wt,j,Wt);let $e,me=kt;if(Wt!==null&&($e=tt.get(Wt),me=oe,me.setIndex($e)),X.isMesh)et.wireframe===!0?($.setLineWidth(et.wireframeLinewidth*Xt()),me.setMode(O.LINES)):me.setMode(O.TRIANGLES);else if(X.isLine){let Yt=et.linewidth;Yt===void 0&&(Yt=1),$.setLineWidth(Yt*Xt()),X.isLineSegments?me.setMode(O.LINES):X.isLineLoop?me.setMode(O.LINE_LOOP):me.setMode(O.LINE_STRIP)}else X.isPoints?me.setMode(O.POINTS):X.isSprite&&me.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)me.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Yt=X._multiDrawStarts,wn=X._multiDrawCounts,ge=X._multiDrawCount,fn=Wt?tt.get(Wt).bytesPerElement:1,li=pt.get(et).currentProgram.getUniforms();for(let Qe=0;Qe<ge;Qe++)li.setValue(O,"_gl_DrawID",Qe),me.render(Yt[Qe]/fn,wn[Qe])}else if(X.isInstancedMesh)me.renderInstances(fe,ve,X.count);else if(j.isInstancedBufferGeometry){const Yt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,wn=Math.min(j.instanceCount,Yt);me.renderInstances(fe,ve,wn)}else me.render(fe,ve)};function xe(R,G,j){R.transparent===!0&&R.side===He&&R.forceSinglePass===!1?(R.side=Ze,R.needsUpdate=!0,On(R,G,j),R.side=Hn,R.needsUpdate=!0,On(R,G,j),R.side=He):On(R,G,j)}this.compile=function(R,G,j=null){j===null&&(j=R),f=ee.get(j),f.init(G),v.push(f),j.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),R!==j&&R.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();const et=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){const wt=Tt[Ot];xe(wt,j,X),et.add(wt)}else xe(Tt,j,X),et.add(Tt)}),v.pop(),f=null,et},this.compileAsync=function(R,G,j=null){const et=this.compile(R,G,j);return new Promise(X=>{function Tt(){if(et.forEach(function(Ot){pt.get(Ot).currentProgram.isReady()&&et.delete(Ot)}),et.size===0){X(R);return}setTimeout(Tt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let on=null;function Nn(R){on&&on(R)}function fr(){Fn.stop()}function pr(){Fn.start()}const Fn=new Gl;Fn.setAnimationLoop(Nn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(R){on=R,ot.setAnimationLoop(R),R===null?Fn.stop():Fn.start()},ot.addEventListener("sessionstart",fr),ot.addEventListener("sessionend",pr),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(G),G=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,G,P),f=ee.get(R,v.length),f.init(G),v.push(f),At.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K.setFromProjectionMatrix(At),Rt=this.localClippingEnabled,dt=Mt.init(this.clippingPlanes,Rt),m=Ct.get(R,M.length),m.init(),M.push(m),ot.enabled===!0&&ot.isPresenting===!0){const Tt=_.xr.getDepthSensingMesh();Tt!==null&&_n(Tt,G,-1/0,_.sortObjects)}_n(R,G,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,st),Gt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Gt&&Kt.addToRenderList(m,R),this.info.render.frame++,dt===!0&&Mt.beginShadows();const j=f.state.shadowsArray;Ut.render(j,R,G),dt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=m.opaque,X=m.transmissive;if(f.setupLights(),G.isArrayCamera){const Tt=G.cameras;if(X.length>0)for(let Ot=0,wt=Tt.length;Ot<wt;Ot++){const Wt=Tt[Ot];Xi(et,X,R,Wt)}Gt&&Kt.render(R);for(let Ot=0,wt=Tt.length;Ot<wt;Ot++){const Wt=Tt[Ot];Ce(m,R,Wt,Wt.viewport)}}else X.length>0&&Xi(et,X,R,G),Gt&&Kt.render(R),Ce(m,R,G);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(_,R,G),_e.resetDefaultState(),b=-1,y=null,v.pop(),v.length>0?(f=v[v.length-1],dt===!0&&Mt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function _n(R,G,j,et){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){et&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(At);const Ot=nt.update(R),wt=R.material;wt.visible&&m.push(R,Ot,wt,j,Pt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){const Ot=nt.update(R),wt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Pt.copy(Ot.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(At)),Array.isArray(wt)){const Wt=Ot.groups;for(let Qt=0,ce=Wt.length;Qt<ce;Qt++){const $t=Wt[Qt],fe=wt[$t.materialIndex];fe&&fe.visible&&m.push(R,Ot,fe,j,Pt.z,$t)}}else wt.visible&&m.push(R,Ot,wt,j,Pt.z,null)}}const Tt=R.children;for(let Ot=0,wt=Tt.length;Ot<wt;Ot++)_n(Tt[Ot],G,j,et)}function Ce(R,G,j,et){const X=R.opaque,Tt=R.transmissive,Ot=R.transparent;f.setupLightsView(j),dt===!0&&Mt.setGlobalState(_.clippingPlanes,j),et&&$.viewport(L.copy(et)),X.length>0&&Os(X,G,j),Tt.length>0&&Os(Tt,G,j),Ot.length>0&&Os(Ot,G,j),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Xi(R,G,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[et.id]===void 0&&(f.state.transmissionRenderTarget[et.id]=new Wn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Ki:Kn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const Tt=f.state.transmissionRenderTarget[et.id],Ot=et.viewport||L;Tt.setSize(Ot.z,Ot.w);const wt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(N),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Gt&&Kt.render(j);const Wt=_.toneMapping;_.toneMapping=Vn;const Qt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),f.setupLightsView(et),dt===!0&&Mt.setGlobalState(_.clippingPlanes,et),Os(R,j,et),T.updateMultisampleRenderTarget(Tt),T.updateRenderTargetMipmap(Tt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let $t=0,fe=G.length;$t<fe;$t++){const ye=G[$t],ve=ye.object,$e=ye.geometry,me=ye.material,Yt=ye.group;if(me.side===He&&ve.layers.test(et.layers)){const wn=me.side;me.side=Ze,me.needsUpdate=!0,Bs(ve,j,et,$e,me,Yt),me.side=wn,me.needsUpdate=!0,ce=!0}}ce===!0&&(T.updateMultisampleRenderTarget(Tt),T.updateRenderTargetMipmap(Tt))}_.setRenderTarget(wt),_.setClearColor(N,B),Qt!==void 0&&(et.viewport=Qt),_.toneMapping=Wt}function Os(R,G,j){const et=G.isScene===!0?G.overrideMaterial:null;for(let X=0,Tt=R.length;X<Tt;X++){const Ot=R[X],wt=Ot.object,Wt=Ot.geometry,Qt=et===null?Ot.material:et,ce=Ot.group;wt.layers.test(j.layers)&&Bs(wt,G,j,Wt,Qt,ce)}}function Bs(R,G,j,et,X,Tt){R.onBeforeRender(_,G,j,et,X,Tt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(_,G,j,et,R,Tt),X.transparent===!0&&X.side===He&&X.forceSinglePass===!1?(X.side=Ze,X.needsUpdate=!0,_.renderBufferDirect(j,G,et,X,R,Tt),X.side=Hn,X.needsUpdate=!0,_.renderBufferDirect(j,G,et,X,R,Tt),X.side=He):_.renderBufferDirect(j,G,et,X,R,Tt),R.onAfterRender(_,G,j,et,X,Tt)}function On(R,G,j){G.isScene!==!0&&(G=Dt);const et=pt.get(R),X=f.state.lights,Tt=f.state.shadowsArray,Ot=X.state.version,wt=It.getParameters(R,X.state,Tt,G,j),Wt=It.getProgramCacheKey(wt);let Qt=et.programs;et.environment=R.isMeshStandardMaterial?G.environment:null,et.fog=G.fog,et.envMap=(R.isMeshStandardMaterial?k:S).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",ie),Qt=new Map,et.programs=Qt);let ce=Qt.get(Wt);if(ce!==void 0){if(et.currentProgram===ce&&et.lightsStateVersion===Ot)return Uo(R,wt),ce}else wt.uniforms=It.getUniforms(R),R.onBeforeCompile(wt,_),ce=It.acquireProgram(wt,Wt),Qt.set(Wt,ce),et.uniforms=wt.uniforms;const $t=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=Mt.uniform),Uo(R,wt),et.needsLights=$c(R),et.lightsStateVersion=Ot,et.needsLights&&($t.ambientLightColor.value=X.state.ambient,$t.lightProbe.value=X.state.probe,$t.directionalLights.value=X.state.directional,$t.directionalLightShadows.value=X.state.directionalShadow,$t.spotLights.value=X.state.spot,$t.spotLightShadows.value=X.state.spotShadow,$t.rectAreaLights.value=X.state.rectArea,$t.ltc_1.value=X.state.rectAreaLTC1,$t.ltc_2.value=X.state.rectAreaLTC2,$t.pointLights.value=X.state.point,$t.pointLightShadows.value=X.state.pointShadow,$t.hemisphereLights.value=X.state.hemi,$t.directionalShadowMap.value=X.state.directionalShadowMap,$t.directionalShadowMatrix.value=X.state.directionalShadowMatrix,$t.spotShadowMap.value=X.state.spotShadowMap,$t.spotLightMatrix.value=X.state.spotLightMatrix,$t.spotLightMap.value=X.state.spotLightMap,$t.pointShadowMap.value=X.state.pointShadowMap,$t.pointShadowMatrix.value=X.state.pointShadowMatrix),et.currentProgram=ce,et.uniformsList=null,ce}function Io(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=jr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Uo(R,G){const j=pt.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function No(R,G,j,et,X){G.isScene!==!0&&(G=Dt),T.resetTextureUnits();const Tt=G.fog,Ot=et.isMeshStandardMaterial?G.environment:null,wt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Pi,Wt=(et.isMeshStandardMaterial?k:S).get(et.envMap||Ot),Qt=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ce=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),$t=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,ye=!!j.morphAttributes.color;let ve=Vn;et.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ve=_.toneMapping);const $e=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,me=$e!==void 0?$e.length:0,Yt=pt.get(et),wn=f.state.lights;if(dt===!0&&(Rt===!0||R!==y)){const an=R===y&&et.id===b;Mt.setState(et,R,an)}let ge=!1;et.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==wn.state.version||Yt.outputColorSpace!==wt||X.isBatchedMesh&&Yt.batching===!1||!X.isBatchedMesh&&Yt.batching===!0||X.isBatchedMesh&&Yt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Yt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Yt.instancing===!1||!X.isInstancedMesh&&Yt.instancing===!0||X.isSkinnedMesh&&Yt.skinning===!1||!X.isSkinnedMesh&&Yt.skinning===!0||X.isInstancedMesh&&Yt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Yt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Yt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Yt.instancingMorph===!1&&X.morphTexture!==null||Yt.envMap!==Wt||et.fog===!0&&Yt.fog!==Tt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==Qt||Yt.vertexTangents!==ce||Yt.morphTargets!==$t||Yt.morphNormals!==fe||Yt.morphColors!==ye||Yt.toneMapping!==ve||Yt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Yt.__version=et.version);let fn=Yt.currentProgram;ge===!0&&(fn=On(et,G,X));let li=!1,Qe=!1,Ei=!1;const we=fn.getUniforms(),xn=Yt.uniforms;if($.useProgram(fn.program)&&(li=!0,Qe=!0,Ei=!0),et.id!==b&&(b=et.id,Qe=!0),li||y!==R){$.buffers.depth.getReversed()?(vt.copy(R.projectionMatrix),md(vt),gd(vt),we.setValue(O,"projectionMatrix",vt)):we.setValue(O,"projectionMatrix",R.projectionMatrix),we.setValue(O,"viewMatrix",R.matrixWorldInverse);const Bn=we.map.cameraPosition;Bn!==void 0&&Bn.setValue(O,xt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&we.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Qe=!0,Ei=!0)}if(X.isSkinnedMesh){we.setOptional(O,X,"bindMatrix"),we.setOptional(O,X,"bindMatrixInverse");const an=X.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),we.setValue(O,"boneTexture",an.boneTexture,T))}X.isBatchedMesh&&(we.setOptional(O,X,"batchingTexture"),we.setValue(O,"batchingTexture",X._matricesTexture,T),we.setOptional(O,X,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",X._indirectTexture,T),we.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",X._colorsTexture,T));const wi=j.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&Jt.update(X,j,fn),(Qe||Yt.receiveShadow!==X.receiveShadow)&&(Yt.receiveShadow=X.receiveShadow,we.setValue(O,"receiveShadow",X.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(xn.envMap.value=Wt,xn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&G.environment!==null&&(xn.envMapIntensity.value=G.environmentIntensity),Qe&&(we.setValue(O,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&$i(xn,Ei),Tt&&et.fog===!0&&St.refreshFogUniforms(xn,Tt),St.refreshMaterialUniforms(xn,et,V,W,f.state.transmissionRenderTarget[R.id]),jr.upload(O,Io(Yt),xn,T)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(jr.upload(O,Io(Yt),xn,T),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&we.setValue(O,"center",X.center),we.setValue(O,"modelViewMatrix",X.modelViewMatrix),we.setValue(O,"normalMatrix",X.normalMatrix),we.setValue(O,"modelMatrix",X.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const an=et.uniformsGroups;for(let Bn=0,zn=an.length;Bn<zn;Bn++){const mr=an[Bn];H.update(mr,fn),H.bind(mr,fn)}}return fn}function $i(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function $c(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,G,j){pt.get(R.texture).__webglTexture=G,pt.get(R.depthTexture).__webglTexture=j;const et=pt.get(R);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=j===void 0,et.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){const j=pt.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,j=0){P=R,w=G,A=j;let et=!0,X=null,Tt=!1,Ot=!1;if(R){const Wt=pt.get(R);if(Wt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(O.FRAMEBUFFER,null),et=!1;else if(Wt.__webglFramebuffer===void 0)T.setupRenderTarget(R);else if(Wt.__hasExternalTextures)T.rebindTextures(R,pt.get(R.texture).__webglTexture,pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const $t=R.depthTexture;if(Wt.__boundDepthTexture!==$t){if($t!==null&&pt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(R)}}const Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ot=!0);const ce=pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ce[G])?X=ce[G][j]:X=ce[G],Tt=!0):R.samples>0&&T.useMultisampledRTT(R)===!1?X=pt.get(R).__webglMultisampledFramebuffer:Array.isArray(ce)?X=ce[j]:X=ce,L.copy(R.viewport),U.copy(R.scissor),C=R.scissorTest}else L.copy(yt).multiplyScalar(V).floor(),U.copy(Et).multiplyScalar(V).floor(),C=ct;if($.bindFramebuffer(O.FRAMEBUFFER,X)&&et&&$.drawBuffers(R,X),$.viewport(L),$.scissor(U),$.setScissorTest(C),Tt){const Wt=pt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Wt.__webglTexture,j)}else if(Ot){const Wt=pt.get(R.texture),Qt=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.__webglTexture,j||0,Qt)}b=-1},this.readRenderTargetPixels=function(R,G,j,et,X,Tt,Ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(wt=wt[Ot]),wt){$.bindFramebuffer(O.FRAMEBUFFER,wt);try{const Wt=R.texture,Qt=Wt.format,ce=Wt.type;if(!te.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-et&&j>=0&&j<=R.height-X&&O.readPixels(G,j,et,X,ne.convert(Qt),ne.convert(ce),Tt)}finally{const Wt=P!==null?pt.get(P).__webglFramebuffer:null;$.bindFramebuffer(O.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,et,X,Tt,Ot){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(wt=wt[Ot]),wt){const Wt=R.texture,Qt=Wt.format,ce=Wt.type;if(!te.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-et&&j>=0&&j<=R.height-X){$.bindFramebuffer(O.FRAMEBUFFER,wt);const $t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),O.readPixels(G,j,et,X,ne.convert(Qt),ne.convert(ce),0);const fe=P!==null?pt.get(P).__webglFramebuffer:null;$.bindFramebuffer(O.FRAMEBUFFER,fe);const ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await pd(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.deleteBuffer($t),O.deleteSync(ye),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,j=0){R.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);const et=Math.pow(2,-j),X=Math.floor(R.image.width*et),Tt=Math.floor(R.image.height*et),Ot=G!==null?G.x:0,wt=G!==null?G.y:0;T.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Ot,wt,X,Tt),$.unbindTexture()},this.copyTextureToTexture=function(R,G,j=null,et=null,X=0){R.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,R=arguments[1],G=arguments[2],X=arguments[3]||0,j=null);let Tt,Ot,wt,Wt,Qt,ce,$t,fe,ye;const ve=R.isCompressedTexture?R.mipmaps[X]:R.image;j!==null?(Tt=j.max.x-j.min.x,Ot=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,Qt=j.min.y,ce=j.isBox3?j.min.z:0):(Tt=ve.width,Ot=ve.height,wt=ve.depth||1,Wt=0,Qt=0,ce=0),et!==null?($t=et.x,fe=et.y,ye=et.z):($t=0,fe=0,ye=0);const $e=ne.convert(G.format),me=ne.convert(G.type);let Yt;G.isData3DTexture?(T.setTexture3D(G,0),Yt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),Yt=O.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),Yt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const wn=O.getParameter(O.UNPACK_ROW_LENGTH),ge=O.getParameter(O.UNPACK_IMAGE_HEIGHT),fn=O.getParameter(O.UNPACK_SKIP_PIXELS),li=O.getParameter(O.UNPACK_SKIP_ROWS),Qe=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ve.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ce);const Ei=R.isDataArrayTexture||R.isData3DTexture,we=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const xn=pt.get(R),wi=pt.get(G),an=pt.get(xn.__renderTarget),Bn=pt.get(wi.__renderTarget);$.bindFramebuffer(O.READ_FRAMEBUFFER,an.__webglFramebuffer),$.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let zn=0;zn<wt;zn++)Ei&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pt.get(R).__webglTexture,X,ce+zn),R.isDepthTexture?(we&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pt.get(G).__webglTexture,X,ye+zn),O.blitFramebuffer(Wt,Qt,Tt,Ot,$t,fe,Tt,Ot,O.DEPTH_BUFFER_BIT,O.NEAREST)):we?O.copyTexSubImage3D(Yt,X,$t,fe,ye+zn,Wt,Qt,Tt,Ot):O.copyTexSubImage2D(Yt,X,$t,fe,ye+zn,Wt,Qt,Tt,Ot);$.bindFramebuffer(O.READ_FRAMEBUFFER,null),$.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Yt,X,$t,fe,ye,Tt,Ot,wt,$e,me,ve.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Yt,X,$t,fe,ye,Tt,Ot,wt,$e,ve.data):O.texSubImage3D(Yt,X,$t,fe,ye,Tt,Ot,wt,$e,me,ve):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,X,$t,fe,Tt,Ot,$e,me,ve.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,X,$t,fe,ve.width,ve.height,$e,ve.data):O.texSubImage2D(O.TEXTURE_2D,X,$t,fe,Tt,Ot,$e,me,ve);O.pixelStorei(O.UNPACK_ROW_LENGTH,wn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge),O.pixelStorei(O.UNPACK_SKIP_PIXELS,fn),O.pixelStorei(O.UNPACK_SKIP_ROWS,li),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe),X===0&&G.generateMipmaps&&O.generateMipmap(Yt),$.unbindTexture()},this.copyTextureToTexture3D=function(R,G,j=null,et=null,X=0){return R.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,et=arguments[1]||null,R=arguments[2],G=arguments[3],X=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,j,et,X)},this.initRenderTarget=function(R){pt.get(R).__webglFramebuffer===void 0&&T.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),$.unbindTexture()},this.resetState=function(){w=0,A=0,P=null,$.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}class Kr extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new D;class Jr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Jr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mh extends Ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const js=new D,Ms=new D,bs=new D,Ss=new qt,Zs=new qt,bh=new he,Qr=new D,Ks=new D,to=new D,Sh=new qt,uc=new qt,Eh=new qt;class Zg extends Ie{constructor(t=new Mh){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new ln;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jg(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Jr(n,3,0,!1)),ys.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-bs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const c=this.center;eo(Qr.set(-.5,-.5,0),bs,c,Ms,s,r),eo(Ks.set(.5,-.5,0),bs,c,Ms,s,r),eo(to.set(.5,.5,0),bs,c,Ms,s,r),Sh.set(0,0),uc.set(1,0),Eh.set(1,1);let a=t.ray.intersectTriangle(Qr,Ks,to,!1,js);if(a===null&&(eo(Ks.set(-.5,.5,0),bs,c,Ms,s,r),uc.set(0,1),a=t.ray.intersectTriangle(Qr,to,Ks,!1,js),a===null))return;const o=t.ray.origin.distanceTo(js);o<t.near||o>t.far||e.push({distance:o,point:js.clone(),uv:Oe.getInterpolation(js,Qr,Ks,to,Sh,uc,Eh,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function eo(i,t,e,n,s,r){Ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zs.x=r*Ss.x-s*Ss.y,Zs.y=s*Ss.x+r*Ss.y):Zs.copy(Ss),i.copy(t),i.x+=Zs.x,i.y+=Zs.y,i.applyMatrix4(bh)}class wh extends Ui{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const no=new D,io=new D,Th=new he,Js=new Ws,so=new Gs,dc=new D,Ah=new D;class Kg extends Ie{constructor(t=new ln,e=new wh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)no.fromBufferAttribute(e,s-1),io.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=no.distanceTo(io);t.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;Th.copy(s).invert(),Js.copy(t.ray).applyMatrix4(Th);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,c.start),g=Math.min(h.count,c.start+c.count);for(let x=p,m=g-1;x<m;x+=l){const f=h.getX(x),M=h.getX(x+1),v=ro(this,t,Js,o,f,M);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),f=ro(this,t,Js,o,x,m);f&&e.push(f)}}else{const p=Math.max(0,c.start),g=Math.min(u.count,c.start+c.count);for(let x=p,m=g-1;x<m;x+=l){const f=ro(this,t,Js,o,x,x+1);f&&e.push(f)}if(this.isLineLoop){const x=ro(this,t,Js,o,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ro(i,t,e,n,s,r){const c=i.geometry.attributes.position;if(no.fromBufferAttribute(c,s),io.fromBufferAttribute(c,r),e.distanceSqToSegment(no,io,dc,Ah)>n)return;dc.applyMatrix4(i.matrixWorld);const o=t.ray.origin.distanceTo(dc);if(!(o<t.near||o>t.far))return{distance:o,point:Ah.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ch=new D,Rh=new D;class Jg extends Kg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ch.fromBufferAttribute(e,s),Rh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ch.distanceTo(Rh);t.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ph extends en{constructor(t,e,n,s,r,c,a,o,l){super(t,e,n,s,r,c,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qs extends ln{constructor(t=1,e=1,n=1,s=32,r=1,c=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:a,thetaLength:o};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],p=[];let g=0;const x=[],m=n/2;let f=0;M(),c===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function M(){const _=new D,E=new D;let w=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const b=[],y=P/r,L=y*(e-t)+t;for(let U=0;U<=s;U++){const C=U/s,N=C*o+a,B=Math.sin(N),z=Math.cos(N);E.x=L*B,E.y=-y*n+m,E.z=L*z,d.push(E.x,E.y,E.z),_.set(B,A,z).normalize(),u.push(_.x,_.y,_.z),p.push(C,1-y),b.push(g++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const y=x[b][P],L=x[b+1][P],U=x[b+1][P+1],C=x[b][P+1];(t>0||b!==0)&&(h.push(y,L,C),w+=3),(e>0||b!==r-1)&&(h.push(L,U,C),w+=3)}l.addGroup(f,w,0),f+=w}function v(_){const E=g,w=new qt,A=new D;let P=0;const b=_===!0?t:e,y=_===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),g++;const L=g;for(let U=0;U<=s;U++){const N=U/s*o+a,B=Math.cos(N),z=Math.sin(N);A.x=b*z,A.y=m*y,A.z=b*B,d.push(A.x,A.y,A.z),u.push(0,y,0),w.x=B*.5+.5,w.y=z*.5*y+.5,p.push(w.x,w.y),g++}for(let U=0;U<s;U++){const C=E+U,N=L+U;_===!0?h.push(N,N+1,C):h.push(N+1,N,C),P+=3}l.addGroup(f,P,_===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fc extends Qs{constructor(t=1,e=1,n=32,s=1,r=!1,c=0,a=Math.PI*2){super(0,t,e,n,s,r,c,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:c,thetaLength:a}}static fromJSON(t){return new fc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oo extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,c=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(c+a,Math.PI);let l=0;const h=[],d=new D,u=new D,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const M=[],v=f/n;let _=0;f===0&&c===0?_=.5/e:f===n&&o===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const w=E/e;d.x=-t*Math.cos(s+w*r)*Math.sin(c+v*a),d.y=t*Math.cos(c+v*a),d.z=t*Math.sin(s+w*r)*Math.sin(c+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(w+_,1-v),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const v=h[f][M+1],_=h[f][M],E=h[f+1][M],w=h[f+1][M+1];(f!==0||c>0)&&p.push(v,_,w),(f!==n-1||o<Math.PI)&&p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ao extends Ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class co extends ao{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lo extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dh extends lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pc=new he,Lh=new D,Ih=new D;class Uh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ih),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nh=new he,tr=new D,mc=new D;class Qg extends Uh{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),mc.copy(n.position),mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mc),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),Nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh)}}class t0 extends lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class e0 extends Uh{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fh extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new e0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class n0 extends lo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Oh=new he;class i0{constructor(t,e,n=0,s=1/0){this.ray=new Ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Oh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Oh),this}intersectObject(t,e=!0,n=[]){return gc(t,this,n,e),n.sort(Bh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gc(t[s],this,n,e);return n.sort(Bh),n}}function Bh(i,t){return i.distance-t.distance}function gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let c=0,a=r.length;c<a;c++)gc(r[c],t,e,!0)}}class zh{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(We(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const kh=new D,ho=new D;class oi{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){kh.subVectors(t,this.start),ho.subVectors(this.end,this.start);const n=ho.dot(ho);let r=ho.dot(kh)/n;return e&&(r=We(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class s0 extends Jg{constructor(t=10,e=10,n=4473924,s=8947848){n=new re(n),s=new re(s);const r=e/2,c=t/e,a=t/2,o=[],l=[];for(let u=0,p=0,g=-a;u<=e;u++,g+=c){o.push(-a,0,g,a,0,g),o.push(g,0,-a,g,0,a);const x=u===r?n:s;x.toArray(l,p),p+=3,x.toArray(l,p),p+=3,x.toArray(l,p),p+=3,x.toArray(l,p),p+=3}const h=new ln;h.setAttribute("position",new Xe(o,3)),h.setAttribute("color",new Xe(l,3));const d=new wh({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class r0 extends Di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kn}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kn);const Hh={type:"change"},_c={type:"start"},Vh={type:"end"},uo=new Ws,Gh=new qn,o0=Math.cos(70*dd.DEG2RAD),ke=new D,un=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xc=1e-6;class a0 extends r0{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cn.ROTATE,MIDDLE:cn.DOLLY,RIGHT:cn.PAN},this.touches={ONE:Tn.ROTATE,TWO:Tn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new vn,this._lastTargetPosition=new D,this._quat=new vn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zh,this._sphericalDelta=new zh,this._scale=1,this._panOffset=new D,this._rotateStart=new qt,this._rotateEnd=new qt,this._rotateDelta=new qt,this._panStart=new qt,this._panEnd=new qt,this._panDelta=new qt,this._dollyStart=new qt,this._dollyEnd=new qt,this._dollyDelta=new qt,this._dollyDirection=new D,this._mouse=new qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l0.bind(this),this._onPointerDown=c0.bind(this),this._onPointerUp=h0.bind(this),this._onContextMenu=_0.bind(this),this._onMouseWheel=f0.bind(this),this._onKeyDown=p0.bind(this),this._onTouchStart=m0.bind(this),this._onTouchMove=g0.bind(this),this._onMouseDown=u0.bind(this),this._onMouseMove=d0.bind(this),this._interceptControlDown=x0.bind(this),this._interceptControlUp=v0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hh),this.update(),this.state=Ee.NONE}update(t=null){const e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=un:n>Math.PI&&(n-=un),s<-Math.PI?s+=un:s>Math.PI&&(s-=un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=c!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const a=ke.length();c=this._clampDistance(a*this._scale);const o=a-c;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;const l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),c=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(uo.origin.copy(this.object.position),uo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uo.direction))<o0?this.object.lookAt(this.target):(Gh.setFromNormalAndCoplanarPoint(this.object.up,this.target),uo.intersectPlane(Gh,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xc||this._lastTargetPosition.distanceToSquared(this.target)>xc?(this.dispatchEvent(Hh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?un/60*this.autoRotateSpeed*t:un/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ke.copy(s).sub(this.target);let r=ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,c=n.width,a=n.height;this._mouse.x=s/c*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(un*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-un*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(c,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function c0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function l0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function h0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vh),this.state=Ee.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function u0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ee.DOLLY;break;case cn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}break;case cn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(_c)}function d0(i){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function f0(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(i.preventDefault(),this.dispatchEvent(_c),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vh))}function p0(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function m0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Tn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ee.TOUCH_ROTATE;break;case Tn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case Tn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ee.TOUCH_DOLLY_PAN;break;case Tn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(_c)}function g0(i){switch(this._trackPointer(i),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ee.NONE}}function _0(i){this.enabled!==!1&&i.preventDefault()}function x0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class y0 extends Kr{constructor(){super();const t=new fs;t.deleteAttribute("uv");const e=new ao({side:Ze}),n=new ao,s=new t0(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new de(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const c=new de(t,n);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);const a=new de(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const o=new de(t,n);o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),this.add(o);const l=new de(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new de(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new de(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new de(t,Es(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const p=new de(t,Es(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new de(t,Es(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new de(t,Es(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new de(t,Es(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new de(t,Es(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Es(i){const t=new xi;return t.color.setScalar(i),t}function jn(i,t){return t.kind==="f32"?new Float32Array(i,t.offset,t.length):t.kind==="u32"?new Uint32Array(i,t.offset,t.length):new Uint16Array(i,t.offset,t.length)}const Wh=0,M0=1,b0=2,Xh=2,vc=1.25,$h=1,er=6*4+4+4,fo=65535,S0=Math.pow(2,-24),yc=Symbol("SKIP_GENERATION");function E0(i){return i.index?i.index.count:i.attributes.position.count}function ws(i){return E0(i)/3}function w0(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function T0(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=w0(e,n);i.setIndex(new Ve(s,1));for(let r=0;r<e;r++)s[r]=r}}function qh(i,t){const e=ws(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,c=Math.max(0,s),a=Math.min(e,r)-c;return[{offset:Math.floor(c),count:Math.floor(a)}]}function Yh(i,t){if(!i.groups||!i.groups.length)return qh(i,t);const e=[],n=new Set,s=t||i.drawRange,r=s.start/3,c=(s.start+s.count)/3;for(const o of i.groups){const l=o.start/3,h=(o.start+o.count)/3;n.add(Math.max(r,l)),n.add(Math.min(c,h))}const a=Array.from(n.values()).sort((o,l)=>o-l);for(let o=0;o<a.length-1;o++){const l=a[o],h=a[o+1];e.push({offset:Math.floor(l),count:Math.floor(h-l)})}return e}function A0(i,t){const e=ws(i),n=Yh(i,t).sort((c,a)=>c.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:c})=>r+=c),e!==r}function Mc(i,t,e,n,s){let r=1/0,c=1/0,a=1/0,o=-1/0,l=-1/0,h=-1/0,d=1/0,u=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let f=t*6,M=(t+e)*6;f<M;f+=6){const v=i[f+0],_=i[f+1],E=v-_,w=v+_;E<r&&(r=E),w>o&&(o=w),v<d&&(d=v),v>g&&(g=v);const A=i[f+2],P=i[f+3],b=A-P,y=A+P;b<c&&(c=b),y>l&&(l=y),A<u&&(u=A),A>x&&(x=A);const L=i[f+4],U=i[f+5],C=L-U,N=L+U;C<a&&(a=C),N>h&&(h=N),L<p&&(p=L),L>m&&(m=L)}n[0]=r,n[1]=c,n[2]=a,n[3]=o,n[4]=l,n[5]=h,s[0]=d,s[1]=u,s[2]=p,s[3]=g,s[4]=x,s[5]=m}function C0(i,t=null,e=null,n=null){const s=i.attributes.position,r=i.index?i.index.array:null,c=ws(i),a=s.normalized;let o;t===null?(o=new Float32Array(c*6),e=0,n=c):(o=t,e=e||0,n=n||c);const l=s.array,h=s.offset||0;let d=3;s.isInterleavedBufferAttribute&&(d=s.data.stride);const u=["getX","getY","getZ"];for(let p=e;p<e+n;p++){const g=p*3,x=p*6;let m=g+0,f=g+1,M=g+2;r&&(m=r[m],f=r[f],M=r[M]),a||(m=m*d+h,f=f*d+h,M=M*d+h);for(let v=0;v<3;v++){let _,E,w;a?(_=s[u[v]](m),E=s[u[v]](f),w=s[u[v]](M)):(_=l[m+v],E=l[f+v],w=l[M+v]);let A=_;E<A&&(A=E),w<A&&(A=w);let P=_;E>P&&(P=E),w>P&&(P=w);const b=(P-A)/2,y=v*2;o[x+y+0]=A+b,o[x+y+1]=b+(Math.abs(A)+b)*S0}}return o}function Pe(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function jh(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Zh(i,t){t.set(i)}function Kh(i,t,e){let n,s;for(let r=0;r<3;r++){const c=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[c],s=t[c],e[c]=n>s?n:s}}function po(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],c=s-r,a=s+r;c<e[n]&&(e[n]=c),a>e[n+3]&&(e[n+3]=a)}}function nr(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}const ai=32,R0=(i,t)=>i.candidate-t.candidate,yi=new Array(ai).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),mo=new Float32Array(6);function P0(i,t,e,n,s,r){let c=-1,a=0;if(r===Wh)c=jh(t),c!==-1&&(a=(t[c]+t[c+3])/2);else if(r===M0)c=jh(i),c!==-1&&(a=D0(e,n,s,c));else if(r===b0){const o=nr(i);let l=vc*s;const h=n*6,d=(n+s)*6;for(let u=0;u<3;u++){const p=t[u],m=(t[u+3]-p)/ai;if(s<ai/4){const f=[...yi];f.length=s;let M=0;for(let _=h;_<d;_+=6,M++){const E=f[M];E.candidate=e[_+2*u],E.count=0;const{bounds:w,leftCacheBounds:A,rightCacheBounds:P}=E;for(let b=0;b<3;b++)P[b]=1/0,P[b+3]=-1/0,A[b]=1/0,A[b+3]=-1/0,w[b]=1/0,w[b+3]=-1/0;po(_,e,w)}f.sort(R0);let v=s;for(let _=0;_<v;_++){const E=f[_];for(;_+1<v&&f[_+1].candidate===E.candidate;)f.splice(_+1,1),v--}for(let _=h;_<d;_+=6){const E=e[_+2*u];for(let w=0;w<v;w++){const A=f[w];E>=A.candidate?po(_,e,A.rightCacheBounds):(po(_,e,A.leftCacheBounds),A.count++)}}for(let _=0;_<v;_++){const E=f[_],w=E.count,A=s-E.count,P=E.leftCacheBounds,b=E.rightCacheBounds;let y=0;w!==0&&(y=nr(P)/o);let L=0;A!==0&&(L=nr(b)/o);const U=$h+vc*(y*w+L*A);U<l&&(c=u,l=U,a=E.candidate)}}else{for(let v=0;v<ai;v++){const _=yi[v];_.count=0,_.candidate=p+m+v*m;const E=_.bounds;for(let w=0;w<3;w++)E[w]=1/0,E[w+3]=-1/0}for(let v=h;v<d;v+=6){let w=~~((e[v+2*u]-p)/m);w>=ai&&(w=ai-1);const A=yi[w];A.count++,po(v,e,A.bounds)}const f=yi[ai-1];Zh(f.bounds,f.rightCacheBounds);for(let v=ai-2;v>=0;v--){const _=yi[v],E=yi[v+1];Kh(_.bounds,E.rightCacheBounds,_.rightCacheBounds)}let M=0;for(let v=0;v<ai-1;v++){const _=yi[v],E=_.count,w=_.bounds,P=yi[v+1].rightCacheBounds;E!==0&&(M===0?Zh(w,mo):Kh(w,mo,mo)),M+=E;let b=0,y=0;M!==0&&(b=nr(mo)/o);const L=s-M;L!==0&&(y=nr(P)/o);const U=$h+vc*(b*M+y*L);U<l&&(c=u,l=U,a=_.candidate)}}}}else console.warn(\`MeshBVH: Invalid build strategy value \${r} used.\`);return{axis:c,pos:a}}function D0(i,t,e,n){let s=0;for(let r=t,c=t+e;r<c;r++)s+=i[r*6+n*2];return s/e}class bc{constructor(){this.boundingData=new Float32Array(6)}}function L0(i,t,e,n,s,r){let c=n,a=n+s-1;const o=r.pos,l=r.axis*2;for(;;){for(;c<=a&&e[c*6+l]<o;)c++;for(;c<=a&&e[a*6+l]>=o;)a--;if(c<a){for(let h=0;h<3;h++){let d=t[c*3+h];t[c*3+h]=t[a*3+h],t[a*3+h]=d}for(let h=0;h<6;h++){let d=e[c*6+h];e[c*6+h]=e[a*6+h],e[a*6+h]=d}c++,a--}else return c}}function I0(i,t,e,n,s,r){let c=n,a=n+s-1;const o=r.pos,l=r.axis*2;for(;;){for(;c<=a&&e[c*6+l]<o;)c++;for(;c<=a&&e[a*6+l]>=o;)a--;if(c<a){let h=i[c];i[c]=i[a],i[a]=h;for(let d=0;d<6;d++){let u=e[c*6+d];e[c*6+d]=e[a*6+d],e[a*6+d]=u}c++,a--}else return c}}function dn(i,t){return t[i+15]===65535}function gn(i,t){return t[i+6]}function Mn(i,t){return t[i+14]}function bn(i){return i+8}function Sn(i,t){return t[i+6]}function Jh(i,t){return t[i+7]}function Ox(i){return i}let Qh,ir,go,tu;const U0=Math.pow(2,32);function Sc(i){return"count"in i?1:1+Sc(i.left)+Sc(i.right)}function N0(i,t,e){return Qh=new Float32Array(e),ir=new Uint32Array(e),go=new Uint16Array(e),tu=new Uint8Array(e),Ec(i,t)}function Ec(i,t){const e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let c=0;c<6;c++)Qh[e+c]=r[c];if(s)if(t.buffer){const c=t.buffer;tu.set(new Uint8Array(c),i);for(let a=i,o=i+c.byteLength;a<o;a+=er){const l=a/2;dn(l,go)||(ir[a/4+6]+=e)}return i+c.byteLength}else{const c=t.offset,a=t.count;return ir[e+6]=c,go[n+14]=a,go[n+15]=fo,i+er}else{const c=t.left,a=t.right,o=t.splitAxis;let l;if(l=Ec(i+er,c),l/4>U0)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return ir[e+6]=l/4,l=Ec(l,a),ir[e+7]=o,l}}function F0(i,t){const e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),c=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,o=c.length;a<o;a++)c[a]=a;return c}function O0(i,t,e,n,s){const{maxDepth:r,verbose:c,maxLeafTris:a,strategy:o,onProgress:l,indirect:h}=s,d=i._indirectBuffer,u=i.geometry,p=u.index?u.index.array:null,g=h?I0:L0,x=ws(u),m=new Float32Array(6);let f=!1;const M=new bc;return Mc(t,e,n,M.boundingData,m),_(M,e,n,m),M;function v(E){l&&l(E/x)}function _(E,w,A,P=null,b=0){if(!f&&b>=r&&(f=!0,c&&(console.warn(\`MeshBVH: Max depth of \${r} reached when generating BVH. Consider increasing maxDepth.\`),console.warn(u))),A<=a||b>=r)return v(w+A),E.offset=w,E.count=A,E;const y=P0(E.boundingData,P,t,w,A,o);if(y.axis===-1)return v(w+A),E.offset=w,E.count=A,E;const L=g(d,p,t,w,A,y);if(L===w||L===w+A)v(w+A),E.offset=w,E.count=A;else{E.splitAxis=y.axis;const U=new bc,C=w,N=L-w;E.left=U,Mc(t,C,N,U.boundingData,m),_(U,C,N,m,b+1);const B=new bc,z=L,W=A-N;E.right=B,Mc(t,z,W,B.boundingData,m),_(B,z,W,m,b+1)}return E}}function B0(i,t){const e=i.geometry;t.indirect&&(i._indirectBuffer=F0(e,t.useSharedArrayBuffer),A0(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||T0(e,t);const n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=C0(e),r=t.indirect?qh(e,t.range):Yh(e,t.range);i._roots=r.map(c=>{const a=O0(i,s,c.offset,c.count,t),o=Sc(a),l=new n(er*o);return N0(0,a,l),l})}class ci{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,c=t.length;r<c;r++){const o=t[r][e];n=o<n?o:n,s=o>s?o:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,c=e.length;r<c;r++){const a=e[r],o=t.dot(a);n=o<n?o:n,s=o>s?o:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}ci.prototype.setFromBox=function(){const i=new D;return function(e,n){const s=n.min,r=n.max;let c=1/0,a=-1/0;for(let o=0;o<=1;o++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){i.x=s.x*o+r.x*(1-o),i.y=s.y*l+r.y*(1-l),i.z=s.z*h+r.z*(1-h);const d=e.dot(i);c=Math.min(d,c),a=Math.max(d,a)}this.min=c,this.max=a}}();const z0=function(){const i=new D,t=new D,e=new D;return function(s,r,c){const a=s.start,o=i,l=r.start,h=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const d=e.dot(h),u=h.dot(o),p=h.dot(h),g=e.dot(o),m=o.dot(o)*p-u*u;let f,M;m!==0?f=(d*u-g*p)/m:f=0,M=(d+f*u)/p,c.x=f,c.y=M}}(),wc=function(){const i=new qt,t=new D,e=new D;return function(s,r,c,a){z0(s,r,i);let o=i.x,l=i.y;if(o>=0&&o<=1&&l>=0&&l<=1){s.at(o,c),r.at(l,a);return}else if(o>=0&&o<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,c);return}else if(l>=0&&l<=1){o<0?s.at(0,c):s.at(1,c),r.closestPointToPoint(c,!0,a);return}else{let h;o<0?h=s.start:h=s.end;let d;l<0?d=r.start:d=r.end;const u=t,p=e;if(s.closestPointToPoint(d,!0,t),r.closestPointToPoint(h,!0,e),u.distanceToSquared(d)<=p.distanceToSquared(h)){c.copy(u),a.copy(d);return}else{c.copy(h),a.copy(p);return}}}}(),k0=function(){const i=new D,t=new D,e=new qn,n=new oi;return function(r,c){const{radius:a,center:o}=r,{a:l,b:h,c:d}=c;if(n.start=l,n.end=h,n.closestPointToPoint(o,!0,i).distanceTo(o)<=a||(n.start=l,n.end=d,n.closestPointToPoint(o,!0,i).distanceTo(o)<=a)||(n.start=h,n.end=d,n.closestPointToPoint(o,!0,i).distanceTo(o)<=a))return!0;const x=c.getPlane(e);if(Math.abs(x.distanceToPoint(o))<=a){const f=x.projectPoint(o,t);if(c.containsPoint(f))return!0}return!1}}(),H0=1e-15;function Tc(i){return Math.abs(i)<H0}class In extends Oe{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new ci),this.points=[this.a,this.b,this.c],this.sphere=new Gs,this.plane=new qn,this.needsUpdate=!0}intersectsSphere(t){return k0(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,c=this.satBounds,a=r[0],o=c[0];this.getNormal(a),o.setFromPoints(a,s);const l=r[1],h=c[1];l.subVectors(t,e),h.setFromPoints(l,s);const d=r[2],u=c[2];d.subVectors(e,n),u.setFromPoints(d,s);const p=r[3],g=c[3];p.subVectors(n,t),g.setFromPoints(p,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}In.prototype.closestPointToSegment=function(){const i=new D,t=new D,e=new oi;return function(s,r=null,c=null){const{start:a,end:o}=s,l=this.points;let h,d=1/0;for(let u=0;u<3;u++){const p=(u+1)%3;e.start.copy(l[u]),e.end.copy(l[p]),wc(e,s,i,t),h=i.distanceToSquared(t),h<d&&(d=h,r&&r.copy(i),c&&c.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<d&&(d=h,r&&r.copy(i),c&&c.copy(a)),this.closestPointToPoint(o,i),h=o.distanceToSquared(i),h<d&&(d=h,r&&r.copy(i),c&&c.copy(o)),Math.sqrt(d)}}(),In.prototype.intersectsTriangle=function(){const i=new In,t=new Array(3),e=new Array(3),n=new ci,s=new ci,r=new D,c=new D,a=new D,o=new D,l=new D,h=new oi,d=new oi,u=new oi,p=new D;function g(x,m,f){const M=x.points;let v=0,_=-1;for(let E=0;E<3;E++){const{start:w,end:A}=h;w.copy(M[E]),A.copy(M[(E+1)%3]),h.delta(c);const P=Tc(m.distanceToPoint(w));if(Tc(m.normal.dot(c))&&P){f.copy(h),v=2;break}const b=m.intersectLine(h,p);if(!b&&P&&p.copy(w),(b||P)&&!Tc(p.distanceTo(A))){if(v<=1)(v===1?f.start:f.end).copy(p),P&&(_=v);else if(v>=2){(_===1?f.start:f.end).copy(p),v=2;break}if(v++,v===2&&_===-1)break}}return v}return function(m,f=null,M=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);const v=this.plane,_=m.plane;if(Math.abs(v.normal.dot(_.normal))>1-1e-10){const E=this.satBounds,w=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let b=0;b<4;b++){const y=E[b],L=w[b];if(n.setFromPoints(L,e),y.isSeparated(n))return!1}const A=m.satBounds,P=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let b=0;b<4;b++){const y=A[b],L=P[b];if(n.setFromPoints(L,t),y.isSeparated(n))return!1}for(let b=0;b<4;b++){const y=w[b];for(let L=0;L<4;L++){const U=P[L];if(r.crossVectors(y,U),n.setFromPoints(r,t),s.setFromPoints(r,e),n.isSeparated(s))return!1}}return f&&(M||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),f.start.set(0,0,0),f.end.set(0,0,0)),!0}else{const E=g(this,_,d);if(E===1&&m.containsPoint(d.end))return f&&(f.start.copy(d.end),f.end.copy(d.end)),!0;if(E!==2)return!1;const w=g(m,v,u);if(w===1&&this.containsPoint(u.end))return f&&(f.start.copy(u.end),f.end.copy(u.end)),!0;if(w!==2)return!1;if(d.delta(a),u.delta(o),a.dot(o)<0){let C=u.start;u.start=u.end,u.end=C}const A=d.start.dot(a),P=d.end.dot(a),b=u.start.dot(a),y=u.end.dot(a),L=P<b,U=A<y;return A!==y&&b!==P&&L===U?!1:(f&&(l.subVectors(d.start,u.start),l.dot(a)>0?f.start.copy(d.start):f.start.copy(u.start),l.subVectors(d.end,u.end),l.dot(a)<0?f.end.copy(d.end):f.end.copy(u.end)),!0)}}}(),In.prototype.distanceToPoint=function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}(),In.prototype.distanceToTriangle=function(){const i=new D,t=new D,e=["a","b","c"],n=new oi,s=new oi;return function(c,a=null,o=null){const l=a||o?n:null;if(this.intersectsTriangle(c,l))return(a||o)&&(a&&l.getCenter(a),o&&l.getCenter(o)),0;let h=1/0;for(let d=0;d<3;d++){let u;const p=e[d],g=c[p];this.closestPointToPoint(g,i),u=g.distanceToSquared(i),u<h&&(h=u,a&&a.copy(i),o&&o.copy(g));const x=this[p];c.closestPointToPoint(x,i),u=x.distanceToSquared(i),u<h&&(h=u,a&&a.copy(x),o&&o.copy(i))}for(let d=0;d<3;d++){const u=e[d],p=e[(d+1)%3];n.set(this[u],this[p]);for(let g=0;g<3;g++){const x=e[g],m=e[(g+1)%3];s.set(c[x],c[m]),wc(n,s,i,t);const f=i.distanceToSquared(t);f<h&&(h=f,a&&a.copy(i),o&&o.copy(t))}}return Math.sqrt(h)}}();class rn{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new he,this.invMatrix=new he,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new ci),this.alignedSatBounds=new Array(3).fill().map(()=>new ci),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}rn.prototype.update=function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){const u=1*l|2*h|4*d,p=s[u];p.x=l?n.x:e.x,p.y=h?n.y:e.y,p.z=d?n.z:e.z,p.applyMatrix4(t)}const r=this.satBounds,c=this.satAxes,a=s[0];for(let l=0;l<3;l++){const h=c[l],d=r[l],u=1<<l,p=s[u];h.subVectors(a,p),d.setFromPoints(h,s)}const o=this.alignedSatBounds;o[0].setFromPointsField(s,"x"),o[1].setFromPointsField(s,"y"),o[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}(),rn.prototype.intersectsBox=function(){const i=new ci;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,c=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let o=0;o<3;o++){const l=c[o],h=r[o];if(i.setFromBox(l,e),h.isSeparated(i))return!1}return!0}}(),rn.prototype.intersectsTriangle=function(){const i=new In,t=new Array(3),e=new ci,n=new ci,s=new D;return function(c){this.needsUpdate&&this.update(),c.isExtendedTriangle?c.needsUpdate&&c.update():(i.copy(c),i.update(),c=i);const a=this.satBounds,o=this.satAxes;t[0]=c.a,t[1]=c.b,t[2]=c.c;for(let u=0;u<3;u++){const p=a[u],g=o[u];if(e.setFromPoints(g,t),p.isSeparated(e))return!1}const l=c.satBounds,h=c.satAxes,d=this.points;for(let u=0;u<3;u++){const p=l[u],g=h[u];if(e.setFromPoints(g,d),p.isSeparated(e))return!1}for(let u=0;u<3;u++){const p=o[u];for(let g=0;g<4;g++){const x=h[g];if(s.crossVectors(p,x),e.setFromPoints(s,t),n.setFromPoints(s,d),e.isSeparated(n))return!1}}return!0}}(),rn.prototype.closestPointToPoint=function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}}(),rn.prototype.distanceToPoint=function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}(),rn.prototype.distanceToBox=function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new oi),e=new Array(12).fill().map(()=>new oi),n=new D,s=new D;return function(c,a=0,o=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(c))return(o||l)&&(c.getCenter(s),this.closestPointToPoint(s,n),c.closestPointToPoint(n,s),o&&o.copy(n),l&&l.copy(s)),0;const h=a*a,d=c.min,u=c.max,p=this.points;let g=1/0;for(let m=0;m<8;m++){const f=p[m];s.copy(f).clamp(d,u);const M=f.distanceToSquared(s);if(M<g&&(g=M,o&&o.copy(f),l&&l.copy(s),M<h))return Math.sqrt(M)}let x=0;for(let m=0;m<3;m++)for(let f=0;f<=1;f++)for(let M=0;M<=1;M++){const v=(m+1)%3,_=(m+2)%3,E=f<<v|M<<_,w=1<<m|f<<v|M<<_,A=p[E],P=p[w];t[x].set(A,P);const y=i[m],L=i[v],U=i[_],C=e[x],N=C.start,B=C.end;N[y]=d[y],N[L]=f?d[L]:u[L],N[U]=M?d[U]:u[L],B[y]=u[y],B[L]=f?d[L]:u[L],B[U]=M?d[U]:u[L],x++}for(let m=0;m<=1;m++)for(let f=0;f<=1;f++)for(let M=0;M<=1;M++){s.x=m?u.x:d.x,s.y=f?u.y:d.y,s.z=M?u.z:d.z,this.closestPointToPoint(s,n);const v=s.distanceToSquared(n);if(v<g&&(g=v,o&&o.copy(n),l&&l.copy(s),v<h))return Math.sqrt(v)}for(let m=0;m<12;m++){const f=t[m];for(let M=0;M<12;M++){const v=e[M];wc(f,v,n,s);const _=n.distanceToSquared(s);if(_<g&&(g=_,o&&o.copy(n),l&&l.copy(s),_<h))return Math.sqrt(_)}}return Math.sqrt(g)}}();class Ac{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class V0 extends Ac{constructor(){super(()=>new In)}}const En=new V0;class G0{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const Te=new G0;let Mi,Ts;const As=[],_o=new Ac(()=>new Fe);function W0(i,t,e,n,s,r){Mi=_o.getPrimitive(),Ts=_o.getPrimitive(),As.push(Mi,Ts),Te.setBuffer(i._roots[t]);const c=Cc(0,i.geometry,e,n,s,r);Te.clearBuffer(),_o.releasePrimitive(Mi),_o.releasePrimitive(Ts),As.pop(),As.pop();const a=As.length;return a>0&&(Ts=As[a-1],Mi=As[a-2]),c}function Cc(i,t,e,n,s=null,r=0,c=0){const{float32Array:a,uint16Array:o,uint32Array:l}=Te;let h=i*2;if(dn(h,o)){const u=gn(i,l),p=Mn(h,o);return Pe(i,a,Mi),n(u,p,!1,c,r+i,Mi)}else{let y=function(U){const{uint16Array:C,uint32Array:N}=Te;let B=U*2;for(;!dn(B,C);)U=bn(U),B=U*2;return gn(U,N)},L=function(U){const{uint16Array:C,uint32Array:N}=Te;let B=U*2;for(;!dn(B,C);)U=Sn(U,N),B=U*2;return gn(U,N)+Mn(B,C)};const u=bn(i),p=Sn(i,l);let g=u,x=p,m,f,M,v;if(s&&(M=Mi,v=Ts,Pe(g,a,M),Pe(x,a,v),m=s(M),f=s(v),f<m)){g=p,x=u;const U=m;m=f,f=U,M=v}M||(M=Mi,Pe(g,a,M));const _=dn(g*2,o),E=e(M,_,m,c+1,r+g);let w;if(E===Xh){const U=y(g),N=L(g)-U;w=n(U,N,!0,c+1,r+g,M)}else w=E&&Cc(g,t,e,n,s,r,c+1);if(w)return!0;v=Ts,Pe(x,a,v);const A=dn(x*2,o),P=e(v,A,f,c+1,r+x);let b;if(P===Xh){const U=y(x),N=L(x)-U;b=n(U,N,!0,c+1,r+x,v)}else b=P&&Cc(x,t,e,n,s,r,c+1);return!!b}}const sr=new D,Rc=new D;function X0(i,t,e={},n=0,s=1/0){const r=n*n,c=s*s;let a=1/0,o=null;if(i.shapecast({boundsTraverseOrder:h=>(sr.copy(t).clamp(h.min,h.max),sr.distanceToSquared(t)),intersectsBounds:(h,d,u)=>u<a&&u<c,intersectsTriangle:(h,d)=>{h.closestPointToPoint(t,sr);const u=t.distanceToSquared(sr);return u<a&&(Rc.copy(sr),a=u,o=d),u<r}}),a===1/0)return null;const l=Math.sqrt(a);return e.point?e.point.copy(Rc):e.point=Rc.clone(),e.distance=l,e.faceIndex=o,e}const $0=parseInt(kn)>=169,Vi=new D,Gi=new D,Wi=new D,xo=new qt,vo=new qt,yo=new qt,eu=new D,nu=new D,iu=new D,rr=new D;function q0(i,t,e,n,s,r,c,a){let o;if(r===Ze?o=i.intersectTriangle(n,e,t,!0,s):o=i.intersectTriangle(t,e,n,r!==He,s),o===null)return null;const l=i.origin.distanceTo(s);return l<c||l>a?null:{distance:l,point:s.clone()}}function Y0(i,t,e,n,s,r,c,a,o,l,h){Vi.fromBufferAttribute(t,r),Gi.fromBufferAttribute(t,c),Wi.fromBufferAttribute(t,a);const d=q0(i,Vi,Gi,Wi,rr,o,l,h);if(d){const u=new D;Oe.getBarycoord(rr,Vi,Gi,Wi,u),n&&(xo.fromBufferAttribute(n,r),vo.fromBufferAttribute(n,c),yo.fromBufferAttribute(n,a),d.uv=Oe.getInterpolation(rr,Vi,Gi,Wi,xo,vo,yo,new qt)),s&&(xo.fromBufferAttribute(s,r),vo.fromBufferAttribute(s,c),yo.fromBufferAttribute(s,a),d.uv1=Oe.getInterpolation(rr,Vi,Gi,Wi,xo,vo,yo,new qt)),e&&(eu.fromBufferAttribute(e,r),nu.fromBufferAttribute(e,c),iu.fromBufferAttribute(e,a),d.normal=Oe.getInterpolation(rr,Vi,Gi,Wi,eu,nu,iu,new D),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const p={a:r,b:c,c:a,normal:new D,materialIndex:0};Oe.getNormal(Vi,Gi,Wi,p.normal),d.face=p,d.faceIndex=r,$0&&(d.barycoord=u)}return d}function Mo(i,t,e,n,s,r,c){const a=n*3;let o=a+0,l=a+1,h=a+2;const d=i.index;i.index&&(o=d.getX(o),l=d.getX(l),h=d.getX(h));const{position:u,normal:p,uv:g,uv1:x}=i.attributes,m=Y0(e,u,p,g,x,o,l,h,t,r,c);return m?(m.faceIndex=n,s&&s.push(m),m):null}function Ne(i,t,e,n){const s=i.a,r=i.b,c=i.c;let a=t,o=t+1,l=t+2;e&&(a=e.getX(a),o=e.getX(o),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(o),r.y=n.getY(o),r.z=n.getZ(o),c.x=n.getX(l),c.y=n.getY(l),c.z=n.getZ(l)}function j0(i,t,e,n,s,r,c,a){const{geometry:o,_indirectBuffer:l}=i;for(let h=n,d=n+s;h<d;h++)Mo(o,t,e,h,r,c,a)}function Z0(i,t,e,n,s,r,c){const{geometry:a,_indirectBuffer:o}=i;let l=1/0,h=null;for(let d=n,u=n+s;d<u;d++){let p;p=Mo(a,t,e,d,null,r,c),p&&p.distance<l&&(h=p,l=p.distance)}return h}function K0(i,t,e,n,s,r,c){const{geometry:a}=e,{index:o}=a,l=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let u;if(u=h,Ne(c,u*3,o,l),c.needsUpdate=!0,n(c,u,s,r))return!0}return!1}function J0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,c,a,o,l=0;const h=i._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],c=new Uint32Array(r),a=new Uint16Array(r),o=new Float32Array(r),d(0,l),l+=r.byteLength;function d(u,p,g=!1){const x=u*2;if(a[x+15]===fo){const f=c[u+6],M=a[x+14];let v=1/0,_=1/0,E=1/0,w=-1/0,A=-1/0,P=-1/0;for(let b=3*f,y=3*(f+M);b<y;b++){let L=n[b];const U=s.getX(L),C=s.getY(L),N=s.getZ(L);U<v&&(v=U),U>w&&(w=U),C<_&&(_=C),C>A&&(A=C),N<E&&(E=N),N>P&&(P=N)}return o[u+0]!==v||o[u+1]!==_||o[u+2]!==E||o[u+3]!==w||o[u+4]!==A||o[u+5]!==P?(o[u+0]=v,o[u+1]=_,o[u+2]=E,o[u+3]=w,o[u+4]=A,o[u+5]=P,!0):!1}else{const f=u+8,M=c[u+6],v=f+p,_=M+p;let E=g,w=!1,A=!1;t?E||(w=t.has(v),A=t.has(_),E=!w&&!A):(w=!0,A=!0);const P=E||w,b=E||A;let y=!1;P&&(y=d(f,p,E));let L=!1;b&&(L=d(M,p,E));const U=y||L;if(U)for(let C=0;C<3;C++){const N=f+C,B=M+C,z=o[N],W=o[N+3],V=o[B],Q=o[B+3];o[u+C]=z<V?z:V,o[u+C+3]=W>Q?W:Q}return U}}}function bi(i,t,e,n,s){let r,c,a,o,l,h;const d=1/e.direction.x,u=1/e.direction.y,p=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z;let f=t[i],M=t[i+3],v=t[i+1],_=t[i+3+1],E=t[i+2],w=t[i+3+2];return d>=0?(r=(f-g)*d,c=(M-g)*d):(r=(M-g)*d,c=(f-g)*d),u>=0?(a=(v-x)*u,o=(_-x)*u):(a=(_-x)*u,o=(v-x)*u),r>o||a>c||((a>r||isNaN(r))&&(r=a),(o<c||isNaN(c))&&(c=o),p>=0?(l=(E-m)*p,h=(w-m)*p):(l=(w-m)*p,h=(E-m)*p),r>h||l>c)?!1:((l>r||r!==r)&&(r=l),(h<c||c!==c)&&(c=h),r<=s&&c>=n)}function Q0(i,t,e,n,s,r,c,a){const{geometry:o,_indirectBuffer:l}=i;for(let h=n,d=n+s;h<d;h++){let u=l?l[h]:h;Mo(o,t,e,u,r,c,a)}}function t_(i,t,e,n,s,r,c){const{geometry:a,_indirectBuffer:o}=i;let l=1/0,h=null;for(let d=n,u=n+s;d<u;d++){let p;p=Mo(a,t,e,o?o[d]:d,null,r,c),p&&p.distance<l&&(h=p,l=p.distance)}return h}function e_(i,t,e,n,s,r,c){const{geometry:a}=e,{index:o}=a,l=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let u;if(u=e.resolveTriangleIndex(h),Ne(c,u*3,o,l),c.needsUpdate=!0,n(c,u,s,r))return!0}return!1}function n_(i,t,e,n,s,r,c){Te.setBuffer(i._roots[t]),Pc(0,i,e,n,s,r,c),Te.clearBuffer()}function Pc(i,t,e,n,s,r,c){const{float32Array:a,uint16Array:o,uint32Array:l}=Te,h=i*2;if(dn(h,o)){const u=gn(i,l),p=Mn(h,o);j0(t,e,n,u,p,s,r,c)}else{const u=bn(i);bi(u,a,n,r,c)&&Pc(u,t,e,n,s,r,c);const p=Sn(i,l);bi(p,a,n,r,c)&&Pc(p,t,e,n,s,r,c)}}const i_=["x","y","z"];function s_(i,t,e,n,s,r){Te.setBuffer(i._roots[t]);const c=Dc(0,i,e,n,s,r);return Te.clearBuffer(),c}function Dc(i,t,e,n,s,r){const{float32Array:c,uint16Array:a,uint32Array:o}=Te;let l=i*2;if(dn(l,a)){const d=gn(i,o),u=Mn(l,a);return Z0(t,e,n,d,u,s,r)}else{const d=Jh(i,o),u=i_[d],g=n.direction[u]>=0;let x,m;g?(x=bn(i),m=Sn(i,o)):(x=Sn(i,o),m=bn(i));const M=bi(x,c,n,s,r)?Dc(x,t,e,n,s,r):null;if(M){const E=M.point[u];if(g?E<=c[m+d]:E>=c[m+d+3])return M}const _=bi(m,c,n,s,r)?Dc(m,t,e,n,s,r):null;return M&&_?M.distance<=_.distance?M:_:M||_||null}}const bo=new Fe,Cs=new In,Rs=new In,or=new he,su=new rn,So=new rn;function r_(i,t,e,n){Te.setBuffer(i._roots[t]);const s=Lc(0,i,e,n);return Te.clearBuffer(),s}function Lc(i,t,e,n,s=null){const{float32Array:r,uint16Array:c,uint32Array:a}=Te;let o=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),su.set(e.boundingBox.min,e.boundingBox.max,n),s=su),dn(o,c)){const h=t.geometry,d=h.index,u=h.attributes.position,p=e.index,g=e.attributes.position,x=gn(i,a),m=Mn(o,c);if(or.copy(n).invert(),e.boundsTree)return Pe(i,r,So),So.matrix.copy(or),So.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:M=>So.intersectsBox(M),intersectsTriangle:M=>{M.a.applyMatrix4(n),M.b.applyMatrix4(n),M.c.applyMatrix4(n),M.needsUpdate=!0;for(let v=x*3,_=(m+x)*3;v<_;v+=3)if(Ne(Rs,v,d,u),Rs.needsUpdate=!0,M.intersectsTriangle(Rs))return!0;return!1}});for(let f=x*3,M=(m+x)*3;f<M;f+=3){Ne(Cs,f,d,u),Cs.a.applyMatrix4(or),Cs.b.applyMatrix4(or),Cs.c.applyMatrix4(or),Cs.needsUpdate=!0;for(let v=0,_=p.count;v<_;v+=3)if(Ne(Rs,v,p,g),Rs.needsUpdate=!0,Cs.intersectsTriangle(Rs))return!0}}else{const h=i+8,d=a[i+6];return Pe(h,r,bo),!!(s.intersectsBox(bo)&&Lc(h,t,e,n,s)||(Pe(d,r,bo),s.intersectsBox(bo)&&Lc(d,t,e,n,s)))}}const Eo=new he,Ic=new rn,ar=new rn,o_=new D,a_=new D,c_=new D,l_=new D;function h_(i,t,e,n={},s={},r=0,c=1/0){t.boundingBox||t.computeBoundingBox(),Ic.set(t.boundingBox.min,t.boundingBox.max,e),Ic.needsUpdate=!0;const a=i.geometry,o=a.attributes.position,l=a.index,h=t.attributes.position,d=t.index,u=En.getPrimitive(),p=En.getPrimitive();let g=o_,x=a_,m=null,f=null;s&&(m=c_,f=l_);let M=1/0,v=null,_=null;return Eo.copy(e).invert(),ar.matrix.copy(Eo),i.shapecast({boundsTraverseOrder:E=>Ic.distanceToBox(E),intersectsBounds:(E,w,A)=>A<M&&A<c?(w&&(ar.min.copy(E.min),ar.max.copy(E.max),ar.needsUpdate=!0),!0):!1,intersectsRange:(E,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:P=>ar.distanceToBox(P),intersectsBounds:(P,b,y)=>y<M&&y<c,intersectsRange:(P,b)=>{for(let y=P,L=P+b;y<L;y++){Ne(p,3*y,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let U=E,C=E+w;U<C;U++){Ne(u,3*U,l,o),u.needsUpdate=!0;const N=u.distanceToTriangle(p,g,m);if(N<M&&(x.copy(g),f&&f.copy(m),M=N,v=U,_=y),N<r)return!0}}}});{const A=ws(t);for(let P=0,b=A;P<b;P++){Ne(p,3*P,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let y=E,L=E+w;y<L;y++){Ne(u,3*y,l,o),u.needsUpdate=!0;const U=u.distanceToTriangle(p,g,m);if(U<M&&(x.copy(g),f&&f.copy(m),M=U,v=y,_=P),U<r)return!0}}}}}),En.releasePrimitive(u),En.releasePrimitive(p),M===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=M,n.faceIndex=v,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(Eo),x.applyMatrix4(Eo),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function u_(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,c,a,o,l=0;const h=i._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],c=new Uint32Array(r),a=new Uint16Array(r),o=new Float32Array(r),d(0,l),l+=r.byteLength;function d(u,p,g=!1){const x=u*2;if(a[x+15]===fo){const f=c[u+6],M=a[x+14];let v=1/0,_=1/0,E=1/0,w=-1/0,A=-1/0,P=-1/0;for(let b=f,y=f+M;b<y;b++){const L=3*i.resolveTriangleIndex(b);for(let U=0;U<3;U++){let C=L+U;C=n?n[C]:C;const N=s.getX(C),B=s.getY(C),z=s.getZ(C);N<v&&(v=N),N>w&&(w=N),B<_&&(_=B),B>A&&(A=B),z<E&&(E=z),z>P&&(P=z)}}return o[u+0]!==v||o[u+1]!==_||o[u+2]!==E||o[u+3]!==w||o[u+4]!==A||o[u+5]!==P?(o[u+0]=v,o[u+1]=_,o[u+2]=E,o[u+3]=w,o[u+4]=A,o[u+5]=P,!0):!1}else{const f=u+8,M=c[u+6],v=f+p,_=M+p;let E=g,w=!1,A=!1;t?E||(w=t.has(v),A=t.has(_),E=!w&&!A):(w=!0,A=!0);const P=E||w,b=E||A;let y=!1;P&&(y=d(f,p,E));let L=!1;b&&(L=d(M,p,E));const U=y||L;if(U)for(let C=0;C<3;C++){const N=f+C,B=M+C,z=o[N],W=o[N+3],V=o[B],Q=o[B+3];o[u+C]=z<V?z:V,o[u+C+3]=W>Q?W:Q}return U}}}function d_(i,t,e,n,s,r,c){Te.setBuffer(i._roots[t]),Uc(0,i,e,n,s,r,c),Te.clearBuffer()}function Uc(i,t,e,n,s,r,c){const{float32Array:a,uint16Array:o,uint32Array:l}=Te,h=i*2;if(dn(h,o)){const u=gn(i,l),p=Mn(h,o);Q0(t,e,n,u,p,s,r,c)}else{const u=bn(i);bi(u,a,n,r,c)&&Uc(u,t,e,n,s,r,c);const p=Sn(i,l);bi(p,a,n,r,c)&&Uc(p,t,e,n,s,r,c)}}const f_=["x","y","z"];function p_(i,t,e,n,s,r){Te.setBuffer(i._roots[t]);const c=Nc(0,i,e,n,s,r);return Te.clearBuffer(),c}function Nc(i,t,e,n,s,r){const{float32Array:c,uint16Array:a,uint32Array:o}=Te;let l=i*2;if(dn(l,a)){const d=gn(i,o),u=Mn(l,a);return t_(t,e,n,d,u,s,r)}else{const d=Jh(i,o),u=f_[d],g=n.direction[u]>=0;let x,m;g?(x=bn(i),m=Sn(i,o)):(x=Sn(i,o),m=bn(i));const M=bi(x,c,n,s,r)?Nc(x,t,e,n,s,r):null;if(M){const E=M.point[u];if(g?E<=c[m+d]:E>=c[m+d+3])return M}const _=bi(m,c,n,s,r)?Nc(m,t,e,n,s,r):null;return M&&_?M.distance<=_.distance?M:_:M||_||null}}const wo=new Fe,Ps=new In,Ds=new In,cr=new he,ru=new rn,To=new rn;function m_(i,t,e,n){Te.setBuffer(i._roots[t]);const s=Fc(0,i,e,n);return Te.clearBuffer(),s}function Fc(i,t,e,n,s=null){const{float32Array:r,uint16Array:c,uint32Array:a}=Te;let o=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),ru.set(e.boundingBox.min,e.boundingBox.max,n),s=ru),dn(o,c)){const h=t.geometry,d=h.index,u=h.attributes.position,p=e.index,g=e.attributes.position,x=gn(i,a),m=Mn(o,c);if(cr.copy(n).invert(),e.boundsTree)return Pe(i,r,To),To.matrix.copy(cr),To.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:M=>To.intersectsBox(M),intersectsTriangle:M=>{M.a.applyMatrix4(n),M.b.applyMatrix4(n),M.c.applyMatrix4(n),M.needsUpdate=!0;for(let v=x,_=m+x;v<_;v++)if(Ne(Ds,3*t.resolveTriangleIndex(v),d,u),Ds.needsUpdate=!0,M.intersectsTriangle(Ds))return!0;return!1}});for(let f=x,M=m+x;f<M;f++){const v=t.resolveTriangleIndex(f);Ne(Ps,3*v,d,u),Ps.a.applyMatrix4(cr),Ps.b.applyMatrix4(cr),Ps.c.applyMatrix4(cr),Ps.needsUpdate=!0;for(let _=0,E=p.count;_<E;_+=3)if(Ne(Ds,_,p,g),Ds.needsUpdate=!0,Ps.intersectsTriangle(Ds))return!0}}else{const h=i+8,d=a[i+6];return Pe(h,r,wo),!!(s.intersectsBox(wo)&&Fc(h,t,e,n,s)||(Pe(d,r,wo),s.intersectsBox(wo)&&Fc(d,t,e,n,s)))}}const Ao=new he,Oc=new rn,lr=new rn,g_=new D,__=new D,x_=new D,v_=new D;function y_(i,t,e,n={},s={},r=0,c=1/0){t.boundingBox||t.computeBoundingBox(),Oc.set(t.boundingBox.min,t.boundingBox.max,e),Oc.needsUpdate=!0;const a=i.geometry,o=a.attributes.position,l=a.index,h=t.attributes.position,d=t.index,u=En.getPrimitive(),p=En.getPrimitive();let g=g_,x=__,m=null,f=null;s&&(m=x_,f=v_);let M=1/0,v=null,_=null;return Ao.copy(e).invert(),lr.matrix.copy(Ao),i.shapecast({boundsTraverseOrder:E=>Oc.distanceToBox(E),intersectsBounds:(E,w,A)=>A<M&&A<c?(w&&(lr.min.copy(E.min),lr.max.copy(E.max),lr.needsUpdate=!0),!0):!1,intersectsRange:(E,w)=>{if(t.boundsTree){const A=t.boundsTree;return A.shapecast({boundsTraverseOrder:P=>lr.distanceToBox(P),intersectsBounds:(P,b,y)=>y<M&&y<c,intersectsRange:(P,b)=>{for(let y=P,L=P+b;y<L;y++){const U=A.resolveTriangleIndex(y);Ne(p,3*U,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let C=E,N=E+w;C<N;C++){const B=i.resolveTriangleIndex(C);Ne(u,3*B,l,o),u.needsUpdate=!0;const z=u.distanceToTriangle(p,g,m);if(z<M&&(x.copy(g),f&&f.copy(m),M=z,v=C,_=y),z<r)return!0}}}})}else{const A=ws(t);for(let P=0,b=A;P<b;P++){Ne(p,3*P,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let y=E,L=E+w;y<L;y++){const U=i.resolveTriangleIndex(y);Ne(u,3*U,l,o),u.needsUpdate=!0;const C=u.distanceToTriangle(p,g,m);if(C<M&&(x.copy(g),f&&f.copy(m),M=C,v=y,_=P),C<r)return!0}}}}}),En.releasePrimitive(u),En.releasePrimitive(p),M===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=M,n.faceIndex=v,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(Ao),x.applyMatrix4(Ao),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function M_(){return typeof SharedArrayBuffer<"u"}const hr=new Te.constructor,Co=new Te.constructor,Si=new Ac(()=>new Fe),Ls=new Fe,Is=new Fe,Bc=new Fe,zc=new Fe;let kc=!1;function b_(i,t,e,n){if(kc)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");kc=!0;const s=i._roots,r=t._roots;let c,a=0,o=0;const l=new he().copy(e).invert();for(let h=0,d=s.length;h<d;h++){hr.setBuffer(s[h]),o=0;const u=Si.getPrimitive();Pe(0,hr.float32Array,u),u.applyMatrix4(l);for(let p=0,g=r.length;p<g&&(Co.setBuffer(r[p]),c=Un(0,0,e,l,n,a,o,0,0,u),Co.clearBuffer(),o+=r[p].length,!c);p++);if(Si.releasePrimitive(u),hr.clearBuffer(),a+=s[h].length,c)break}return kc=!1,c}function Un(i,t,e,n,s,r=0,c=0,a=0,o=0,l=null,h=!1){let d,u;h?(d=Co,u=hr):(d=hr,u=Co);const p=d.float32Array,g=d.uint32Array,x=d.uint16Array,m=u.float32Array,f=u.uint32Array,M=u.uint16Array,v=i*2,_=t*2,E=dn(v,x),w=dn(_,M);let A=!1;if(w&&E)h?A=s(gn(t,f),Mn(t*2,M),gn(i,g),Mn(i*2,x),o,c+t,a,r+i):A=s(gn(i,g),Mn(i*2,x),gn(t,f),Mn(t*2,M),a,r+i,o,c+t);else if(w){const P=Si.getPrimitive();Pe(t,m,P),P.applyMatrix4(e);const b=bn(i),y=Sn(i,g);Pe(b,p,Ls),Pe(y,p,Is);const L=P.intersectsBox(Ls),U=P.intersectsBox(Is);A=L&&Un(t,b,n,e,s,c,r,o,a+1,P,!h)||U&&Un(t,y,n,e,s,c,r,o,a+1,P,!h),Si.releasePrimitive(P)}else{const P=bn(t),b=Sn(t,f);Pe(P,m,Bc),Pe(b,m,zc);const y=l.intersectsBox(Bc),L=l.intersectsBox(zc);if(y&&L)A=Un(i,P,e,n,s,r,c,a,o+1,l,h)||Un(i,b,e,n,s,r,c,a,o+1,l,h);else if(y)if(E)A=Un(i,P,e,n,s,r,c,a,o+1,l,h);else{const U=Si.getPrimitive();U.copy(Bc).applyMatrix4(e);const C=bn(i),N=Sn(i,g);Pe(C,p,Ls),Pe(N,p,Is);const B=U.intersectsBox(Ls),z=U.intersectsBox(Is);A=B&&Un(P,C,n,e,s,c,r,o,a+1,U,!h)||z&&Un(P,N,n,e,s,c,r,o,a+1,U,!h),Si.releasePrimitive(U)}else if(L)if(E)A=Un(i,b,e,n,s,r,c,a,o+1,l,h);else{const U=Si.getPrimitive();U.copy(zc).applyMatrix4(e);const C=bn(i),N=Sn(i,g);Pe(C,p,Ls),Pe(N,p,Is);const B=U.intersectsBox(Ls),z=U.intersectsBox(Is);A=B&&Un(b,C,n,e,s,c,r,o,a+1,U,!h)||z&&Un(b,N,n,e,s,c,r,o,a+1,U,!h),Si.releasePrimitive(U)}}return A}const Ro=new rn,ou=new Fe,S_={strategy:Wh,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null};class Hc{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,c=n.getIndex();let a;return e.cloneBuffers?a={roots:s.map(o=>o.slice()),index:c?c.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:c?c.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:c}=t,a=new Hc(e,{...n,[yc]:!0});if(a._roots=r,a._indirectBuffer=c||null,n.setIndex){const o=e.getIndex();if(o===null){const l=new Ve(t.index,1,!1);e.setIndex(l)}else o.array!==s&&(o.array.set(s),o.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...S_,[yc]:!1},e),e.useSharedArrayBuffer&&!M_())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[yc]||(B0(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Fe))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?u_:J0)(this,t)}traverse(t,e=0){const n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);c(0);function c(a,o=0){const l=a*2,h=r[l+15]===fo;if(h){const d=s[a+6],u=r[l+14];t(o,h,new Float32Array(n,a*4,6),d,u)}else{const d=a+er/4,u=s[a+6],p=s[a+7];t(o,h,new Float32Array(n,a*4,6),p)||(c(d,o+1),c(u,o+1))}}}raycast(t,e=Hn,n=0,s=1/0){const r=this._roots,c=this.geometry,a=[],o=e.isMaterial,l=Array.isArray(e),h=c.groups,d=o?e.side:e,u=this.indirect?d_:n_;for(let p=0,g=r.length;p<g;p++){const x=l?e[h[p].materialIndex].side:d,m=a.length;if(u(this,p,x,t,a,n,s),l){const f=h[p].materialIndex;for(let M=m,v=a.length;M<v;M++)a[M].face.materialIndex=f}}return a}raycastFirst(t,e=Hn,n=0,s=1/0){const r=this._roots,c=this.geometry,a=e.isMaterial,o=Array.isArray(e);let l=null;const h=c.groups,d=a?e.side:e,u=this.indirect?p_:s_;for(let p=0,g=r.length;p<g;p++){const x=o?e[h[p].materialIndex].side:d,m=u(this,p,x,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,o&&(m.face.materialIndex=h[p].materialIndex))}return l}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?m_:r_;for(let c=0,a=s.length;c<a&&(n=r(this,c,t,e),!n);c++);return n}shapecast(t){const e=En.getPrimitive(),n=this.indirect?e_:K0;let{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:c,intersectsTriangle:a}=t;if(c&&a){const d=c;c=(u,p,g,x,m)=>d(u,p,g,x,m)?!0:n(u,p,this,a,g,x,e)}else c||(a?c=(d,u,p,g)=>n(d,u,this,a,p,g,e):c=(d,u,p)=>p);let o=!1,l=0;const h=this._roots;for(let d=0,u=h.length;d<u;d++){const p=h[d];if(o=W0(this,d,r,c,s,l),o)break;l+=p.byteLength}return En.releasePrimitive(e),o}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const c=En.getPrimitive(),a=this.geometry.index,o=this.geometry.attributes.position,l=this.indirect?g=>{const x=this.resolveTriangleIndex(g);Ne(c,x*3,a,o)}:g=>{Ne(c,g*3,a,o)},h=En.getPrimitive(),d=t.geometry.index,u=t.geometry.attributes.position,p=t.indirect?g=>{const x=t.resolveTriangleIndex(g);Ne(h,x*3,d,u)}:g=>{Ne(h,g*3,d,u)};if(r){const g=(x,m,f,M,v,_,E,w)=>{for(let A=f,P=f+M;A<P;A++){p(A),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let b=x,y=x+m;b<y;b++)if(l(b),c.needsUpdate=!0,r(c,h,b,A,v,_,E,w))return!0}return!1};if(s){const x=s;s=function(m,f,M,v,_,E,w,A){return x(m,f,M,v,_,E,w,A)?!0:g(m,f,M,v,_,E,w,A)}}else s=g}return b_(this,t,e,s)}intersectsBox(t,e){return Ro.set(t.min,t.max,e),Ro.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Ro.intersectsBox(n),intersectsTriangle:n=>Ro.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,c=1/0){return(this.indirect?y_:h_)(this,t,e,n,s,r,c)}closestPointToPoint(t,e={},n=0,s=1/0){return X0(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Pe(0,new Float32Array(n),ou),t.union(ou)}),t}}function E_(i){const t=i.getIndex(),e=t.count/3,n=i.getAttribute("position").count,s=new Map,r=(a,o)=>a<o?a*n+o:o*n+a;for(let a=0;a<e;a++)for(let o=0;o<3;o++){const l=r(t.getX(a*3+o),t.getX(a*3+(o+1)%3));s.set(l,(s.get(l)??0)+1)}const c=new Uint8Array(e);for(let a=0;a<e;a++)for(let o=0;o<3;o++)s.get(r(t.getX(a*3+o),t.getX(a*3+(o+1)%3)))===1&&(c[a]=1);return c}function au(i){const t=i.userData;if(t.contactPrep&&t.contactPrep.bvh===i.boundsTree)return t.contactPrep;i.boundsTree||(i.boundsTree=new Hc(i));const e=i.getAttribute("position"),n=i.getIndex(),s=e.count,r=n.count/3,c=new Float32Array(s*3),a=new Map,o=(x,m)=>x<m?x*s+m:m*s+x,l=[new D,new D,new D],h=new D,d=new D,u=new D;for(let x=0;x<r;x++){const m=[n.getX(x*3),n.getX(x*3+1),n.getX(x*3+2)];for(let f=0;f<3;f++)l[f].fromBufferAttribute(e,m[f]);if(u.subVectors(l[1],l[0]).cross(d.subVectors(l[2],l[0])),u.lengthSq()!==0){u.normalize();for(let f=0;f<3;f++){h.subVectors(l[(f+1)%3],l[f]).normalize(),d.subVectors(l[(f+2)%3],l[f]).normalize();const M=Math.acos(Math.min(1,Math.max(-1,h.dot(d))));c[m[f]*3]+=u.x*M,c[m[f]*3+1]+=u.y*M,c[m[f]*3+2]+=u.z*M;const v=o(m[f],m[(f+1)%3]),_=a.get(v);_?(_[0]+=u.x,_[1]+=u.y,_[2]+=u.z):a.set(v,[u.x,u.y,u.z])}}}const p=E_(i),g={bvh:i.boundsTree,border:p,vertexN:c,edgeN:a,nv:s,closed:!p.some(x=>x)};return t.contactPrep=g,g}const Po=new D,Us=new D,ur=new D,Ns=new D,Do=new D,w_={point:new D,distance:0,faceIndex:0};function T_(i,t,e){const n=au(i),s=n.bvh.closestPointToPoint(t,w_,0,e);if(!s||n.border[s.faceIndex])return null;if(s.distance<1e-6)return{d:0,point:s.point};const r=i.getAttribute("position"),c=i.getIndex(),a=[c.getX(s.faceIndex*3),c.getX(s.faceIndex*3+1),c.getX(s.faceIndex*3+2)];Po.fromBufferAttribute(r,a[0]),Us.fromBufferAttribute(r,a[1]),ur.fromBufferAttribute(r,a[2]),Oe.getBarycoord(s.point,Po,Us,ur,Do);const o=[Do.x,Do.y,Do.z],l=1e-4,h=o.map(g=>g<l),d=h.filter(Boolean).length;if(d>=2){const g=o.indexOf(Math.max(...o));Ns.fromArray(n.vertexN,a[g]*3)}else if(d===1){const g=h.indexOf(!0),x=n.edgeN.get(a[(g+1)%3]<a[(g+2)%3]?a[(g+1)%3]*n.nv+a[(g+2)%3]:a[(g+2)%3]*n.nv+a[(g+1)%3]);x?Ns.set(x[0],x[1],x[2]):Ns.subVectors(ur,Us).cross(Po.clone().sub(Us))}else Ns.subVectors(ur,Us).cross(Po.sub(Us));const u=Ns.length(),p=Ns.dot(ur.subVectors(t,s.point));return u<1e-9||p/(u*s.distance)>-.05?{d:s.distance,point:s.point}:n.closed&&s.distance>.02&&!C_(n.bvh,t)?{d:s.distance,point:s.point}:{d:-s.distance,point:s.point}}const A_=[new D(.577,.613,.539).normalize(),new D(-.71,.13,.69).normalize(),new D(.21,-.88,.42).normalize()],cu=new Ws;function C_(i,t){let e=0;for(const n of A_)cu.set(t,n),i.raycast(cu,He).length%2===1&&e++;return e>=2}const lu=new he,Vc=new D,hu=new Fe;new he,new he;function R_(i,t,e){const n=i.mesh.geometry;n.boundingSphere||n.computeBoundingSphere();const s=n.boundingSphere.clone().applyMatrix4(i.mesh.matrixWorld);return t.filter(r=>{r.mesh.geometry.boundingSphere||r.mesh.geometry.computeBoundingSphere();const c=r.mesh.geometry.boundingSphere.clone().applyMatrix4(r.mesh.matrixWorld);return s.center.distanceTo(c.center)<=s.radius+c.radius+e})}function P_(i,t,e=1.5){const n=i.mesh.geometry.getAttribute("position"),s=new Float32Array(n.count).fill(NaN),r=new Float32Array(n.count).fill(1/0);for(const c of R_(i,t,e)){const a=c.mesh.geometry;au(a),lu.copy(c.mesh.matrixWorld).invert().multiply(i.mesh.matrixWorld),a.boundingBox||a.computeBoundingBox(),hu.copy(a.boundingBox).expandByScalar(e);for(let o=0;o<n.count;o++){if(Vc.fromBufferAttribute(n,o).applyMatrix4(lu),!hu.containsPoint(Vc))continue;const l=T_(a,Vc,Math.min(e,r[o]));!l||Math.abs(l.d)>=r[o]||(r[o]=Math.abs(l.d),s[o]=l.d)}}return s}const uu=[{max:-.05,color:[.85,.1,.1],label:"Penetration"},{max:.1,color:[1,.55,0],label:"Contact ≤ 0.1"},{max:.3,color:[1,.9,.2],label:"0.1–0.3"},{max:.6,color:[.3,.8,.35],label:"0.3–0.6"},{max:1,color:[.25,.55,.95],label:"0.6–1.0"}];function D_(i){if(Number.isNaN(i))return null;for(const t of uu)if(i<=t.max)return t.color;return null}const L_={main:681176,other:14177290},I_={main:"#0a64d8",other:"#d8540a"};function Gc(i){return new xi({color:L_[i],depthTest:!1,depthWrite:!1,transparent:!0})}function du(i,t,e=1,n){return U_(i,t,e,n)}function U_(i,t,e,n){const o='600 44px system-ui, -apple-system, "Segoe UI", sans-serif',l='500 30px system-ui, -apple-system, "Segoe UI", sans-serif',h=document.createElement("canvas");let d=h.getContext("2d");d.font=o;let u=d.measureText(i).width;n&&(d.font=l,u=Math.max(u,d.measureText(n).width));const p=Math.ceil(u)+14*2,g=44+14*2+(n?34:0);h.width=p,h.height=g,d=h.getContext("2d");const x=14;d.beginPath(),d.moveTo(x,2),d.arcTo(p-2,2,p-2,g-2,x),d.arcTo(p-2,g-2,2,g-2,x),d.arcTo(2,g-2,2,2,x),d.arcTo(2,2,p-2,2,x),d.closePath(),d.fillStyle="rgba(255,255,255,0.94)",d.fill(),d.lineWidth=4,d.strokeStyle=I_[t],d.stroke(),d.textBaseline="middle",d.textAlign="center",n&&(d.font=l,d.fillStyle="#4b5563",d.fillText(n,p/2,14+30/2+2)),d.font=o,d.fillStyle="#10141a",d.fillText(i,p/2,g-14-44/2+2);const m=new Ph(h);m.colorSpace=tn;const f=new Zg(new Mh({map:m,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,transparent:!0})),M=.025*e/(44+14*2);return f.scale.set(p*M,g*M,1),f.renderOrder=1002,f.userData.label=!0,f}function fu(i,t,e,n){const s=i.distanceTo(t),r=new de(new Qs(e,e,Math.max(s,.001),8,1,!0),n);return r.position.copy(i).lerp(t,.5),r.quaternion.setFromUnitVectors(new D(0,1,0),t.clone().sub(i).normalize()),r.renderOrder=1e3,r}function N_(i,t=1){const e=new ki,n={main:Gc("main"),other:Gc("other")},s=new xi({color:16777215,depthTest:!1,depthWrite:!1,transparent:!0}),r=(o,l)=>{const h=new de(new oo(.52,16,12),s);h.position.copy(o),h.renderOrder=1e3,e.add(h);const d=new de(new oo(.36,16,12),n[l]);d.position.copy(o),d.renderOrder=1001,d.userData.dot=!0,e.add(d)},c=new Map,a=o=>{const l=c.get(o)??0;return c.set(o,l+1),\`\${o}#\${l}\`};for(const o of i){const l=o.tone??"main";if(o.path&&o.path.length>1){for(let h=1;h<o.path.length;h++)e.add(fu(o.path[h-1],o.path[h],.14,n[l]));if(o.text){const h=du(o.text,l,t,o.name);h.position.copy(o.path[Math.floor(o.path.length/2)]),h.userData.want=[.5,.5],h.userData.anchor=h.position.clone(),h.userData.tone=l,h.userData.key=a(o.row),e.add(h)}continue}if(o.b?(e.add(fu(o.a,o.b,.14,n[l])),o.bare||(r(o.a,l),r(o.b,l))):o.bare||r(o.a,l),o.text){const h=du(o.text,l,t,o.name);h.position.copy(o.b?o.a.clone().lerp(o.b,o.at??.5):o.a);const d=o.place??(o.b?"on":"beside");h.center.set(...pu[d]),h.userData.want=pu[d],h.userData.anchor=h.position.clone(),h.userData.tone=l,h.userData.key=a(o.row),o.rail&&(d==="above"||d==="below")&&(h.userData.rail=d),e.add(h)}}return e}const pu={on:[.5,.5],beside:[-.12,.5],above:[.5,-.55],below:[.5,1.55]};function F_(i,t,e){t.updateMatrixWorld(!0);const n=t.aspect,s=t.projectionMatrix.elements[0],r=t.projectionMatrix.elements[5],c=i.children.filter(C=>!!C.userData.label&&!!C.userData.anchor),a=new D,o=.022,l=Math.ceil(2*n/o),h=Math.ceil(2/o),d=new Uint8Array(l*h),u=(C,N)=>[Math.floor((C+n)/o),Math.floor((N+1)/o)],p=(C,N,B)=>{const[z,W]=u(C,N);for(let V=-B;V<=B;V++)for(let Q=-B;Q<=B;Q++){const st=z+Q,yt=W+V;st>=0&&yt>=0&&st<l&&yt<h&&(d[yt*l+st]=1)}},g=[];for(const C of e.outline)a.copy(C).project(t),a.z<1&&(p(a.x*n,a.y,1),g.push([a.x*n,a.y]));for(const C of i.children)C.userData.dot&&(a.copy(C.position).project(t),a.z<1&&p(a.x*n,a.y,1));const x=C=>{const[N,B]=u(C.x0,C.y0),[z,W]=u(C.x1,C.y1);let V=0,Q=0;for(let st=B;st<=W;st++)for(let yt=N;yt<=z;yt++)Q++,yt>=0&&st>=0&&yt<l&&st<h&&d[st*l+yt]&&V++;return Q?V/Q:0},m=e.avoid.map(C=>({x0:C.x0*n,x1:C.x1*n,y0:C.y0,y1:C.y1})),f=(C,N)=>Math.max(0,Math.min(C.x1,N.x1)-Math.max(C.x0,N.x0))*Math.max(0,Math.min(C.y1,N.y1)-Math.max(C.y0,N.y0)),M=(C,N)=>{const B=(st,yt,Et)=>(yt[0]-st[0])*(Et[1]-st[1])-(yt[1]-st[1])*(Et[0]-st[0]),z=[C[0],C[1]],W=[C[2],C[3]],V=[N[0],N[1]],Q=[N[2],N[3]];return B(z,W,V)*B(z,W,Q)<0&&B(V,Q,z)*B(V,Q,W)<0},v=c.map(C=>{const N=C.userData.anchor;return a.copy(N).project(t),{sp:C,anchor:N,ax:a.x*n,ay:a.y,az:a.z,W:C.scale.x*s*n,H:C.scale.y*r}}),_=[],E=[],w=(C,N,B)=>{const z=C.ax-N,W=C.ay-B,V=Math.min(Math.abs(z)>1e-9?C.W/2/Math.abs(z):1/0,Math.abs(W)>1e-9?C.H/2/Math.abs(W):1/0,1);return[N+z*V,B+W*V,C.ax,C.ay]},A=(C,N,B,z)=>{const W={x0:N-C.W/2,x1:N+C.W/2,y0:B-C.H/2,y1:B+C.H/2};_.push(W),E.push(z);for(let st=W.x0;st<=W.x1;st+=o)for(let yt=W.y0;yt<=W.y1;yt+=o)p(st,yt,0);C.sp.userData.box={x0:W.x0/n,x1:W.x1/n,y0:W.y0,y1:W.y1},C.sp.userData.offset=[N-C.ax,B-C.ay],C.sp.position.set(N/n,B,C.az).unproject(t),C.sp.center.set(.5,.5);const V=new D(z[0]/n,z[1],C.az).unproject(t),Q=new D(C.ax/n,C.ay+2/e.heightPx,C.az).unproject(t).distanceTo(new D(C.ax/n,C.ay,C.az).unproject(t));H_(i,C.sp,V,C.anchor,Q)},P=C=>{var N;return(N=e.fixed)==null?void 0:N[C.sp.userData.key]};for(const C of v){const N=P(C);if(N){const B=C.ax+N[0],z=C.ay+N[1];A(C,B,z,w(C,B,z))}}const b=new Set;for(const C of["above","below"]){const N=v.filter(ct=>ct.sp.userData.rail===C&&!P(ct)).sort((ct,K)=>ct.ax-K.ax);if(!N.length)continue;const B=C==="above"?1:-1,z=.012,V=N.reduce((ct,K)=>ct+K.W+z,-z)>2*n*.94?[N.filter((ct,K)=>K%2===0),N.filter((ct,K)=>K%2===1)]:[N],Q=N[0].ax-.08,st=N[N.length-1].ax+.08;let yt=Math.max(...N.map(ct=>B*ct.ay));for(const[ct,K]of g)ct>=Q&&ct<=st&&(yt=Math.max(yt,B*K));let Et=B*yt+B*.05;for(const ct of V){const K=Math.max(...ct.map(vt=>vt.H)),dt=Et+B*K/2,Rt=O_(ct.map(vt=>({x:vt.ax,w:vt.W})),z,-n,n);ct.forEach((vt,At)=>{A(vt,Rt[At],dt,w(vt,Rt[At],dt)),b.add(vt)}),Et+=B*(K+.015)}}const y=24,L=[.05,.09,.14,.2,.27,.36,.48];for(const C of v){if(P(C)||b.has(C))continue;const N=C.sp.userData.callout,B=C.W*C.H;let z=null;for(let V=0;V<L.length;V++)for(let Q=0;Q<y;Q++){const st=Q/y*Math.PI*2,yt=Math.cos(st),Et=Math.sin(st),ct=L[V]+Math.abs(yt)*C.W/2+Math.abs(Et)*C.H/2,K=C.ax+yt*ct,dt=C.ay+Et*ct,Rt={x0:K-C.W/2,x1:K+C.W/2,y0:dt-C.H/2,y1:dt+C.H/2},vt=_.reduce((O,ae)=>O+f(Rt,ae),0)/B,At=m.reduce((O,ae)=>O+f(Rt,ae),0)/B,xt=((Math.max(0,-n-Rt.x0)+Math.max(0,Rt.x1-n))*C.H+(Math.max(0,-1-Rt.y0)+Math.max(0,Rt.y1-1))*C.W)/B,Pt=w(C,K,dt),Dt=E.reduce((O,ae)=>O+(M(Pt,ae)?1:0),0)+_.reduce((O,ae)=>O+(B_(Pt,ae)?1:0),0),Gt=N&&N[0]===V&&N[1]===Q?-.25:0,Xt=x(Rt)*40+vt*120+At*120+xt*120+Dt*6+L[V]*12+Gt;(!z||Xt<z.cost)&&(z={x:K,y:dt,cost:Xt,key:[V,Q],edge:Pt})}const W=z;C.sp.userData.callout=W.key,A(C,W.x,W.y,W.edge)}return v.map(C=>C.sp.userData.box)}function O_(i,t,e,n){const s=[];i.forEach((o,l)=>{let h={first:l,n:1,width:o.w,sum:o.x-o.w/2,left:o.x-o.w/2};for(;s.length;){const d=s[s.length-1];if(d.left+d.width+t<=h.left)break;s.pop();const u=d.sum+h.sum-h.n*(d.width+t),p=d.n+h.n;h={first:d.first,n:p,width:d.width+t+h.width,sum:u,left:u/p}}s.push(h)});let r=e-t;for(const o of s)o.left=Math.max(o.left,r+t),r=o.left+o.width;let c=n+t;for(let o=s.length-1;o>=0;o--){const l=s[o];l.left=Math.min(l.left,c-t-l.width),c=l.left}const a=[];for(const o of s){let l=o.left;for(let h=o.first;h<o.first+o.n;h++)a.push(l+i[h].w/2),l+=i[h].w+t}return a}function B_(i,t){for(let e=1;e<8;e++){const n=e/8,s=i[0]+(i[2]-i[0])*n,r=i[1]+(i[3]-i[1])*n;if(s>t.x0&&s<t.x1&&r>t.y0&&r<t.y1)return!0}return!1}const z_=new Qs(1,1,1,8,1,!0),k_=new fc(1,1,14);function H_(i,t,e,n,s){let r=t.userData.leader;if(!r){const p=Gc(t.userData.tone??"main");r={rod:new de(z_,p),cone:new de(k_,p)},r.rod.renderOrder=r.cone.renderOrder=999,r.rod.userData.shared=r.cone.userData.shared=!0,i.add(r.rod,r.cone),t.userData.leader=r}const c=n.clone().sub(e),a=c.length();c.normalize();const o=Math.min(s*11,a*.5),l=n.clone().addScaledVector(c,-Math.min(.6,a*.3)),h=l.clone().addScaledVector(c,-o),d=new vn().setFromUnitVectors(new D(0,1,0),c),u=Math.max(.001,e.distanceTo(h));r.rod.position.copy(e).lerp(h,.5),r.rod.quaternion.copy(d),r.rod.scale.set(s*.85,u,s*.85),r.cone.position.copy(h).lerp(l,.5),r.cone.quaternion.copy(d),r.cone.scale.set(s*4.2,o,s*4.2),r.rod.visible=r.cone.visible=a>s*4}function mu(i){i.traverse(t=>{var s;const e=t;e.geometry&&!t.userData.shared&&e.geometry.dispose();const n=t.material;n&&((s=n.map)==null||s.dispose(),n.dispose())}),i.removeFromParent()}function Lo(i){const t=Math.hypot(i[0],i[1],i[2]);if(t<1e-12)return[1,0,0,0,1,0,0,0,1];const e=i[0]/t,n=i[1]/t,s=i[2]/t,r=Math.cos(t),c=Math.sin(t),a=1-r;return[r+e*e*a,e*n*a-s*c,e*s*a+n*c,n*e*a+s*c,r+n*n*a,n*s*a-e*c,s*e*a-n*c,s*n*a+e*c,r+s*s*a]}function Wc(i,t,e=Lo(i.r)){const n=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+i.t[0],s=e[3]*t[0]+e[4]*t[1]+e[5]*t[2]+i.t[1],r=e[6]*t[0]+e[7]*t[1]+e[8]*t[2]+i.t[2];return{u:i.cx+i.f*n/r,v:i.cy+i.f*s/r,z:r}}function Fs(i,t,e=2,n=3e3){const s=Lo(i.r),r=i.t,c=new D(-(s[0]*r[0]+s[3]*r[1]+s[6]*r[2]),-(s[1]*r[0]+s[4]*r[1]+s[7]*r[2]),-(s[2]*r[0]+s[5]*r[1]+s[8]*r[2])),a=new D(s[0],s[1],s[2]),o=new D(-s[3],-s[4],-s[5]),l=new D(-s[6],-s[7],-s[8]),h=new hn,d=new he().makeBasis(a,o,l).setPosition(c);h.matrixAutoUpdate=!1,h.matrix.copy(d),h.matrixWorld.copy(d),h.matrixWorldInverse.copy(d).invert(),h.position.copy(c),h.quaternion.setFromRotationMatrix(d);const u=i.f*t.k,p=(i.cx-t.x0)*t.k,g=(i.cy-t.y0)*t.k;return h.near=e,h.far=n,h.projectionMatrix.makePerspective(-p*e/u,(t.w-p)*e/u,g*e/u,-(t.h-g)*e/u,e,n),h.projectionMatrixInverse.copy(h.projectionMatrix).invert(),h}const V_=\`
attribute float vis;
varying vec2 vUv;
varying float vVis;
varying vec3 vN;
varying vec3 vV;
void main() {
  vUv = uv;
  vVis = vis;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}\`,G_=\`
uniform sampler2D photo;
uniform float useMap;
uniform vec3 colour;
varying vec2 vUv;
varying float vVis;
varying vec3 vN;
varying vec3 vV;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  vec3 key = normalize(vec3(-0.25, 0.45, 1.0));
  float diff = max(dot(n, key), 0.0);
  float hemi = 0.5 + 0.5 * n.y;
  vec3 h = normalize(key + v);
  float spec = pow(max(dot(n, h), 0.0), 50.0) * 0.18;
  float rim = pow(1.0 - max(dot(n, v), 0.0), 2.5);
  vec3 lit = colour * (0.30 + 0.20 * hemi + 0.62 * diff) * (1.0 - 0.35 * rim) + vec3(spec);
  vec3 tex = texture2D(photo, vUv).rgb;
  gl_FragColor = vec4(mix(lit, tex, useMap * clamp(vVis, 0.0, 1.0)), 1.0);
  #include <colorspace_fragment>
}\`;class W_{constructor(t){je(this,"scene",new Kr);je(this,"material");je(this,"white",new xi({color:16777215,side:He}));je(this,"proxies",[]);je(this,"renderer",null);je(this,"target",null);je(this,"texture",null);je(this,"pieces",[]);je(this,"back",null);je(this,"backAll",null);je(this,"backView",null);je(this,"program",null);je(this,"real",null);je(this,"realMeshes",[]);je(this,"shift",null);je(this,"lowerIds",new Set);this.material=new $n({vertexShader:V_,fragmentShader:G_,side:He,uniforms:{photo:{value:null},useMap:{value:0},colour:{value:new re(15656664)}}}),t.forEach((e,n)=>{const s=e.geometry,r=new ln;r.setAttribute("position",s.getAttribute("position")),s.index&&r.setIndex(s.index),s.getAttribute("normal")?r.setAttribute("normal",s.getAttribute("normal")):r.computeVertexNormals();const c=s.getAttribute("position").count;r.setAttribute("uv",new Ve(new Float32Array(c*2),2)),r.setAttribute("vis",new Ve(new Float32Array(c),1));const a=new de(r,this.material);a.matrixAutoUpdate=!1,a.frustumCulled=!1,this.scene.add(a),this.proxies.push({src:e,m:a,id:n+1})})}shiftCrowns(t,e){this.shift=e&&t.length?{ids:new Set(t),m:new he().makeTranslation(e[0],e[1],e[2])}:null}sync(){var t,e;for(const[n,{src:s,m:r}]of this.proxies.entries())s.updateWorldMatrix(!0,!1),r.matrix.copy(s.matrixWorld),(t=this.shift)!=null&&t.ids.has(n)&&r.matrix.premultiply(this.shift.m),r.matrixWorld.copy(s.matrixWorld),r.visible=s.visible&&(((e=s.parent)==null?void 0:e.visible)??!0)}draw(t,e){this.renderer||(this.renderer=new yh({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=tn,this.renderer.toneMapping=Vn);const n=this.renderer.getSize(new qt);return(n.x!==t||n.y!==e)&&this.renderer.setSize(t,e,!1),this.renderer}readIds(t,e,n){var l;const s=this.draw(t.w,t.h);(!this.target||this.target.width!==t.w||this.target.height!==t.h)&&((l=this.target)==null||l.dispose(),this.target=new Wn(t.w,t.h,{depthBuffer:!0}));const r=this.proxies.map(h=>h.m.material),c=[];for(const h of this.proxies)if(n){const d=new xi({color:new re(h.id/255,0,0),side:He});c.push(d),h.m.material=d}else h.m.material=this.white;s.setRenderTarget(this.target),s.setClearColor(0,1),s.clear(),s.render(this.scene,Fs(e,t));const a=new Uint8Array(t.w*t.h*4);s.readRenderTargetPixels(this.target,0,0,t.w,t.h,a),s.setRenderTarget(null),this.proxies.forEach((h,d)=>{h.m.material=r[d]});for(const h of c)h.dispose();const o=new Uint8Array(t.w*t.h);for(let h=0;h<t.h;h++){const d=(t.h-1-h)*t.w;for(let u=0;u<t.w;u++)o[h*t.w+u]=n?a[(d+u)*4]:a[(d+u)*4]>127?1:0}return o}shapeMap(t,e){var x;const n=this.draw(e.w,e.h);(!this.target||this.target.width!==e.w||this.target.height!==e.h)&&((x=this.target)==null||x.dispose(),this.target=new Wn(e.w,e.h,{depthBuffer:!0}));const s=Fs(t,e);let r=1/0,c=-1/0;const a=new D;for(const m of this.proxies){if(!m.m.visible)continue;m.m.geometry.computeBoundingSphere();const f=m.m.geometry.boundingSphere,M=-a.copy(f.center).applyMatrix4(m.m.matrix).applyMatrix4(s.matrixWorldInverse).z;r=Math.min(r,M-f.radius*1.2),c=Math.max(c,M+f.radius*1.2)}c>r||(r=1,c=1e3);const o=c-r,l=this.proxies.map(m=>m.m.material),h=[];for(const m of this.proxies){const f=new $n({side:He,uniforms:{id:{value:m.id/255},near:{value:r},range:{value:o}},vertexShader:"varying float vZ; varying vec3 vN; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vZ = -mv.z; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float id; uniform float near; uniform float range; varying float vZ; varying vec3 vN; void main() { float d = clamp((vZ - near) / range, 0.0, 1.0) * 255.0; vec3 n = normalize(vN); if (n.z < 0.0) n = -n; float lam = clamp(dot(n, normalize(vec3(0.0, 0.5, 0.86))), 0.0, 1.0); gl_FragColor = vec4(id, floor(d) / 255.0, fract(d), lam); }"});h.push(f),m.m.material=f}n.setRenderTarget(this.target),n.setClearColor(0,1),n.clear(),n.render(this.scene,s);const d=new Uint8Array(e.w*e.h*4);n.readRenderTargetPixels(this.target,0,0,e.w,e.h,d),n.setRenderTarget(null),this.proxies.forEach((m,f)=>{m.m.material=l[f]});for(const m of h)m.dispose();const u=new Uint8Array(e.w*e.h),p=new Float32Array(e.w*e.h),g=new Uint8Array(e.w*e.h);for(let m=0;m<e.h;m++){const f=(e.h-1-m)*e.w;for(let M=0;M<e.w;M++){const v=(f+M)*4,_=m*e.w+M;u[_]=d[v],d[v]&&(p[_]=r+(d[v+1]+d[v+2]/255)/255*o,g[_]=d[v+3])}}return{ids:u,depth:p,lit:g}}silhouette(t,e){return this.readIds(e,t,!1)}idMap(t,e){return this.readIds(e,t,!0)}samples(t=160){this.sync();const e=new D;return this.proxies.map(({m:n})=>{const s=n.geometry.getAttribute("position"),r=Math.max(1,Math.floor(s.count/t)),c=[];for(let a=0;a<s.count;a+=r)e.fromBufferAttribute(s,a).applyMatrix4(n.matrixWorld),c.push(e.x,e.y,e.z);return new Float32Array(c)})}bake(t,e,n,s,r=[40,20,18]){var m;this.sync();const c=this.idMap(t,e),a=Lo(t.r),o=Fs(t,e).position.clone(),l=new D,h=new D,d=new D,u=new le,{w:p,h:g}=e;for(const f of this.proxies){const M=f.m.geometry,v=M.getAttribute("position"),_=M.getAttribute("normal"),E=M.getAttribute("uv"),w=M.getAttribute("vis");u.getNormalMatrix(f.m.matrixWorld);for(let A=0;A<v.count;A++){l.fromBufferAttribute(v,A).applyMatrix4(f.m.matrixWorld);const P=Wc(t,[l.x,l.y,l.z],a),b=(P.u-e.x0)*e.k,y=(P.v-e.y0)*e.k;E.setXY(A,b/p,1-y/g);let L=0;if(f.m.visible&&P.z>0&&b>=1&&y>=1&&b<p-1&&y<g-1){h.fromBufferAttribute(_,A).applyMatrix3(u).normalize();const U=Math.abs(h.dot(d.copy(o).sub(l).normalize())),C=Math.round(b),N=Math.round(y);let B=!1,z=!1;for(let W=-1;W<=1;W++)for(let V=-1;V<=1;V++){const Q=(N+W)*p+C+V;c[Q]===f.id&&(B=!0),s[Q]===1&&(z=!0)}B&&z&&(L=Math.min(1,Math.max(0,(U-.05)/.3)))}w.setX(A,L)}E.needsUpdate=!0,w.needsUpdate=!0}(m=this.texture)==null||m.dispose();const x=new Ph(n);x.colorSpace=tn,x.minFilter=Cn,x.generateMipmaps=!1,this.texture=x,this.material.uniforms.photo.value=x,this.material.uniforms.useMap.value=1,this.cut(t,e,n,s,c,a,r)}cut(t,e,n,s,r,c,a){const{w:o,h:l}=e,h=new Uint8Array(o*l),d=new Float64Array(256),u=new Float64Array(256);for(let v=0;v<h.length;v++)r[v]&&(d[r[v]]++,s[v]===1&&u[r[v]]++);const p=o*l*4e-4,g=255;let x=[];for(let v=0;v<h.length;v++)if(s[v]===1&&r[v]){const _=r[v];u[_]>=.55*d[_]&&u[_]>=p?(h[v]=_,x.push(v)):h[v]=g}for(let v=Math.max(2,Math.round(o/220));v>0&&x.length;v--){const _=[];for(const E of x){const w=E%o,A=(E-w)/o;for(const[P,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const y=w+P,L=A+b;if(y<0||L<0||y>=o||L>=l)continue;const U=L*o+y;s[U]===1&&!h[U]&&(h[U]=h[E],_.push(U))}}x=_}for(let v=0;v<h.length;v++)s[v]===1&&(!h[v]||h[v]===g)&&(s[v]=0);const m=n.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,o,l).data;this.behind(e,s,m,a);const f=new D,M=3;this.pieces=[];for(const v of this.proxies){let _=o,E=l,w=-1,A=-1;for(let Q=0;Q<l;Q++)for(let st=0;st<o;st++)h[Q*o+st]===v.id&&(st<_&&(_=st),st>w&&(w=st),Q<E&&(E=Q),Q>A&&(A=Q));if(w<0)continue;_=Math.max(0,_-M),E=Math.max(0,E-M),w=Math.min(o-1,w+M),A=Math.min(l-1,A+M);const P=w-_+1,b=A-E+1,y=new Uint8Array(P*b);for(let Q=0;Q<b;Q++)for(let st=0;st<P;st++)y[Q*P+st]=h[(Q+E)*o+st+_]===v.id?1:0;const L=Xc(y,P,b,M),U=document.createElement("canvas");U.width=P,U.height=b;const C=U.getContext("2d"),N=C.createImageData(P,b);for(let Q=0;Q<b;Q++)for(let st=0;st<P;st++){const yt=(Q*P+st)*4;if(!L[Q*P+st])continue;const Et=((Q+E)*o+st+_)*4;N.data[yt]=m[Et],N.data[yt+1]=m[Et+1],N.data[yt+2]=m[Et+2],N.data[yt+3]=255}C.putImageData(N,0,0);const B=v.m.geometry.getAttribute("position"),z=Math.max(1,Math.floor(B.count/300)),W=[],V=[];for(let Q=0;Q<B.count;Q+=z){f.fromBufferAttribute(B,Q),W.push(f.x,f.y,f.z),f.applyMatrix4(v.m.matrixWorld);const st=Wc(t,[f.x,f.y,f.z],c);V.push(st.u,st.v)}this.pieces.push({p:v,pic:U,x:_,y:E,x0:e.x0,y0:e.y0,k:e.k,pts:new Float32Array(W),at:new Float32Array(V)})}}behind(t,e,n,s){const{w:r,h:c}=t,a=new Int32Array(r).fill(-1),o=new Float32Array(r*3);let l=r,h=-1;for(let v=0;v<r;v++){for(let E=0;E<c;E++)if(e[E*r+v]===1){a[v]=E;break}if(a[v]<0)continue;v<l&&(l=v),v>h&&(h=v);let _=0;for(let E=a[v]-3;E>=Math.max(0,a[v]-9);E--){const w=(E*r+v)*4;o[v*3]+=n[w],o[v*3+1]+=n[w+1],o[v*3+2]+=n[w+2],_++}for(let E=0;E<3;E++)o[v*3+E]=_?o[v*3+E]/_:s[E]}const d=document.createElement("canvas");d.width=r,d.height=c;const u=d.getContext("2d"),p=u.createImageData(r,c),g=u.createImageData(r,c),x=Math.max(2,Math.round(r/80)),m=Math.max(4,r/40),f=Math.max(1,h-l);for(let v=l;v<=h;v++){if(a[v]<0)continue;const _=[0,0,0];let E=0;for(let P=-x;P<=x;P++){const b=v+P;b>=0&&b<r&&a[b]>=0&&(_[0]+=o[b*3],_[1]+=o[b*3+1],_[2]+=o[b*3+2],E++)}const w=Math.min(v-l,h-v)/f,A=Math.min(1,Math.max(0,(w-.06)/.14));for(let P=a[v];P<c;P++){if(e[P*r+v]!==1)continue;const b=Math.min(1,(P-a[v])/m),y=b*b*(3-2*b),L=.6-.12*Math.min(1,(P-a[v])/(m*4)),U=(P*r+v)*4;for(let C=0;C<3;C++)g.data[U+C]=p.data[U+C]=_[C]/E*.8*(1-y)+s[C]*L*y;p.data[U+3]=255*A,g.data[U+3]=255}}u.putImageData(p,0,0),this.back=d;const M=document.createElement("canvas");M.width=r,M.height=c,M.getContext("2d").putImageData(g,0,0),this.backAll=M,this.backView=t}backOn(t,e=!1){const n=document.createElement("canvas");n.width=t.w,n.height=t.h;const s=e?this.backAll:this.back,r=this.backView;if(!s||!r)return n;const c=n.getContext("2d"),a=t.k/r.k;return c.filter=\`blur(\${Math.max(.5,t.w/1400).toFixed(2)}px)\`,c.drawImage(s,(r.x0-t.x0)*t.k,(r.y0-t.y0)*t.k,r.w*a,r.h*a),n}get cutUp(){return this.pieces.length>0}drawPieces(t,e,n){const s=Lo(e.r),r=new D,c=[];for(const a of this.pieces){if(!a.p.m.visible)continue;const o=a.pts.length/3;let l=0,h=0,d=0,u=0,p=0,g=0,x=0,m=0,f=0,M=0,v=0,_=0;for(let Et=0;Et<o;Et++){r.set(a.pts[Et*3],a.pts[Et*3+1],a.pts[Et*3+2]).applyMatrix4(a.p.m.matrixWorld);const ct=Wc(e,[r.x,r.y,r.z],s),K=a.at[Et*2],dt=a.at[Et*2+1];l+=K,h+=dt,d+=K*K,u+=K*dt,p+=dt*dt,g+=ct.u,x+=ct.v,m+=K*ct.u,f+=dt*ct.u,M+=K*ct.v,v+=dt*ct.v,_+=ct.z}const E=l/o,w=h/o,A=g/o,P=x/o,b=d-o*E*E,y=u-o*E*w,L=p-o*w*w,U=b*L-y*y;if(Math.abs(U)<1e-9)continue;const C=m-o*E*A,N=f-o*w*A,B=M-o*E*P,z=v-o*w*P,W=(C*L-N*y)/U,V=(N*b-C*y)/U,Q=(B*L-z*y)/U,st=(z*b-B*y)/U,yt=W*st-Q*V;yt<.2||yt>4||c.push({z:_/o,q:a,a:[W,Q,V,st,A-W*E-V*w,P-Q*E-st*w]})}c.sort((a,o)=>o.z-a.z),t.save(),t.imageSmoothingQuality="high";for(const{q:a,a:o}of c){const l=1/a.k,h=a.x0+a.x/a.k,d=a.y0+a.y/a.k,u=o[0]*h+o[2]*d+o[4],p=o[1]*h+o[3]*d+o[5];t.setTransform(o[0]*l*n.k,o[1]*l*n.k,o[2]*l*n.k,o[3]*l*n.k,(u-n.x0)*n.k,(p-n.y0)*n.k),t.drawImage(a.pic,0,0)}t.restore()}plain(t,e){const n=new Set(this.pieces.map(a=>a.p)),s=this.proxies.map(a=>a.m.visible);for(const a of this.proxies)n.has(a)||(a.m.visible=!1);const r=this.material.uniforms.useMap.value;this.material.uniforms.useMap.value=0;const c=this.picture(t,e);return this.material.uniforms.useMap.value=r,this.proxies.forEach((a,o)=>{a.m.visible=s[o]}),c}plainAll(t,e){const n=this.material.uniforms.useMap.value;this.material.uniforms.useMap.value=0;const s=this.picture(t,e);return this.material.uniforms.useMap.value=n,s}picture(t,e){const n=this.draw(e.w,e.h);return n.setRenderTarget(null),n.setClearColor(0,0),n.clear(),n.render(this.scene,Fs(t,e)),n.domElement}edges(t,e){const n=this.idMap(t,e),{w:s,h:r}=e,c=new Uint8Array(s*r);for(let a=0;a<r-1;a++)for(let o=0;o<s-1;o++){const l=a*s+o,h=n[l];h!==n[l+1]&&(c[l]=1,c[l+1]=1),h!==n[l+s]&&(c[l]=1,c[l+s]=1)}return c}drawnColour(t,e){const n=this.material.uniforms.useMap.value;this.material.uniforms.useMap.value=0;const s=this.picture(t,e);this.material.uniforms.useMap.value=n;const r=document.createElement("canvas");r.width=e.w,r.height=e.h;const c=r.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0);const a=c.getImageData(0,0,e.w,e.h).data,o=[0,0,0];let l=0;for(let h=0;h<a.length;h+=4)a[h+3]>250&&(o[0]+=a[h],o[1]+=a[h+1],o[2]+=a[h+2],l++);return l?[o[0]/l,o[1]/l,o[2]/l]:null}matchColour(t,e,n){const s=c=>(c/=255,c<=.04045?c/12.92:((c+.055)/1.055)**2.4),r=this.material.uniforms.colour.value;r.set(15656664),this.sync();for(let c=0;c<3;c++){const a=this.drawnColour(t,e);if(!a)return;const o=[0,1,2].map(l=>Math.min(2,Math.max(.4,s(n[l])/Math.max(1e-4,s(a[l])))));r.setRGB(Math.min(1,r.r*o[0]),Math.min(1,r.g*o[1]),Math.min(1,r.b*o[2]))}}asIs(t,e,n=!1){if(this.program)return this.sync(),this.program(Fs(t,e),e.w,e.h,this.shift?this.shift.m:null,n);if(!this.real){const a=new Kr;a.add(new Dh(16777215,4864827,1.1)),a.add(new n0(16777215,.35));for(const o of this.proxies){const l=o.src.material,h=new ao({color:l!=null&&l.color?l.color.clone():new re(15986662),roughness:(l==null?void 0:l.roughness)??.45,metalness:0,side:He}),d=new de(o.m.geometry,h);d.matrixAutoUpdate=!1,d.frustumCulled=!1,a.add(d),this.realMeshes.push({p:o,m:d})}this.real=a}for(const{p:a,m:o}of this.realMeshes)o.matrix.copy(a.m.matrix),o.matrixWorld.copy(a.m.matrixWorld),o.visible=a.m.visible;const s=this.draw(e.w,e.h),r=Fs(t,e),c=new Fh(16777215,1.5);return c.position.set(.3,.5,1),r.add(c),this.real.add(r),s.setRenderTarget(null),s.setClearColor(0,0),s.clear(),s.toneMapping=$o,s.render(this.real,r),s.toneMapping=Vn,this.real.remove(r),c.dispose(),s.domElement}get colour(){const t=this.material.uniforms.colour.value;return[t.r,t.g,t.b]}set colour(t){this.material.uniforms.colour.value.setRGB(t[0],t[1],t[2])}dispose(){var t,e,n,s;(t=this.target)==null||t.dispose(),(e=this.texture)==null||e.dispose(),(n=this.renderer)==null||n.dispose(),(s=this.renderer)==null||s.forceContextLoss(),this.renderer=null,this.white.dispose(),this.material.dispose();for(const{m:r}of this.realMeshes)r.material.dispose();for(const r of this.proxies)r.m.geometry.deleteAttribute("uv"),r.m.geometry.deleteAttribute("vis")}}function dr(i,t){const e=document.createElement("canvas");e.width=t.w,e.height=t.h;const n=e.getContext("2d",{willReadFrequently:!0});return n.imageSmoothingQuality="high",n.drawImage(i,t.x0,t.y0,t.w/t.k,t.h/t.k,0,0,t.w,t.h),e}const X_=(i,t)=>i.map(e=>[(e[0]-t.x0)*t.k,(e[1]-t.y0)*t.k]);function Xc(i,t,e,n){const s=n>0,r=Math.abs(Math.round(n));if(!r)return i.slice();const c=new Uint8Array(t*e),a=new Uint8Array(t*e);for(let o=0;o<e;o++)for(let l=0;l<t;l++){let h=s?0:1;for(let d=-r;d<=r;d++){const u=l+d,p=u>=0&&u<t?i[o*t+u]:0;if(s?p:!p){h=s?1:0;break}}c[o*t+l]=h}for(let o=0;o<e;o++)for(let l=0;l<t;l++){let h=s?0:1;for(let d=-r;d<=r;d++){const u=o+d,p=u>=0&&u<e?c[u*t+l]:0;if(s?p:!p){h=s?1:0;break}}a[o*t+l]=h}return a}function $_(i,t,e,n,s,r,c,a=!1){const{w:o,h:l}=i,h=X_(t,i),d=document.createElement("canvas");d.width=o,d.height=l;const u=d.getContext("2d");u.filter=\`blur(\${Math.max(.6,o/700).toFixed(2)}px)\`,u.fillStyle="#fff",u.beginPath(),h.forEach((W,V)=>V?u.lineTo(W[0],W[1]):u.moveTo(W[0],W[1])),u.closePath(),u.fill(),u.filter="none";const p=document.createElement("canvas");p.width=o,p.height=l,p.getContext("2d").drawImage(d,0,0);const g=i.k/n.k,x=(W,V,Q)=>{const st=document.createElement("canvas");st.width=n.w,st.height=n.h;const yt=st.getContext("2d"),Et=yt.createImageData(n.w,n.h);for(let ct=0;ct<e.length;ct++)e[ct]===W&&(Et.data[ct*4+3]=255);yt.putImageData(Et,0,0),Q.filter=\`blur(\${V.toFixed(2)}px)\`,Q.drawImage(st,(n.x0-i.x0)*i.k,(n.y0-i.y0)*i.k,n.w*g,n.h*g),Q.filter="none"};e.includes(2)&&(u.globalCompositeOperation="destination-out",x(2,Math.max(.5,o/1400),u),u.globalCompositeOperation="source-over");const m=document.createElement("canvas");m.width=n.w,m.height=n.h;const f=m.getContext("2d"),M=f.createImageData(n.w,n.h),v=e.map(W=>W===1?1:0);for(let W=0;W<v.length;W++)v[W]===1&&(M.data[W*4+3]=255);f.putImageData(M,0,0);const _=document.createElement("canvas");_.width=o,_.height=l;const E=_.getContext("2d");E.filter=\`blur(\${Math.max(.5,o/1400).toFixed(2)}px)\`,E.drawImage(m,(n.x0-i.x0)*i.k,(n.y0-i.y0)*i.k,n.w*g,n.h*g),E.filter="none",E.globalCompositeOperation="source-in";const[w,A,P]=s,b=h.map(W=>W[1]),y=E.createLinearGradient(0,Math.min(...b),0,Math.max(...b)),L=W=>\`rgb(\${Math.round(w*W)},\${Math.round(A*W)},\${Math.round(P*W)})\`;y.addColorStop(0,L(.5)),y.addColorStop(.5,L(.6)),y.addColorStop(1,L(.45)),E.fillStyle=y,E.fillRect(0,0,o,l),E.globalCompositeOperation="destination-in",E.drawImage(p,0,0);let U;if(r){const W=document.createElement("canvas");W.width=n.w,W.height=n.h;const V=W.getContext("2d"),Q=V.createImageData(n.w,n.h);for(let Et=0;Et<r.length;Et++)r[Et]&&(Q.data[Et*4+3]=255);V.putImageData(Q,0,0),U=document.createElement("canvas"),U.width=o,U.height=l;const st=U.getContext("2d"),yt=Math.max(1.5,o/260);for(let Et=0;Et<8;Et++){const ct=Et*Math.PI/4;st.drawImage(W,(n.x0-i.x0)*i.k+Math.cos(ct)*yt,(n.y0-i.y0)*i.k+Math.sin(ct)*yt,n.w*g,n.h*g)}if(c&&a){const Et=st.getImageData(0,0,o,l),ct=Et.data;{const At=new Uint8Array(o*l);for(let Dt=0;Dt<At.length;Dt++)At[Dt]=ct[Dt*4+3]>=128?1:0;const xt=Math.max(2,Math.round(o/110)),Pt=Xc(Xc(At,o,l,-xt),o,l,xt);for(let Dt=0;Dt<At.length;Dt++)ct[Dt*4+3]=Pt[Dt]?255:0}const K=dr(c,i).getContext("2d",{willReadFrequently:!0}).getImageData(0,0,o,l).data,dt=(At,xt,Pt)=>{const Dt=[0,0,0];let Gt=0;for(let Xt=2;Xt<=4;Xt++){const O=At+Pt*Xt;if(O<0||O>=o)break;const ae=(xt*o+O)*4;Dt[0]+=K[ae],Dt[1]+=K[ae+1],Dt[2]+=K[ae+2],Gt++}return Gt?Dt.map(Xt=>Xt/Gt):null};for(let At=0;At<l;At++){let xt=0;for(;xt<o;){if(ct[(At*o+xt)*4+3]<128){xt++;continue}const Pt=xt;for(;xt<o&&ct[(At*o+xt)*4+3]>=128;)xt++;const Dt=dt(Pt,At,-1),Gt=dt(xt-1,At,1),Xt=Dt??Gt??s,O=Gt??Dt??s,ae=Xt[0]+Xt[1]+Xt[2]<=O[0]+O[1]+O[2]?Xt:O;for(let Zt=Pt;Zt<xt;Zt++){const te=(At*o+Zt)*4;for(let $=0;$<3;$++)ct[te+$]=ae[$]*.45+s[$]*.4;ct[te+3]=255}}}for(let At=3;At<ct.length;At+=4)ct[At]<255&&(ct[At]=0);{const At=Math.max(2,Math.round(o/90)),xt=ct.slice();for(let Pt=0;Pt<o;Pt++)for(let Dt=0;Dt<l;Dt++){const Gt=(Dt*o+Pt)*4;if(!xt[Gt+3])continue;let Xt=0,O=0,ae=0,Zt=0;for(let te=Math.max(0,Dt-At);te<=Math.min(l-1,Dt+At);te++){const $=(te*o+Pt)*4;xt[$+3]&&(Xt+=xt[$],O+=xt[$+1],ae+=xt[$+2],Zt++)}ct[Gt]=Xt/Zt,ct[Gt+1]=O/Zt,ct[Gt+2]=ae/Zt}}st.putImageData(Et,0,0);const Rt=document.createElement("canvas");Rt.width=o,Rt.height=l;const vt=Rt.getContext("2d");vt.filter=\`blur(\${Math.max(1.5,o/140).toFixed(1)}px)\`,vt.drawImage(U,0,0),vt.filter="none",U=Rt}else if(c){const Et=st.getImageData(0,0,o,l),ct=Et.data,K=dr(c,i).getContext("2d",{willReadFrequently:!0}).getImageData(0,0,o,l).data,dt=Math.max(4,o/45);for(let Rt=0;Rt<o;Rt++){let vt=0;for(;vt<l;){if(ct[(vt*o+Rt)*4+3]<128){vt++;continue}const At=vt;for(;vt<l&&ct[(vt*o+Rt)*4+3]>=128;)vt++;const xt=[0,0,0];let Pt=0;for(let Dt=1;Dt<=3;Dt++){const Gt=At-Dt;if(Gt<0)break;const Xt=(Gt*o+Rt)*4;xt[0]+=K[Xt],xt[1]+=K[Xt+1],xt[2]+=K[Xt+2],Pt++}if(Pt)for(let Dt=0;Dt<3;Dt++)xt[Dt]/=Pt;else for(let Dt=0;Dt<3;Dt++)xt[Dt]=s[Dt]*.5;for(let Dt=At;Dt<vt;Dt++){const Gt=Math.min(1,(Dt-At)/dt),Xt=Gt*Gt*(3-2*Gt),O=(Dt*o+Rt)*4;for(let ae=0;ae<3;ae++)ct[O+ae]=xt[ae]*.9*(1-Xt)+s[ae]*.5*Xt;ct[O+3]=255}}}st.putImageData(Et,0,0)}else st.globalCompositeOperation="source-in",st.fillStyle=y,st.fillRect(0,0,o,l);a||(st.globalCompositeOperation="destination-in",st.drawImage(p,0,0))}let C,N,B,z;if(r&&c){C=document.createElement("canvas"),C.width=o,C.height=l;const W=C.getContext("2d"),V=document.createElement("canvas");V.width=o,V.height=l;const Q=V.getContext("2d");Q.fillStyle="rgb(46,18,16)",Q.fillRect(0,0,o,l),Q.globalCompositeOperation="destination-out",Q.drawImage(p,0,0);const st=h.map(xt=>xt[0]),yt=Math.min(...st),Et=Math.max(...st),ct=h.map(xt=>xt[1]),K=Math.max(1.5,Math.min((Et-yt)/38,(Math.max(...ct)-Math.min(...ct))/6));if(W.filter=\`blur(\${K.toFixed(1)}px)\`,W.globalAlpha=.28,W.drawImage(V,0,K*.8),W.globalAlpha=.14,W.drawImage(V,0,-K*.3),W.filter="none",!a&&Et>yt){const xt=W.createLinearGradient(yt,0,Et,0),Pt=Dt=>\`rgba(46,18,16,\${Dt})\`;xt.addColorStop(0,Pt(.42)),xt.addColorStop(.1,Pt(.2)),xt.addColorStop(.22,Pt(.05)),xt.addColorStop(.34,Pt(0)),xt.addColorStop(.66,Pt(0)),xt.addColorStop(.78,Pt(.05)),xt.addColorStop(.9,Pt(.2)),xt.addColorStop(1,Pt(.42)),W.globalAlpha=1,W.fillStyle=xt,W.fillRect(0,0,o,l)}W.globalAlpha=1,W.globalCompositeOperation="destination-in",W.drawImage(p,0,0);const dt=dr(c,n).getContext("2d",{willReadFrequently:!0}).getImageData(0,0,n.w,n.h).data,Rt=new Uint32Array(256),vt=xt=>Math.round(.299*dt[xt*4]+.587*dt[xt*4+1]+.114*dt[xt*4+2]);let At=0;for(let xt=0;xt<r.length;xt++)r[xt]&&(Rt[vt(xt)]++,At++);if(At>50){let xt=0,Pt=255;for(;Pt>0&&(xt+=Rt[Pt],!(xt>=At*.2));Pt--);const Dt=[0,0,0];let Gt=0;for(let T=0;T<r.length;T++)r[T]&&vt(T)>=Pt&&(Dt[0]+=dt[T*4],Dt[1]+=dt[T*4+1],Dt[2]+=dt[T*4+2],Gt++);const Xt=Math.max(Dt[0],Dt[1],Dt[2],1),O=Math.max(.93,Math.min(1,.5+.5*Pt/225));N=Dt.map(T=>O*(.84+.16*T/Xt));const ae=Math.max(Xt/Gt,232)/(Xt/Gt);B=[0,1,2].map(T=>Math.min(255,.38*(Dt[T]/Gt)*ae+.62*[248,242,230][T])),B[1]=Math.min(B[1],B[0]*.975),B[2]=Math.max(B[1]*.9,Math.min(B[2],B[1]*.97));const Zt=n.w,te=n.h,$=[0,0,0];let bt=0;const pt=Math.max(2,Math.round(Zt/120));for(let T=0;T<Zt;T++)for(let S=pt*3;S<te;S++)if(!(!r[S*Zt+T]||r[(S-1)*Zt+T]))for(let k=pt;k<=pt*3;k++){const tt=(S-k)*Zt+T;if(r[tt])break;const rt=dt[tt*4],nt=dt[tt*4+1],It=dt[tt*4+2];rt-nt>22&&rt>90&&rt<245&&($[0]+=rt,$[1]+=nt,$[2]+=It,bt++)}bt>40&&(z=[$[0]/bt,$[1]/bt,$[2]/bt])}}return{dark:_,clip:d,lips:p,erase:U,shade:C,light:N,enamel:B,deep:s,gum:z,side:a}}function q_(i,t,e,n,s,r,c=!1,a,o=!1){const l=i.width,h=i.height,d=l*h,u=i.getContext("2d",{willReadFrequently:!0}),p=u.getImageData(0,0,l,h),g=p.data,{ids:x,depth:m}=t,f=new Uint8Array(d),M=new Uint32Array(256);let v=0;const _=[];for(let $=0;$<d;$++){const bt=$*4;if(g[bt+3]<8)continue;const pt=g[bt],T=g[bt+1];if(T-pt>25){x[$]?f[$]=1:f[$]=3;continue}pt-T<28?(f[$]=1,x[$]&&(M[Math.round(.299*pt+.587*T+.114*g[bt+2])]++,v++,$%7===0&&_.push(m[$]))):f[$]=2}for(let $=0;$<d;$++){if(f[$]!==3)continue;const bt=$%l,pt=$/l|0;let T=0,S=0;for(let k=-3;k<=3;k+=3)for(let tt=-3;tt<=3;tt+=3){if(!tt&&!k)continue;const rt=bt+tt,nt=pt+k;if(rt<0||nt<0||rt>=l||nt>=h)continue;S++;const It=f[nt*l+rt];(It===1||It===3)&&T++}S&&T>=S-1&&(f[$]=4)}for(let $=0;$<d;$++)f[$]===3?(f[$]=0,g[$*4+3]=0):f[$]===4&&(f[$]=1);if(v<30)return i;{const $=Math.max(2,Math.round(l/220)),bt=[];for(let pt=$;pt<h-$;pt++)for(let T=$;T<l-$;T++){const S=pt*l+T;if(f[S])continue;let k=0,tt=-1;for(const[rt,nt]of[[1,0],[-1,0],[0,1],[0,-1]])for(let It=1;It<=$;It++){const St=S+rt*It+nt*It*l;if(f[St]===1){k++,tt<0&&(tt=St);break}}k>=3&&bt.push(S,tt)}for(let pt=0;pt<bt.length;pt+=2){const T=bt[pt],S=bt[pt+1];f[T]=1,x[T]=x[S],m[T]=m[S],t.lit&&(t.lit[T]=t.lit[S]),g[T*4]=g[S*4],g[T*4+1]=g[S*4+1],g[T*4+2]=g[S*4+2],g[T*4+3]=255}}const E=new Uint8Array(d);let w=0,A=0;for(let $=0;$<l;$++){let bt=!1;for(let pt=0;pt<h;pt++){const T=pt*l+$,S=x[T];S&&f[T]===1?bt=s.has(S):f[T]===2?(bt&&(E[T]=1),T&3||(w+=.299*g[T*4]+.587*g[T*4+1]+.114*g[T*4+2],A++)):f[T]||(bt=!1)}}const P=A?w/A:160;let b=0,y=255;for(;y>1&&(b+=M[y],!(b>=v*.2));y--);_.sort(($,bt)=>$-bt);const L=_[Math.floor(_.length*.03)],U=c||o?16:5,C=c?30:32,N=new Float32Array(d),B=new Float32Array(d);for(let $=0;$<d;$++)if(x[$]&&f[$]===1){const bt=Math.max(0,Math.min(1,(m[$]-L-U)/C));N[$]=bt*bt*(3-2*bt),B[$]=1}const z=($,bt)=>{const pt=new Float32Array(d),T=new Float32Array(d);for(let S=0;S<h;S++){let k=0;const tt=S*l;for(let rt=-bt;rt<l;rt++)rt+bt<l&&(k+=$[tt+rt+bt]),rt-bt-1>=0&&(k-=$[tt+rt-bt-1]),rt>=0&&(pt[tt+rt]=k)}for(let S=0;S<l;S++){let k=0;for(let tt=-bt;tt<h;tt++)tt+bt<h&&(k+=pt[(tt+bt)*l+S]),tt-bt-1>=0&&(k-=pt[(tt-bt-1)*l+S]),tt>=0&&(T[tt*l+S]=k)}return T};{const $=Math.max(2,Math.round(l/200)),bt=(T,S)=>{const k=new Float32Array(d),tt=new Float32Array(d);for(let rt=0;rt<h;rt++)for(let nt=0;nt<l;nt++){const It=rt*l+nt;if(!B[It])continue;let St=T[It];for(let Ct=Math.max(0,nt-$);Ct<=Math.min(l-1,nt+$);Ct++){const ee=rt*l+Ct;B[ee]&&(S?T[ee]<St:T[ee]>St)&&(St=T[ee])}k[It]=St}for(let rt=0;rt<h;rt++)for(let nt=0;nt<l;nt++){const It=rt*l+nt;if(!B[It])continue;let St=k[It];for(let Ct=Math.max(0,rt-$);Ct<=Math.min(h-1,rt+$);Ct++){const ee=Ct*l+nt;B[ee]&&(S?k[ee]<St:k[ee]>St)&&(St=k[ee])}tt[It]=St}return tt},pt=bt(bt(N,!0),!1);for(let T=0;T<d;T++)B[T]&&pt[T]<N[T]&&(N[T]=pt[T])}const W=Math.max(2,Math.round(l/60)),V=z(N,W),Q=z(B,W),st=new Float32Array(d);for(let $=1;$<h-1;$++)for(let bt=1;bt<l-1;bt++){const pt=$*l+bt,T=x[pt];if(!T)continue;const S=x[pt+1],k=x[pt+l];(S&&S!==T||k&&k!==T)&&(st[pt]=1)}const yt=new Float32Array(d);for(let $=1;$<h-1;$++)for(let bt=1;bt<l-1;bt++){const pt=$*l+bt;f[pt]===1&&(f[pt+1]!==1||f[pt+l]!==1||f[pt-1]!==1||f[pt-l]!==1||x[pt+1]!==x[pt]||x[pt+l]!==x[pt])&&(yt[pt]=1)}const Et=Math.max(2,Math.round(l/240)),ct=z(z(yt,Et),Et),K=(2*Et+1)**3*.9,dt=Math.max(1,Math.round(l/1e3)),Rt=z(st,dt),vt=(2*dt+1)*2.2,At=new Float32Array(d),xt=new Float32Array(d);for(let $=0;$<d;$++)if(f[$]===1){const bt=$*4;At[$]=.299*g[bt]+.587*g[bt+1]+.114*g[bt+2],xt[$]=1}const Pt=Math.max(2,Math.round(l/200)),Dt=z(At,Pt),Gt=z(xt,Pt),Xt=new Int32Array(256).fill(h),O=new Int32Array(256).fill(-1);for(let $=0;$<h;$++)for(let bt=0;bt<l;bt++){const pt=$*l+bt,T=x[pt];T&&f[pt]===1&&($<Xt[T]&&(Xt[T]=$),$>O[T]&&(O[T]=$))}const ae=[n[0]*.28,n[1]*.22,n[2]*.22];for(let $=0;$<d;$++){const bt=f[$];if(!bt)continue;const pt=$*4,T=B[$]?N[$]:Q[$]>0?V[$]/Q[$]:0;let S=g[pt],k=g[pt+1],tt=g[pt+2];if(bt===1){const nt=(.299*S+.587*k+.114*tt)/y,It=.7+.3*Math.pow(Math.min(1,nt),1.5),St=nt>1?Math.min(1,(nt-1)*1.6):0,Ct=s.has(x[$])?.88:1,ee=Gt[$]>0?Dt[$]/Gt[$]:At[$],Mt=Math.max(0,Math.min(1,(ee-At[$])/(.05*ee+1))),Ut=1-.3*Math.min(1,Rt[$]/vt)*Mt,Kt=t.lit&&x[$]?.76+.24*Math.pow(t.lit[$]/255,1.3):.93,Jt=It*Ct*Ut*Kt*(1-.09*Math.min(1,ct[$]/K)),kt=t.lit&&x[$]?.22*Math.pow(t.lit[$]/255,14)*Ct:0,oe=x[$];let ne=.4;if(oe&&O[oe]>Xt[oe]+4){const ot=(Math.floor($/l)-Xt[oe])/(O[oe]-Xt[oe]);ne=s.has(oe)?ot:1-ot}const _e=Math.max(0,ne<.16?(.16-ne)/.16:0),H=1-.07*_e,Lt=Math.min(1,Jt);S=e[0]*Math.pow(Lt,.9)*H+(255-e[0])*Math.min(1,St*.7+kt),k=e[1]*Lt*H*(1-.015*ne)+(255-e[1])*Math.min(1,St*.7+kt),tt=e[2]*Math.pow(Lt,1.06)*H*(1-.055*ne+.03*_e)+(255-e[2])*Math.min(1,St*.7+kt)}else if(bt===2)if(a){const nt=Math.max(.72,Math.min(1.12,(.299*S+.587*k+.114*tt)/P));S=Math.min(255,a[0]*nt),k=Math.min(255,a[1]*nt),tt=Math.min(255,a[2]*nt)}else S*=.94,k*=.84,tt*=.84;const rt=bt===2?Math.min(1,(E[$]?.8:0)+(o?.3:.65)*T):.72*T;c&&T>.55&&(g[pt+3]*=Math.max(0,1-(T-.55)/.3)),g[pt]=S*(1-rt)+ae[0]*rt,g[pt+1]=k*(1-rt)+ae[1]*rt,g[pt+2]=tt*(1-rt)+ae[2]*rt}const Zt=document.createElement("canvas");Zt.width=l,Zt.height=h;const te=Zt.getContext("2d");return u.putImageData(p,0,0),r>.3&&(te.filter=\`blur(\${r.toFixed(2)}px)\`),te.drawImage(i,0,0),te.filter="none",Zt}function Y_(i,t,e,n,s,r,c,a=1,o="photo"){const{w:l,h}=e;if(i.save(),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,l,h),i.imageSmoothingQuality="high",i.drawImage(t,e.x0,e.y0,l/e.k,h/e.k,0,0,l,h),c==="photo"){i.restore();return}if(n.sync(),c==="check"){const m=n.edges(s,e),f=document.createElement("canvas");f.width=l,f.height=h;const M=f.getContext("2d"),v=M.createImageData(l,h);for(let _=0;_<m.length;_++)if(m[_]){const E=_*4;v.data[E]=0,v.data[E+1]=214,v.data[E+2]=200,v.data[E+3]=255}M.putImageData(v,0,0),i.globalAlpha=Math.max(.35,a),i.drawImage(f,0,0),i.restore();return}if(i.globalAlpha=a,o==="cast"&&r.erase){i.drawImage(r.erase,0,0);const m=document.createElement("canvas");m.width=l,m.height=h;const f=m.getContext("2d");let M=n.asIs(s,e,!!r.side);const v=!!r.enamel&&M.width===l&&M.height===h;if(v&&(M=q_(M,n.shapeMap(s,e),r.enamel,r.deep??[60,30,30],n.lowerIds,Math.max(.5,l/1500),!!r.side,r.gum,!!r.bare)),f.drawImage(M,0,0,l,h),f.globalCompositeOperation="destination-in",f.drawImage(r.lips,0,0),f.globalCompositeOperation="source-atop",r.shade&&f.drawImage(r.shade,0,0),r.light&&!v){const _=document.createElement("canvas");_.width=l,_.height=h;const E=_.getContext("2d");E.drawImage(m,0,0),E.globalCompositeOperation="multiply",E.fillStyle=\`rgb(\${r.light.map(w=>Math.round(w*255)).join(",")})\`,E.fillRect(0,0,l,h),E.globalCompositeOperation="destination-in",E.drawImage(m,0,0),f.globalCompositeOperation="copy",f.drawImage(_,0,0)}i.drawImage(m,0,0),i.restore();return}if(n.cutUp){const m=o==="cast",f=n.backOn(e,m),M=f.getContext("2d");M.globalCompositeOperation="destination-in",M.drawImage(r.lips,0,0),i.drawImage(f,0,0);const v=document.createElement("canvas");v.width=l,v.height=h;const _=v.getContext("2d"),E=m?n.plainAll(s,e):n.plain(s,e),w=Math.max(2,l/110);for(let A=0;A<12;A++){const P=A*Math.PI/6,b=A%2?w:w/2;_.drawImage(E,Math.cos(P)*b,Math.sin(P)*b,l,h)}if(_.globalCompositeOperation="destination-in",_.drawImage(f,0,0),i.drawImage(v,0,0),_.globalCompositeOperation="source-over",_.clearRect(0,0,l,h),_.drawImage(E,0,0,l,h),_.globalCompositeOperation="destination-in",_.drawImage(r.clip,0,0),i.drawImage(v,0,0),m){i.restore();return}_.globalCompositeOperation="source-over",_.clearRect(0,0,l,h),n.drawPieces(_,s,e),_.globalCompositeOperation="destination-in",_.drawImage(r.lips,0,0),i.drawImage(v,0,0),i.restore();return}i.drawImage(r.dark,0,0);const d=Math.max(1,Math.min(2,2600/Math.max(l,h))),u={...e,k:e.k*d,w:Math.round(l*d),h:Math.round(h*d)},p=n.picture(s,u),g=document.createElement("canvas");g.width=l,g.height=h;const x=g.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(p,0,0,l,h),x.globalCompositeOperation="destination-in",x.drawImage(r.clip,0,0),i.drawImage(g,0,0),i.restore()}function j_(i,t,e,n,s,r){var m;(!r.target||r.target.width!==n||r.target.height!==s)&&((m=r.target)==null||m.dispose(),r.target=new Wn(n,s,{type:Ki,samples:4,colorSpace:Pi}));const c=i.getClearColor(new re),a=i.getClearAlpha();i.setRenderTarget(r.target),i.setClearColor(0,0),i.clear(),i.render(t,e);const o=new Uint16Array(n*s*4);i.readRenderTargetPixels(r.target,0,0,n,s,o),i.setRenderTarget(null),i.setClearColor(c,a);const l=document.createElement("canvas");l.width=n,l.height=s;const h=l.getContext("2d"),d=h.createImageData(n,s),u=i.toneMappingExposure/.6,p=f=>(f*(f+.0245786)-90537e-9)/(f*(.983729*f+.432951)+.238081),g=f=>(f=f<0?0:f>1?1:f,255*(f<=.0031308?f*12.92:1.055*f**(1/2.4)-.055)),x=Ld.fromHalfFloat;for(let f=0;f<s;f++)for(let M=0;M<n;M++){const v=((s-1-f)*n+M)*4,_=(f*n+M)*4,E=x(o[v+3]);if(E<=.003)continue;const w=u/E,A=x(o[v])*w,P=x(o[v+1])*w,b=x(o[v+2])*w,y=p(.59719*A+.35458*P+.04823*b),L=p(.076*A+.90834*P+.01566*b),U=p(.0284*A+.13383*P+.83777*b);d.data[_]=g(1.60475*y-.53108*L-.07367*U),d.data[_+1]=g(-.10208*y+1.10813*L-.00605*U),d.data[_+2]=g(-.00327*y-.07276*L+1.07602*U),d.data[_+3]=Math.min(255,E*255)}return h.putImageData(d,0,0),l}const Z_=7238262,K_=\`
:root {
  --bg: #eef1f5; --panel: #ffffff; --line: #dfe5ec; --line-strong: #c6d0dc;
  --text: #121c2b; --muted: #64748b; --accent: #0d7d8a; --accent-soft: #e4f2f4;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; color: var(--text);
}
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; background: var(--bg); overflow: hidden; }
#app { position: fixed; inset: 0; display: grid; grid-template-rows: auto 1fr; }

/* The tools, as a row of icon-over-label switches. */
#tools { display: flex; gap: 2px; overflow-x: auto; padding: 6px 10px; background: var(--panel); border-bottom: 1px solid var(--line); scrollbar-width: thin; }
#tools button {
  flex: 0 0 auto; display: grid; justify-items: center; gap: 2px; min-width: 56px;
  font: inherit; font-size: 10px; letter-spacing: 0.02em; color: var(--muted);
  background: none; border: 0; border-radius: 8px; padding: 5px 6px; cursor: pointer;
}
#tools button i { font-style: normal; font-size: 15px; line-height: 16px; }
#tools button:hover { background: #f1f5f9; }
#tools button.on { color: var(--accent); background: var(--accent-soft); }

#stage3d { position: relative; min-height: 0; }
#stage3d canvas { display: block; width: 100%; height: 100%; touch-action: none; }
#overlay { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
/* The canvas is the first child of the stage, so everything drawn over it
   must let a drag through, or the model cannot be turned with the mouse. */
#leaders { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
#leaders line { stroke: #94a3b8; stroke-width: 1; }

/* Who this is for, over the model, as the clinic's own planner prints it. */
/* Over the grey stage, not over the page: these go light. */
/* Clear of the mark above it, which is 64px tall from 12px down. */
#who { position: absolute; top: 88px; left: 14px; font-size: 11px; line-height: 1.5; color: rgba(255, 255, 255, 0.78); pointer-events: none; }
/* The key to the contact marks hangs under the name, however many lines the name takes. */
#who #contact-key { position: static; margin-top: 6px; }
#who #occ { position: static; margin-top: 8px; }
/* The photographs too: under the name, where they were over it; clear of the view buttons at the right. */
#who #photos { position: static; margin-top: 8px; pointer-events: auto; max-width: calc(100vw - 150px); box-sizing: border-box; }
#who > b { display: block; font-size: 13px; color: #fff; }
#brand { position: absolute; top: 12px; left: 14px; pointer-events: none; }
/* The clinic's mark, in its orange. The SVG draws in currentColor. */
#brand svg { height: 64px; width: auto; color: #f97316; display: block; opacity: 1; }

/* The occlusion map's key: what each colour is, and the closest the arches come at this aligner. */
#occ { position: absolute; left: 14px; top: 176px; background: rgba(255, 255, 255, 0.94); border-radius: 10px; padding: 8px 10px; font-size: 11px; line-height: 1.5; color: #1f2937; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18); max-width: 170px; pointer-events: none; }
#occ b { display: block; margin-bottom: 3px; }
#occ .row { display: flex; align-items: center; gap: 6px; }
#occ .sw { width: 12px; height: 12px; border-radius: 3px; flex: none; }
#occ p { margin: 5px 0 0; color: #475569; }
#disclaimer { position: absolute; left: 14px; bottom: 10px; font-size: 10px; line-height: 1.4; color: rgba(255, 255, 255, 0.7); max-width: 190px; margin: 0; pointer-events: none; }

/*
 * A contact's number: one chip to a contact, upright, big enough to read on a
 * phone. Red with a plus is enamel to take off (IPR), blue with a minus is a
 * space. A reduction still to come is an outline with its aligner beside it;
 * at its aligner it is filled and ringed; after it, it is ticked off.
 */
.chip {
  position: absolute; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 4px;
  height: 22px; padding: 0 8px; border-radius: 11px; border: 1.5px solid #dc2626; background: #fff; color: #b91c1c;
  font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; line-height: 1;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28); pointer-events: auto; cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
  transition: background 0.18s, color 0.18s, border-color 0.18s;
}
.chip b { font-weight: 700; }
.chip i { font-style: normal; font-size: 9px; font-weight: 700; min-width: 14px; height: 14px; padding: 0 3px; border-radius: 7px; display: grid; place-items: center; background: #fee2e2; color: #b91c1c; box-sizing: border-box; }
.chip.due { background: #dc2626; color: #fff; box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.3), 0 1px 4px rgba(0, 0, 0, 0.28); }
.chip.due i { background: #fff; color: #b91c1c; }
.chip.done { background: #0f766e; border-color: #0f766e; color: #fff; }
.chip.done i { background: rgba(255, 255, 255, 0.25); color: #fff; }
.chip.gap { border-color: #2563eb; color: #1d4ed8; background: #eff6ff; }
.chip.gap i { display: none; }
.chip.picked { outline: 2px solid #fbbf24; outline-offset: 2px; }
#leaders line.c-ipr { stroke: #f87171; } #leaders line.c-gap { stroke: #60a5fa; }
#leaders circle { stroke: #fff; stroke-width: 1.5; }
#leaders circle.c-ipr { fill: #dc2626; } #leaders circle.c-gap { fill: #2563eb; } #leaders circle.c-done { fill: #0f766e; }
/* What the two colours are, and how much enamel in all on the arches in view. */
#contact-key { position: absolute; left: 14px; top: 122px; font-size: 11px; line-height: 1.6; color: rgba(255, 255, 255, 0.92); pointer-events: none; }
#contact-key[hidden] { display: none; }
#contact-key span { display: inline-grid; place-items: center; width: 15px; height: 15px; border-radius: 8px; font-weight: 700; font-size: 11px; margin-right: 4px; vertical-align: -2px; }
#contact-key span.ipr { background: #fff; color: #b91c1c; border: 1.5px solid #dc2626; box-sizing: border-box; }
#contact-key span.gap { background: #eff6ff; color: #1d4ed8; border: 1.5px solid #2563eb; box-sizing: border-box; margin-left: 10px; }
#contact-key div { color: rgba(255, 255, 255, 0.72); }
.num { position: absolute; transform: translate(-50%, -50%); font-size: 10px; font-weight: 600; color: var(--muted); background: rgba(255, 255, 255, 0.82); border-radius: 4px; padding: 0 3px; }

#views { position: absolute; top: 12px; right: 14px; display: grid; gap: 4px; justify-items: stretch; }
.pad { display: flex; flex-direction: column; gap: 4px; }
button.plain {
  font: inherit; font-size: 12px; color: var(--text); background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--line-strong); border-radius: 7px; padding: 5px 10px; cursor: pointer;
}
button.plain:hover { background: #fff; }
button.plain.on { background: var(--accent); border-color: var(--accent); color: #fff; }
button.plain.off { opacity: 0.45; }

/* Playback, with the aligners it passes marked on the track. */
#bar {
  position: absolute; left: 50%; transform: translateX(-50%);
  bottom: calc(14px + env(safe-area-inset-bottom)); width: min(680px, calc(100% - 28px));
  background: rgba(255, 255, 255, 0.94); border: 1px solid var(--line); border-radius: 14px;
  padding: 10px 16px 8px; display: grid; grid-template-columns: auto 1fr auto; gap: 14px; align-items: center;
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); box-shadow: 0 8px 26px rgba(18, 28, 43, 0.14);
}
#play { width: 40px; height: 40px; border-radius: 50%; background: var(--accent); border: 0; color: #fff; font-size: 14px; padding: 0; cursor: pointer; }
#track { position: relative; padding-top: 14px; }
#ticks { position: absolute; left: 0; right: 0; top: 0; height: 12px; }
#ticks i { position: absolute; top: 2px; width: 2px; height: 8px; background: var(--line-strong); border-radius: 1px; }
#ticks i.mark { background: var(--accent); height: 11px; top: 0; }
#slider { width: 100%; accent-color: var(--accent); }
#label { font-weight: 600; font-size: 12px; white-space: nowrap; font-variant-numeric: tabular-nums; }
#note { grid-column: 1 / -1; color: var(--muted); font-size: 11px; display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: center; }
#ba button { padding: 2px 9px; font-size: 11px; }
#views .pad > small { font-size: 10px; color: rgba(255, 255, 255, 0.78); text-align: center; margin-top: 4px; }

/* The reading panels stack at the side, so two open at once do not cover each other. */
#sheets {
  position: absolute; right: 14px; top: 110px; bottom: 96px; width: min(560px, calc(100% - 28px));
  display: flex; flex-direction: column; gap: 10px; align-items: stretch; justify-content: flex-end;
  pointer-events: none;
}
.sheet {
  pointer-events: auto; min-height: 0; overflow: auto;
  background: var(--panel); border: 1px solid var(--line); border-radius: 12px;
  padding: 12px 14px; box-shadow: 0 8px 26px rgba(18, 28, 43, 0.14); font-size: 12px;
}
.sheet[hidden] { display: none; }
.sheet h2 { font-size: 13px; margin: 0 0 8px; }
table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th, td { padding: 2px 5px; text-align: right; white-space: nowrap; border-bottom: 1px solid var(--line); }
th:first-child, td:first-child { text-align: left; position: sticky; left: 0; background: var(--panel); }
thead th { color: var(--muted); font-weight: 600; font-size: 10px; }
.arch-pick { display: flex; gap: 4px; margin-bottom: 8px; }
.step { margin: 0 0 10px; }
.step b { color: var(--accent); }
.step ul { margin: 3px 0 0; padding-left: 18px; }
.note-card { border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px; margin: 0 0 10px; }
.doctor-notes { white-space: pre-wrap; margin: 6px 0 0; line-height: 1.45; }
.note-card:last-child { margin-bottom: 0; }
.note-head { display: flex; align-items: center; gap: 7px; margin: 0 0 9px; font-size: 13px; }
.note-head .muted { margin-left: auto; font-size: 11px; }
.note-head .dot { width: 10px; height: 10px; border-radius: 3px; flex: none; }
.dot.att { background: #f2c230; } .dot.ipr { background: #d92d20; border-radius: 50%; } .dot.aux { background: var(--accent); border-radius: 50%; }
.small { font-size: 11px; margin: 8px 0 0; }
.chart { display: flex; flex-direction: column; gap: 6px; }
.chart-row { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)) 4px repeat(8, minmax(0, 1fr)); gap: 3px; }
.tooth { position: relative; height: 38px; border: 1px solid var(--line-strong); border-radius: 9px 9px 7px 7px; background: #fff; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 3px; }
.chart-row + .chart-row .tooth { border-radius: 7px 7px 9px 9px; align-items: flex-start; padding: 3px 0 0; }
.tooth.none { border-style: dashed; border-color: var(--line); background: transparent; }
.tooth b { font-size: 9.5px; font-weight: 600; color: var(--muted); }
.tooth.on { border-color: #d9a400; background: #fffaea; }
.tooth.on b { color: var(--text); }
.tooth i { position: absolute; left: 50%; top: 7px; width: 11px; height: 11px; margin-left: -5.5px; border-radius: 2.5px; background: #f2c230; box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.14); }
.chart-row + .chart-row .tooth i { top: auto; bottom: 7px; }
.tooth em { position: absolute; right: -3px; top: -5px; min-width: 14px; height: 14px; border-radius: 7px; background: var(--accent); color: #fff; font: 600 9px/14px inherit; font-style: normal; text-align: center; padding: 0 3px; }
.ipr-line { display: flex; align-items: flex-start; gap: 10px; padding: 6px 0; border-top: 1px solid var(--line); }
.note-head + .ipr-line { border-top: 0; padding-top: 0; }
button.al { flex: none; min-width: 78px; font: inherit; font-size: 11.5px; font-weight: 600; color: var(--accent); background: var(--accent-soft); border: 0; border-radius: 999px; padding: 4px 10px; cursor: pointer; }
button.al:hover { background: var(--accent); color: #fff; }
.ipr-chips { display: flex; flex-wrap: wrap; gap: 5px; }
.ipr-chip { display: inline-flex; align-items: center; gap: 6px; border: 1px solid #f3c5c0; background: #fff5f4; color: #b42318; border-radius: 999px; padding: 3px 9px; font-size: 11.5px; font-variant-numeric: tabular-nums; }
.ipr-chip b { color: var(--text); font-weight: 600; }
.aux-lines { display: flex; flex-direction: column; gap: 2px; padding-top: 3px; }
@media (max-width: 760px) { .tooth { height: 32px; } .tooth b { font-size: 8px; } .chart-row { gap: 2px; } }
.sheet h3 { font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin: 10px 0 4px; }
.sheet h3:first-child { margin-top: 0; }
table.findings { width: 100%; border-collapse: collapse; }
table.findings td { padding: 3px 4px; border-bottom: 1px solid var(--line); text-align: left; white-space: normal; }
table.findings td.v { text-align: right; font-weight: 600; white-space: nowrap; }
table.findings td.muted { color: var(--muted); font-size: 11px; }
table.findings tr.ok td.v { color: #1a7f3c; }
table.findings tr.mild td.v { color: #9a5b00; }
table.findings tr.marked td.v { color: #c62828; }
table.findings th { font-size: 11px; color: var(--muted); font-weight: 600; text-align: right; padding: 2px 4px; }
table.findings th:first-child { text-align: left; }
table.findings td.v.ok { color: #1a7f3c; }
table.findings td.v.mild { color: #9a5b00; }
table.findings td.v.marked { color: #c62828; }
:is(#tooth-card, #contact-card) { position: absolute; left: 14px; bottom: 14px; z-index: 6; min-width: 210px; max-width: 280px; background: var(--panel); color: var(--text); border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px 8px; box-shadow: 0 6px 24px rgba(0,0,0,0.25); font-size: 13px; }
:is(#tooth-card, #contact-card)[hidden] { display: none; }
:is(#tooth-card, #contact-card) h4 { margin: 0 0 6px; font-size: 14px; display: flex; justify-content: space-between; align-items: center; }
:is(#tooth-card, #contact-card) h4 button { background: none; border: 0; color: inherit; font-size: 15px; cursor: pointer; padding: 0 2px; }
:is(#tooth-card, #contact-card) table { width: 100%; border-collapse: collapse; }
:is(#tooth-card, #contact-card) td { padding: 3px 0; border-bottom: 1px solid var(--line); text-transform: capitalize; }
:is(#tooth-card, #contact-card) td.v { text-align: right; font-weight: 600; white-space: nowrap; text-transform: none; }
#contact-card td { text-transform: none; }
#contact-card button.plain { margin-top: 8px; width: 100%; }
:is(#tooth-card, #contact-card) .muted { color: var(--muted); font-size: 11px; margin-top: 6px; }
/*
 * The study cast analysis: each part a card, each measurement a row with its
 * value in a pill coloured by how far it stands from the norm. A row that can
 * be drawn on the model is a button; the one on show is told at the top of
 * the model, with a way back.
 */
.sc-top { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; }
.sc-top h2 { margin: 0; font-size: 14px; }
.sc-top .when { margin-left: auto; font-size: 10px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--accent); background: var(--accent-soft); border-radius: 20px; padding: 3px 9px; }
.sc-sum { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0 0 12px; }
.sc-sum div { border-radius: 12px; padding: 9px 10px; display: flex; align-items: baseline; gap: 6px; font-size: 11px; font-weight: 600; }
.sc-sum b { font-size: 20px; line-height: 1; font-variant-numeric: tabular-nums; }
.sc-sum .ok { background: #e7f6ef; color: #146c43; } .sc-sum .mild { background: #fff4d6; color: #8a5300; } .sc-sum .marked { background: #fde8e6; color: #b42318; }
.sc-card { border: 1px solid var(--line); border-radius: 14px; margin: 0 0 10px; overflow: hidden; background: #fff; }
.sc-card:last-child { margin-bottom: 0; }
.sc-head { display: flex; align-items: center; gap: 8px; padding: 10px 12px 2px; }
.sc-head b { font-size: 13px; }
.sc-head button { margin-left: auto; font: inherit; font-size: 11px; font-weight: 600; color: var(--accent); background: var(--accent-soft); border: 0; border-radius: 20px; padding: 4px 10px; cursor: pointer; }
.sc-head button.on { background: var(--accent); color: #fff; }
.sc-method { margin: 0; padding: 0 12px 8px; color: var(--muted); font-size: 11px; line-height: 1.4; }
.sc-row { display: grid; grid-template-columns: 1fr auto 18px; align-items: center; gap: 4px 10px; width: 100%; text-align: left; font: inherit; font-size: 12px; color: var(--text); background: none; border: 0; border-top: 1px solid var(--line); padding: 8px 12px; }
button.sc-row { cursor: pointer; }
button.sc-row:hover { background: #f6f9fb; }
.sc-row.on { background: var(--accent-soft); box-shadow: inset 3px 0 0 var(--accent); }
.sc-row .l { font-weight: 500; }
.sc-row .e { grid-column: 1 / -1; color: var(--muted); font-size: 11px; line-height: 1.35; }
.sc-row .v { justify-self: end; font-weight: 700; font-variant-numeric: tabular-nums; border-radius: 20px; padding: 3px 10px; background: #eef2f6; color: #334155; white-space: nowrap; }
.sc-row .v.long { white-space: normal; text-align: right; border-radius: 10px; font-size: 11px; }
.sc-row .v.ok { background: #e7f6ef; color: #146c43; } .sc-row .v.mild { background: #fff4d6; color: #8a5300; } .sc-row .v.marked { background: #fde8e6; color: #b42318; }
.sc-row .eye { width: 18px; height: 18px; color: #94a3b8; }
.sc-row.on .eye, button.sc-row:hover .eye { color: var(--accent); }
#sc-now { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); z-index: 5; max-width: calc(100% - 28px); display: flex; align-items: center; gap: 10px; background: rgba(255, 255, 255, 0.96); border: 1px solid var(--line); border-radius: 14px; padding: 8px 8px 8px 14px; box-shadow: 0 8px 26px rgba(18, 28, 43, 0.22); font-size: 12px; }
#sc-now[hidden] { display: none; }
#sc-now .t { min-width: 0; }
#sc-now .t b { display: block; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#sc-now .t span { color: var(--muted); font-size: 11px; }
#sc-now .v { font-weight: 700; border-radius: 20px; padding: 3px 10px; background: #eef2f6; white-space: nowrap; }
#sc-now .v.ok { background: #e7f6ef; color: #146c43; } #sc-now .v.mild { background: #fff4d6; color: #8a5300; } #sc-now .v.marked { background: #fde8e6; color: #b42318; }
#sc-now button { font: inherit; font-size: 11px; font-weight: 600; border: 0; border-radius: 10px; padding: 7px 10px; cursor: pointer; background: var(--accent); color: #fff; white-space: nowrap; }
#sc-now button.x { background: #eef2f6; color: #334155; }
@media (max-width: 760px) { #sc-now { top: auto; bottom: 118px; width: calc(100% - 24px); background: #fff; } #sc-now .t { flex: 1; } #sc-now .t b { white-space: normal; } }
/*
 * The analysis: one sheet for the cast and the face. Tabs by part of the
 * mouth, one table a tab with the start and the last aligner side by side,
 * and the norm; a switch says which of the two is drawn on the model.
 */
.sc-top .seg { margin-left: auto; }
.seg { display: inline-flex; background: #eef2f6; border-radius: 9px; padding: 2px; gap: 2px; }
.seg[hidden] { display: none; }
.seg button { font: inherit; font-size: 11px; font-weight: 600; color: #475569; background: none; border: 0; border-radius: 7px; padding: 4px 10px; cursor: pointer; }
.seg button.on { background: #fff; color: var(--accent); box-shadow: 0 1px 3px rgba(18, 28, 43, 0.16); }
.an-tabs { display: flex; gap: 4px; margin: 0 0 10px; flex-wrap: wrap; }
.an-tabs button { font: inherit; font-size: 12px; font-weight: 600; color: #475569; background: none; border: 1px solid var(--line); border-radius: 20px; padding: 4px 12px; cursor: pointer; }
.an-tabs button.on { background: var(--accent); border-color: var(--accent); color: #fff; }
table.an { width: 100%; border-collapse: collapse; font-size: 12px; }
table.an th { font-size: 10px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; padding: 0 6px 6px; text-align: center; border-bottom: 1px solid var(--line-strong); background: var(--panel); position: static; }
table.an th:first-child { text-align: left; padding-left: 0; }
table.an th.drawn { color: var(--accent); }
table.an th.drawn::after { content: ' ●'; font-size: 8px; vertical-align: 2px; }
table.an td { padding: 6px; border-bottom: 1px solid var(--line); text-align: center; white-space: nowrap; position: static; background: none; }
table.an td.l { text-align: left; white-space: normal; padding-left: 0; line-height: 1.3; }
table.an td.n { color: var(--muted); font-size: 11px; }
table.an td.v span { display: inline-block; min-width: 44px; font-weight: 700; border-radius: 20px; padding: 2px 8px; background: #eef2f6; color: #334155; }
table.an td.v.ok span { background: #e7f6ef; color: #146c43; } table.an td.v.mild span { background: #fff4d6; color: #8a5300; } table.an td.v.marked span { background: #fde8e6; color: #b42318; }
table.an td.v.dim span { background: none; color: #94a3b8; font-weight: 500; }
table.an tr.can { cursor: pointer; }
table.an tr.can:hover td { background: #f6f9fb; }
table.an tr.can td.l::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 6px; border-radius: 50%; background: #9bd3d9; vertical-align: 1px; }
table.an tr.on td { background: var(--accent-soft); }
table.an tr.on td.l { box-shadow: inset 3px 0 0 var(--accent); padding-left: 8px; }
table.an tr.sub td { text-align: left; font-size: 10px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; padding: 12px 0 4px; border-bottom: 1px solid var(--line-strong); }
table.an tr.lseg td.l { padding-left: 14px; color: #475569; }
table.an tr.more td { text-align: left; white-space: normal; color: var(--muted); font-size: 11px; line-height: 1.4; background: var(--accent-soft); padding: 2px 8px 8px; }
table.an button.link { font: inherit; font-size: 11px; color: var(--accent); background: none; border: 0; padding: 0 0 0 6px; cursor: pointer; text-decoration: underline; }
.an-all { font: inherit; font-size: 11px; font-weight: 600; color: var(--accent); background: var(--accent-soft); border: 0; border-radius: 20px; padding: 3px 10px; cursor: pointer; text-transform: none; letter-spacing: 0; }
.an-all.on { background: var(--accent); color: #fff; }
.an-note { color: var(--muted); font-size: 11px; line-height: 1.45; margin: 10px 0 0; }
.an-more { margin: 8px 0 0; color: var(--muted); font-size: 11px; }
.an-more summary { cursor: pointer; font-weight: 600; color: #475569; }
.an-more p { margin: 6px 0 0; line-height: 1.45; }
.face-card { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; margin: 0 0 12px; }
.face-card img { display: block; width: 100%; max-height: 300px; object-fit: contain; background: #0f151c; cursor: zoom-in; }
.face-card img.big { position: fixed; inset: 4vh 4vw; width: 92vw; height: 92vh; max-height: none; z-index: 9; cursor: zoom-out; border-radius: 12px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5); }
.face-card .fh { display: flex; align-items: baseline; gap: 8px; padding: 8px 12px 0; }
.face-card .fh b { font-size: 13px; }
.face-card .fh span { color: var(--muted); font-size: 11px; text-transform: capitalize; }
.face-card table.an { margin: 4px 0 0; table-layout: fixed; }
.face-card table.an th:nth-child(1) { width: 50%; } .face-card table.an th:nth-child(2) { width: 26%; }
.face-card table.an td.l { padding-left: 12px; }
.face-card table.an td.n { white-space: normal; text-align: center; }
.face-card table.an td.l .n { display: block; margin-top: 2px; font-size: 11px; color: var(--muted); }
.face-card table.an td:last-child { padding-right: 12px; }
.face-card .an-note { padding: 0 12px 10px; }
/* The clinical photographs, along the top of the model. */
/* The planned teeth on the patient's own smile, over the model while it is open. */
#smile { position: absolute; inset: 0; z-index: 4; background: #0f141b; display: grid; place-items: center; padding: 62px 14px 128px; box-sizing: border-box; }
#smile[hidden] { display: none; }
#smile ~ #bar { z-index: 6; }
#smile canvas { display: block; border-radius: 12px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.45); }
#smile .sm-top { position: absolute; top: 14px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: center; max-width: calc(100% - 28px); }
#smile .sm-top .seg { background: rgba(255, 255, 255, 0.12); }
#smile .sm-top .seg button { color: rgba(255, 255, 255, 0.75); }
#smile .sm-top .seg button.on { background: #fff; color: #0f172a; }
#smile .sm-note { position: absolute; left: 50%; transform: translateX(-50%); width: max-content; max-width: calc(100% - 28px); bottom: 122px; text-align: center; font-size: 12px; color: #fff; background: rgba(0, 0, 0, 0.55); padding: 4px 12px; border-radius: 999px; margin: 0; }
#smile .sm-wait { color: rgba(255, 255, 255, 0.7); font-size: 12px; }
#photos { position: absolute; left: 14px; top: 64px; max-width: calc(100% - 28px); width: max-content; display: flex; gap: 8px; overflow-x: auto; padding: 8px; background: rgba(255, 255, 255, 0.96); border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12); z-index: 3; }
#photos[hidden] { display: none; }
/* A cross to put a panel away from where it is, without going back up to the row of tools. */
button.shut { font: inherit; font-size: 13px; line-height: 1; width: 26px; height: 26px; border-radius: 50%; border: 1px solid var(--line); background: #fff; color: #334155; cursor: pointer; padding: 0; display: grid; place-items: center; flex: 0 0 auto; }
button.shut:hover { background: #eef2f6; }
#photos > button.shut { position: sticky; right: 0; align-self: flex-start; order: 99; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18); }
.sheet { position: relative; }
.sheet > button.shut { position: absolute; top: 8px; right: 8px; z-index: 2; }
.sheet > h2, .sheet > .sc-top { padding-right: 32px; }
#big-x { position: fixed; top: calc(5vh + 8px); right: calc(5vw + 8px); z-index: 10; width: 36px; height: 36px; font-size: 16px; }
#big-x[hidden] { display: none; }
#photos .ph { position: relative; flex: 0 0 auto; display: flex; flex-direction: column; gap: 4px; align-items: stretch; }
#photos .ph-an { font: inherit; font-size: 11px; font-weight: 600; color: #fff; background: var(--accent, #0f7c86); border: 0; border-radius: 999px; padding: 3px 8px; cursor: pointer; white-space: nowrap; }
.face-card { transition: box-shadow 0.3s; }
.face-card.hl { box-shadow: 0 0 0 3px var(--accent, #0f7c86); }
#photos img { height: 86px; width: auto; border-radius: 8px; border: 1px solid var(--line); background: #fff; cursor: zoom-in; flex: 0 0 auto; }
#photos img.big { position: fixed; inset: 5vh 5vw; height: 90vh; width: 90vw; object-fit: contain; background: rgba(14, 21, 33, 0.92); z-index: 9; cursor: zoom-out; padding: 10px; }
#loading { position: absolute; inset: 0; display: grid; place-items: center; color: var(--muted); font-size: 13px; }
@media (max-width: 620px) {
  /* A smaller mark on a phone, so the name still clears it. */
  #brand svg { height: 46px; }
  #who { font-size: 10px; top: 68px; }
  /* Clear of the slider, which takes the foot of a phone's screen. */
  :is(#tooth-card, #contact-card) { bottom: 150px; left: 8px; }
  #contact-key { font-size: 10px; }
  #sheets { right: 8px; left: 8px; width: auto; bottom: 104px; top: 46%; }
  /* On a phone the row of tools is wider than the screen; it wraps rather than
     running off the edge, where the last tool was cut in half. */
  #tools { flex-wrap: wrap; justify-content: center; overflow-x: visible; row-gap: 2px; }
  #tools button { padding: 4px 8px; }
  /* Big enough for a thumb. */
  #views button.plain { min-height: 34px; }
  #ba button { min-height: 32px; padding: 4px 14px; font-size: 12px; }
  /* The note sits above the play bar rather than behind it. */
  #disclaimer { left: 8px; right: 8px; max-width: none; bottom: 126px; text-align: center; }
}
\`;async function J_(i){const t=atob(i.trim()),e=new Uint8Array(t.length);for(let s=0;s<t.length;s++)e[s]=t.charCodeAt(s);const n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(n).arrayBuffer()}async function Q_(){var me,Yt,wn,ge,fn,li,Qe,Ei,we,xn,wi,an,Bn,zn,mr,gu,_u,xu,vu,yu,Mu,bu;const i=JSON.parse(document.getElementById("case-meta").textContent),t=document.getElementById("case-data").textContent,e=document.createElement("style");e.textContent=K_,document.head.appendChild(e);const n=((me=document.getElementById("brand-logo"))==null?void 0:me.innerHTML)??"",s=i.patient;document.body.innerHTML=\`
    <div id="app">
      <div id="tools"></div>
      <div id="stage3d">
        <div id="loading">Loading your treatment…</div>
        <svg id="leaders"></svg>
        <div id="overlay"></div>
        <div id="who"><b></b><div id="who-id"></div><div id="who-dr"></div><div id="photos" hidden></div><div id="contact-key" hidden></div><div id="occ" hidden><b>Occlusion map (mm)</b><div id="occ-ramp"></div><p id="occ-note"></p></div></div>
        <div id="brand">\${n}</div>
        <div id="views"></div>
        <p id="disclaimer"></p>
        <div id="sc-now" hidden></div>
        <div id="sheets">
          <section class="sheet" id="sheet-table" hidden>
            <h2>Tooth movement</h2>
            <div class="arch-pick"></div>
            <div id="table-host"></div>
          </section>
          <section class="sheet" id="sheet-measure" hidden>
            <h2>Arch analysis</h2>
            <div id="measure-host"></div>
          </section>
          <section class="sheet" id="sheet-study" hidden>
            <div class="sc-top"><h2>Analysis</h2><div class="seg" id="sc-when" title="Which teeth the model shows the measurements on"></div></div>
            <div id="study-host"></div>
          </section>
          <section class="sheet" id="sheet-notes" hidden>
            <h2>Treatment instructions</h2>
            <div id="notes-host"></div>
          </section>
        </div>
        <div id="smile" hidden><div class="sm-top"><div class="seg" id="sm-pick"></div></div><canvas id="sm-canvas"></canvas><p class="sm-note">Before is your smile today; After is your smile at the end of treatment. An illustration of the plan, not an exact prediction.</p></div>
        <div id="bar">
          <button id="play" aria-label="Play">▶</button>
          <div id="track">
            <div id="ticks"></div>
            <input id="slider" type="range" min="0" max="\${i.stages}" step="0.01" value="0" aria-label="Aligner" />
          </div>
          <span id="label"></span>
          <div id="note"><span id="ba"><button class="plain" data-ba="0">Before</button> <button class="plain" data-ba="1">After</button></span><span id="clinic"></span></div>
        </div>
      </div>
    </div>\`;const r=document.getElementById("who");s!=null&&s.name&&(r.querySelector("b").textContent=s.name),document.getElementById("who-id").textContent=s!=null&&s.id?\`ID: \${s.id}\`:"",document.getElementById("who-dr").textContent=s!=null&&s.doctor?\`Doctor: \${s.doctor}\`:"",r.hidden=!(s!=null&&s.name)&&!(s!=null&&s.id)&&!(s!=null&&s.doctor),document.getElementById("disclaimer").textContent=i.footnote??"Simulation of the planned movement; actual results may vary.",document.getElementById("clinic").textContent=(s==null?void 0:s.clinic)??"",document.title=i.title;const c=await J_(t);document.getElementById("loading").remove();const a=document.getElementById("stage3d"),o=new yh({antialias:!0});o.setPixelRatio(Math.min(window.devicePixelRatio,2)),o.toneMapping=$o,o.toneMappingExposure=1,a.prepend(o.domElement);const l=new Kr;l.background=new re(Z_);const h=new hn(35,1,.5,5e3),d=new oc(o);l.environment=d.fromScene(new y0,.04).texture,d.dispose(),l.add(new Dh(16777215,4864827,.28));const u=new Fh(16777215,.8);u.position.set(.3,.5,1),h.add(u),l.add(h);const p=new a0(h,o.domElement);p.enableDamping=!0,p.screenSpacePanning=!0;const g=new vn().setFromAxisAngle(new D(1,0,0),Math.PI/2),x=new co({color:15260867,roughness:.22,metalness:0,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.85,side:He}),m=new co({color:11814221,roughness:.45,metalness:0,clearcoat:.3,clearcoatRoughness:.45,sheen:.18,sheenColor:new re(14122886),envMapIntensity:.45,side:He}),f=new co({color:14721286,roughness:.3,clearcoat:.4,envMapIntensity:.8}),M=new co({color:2060152,roughness:.4,metalness:0,clearcoat:.4}),v=(I,F)=>{const q=new ln;return q.setAttribute("position",new Ve(new Float32Array(jn(c,i.buffers[I])),3)),q.setIndex(new Ve(new Uint32Array(jn(c,i.buffers[F])),1)),q.computeVertexNormals(),q},_=i.jaws.map(I=>{var it;const F=new ki;l.add(F);const q=I.teeth.map(lt=>{const ht=new Ie,ut=new de(v(lt.pos,lt.idx),x);ht.add(ut),F.add(ht);const at=lt.attachments.map(Bt=>{const _t=new de(v(Bt.pos,Bt.idx),f);return ut.add(_t),{mesh:_t,fromStage:Bt.fromStage}}),mt=jn(c,i.buffers[lt.poses]),zt=new he().compose(new D(mt[0],mt[1],mt[2]),new vn(mt[3],mt[4],mt[5],mt[6]),new D(1,1,1)),se=lt.scales!==void 0?jn(c,i.buffers[lt.scales]):void 0;ut.geometry.boundingSphere||ut.geometry.computeBoundingSphere();const Z=ut.geometry.boundingSphere.center.clone();return{fdi:lt.fdi,centre:Z,pivot:ht,poses:mt,restInv:zt.invert(),attachments:at,scales:se}}),Y={arch:I.arch,occlusal:new D(...I.occlusal),group:F,teeth:q};if((it=I.numbers)!=null&&it.length&&(Y.numbers=I.numbers.map(lt=>{const ht=new de(v(lt.pos,lt.idx),M);return ht.visible=!1,q[lt.tooth].pivot.children[0].add(ht),{mesh:ht,stage:lt.stage}})),I.group!==void 0&&(Y.groupPoses=jn(c,i.buffers[I.group])),I.gum){Y.gum=new de(v(I.gum.pos,I.gum.idx),m),F.add(Y.gum),Y.rest=Y.gum.geometry.getAttribute("position").array.slice();const lt=I.gum.morph;lt&&(Y.morph={idx:jn(c,i.buffers[lt.idx]),t1:jn(c,i.buffers[lt.t1]),w1:jn(c,i.buffers[lt.w1]),t2:jn(c,i.buffers[lt.t2]),w2:jn(c,i.buffers[lt.w2])})}return Y}),E=new vn,w=new vn,A=new D,P=new D,b=new he;function y(I){var lt;const F=Math.min(i.stages,Math.floor(I)),q=Math.min(i.stages,F+1),Y=I-F;for(const ht of _){if(ht.groupPoses){const Z=F*7,Bt=q*7,_t=ht.groupPoses;A.set(_t[Z],_t[Z+1],_t[Z+2]),P.set(_t[Bt],_t[Bt+1],_t[Bt+2]),E.set(_t[Z+3],_t[Z+4],_t[Z+5],_t[Z+6]),w.set(_t[Bt+3],_t[Bt+4],_t[Bt+5],_t[Bt+6]),ht.group.position.lerpVectors(A,P,Y),ht.group.quaternion.slerpQuaternions(E,w,Y)}const ut=[];if(ht.numbers)for(const Z of ht.numbers)Z.mesh.visible=ct.cast&&Z.stage===F;for(const Z of ht.teeth){const Bt=F*7,_t=q*7,gt=Z.poses;A.set(gt[Bt],gt[Bt+1],gt[Bt+2]),P.set(gt[_t],gt[_t+1],gt[_t+2]),E.set(gt[Bt+3],gt[Bt+4],gt[Bt+5],gt[Bt+6]),w.set(gt[_t+3],gt[_t+4],gt[_t+5],gt[_t+6]),Z.pivot.position.lerpVectors(A,P,Y),Z.pivot.quaternion.slerpQuaternions(E,w,Y),Z.pivot.updateMatrix();for(const Vt of Z.attachments)Vt.mesh.userData.worn=F>=Vt.fromStage,Vt.mesh.visible=ct.attach&&Vt.mesh.userData.worn;if(Z.scales){const Vt=Z.scales[F],jt=Z.scales[q];Z.pivot.visible=Vt>0&&(jt>0||Y<.5),Z.pivot.scale.set(jt>0&&Vt>0?Vt+(jt-Vt)*Y:Vt||jt,1,1),Z.pivot.updateMatrix()}ut.push(b.copy(Z.pivot.matrix).multiply(Z.restInv).elements.slice())}const at=ht.morph,mt=ht.rest,zt=(lt=ht.gum)==null?void 0:lt.geometry;if(!at||!mt||!zt)continue;const se=zt.getAttribute("position").array;for(let Z=0;Z<at.idx.length;Z++){const Bt=at.idx[Z]*3,_t=mt[Bt],gt=mt[Bt+1],Vt=mt[Bt+2],jt=ut[at.t1[Z]],Ht=ut[at.t2[Z]],qe=at.w1[Z],Ye=at.w2[Z],De=1-qe-Ye;se[Bt]=De*_t+qe*(jt[0]*_t+jt[4]*gt+jt[8]*Vt+jt[12])+Ye*(Ht[0]*_t+Ht[4]*gt+Ht[8]*Vt+Ht[12]),se[Bt+1]=De*gt+qe*(jt[1]*_t+jt[5]*gt+jt[9]*Vt+jt[13])+Ye*(Ht[1]*_t+Ht[5]*gt+Ht[9]*Vt+Ht[13]),se[Bt+2]=De*Vt+qe*(jt[2]*_t+jt[6]*gt+jt[10]*Vt+jt[14])+Ye*(Ht[2]*_t+Ht[6]*gt+Ht[10]*Vt+Ht[14])}zt.getAttribute("position").needsUpdate=!0,zt.computeVertexNormals()}Et=I,ct.occ&&te();const it=i.stages;$c.textContent=I<=0?"Before treatment":I>=it?B(it):N(Math.ceil(I),it);for(const ht of document.querySelectorAll("[data-ba]"))ht.classList.toggle("on",ht.dataset.ba==="0"&&I<=0||ht.dataset.ba==="1"&&I>=it);ct.smile&&ve()}const L=i.jaws.map(I=>({arch:I.arch,total:I.aligners})).filter(I=>typeof I.total=="number"),U=L.length<2||L.every(I=>I.total===L[0].total),C={upper:"Upper",lower:"Lower"};function N(I,F){return U?\`Aligner \${I} of \${F}\`:L.map(q=>I>=q.total?\`\${C[q.arch]} done at \${q.total}\`:\`\${C[q.arch]} \${I} of \${q.total}\`).join(" · ")}function B(I){return U?\`After treatment · \${I} aligners\`:\`After treatment · \${L.map(F=>\`\${C[F.arch].toLowerCase()} \${F.total}\`).join(", ")}\`}const z=new D(...i.up),W=new D(...i.anterior);function V(I){for(const zt of _)zt.group.visible=I==="upper"||I==="lower"?zt.arch===I:!0;const F=new Fe;for(const zt of _)zt.group.visible&&F.expandByObject(zt.group);if(F.isEmpty())return;const q=F.getCenter(new D),Y=F.getSize(new D).length()/2,it=h.fov*Math.PI/180,lt=2*Math.atan(Math.tan(it/2)*h.aspect),ht=Y/Math.sin(Math.min(it,lt)/2)*.8,ut=new D().crossVectors(W,z).normalize();let at=W.clone(),mt=z.clone();I==="right"&&(at=ut.clone()),I==="left"&&(at=ut.clone().negate()),(I==="upper"||I==="lower")&&(at=_.find(zt=>zt.arch===I).occlusal.clone(),mt=W.clone()),h.up.copy(mt),h.position.copy(q).addScaledVector(at,ht),p.target.copy(q),h.near=ht/100,h.far=ht*20,h.updateProjectionMatrix();for(const zt of document.querySelectorAll("[data-view]"))zt.classList.toggle("on",zt.dataset.view===I)}const Q=[["front","Front"],["right","Right"],["left","Left"]];_.some(I=>I.arch==="upper")&&Q.push(["upper","Upper"]),_.some(I=>I.arch==="lower")&&Q.push(["lower","Lower"]);const st=document.getElementById("views"),yt=document.createElement("div");yt.className="pad";for(const[I,F]of Q){const q=document.createElement("button");q.dataset.view=I,q.className="plain",q.textContent=F,q.onclick=()=>V(I),yt.appendChild(q)}if(st.appendChild(yt),_.length>1){const I=document.createElement("div");I.className="pad",I.appendChild(Object.assign(document.createElement("small"),{textContent:"Show"}));for(const F of _){const q=document.createElement("button"),Y=F.arch==="upper"?"Upper":"Lower";q.className="plain";const it=()=>{q.textContent=\`\${F.group.visible?"✓":"✕"} \${Y}\`,q.classList.toggle("off",!F.group.visible),q.title=F.group.visible?\`The \${Y.toLowerCase()} arch is shown: click to hide it\`:\`The \${Y.toLowerCase()} arch is hidden: click to show it\`,q.setAttribute("aria-pressed",String(F.group.visible))};q.onclick=()=>{F.group.visible=!F.group.visible,it()},it(),I.appendChild(q)}st.appendChild(I)}let Et=0;const ct={ipr:!0,num:!1,attach:!0,cast:!0,super:!1,grid:!1,occ:!1,table:!1,notes:!1,measure:!1,study:!1,photos:!1,smile:!1},K=[["ipr","◇","IPR"],["num","①","Tooth no."],["attach","■","Attach"],["cast","⑦","Aligner no."],["super","◎","Super"],["grid","⊞","Grid"],["occ","◐","Occlusion"],["table","☷","Table"],["notes","☰","Notes"],["measure","⟷","Measure"],["study","⌖","Analysis"],["photos","▣","Photos"],["smile","☺","Smile preview"]],dt=_.some(I=>{var F;return!!((F=I.numbers)!=null&&F.length)}),Rt=document.getElementById("tools");for(const[I,F,q]of K){if(I==="ipr"&&!((Yt=i.ipr)!=null&&Yt.length)&&!((wn=i.gaps)!=null&&wn.length)||I==="table"&&!((ge=i.movements)!=null&&ge.length)||I==="notes"&&!((fn=i.instructions)!=null&&fn.length)&&!i.doctorNotes||I==="measure"&&(!((li=i.analyses)!=null&&li.length)||(Ei=(Qe=i.cast)==null?void 0:Qe.sections)!=null&&Ei.length)||I==="study"&&!((xn=(we=i.cast)==null?void 0:we.sections)!=null&&xn.length)&&!((wi=i.faces)!=null&&wi.length)||I==="photos"&&!((an=i.photos)!=null&&an.length)||I==="smile"&&!((Bn=i.smiles)!=null&&Bn.length)||I==="attach"&&!_.some(it=>it.teeth.some(lt=>lt.attachments.length))||I==="cast"&&!dt||I==="occ"&&!(_.some(it=>it.arch==="upper")&&_.some(it=>it.arch==="lower")))continue;const Y=document.createElement("button");Y.innerHTML="<i></i><span></span>",Y.querySelector("i").textContent=F,Y.querySelector("span").textContent=q,Y.classList.toggle("on",ct[I]),Y.dataset.tool=I,Y.onclick=()=>{ct[I]=!ct[I],Y.classList.toggle("on",ct[I]),bt()},Rt.appendChild(Y)}function vt(I,F){const q=Object.assign(document.createElement("button"),{className:"shut",textContent:"✕",title:F});return q.setAttribute("aria-label",F),q.onclick=Y=>{var lt;Y.stopPropagation(),ct[I]=!1,(lt=document.querySelector(\`[data-tool="\${I}"]\`))==null||lt.classList.remove("on");for(const ht of document.querySelectorAll("img.big"))ht.classList.remove("big");const it=document.getElementById("big-x");it&&(it.hidden=!0),bt()},q}const At=new xi({color:3900150,transparent:!0,opacity:.22,depthWrite:!1}),xt=[];for(const I of _)for(const F of I.teeth){const q=new de(F.pivot.children[0].geometry,At),Y=F.poses;q.position.set(Y[0],Y[1],Y[2]),q.quaternion.set(Y[3],Y[4],Y[5],Y[6]),q.visible=!1,I.group.add(q),xt.push(q)}const Pt=new ki;for(const[I,F,q]of[[120,13226974,.45],[24,8360872,.8]]){const Y=new s0(120,I,F,F),it=Y.material;it.transparent=!0,it.opacity=q,it.depthTest=!1,it.depthWrite=!1,Pt.add(Y)}Pt.renderOrder=20,Pt.visible=!1,l.add(Pt);const Dt=new D;function Gt(){Pt.visible&&(Pt.quaternion.copy(h.quaternion).multiply(g),Dt.subVectors(p.target,h.position).normalize(),Pt.position.copy(p.target).addScaledVector(Dt,-60))}const Xt=x.clone();Xt.vertexColors=!0,Xt.color.setHex(16777215),Xt.clearcoat=.15,Xt.envMapIntensity=.45;const O=document.getElementById("occ");document.getElementById("occ-ramp").innerHTML=uu.map(I=>\`<div class="row"><span class="sw" style="background:rgb(\${I.color.map(F=>Math.round(F*255)).join(",")})"></span>\${I.label}</div>\`).join("");let ae=0,Zt=0;function te(){clearTimeout(ae);const I=()=>{Zt=performance.now(),$()};if(performance.now()-Zt>320){I();return}ae=window.setTimeout(I,140)}function $(){O.hidden=!ct.occ;const I=at=>at.teeth.filter(mt=>mt.fdi>0&&mt.pivot.visible);if(!ct.occ){for(const at of _)for(const mt of at.teeth)mt.pivot.children[0].material=x;return}l.updateMatrixWorld(!0);const F=at=>({id:at.fdi,mesh:at.pivot.children[0]}),q=_.filter(at=>at.arch==="upper").flatMap(I),Y=_.filter(at=>at.arch==="lower").flatMap(I),it=x.color;let lt=1/0,ht=0;for(const[at,mt]of[[Y,q],[q,Y]]){const zt=mt.map(F);for(const se of at){const Z=se.pivot.children[0],Bt=P_(F(se),zt),_t=new Float32Array(Bt.length*3);for(let gt=0;gt<Bt.length;gt++){const Vt=D_(Bt[gt]);Number.isNaN(Bt[gt])||(lt=Math.min(lt,Bt[gt]),ht=Math.max(ht,-Bt[gt])),_t[gt*3]=Vt?Vt[0]:it.r,_t[gt*3+1]=Vt?Vt[1]:it.g,_t[gt*3+2]=Vt?Vt[2]:it.b}Z.geometry.setAttribute("color",new Ve(_t,3)),Z.material=Xt}}const ut=Et<=0?"Before treatment":Et>=i.stages?"After the last aligner":\`Aligner \${Math.ceil(Et)}\`;document.getElementById("occ-note").textContent=Number.isFinite(lt)?ht>.05?\`\${ut}: deepest overlap \${ht.toFixed(2)} mm.\`:\`\${ut}: closest \${Math.max(0,lt).toFixed(2)} mm.\`:\`\${ut}: the arches are more than 1.5 mm apart everywhere.\`}function bt(){const I=!!J.group;!ct.study&&I&&_n();for(const F of _)for(const q of F.teeth)for(const Y of q.attachments)Y.mesh.visible=!I&&ct.attach&&Y.mesh.userData.worn===!0;for(const F of _)if(F.numbers)for(const q of F.numbers)q.mesh.visible=!I&&ct.cast&&q.stage===Et;for(const F of xt)F.visible=ct.super;Pt.visible=ct.grid,$(),document.getElementById("sheet-table").hidden=!ct.table,document.getElementById("sheet-notes").hidden=!ct.notes,document.getElementById("sheet-measure").hidden=!ct.measure,document.getElementById("sheet-study").hidden=!ct.study||!!J.group&&ft(),document.getElementById("photos").hidden=!ct.photos,document.getElementById("smile").hidden=!ct.smile,ct.smile?ye():ve(),pt.hidden=I||!ct.ipr&&!ct.num,T.style.display=I?"none":"",_e(),requestAnimationFrame(()=>on())}const pt=document.getElementById("overlay"),T=document.getElementById("leaders"),S=new Map,k=new Map;for(const I of _)for(const F of I.teeth)S.set(F.fdi,F),k.set(F.fdi,I);const tt=new D;{let I=0;for(const F of _)for(const q of F.teeth)tt.add(q.centre),I++;I&&tt.divideScalar(I)}const rt=[],nt=new D,It=new D,St=[];{const I=(Y,it)=>Y<it?\`\${Y}/\${it}\`:\`\${it}/\${Y}\`,F=new Map,q=(Y,it)=>{const lt=F.get(I(Y,it));if(lt)return lt;const ht=S.get(Y),ut=S.get(it),at=k.get(Y);if(!ht||!ut||!at)return null;const mt=document.createElement("div");mt.className="chip",mt.innerHTML="<b></b><i></i>",pt.appendChild(mt);const zt=document.createElementNS("http://www.w3.org/2000/svg","line"),se=document.createElementNS("http://www.w3.org/2000/svg","circle");se.setAttribute("r","3.5"),T.append(zt,se);const Z={a:Y,b:it,ta:ht,tb:ut,jaw:at,el:mt,line:zt,dot:se,out:new D,x:0,y:0,ax:0,ay:0,on:!1,state:""};return mt.addEventListener("click",Bt=>{Bt.stopPropagation(),kt(Z)}),F.set(I(Y,it),Z),St.push(Z),Z};for(const Y of i.ipr??[]){const it=q(Y.a,Y.b);it&&(it.ipr={mm:Y.mm,stage:Y.stage??i.stages})}for(const Y of i.gaps??[]){const it=q(Y.a,Y.b);it&&(it.gap=Y.mm)}}const Ct=I=>I.toFixed(1),ee=(I,F)=>I.gap?I.gap[Math.min(I.gap.length-1,Math.max(0,F))]??0:0,Mt=document.createElement("div");Mt.id="contact-card",Mt.hidden=!0,a.appendChild(Mt);let Ut=null,Kt=()=>{};function Jt(){Mt.hidden=!0,Ut==null||Ut.el.classList.remove("picked"),Ut=null}function kt(I){var ut,at;(ut=document.querySelector("#tooth-card:not([hidden]) button"))==null||ut.click(),Ut==null||Ut.el.classList.remove("picked"),Ut=I,I.el.classList.add("picked");const F=Math.ceil(Et),q=ee(I,F),Y=[],it=[];let lt=null;const ht=I.gap?(()=>{let mt=-1;return I.gap.forEach((zt,se)=>{zt>=.05&&(mt=se)}),mt})():-1;if(q>=.05){const mt=Math.max(...I.gap),zt=I.gap.indexOf(mt);Y.push(\`<tr><td>Space now</td><td class="v">\${Ct(q)} mm</td></tr>\`),mt>q+.05&&Y.push(\`<tr><td>Widest</td><td class="v">\${Ct(mt)} mm at aligner \${zt}</td></tr>\`),ht>=I.gap.length-1?Y.push(\`<tr><td>At the end</td><td class="v">\${Ct(I.gap[ht])} mm left open</td></tr>\`):(Y.push(\`<tr><td>Closed by</td><td class="v">aligner \${ht+1}</td></tr>\`),lt=ht+1),I.ipr&&it.push(\`Once it has closed: IPR \${Ct(I.ipr.mm)} mm here, at aligner \${I.ipr.stage}.\`)}else I.ipr&&(Y.push(\`<tr><td>Enamel to remove</td><td class="v">\${Ct(I.ipr.mm)} mm</td></tr>\`),Y.push(\`<tr><td>From each tooth</td><td class="v">about \${(I.ipr.mm/2).toFixed(2)} mm</td></tr>\`),Y.push(\`<tr><td>When</td><td class="v">\${F>I.ipr.stage?\`done at aligner \${I.ipr.stage}\`:F===I.ipr.stage?"at this aligner":\`at aligner \${I.ipr.stage}\`}</td></tr>\`),F!==I.ipr.stage&&(lt=I.ipr.stage),ht>=0&&ht<I.ipr.stage&&F<=ht&&it.push(\`A space is open here up to aligner \${ht}.\`));Mt.innerHTML=\`<h4>\${q>=.05?"Space":"IPR"} between \${I.a} and \${I.b}<button aria-label="Close">✕</button></h4><table>\${Y.join("")}</table>\`+it.map(mt=>\`<div class="muted">\${mt}</div>\`).join("")+(lt!==null?\`<button class="plain" data-go="\${lt}">Go to aligner \${lt}</button>\`:""),Mt.querySelector("h4 button").addEventListener("click",Jt),(at=Mt.querySelector("[data-go]"))==null||at.addEventListener("click",mt=>{const zt=Number(mt.currentTarget.dataset.go);Kt(zt),kt(I)}),Mt.hidden=!1}o.domElement.addEventListener("pointerdown",()=>{Ut&&Jt()});const oe=document.getElementById("contact-key");let ne="";for(const I of _)for(const F of I.teeth){const q=document.createElement("div");q.className="num",q.textContent=String(F.fdi),q.dataset.kind="num",pt.appendChild(q);const Y=I.occlusal.clone().multiplyScalar(-6);rt.push({el:q,jaw:I,out:new D,anchor:()=>nt.copy(F.centre).applyMatrix4(F.pivot.matrixWorld).add(Y)})}function _e(){const I=o.domElement.getBoundingClientRect(),F=pt.getBoundingClientRect(),q=Z=>(Z+1)/2*I.width+(I.left-F.left),Y=Z=>(1-Z)/2*I.height+(I.top-F.top),it=[];for(const Z of rt){const _t=ct.num&&!(Z.jaw&&!Z.jaw.group.visible)?Z.anchor():null;if(!_t){Z.el.style.display="none";continue}const gt=Z.out.copy(_t).project(h);if(gt.z>1){Z.el.style.display="none";continue}it.push({m:Z,x:q(gt.x),y:Y(gt.y),z:gt.z})}it.sort((Z,Bt)=>Z.z-Bt.z);const lt=[];for(const Z of it){const Bt=lt.some(_t=>Math.abs(_t.x-Z.x)<17&&Math.abs(_t.y-Z.y)<13);Z.m.el.style.display=Bt?"none":"",!Bt&&(lt.push(Z),Z.m.el.style.left=\`\${Z.x}px\`,Z.m.el.style.top=\`\${Z.y}px\`)}const ht=Math.ceil(Et),ut=[];for(const Z of St){const Bt=ee(Z,ht),_t=!ct.ipr||!Z.jaw.group.visible?"":Bt>=.05?"gap":Z.ipr?ht>Z.ipr.stage?"done":ht===Z.ipr.stage?"due":"later":"",gt=_t==="gap"?\`gap \${Ct(Bt)}\`:_t?\`\${_t} \${Ct(Z.ipr.mm)}\`:"";if(gt!==Z.state){Z.state=gt,Z.el.className=\`chip\${_t==="gap"?" gap":_t==="due"?" due":_t==="done"?" done":""}\${Z===Ut?" picked":""}\`,Z.el.children[0].textContent=_t==="gap"?\`−\${Ct(Bt)}\`:_t?\`+\${Ct(Z.ipr.mm)}\`:"",Z.el.children[1].textContent=_t==="done"?"✓":_t&&_t!=="gap"?String(Z.ipr.stage):"",Z.el.title=_t==="gap"?\`Space of \${Ct(Bt)} mm between \${Z.a} and \${Z.b}\`:_t?\`IPR \${Ct(Z.ipr.mm)} mm between \${Z.a} and \${Z.b}, at aligner \${Z.ipr.stage}\`:"";const Vt=_t==="gap"?"c-gap":_t==="done"?"c-done":"c-ipr";Z.line.setAttribute("class",_t==="gap"?"c-gap":"c-ipr"),Z.dot.setAttribute("class",Vt),Z===Ut&&!Mt.hidden&&(_t?kt(Z):Jt())}if(Z.on=!1,_t){nt.copy(Z.ta.centre).applyMatrix4(Z.ta.pivot.matrixWorld),It.copy(Z.tb.centre).applyMatrix4(Z.tb.pivot.matrixWorld);const Vt=nt.add(It).multiplyScalar(.5);Z.out.copy(Vt).sub(tt).setY(0).normalize().multiplyScalar(9).add(Vt);const jt=Vt.clone().project(h),Ht=Z.out.clone().project(h);Ht.z<=1&&(Z.on=!0,Z.x=q(Ht.x),Z.y=Y(Ht.y),Z.ax=q(jt.x),Z.ay=Y(jt.y),ut.push(Z))}Z.on||(Z.el.style.display=Z.line.style.display=Z.dot.style.display="none")}const at=52,mt=28;for(let Z=0;Z<6;Z++)for(let Bt=0;Bt<ut.length;Bt++)for(let _t=Bt+1;_t<ut.length;_t++){const gt=ut[Bt],Vt=ut[_t],jt=Vt.x-gt.x,Ht=Vt.y-gt.y,qe=at-Math.abs(jt),Ye=mt-Math.abs(Ht);if(!(qe<=0||Ye<=0))if(qe<Ye){const De=qe/2*(jt<0?-1:1);gt.x-=De,Vt.x+=De}else{const De=Ye/2*(Ht<0?-1:1);gt.y-=De,Vt.y+=De}}for(const Z of ut)Z.el.style.display=Z.line.style.display=Z.dot.style.display="",Z.el.style.left=\`\${Z.x}px\`,Z.el.style.top=\`\${Z.y}px\`,Z.line.setAttribute("x1",String(Z.x)),Z.line.setAttribute("y1",String(Z.y)),Z.line.setAttribute("x2",String(Z.ax)),Z.line.setAttribute("y2",String(Z.ay)),Z.dot.setAttribute("cx",String(Z.ax)),Z.dot.setAttribute("cy",String(Z.ay));const zt=_.filter(Z=>Z.group.visible&&St.some(Bt=>Bt.jaw===Z)),se=ct.ipr&&St.length?zt.map(Z=>Z.arch).join("+")||"none":"";if(se!==ne){ne=se,oe.hidden=!se;const Z=zt.map(Bt=>{const _t=St.filter(gt=>gt.jaw===Bt&&gt.ipr).reduce((gt,Vt)=>gt+Vt.ipr.mm,0);return _t>=.05?\`\${Bt.arch==="upper"?"Upper":"Lower"} \${Ct(_t)} mm\`:""}).filter(Boolean);oe.innerHTML=\`<span class="ipr">+</span>IPR<span class="gap">−</span>Space\${Z.length?\`<div>IPR in all: \${Z.join(" · ")}</div>\`:""}<div>Tap a number for details</div>\`}}const H=["Lingual / Buccal, mm","Mesial / Distal, mm","Intrusion / Extrusion, mm","Tip, °","Torque, °","Rotation, °"];let Lt=((zn=_[0])==null?void 0:zn.arch)??"upper";function ot(){var lt;const I=document.getElementById("table-host");if(!I||!((lt=i.movements)!=null&&lt.length))return;const F=document.querySelector(".arch-pick");F.innerHTML="";for(const ht of[...new Set(i.movements.map(ut=>ut.arch))]){const ut=document.createElement("button");ut.className="plain",ut.textContent=ht==="upper"?"Upper":"Lower",ut.classList.toggle("on",ht===Lt),ut.onclick=()=>{Lt=ht,ot()},F.appendChild(ut)}const q=i.movements.filter(ht=>ht.arch===Lt).sort((ht,ut)=>ht.fdi-ut.fdi),Y=q.map(ht=>\`<th>\${ht.fdi}</th>\`).join(""),it=H.map((ht,ut)=>{const at=q.map(mt=>\`<td>\${mt.v[ut]?mt.v[ut].toFixed(ut<3?2:1):"–"}</td>\`).join("");return\`<tr><th>\${ht}</th>\${at}</tr>\`}).join("");I.innerHTML=\`<table><thead><tr><th>Tooth</th>\${Y}</tr></thead><tbody>\${it}</tbody></table>\`}ot();{const I=[["lingual","buccal"],["mesial","distal"],["intrusion","extrusion"],["tip mesial","tip distal"],["torque buccal","torque lingual"],["rotation mesial","rotation distal"]],F=["mm","mm","mm","°","°","°"],q=document.createElement("div");q.id="tooth-card",q.hidden=!0,a.appendChild(q);const Y=[],it=new Map;for(const _t of _)for(const gt of _t.teeth){const Vt=gt.pivot.children.find(jt=>jt.isMesh);Vt&&(Y.push(Vt),it.set(Vt,{fdi:gt.fdi,arch:_t.arch}))}let lt=null,ht=null;const ut=x.clone();ut.color.set(16765562),ut.emissive=new re(3811840);const at=()=>{lt&&ht&&(lt.material=ht),lt=null,ht=null},mt=()=>{q.hidden=!0,at()},zt=_t=>{var Ye,De;const gt=it.get(_t),Vt=((Ye=i.movements)==null?void 0:Ye.find(Re=>Re.fdi===gt.fdi&&Re.arch===gt.arch))??((De=i.movements)==null?void 0:De.find(Re=>Re.fdi===gt.fdi)),jt=Vt?Vt.v.map((Re,gr)=>({v:Re,i:gr})).filter(Re=>Math.abs(Re.v)>=(Re.i<3?.05:.5)):[],Ht=jt.length?jt.map(Re=>\`<tr><td>\${I[Re.i][Re.v>0?1:0]}</td><td class="v">\${Math.abs(Re.v).toFixed(Re.i<3?2:1)} \${F[Re.i]}</td></tr>\`).join(""):"<tr><td>Does not move in this plan.</td><td></td></tr>",qe=Vt?Math.hypot(Vt.v[0],Vt.v[1],Vt.v[2]):0;q.innerHTML=\`<h4>Tooth \${gt.fdi}<button aria-label="Close">✕</button></h4><table>\${Ht}</table>\`+(Vt&&qe>=.05?\`<div class="muted">Moves \${qe.toFixed(2)} mm in all, over the whole treatment.</div>\`:""),q.querySelector("button").addEventListener("click",mt),q.hidden=!1,at(),lt=_t,ht=_t.material,_t.material=ut},se=new i0,Z=new qt;let Bt=null;o.domElement.addEventListener("pointerdown",_t=>{Bt={x:_t.clientX,y:_t.clientY}}),o.domElement.addEventListener("pointerup",_t=>{if(!Bt||Math.hypot(_t.clientX-Bt.x,_t.clientY-Bt.y)>6){Bt=null;return}Bt=null;const gt=o.domElement.getBoundingClientRect();Z.set((_t.clientX-gt.left)/gt.width*2-1,-((_t.clientY-gt.top)/gt.height)*2+1),se.setFromCamera(Z,h);const Vt=se.intersectObjects(Y.filter(jt=>{var Ht;return jt.visible&&((Ht=jt.parent)==null?void 0:Ht.visible)!==!1}),!1)[0];Vt?zt(Vt.object):mt()})}{const I=document.getElementById("photos"),F=Object.assign(document.createElement("button"),{id:"big-x",className:"shut",textContent:"✕",hidden:!0,title:"Close the photograph"});F.setAttribute("aria-label","Close the photograph"),F.onclick=()=>{for(const Y of document.querySelectorAll("img.big"))Y.classList.remove("big");F.hidden=!0},document.body.appendChild(F);const q=(i.faces??[]).map((Y,it)=>({label:Y.label,i:it}));for(const Y of i.photos??[]){const it=document.createElement("div");it.className="ph";const lt=document.createElement("img");lt.src=Y.src,lt.alt=Y.label,lt.title=Y.label,lt.onclick=()=>{lt.classList.toggle("big"),F.hidden=!document.querySelector("img.big")},it.appendChild(lt);const ht=q.findIndex(ut=>ut.label===Y.label);if(ht>=0){const ut=q.splice(ht,1)[0].i,at=document.createElement("button");at.className="ph-an",at.textContent="✓ Analysed · open",at.title="Open the analysis of this photograph",at.onclick=()=>Io(ut),it.appendChild(at)}I.appendChild(it)}I.appendChild(vt("photos","Close the photographs"));for(const[Y,it,lt]of[["sheet-table","table","the table"],["sheet-notes","notes","the notes"],["sheet-measure","measure","the measurements"],["sheet-study","study","the analysis"]])(mr=document.getElementById(Y))==null||mr.prepend(vt(it,\`Close \${lt}\`))}{const I=document.getElementById("measure-host");if(I&&((gu=i.analyses)!=null&&gu.length))for(const F of i.analyses){const q=document.createElement("h3");q.textContent=F.arch==="upper"?"Upper":"Lower",I.appendChild(q);const Y=document.createElement("table");Y.className="findings";const it=F.findings.some(lt=>lt.after!==void 0);if(it){const lt=document.createElement("tr");for(const ht of["","Before","After",""]){const ut=document.createElement("th");ut.textContent=ht,lt.appendChild(ut)}Y.appendChild(lt)}for(const lt of F.findings){const ht=document.createElement("tr"),ut=[[lt.label,""]];ut.push([lt.value,\`v \${lt.level??""}\`]),it&&ut.push([lt.after??"–",\`v \${lt.afterLevel??""}\`]),ut.push([lt.expected?\`normal \${lt.expected}\`:"","muted"]);for(const[at,mt]of ut){const zt=document.createElement("td");mt&&(zt.className=mt.trim()),zt.textContent=at,ht.appendChild(zt)}Y.appendChild(ht)}I.appendChild(Y)}}{const I=document.getElementById("notes-host");if(I){const F=at=>at.replace(/&/g,"&amp;").replace(/</g,"&lt;"),q=(at,mt)=>\`<button class="al" data-al="\${at}" title="Show aligner \${at}">\${mt}</button>\`;let Y="";i.doctorNotes&&(Y+=\`<div class="note-card"><div class="note-head"><b>Notes</b></div><p class="doctor-notes">\${F(i.doctorNotes)}</p></div>\`);const it=new Map,lt=new Set;for(const at of i.jaws)for(const mt of at.teeth)lt.add(mt.fdi),mt.attachments.length&&it.set(mt.fdi,Math.min(...mt.attachments.map(zt=>zt.fromStage)));if(it.size){const at=Math.min(...it.values()),mt=[...it.values()].some(_t=>_t!==at),zt=_t=>\`<div class="chart-row">\${_t.map((gt,Vt)=>{const jt=Vt===8?'<span class="midline"></span>':"";if(!lt.has(gt))return\`\${jt}<span class="tooth none"></span>\`;const Ht=it.get(gt);return\`\${jt}<span class="tooth\${Ht!==void 0?" on":""}" title="\${gt}\${Ht!==void 0?\`: attachment, bonded before aligner \${Ht+1}\`:""}">\${Ht!==void 0?"<i></i>":""}<b>\${gt}</b>\${Ht!==void 0&&Ht!==at?\`<em>\${Ht+1}</em>\`:""}</span>\`}).join("")}</div>\`,se=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],Z=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],Bt=_t=>_t.some(gt=>lt.has(gt));Y+=\`<div class="note-card"><div class="note-head"><span class="dot att"></span><b>Attachments</b><span class="muted">\${it.size} teeth · bond before aligner \${at+1}</span></div>
          <div class="chart">\${Bt(se)?zt(se):""}\${Bt(Z)?zt(Z):""}</div>
          \${mt?'<p class="muted small">A number on a tooth: its attachment is bonded before that aligner instead.</p>':""}</div>\`}const ht=[...i.ipr??[]].sort((at,mt)=>(at.stage??i.stages)-(mt.stage??i.stages));if(ht.length){const at=new Map;for(const zt of ht){const se=zt.stage??i.stages;at.set(se,[...at.get(se)??[],zt])}const mt=ht.reduce((zt,se)=>zt+se.mm,0);Y+=\`<div class="note-card"><div class="note-head"><span class="dot ipr"></span><b>IPR</b><span class="muted">\${ht.length} contact\${ht.length===1?"":"s"} · \${mt.toFixed(1)} mm in all</span></div>
          \${[...at].map(([zt,se])=>\`<div class="ipr-line">\${q(zt,\`Aligner \${zt}\`)}<span class="ipr-chips">\${se.map(Z=>\`<span class="ipr-chip"><b>\${Z.a}|\${Z.b}</b>\${Z.mm.toFixed(1)} mm</span>\`).join("")}</span></div>\`).join("")}
          <p class="muted small">Do each reduction before fitting that aligner.</p></div>\`}const ut=(i.instructions??[]).map(at=>({stage:at.stage,lines:at.lines.filter(mt=>!/^(IPR|Attachment):/.test(mt))})).filter(at=>at.lines.length);ut.length&&(Y+=\`<div class="note-card"><div class="note-head"><span class="dot aux"></span><b>Elastics and buttons</b></div>
          \${ut.map(at=>\`<div class="ipr-line">\${q(at.stage,\`Aligner \${at.stage}\`)}<span class="aux-lines">\${at.lines.map(mt=>\`<span>\${F(mt.replace(/ from this aligner,/,"").replace(/\\.$/,""))}</span>\`).join("")}</span></div>\`).join("")}</div>\`),I.innerHTML=Y||'<p class="muted">Nothing to do beyond wearing the aligners.</p>';for(const at of I.querySelectorAll("[data-al]"))at.addEventListener("click",()=>Kt(Number(at.dataset.al)))}}const ft=()=>a.clientWidth<760,J={group:null,rows:[],saved:null,arranged:"",outline:null,when:"before",tab:"",active:"",lund:!1},Ft=new Map;for(const I of((_u=i.cast)==null?void 0:_u.sections)??[])for(const F of I.rows)Ft.set(\`\${F.id}|\${F.label}\`,F);const ie=i.stages>0&&!!((xu=i.cast)!=null&&xu.marksAfter)&&(((vu=i.cast)==null?void 0:vu.sections)??[]).some(I=>I.rows.some(F=>F.after!==void 0)),Ae=(I,F=J.when)=>{var q,Y;return((F==="after"?(q=i.cast)==null?void 0:q.marksAfter:(Y=i.cast)==null?void 0:Y.marks)??[]).filter(it=>I.some(lt=>it.row===lt||it.row.startsWith(\`\${lt}-\`)))},Le=I=>Ae([I]).length>0,xe=()=>J.when==="after"?i.stages:0;function on(){const I=a.clientWidth,F=a.clientHeight,q=document.getElementById("sheet-study");if(J.group&&!q.hidden&&!ft())h.setViewOffset(I,F,Math.round((q.offsetWidth+14)/2),0,I,F);else if(J.group&&ft())h.setViewOffset(I,F,0,46,I,F);else{const Y=ft()?[...document.querySelectorAll("#sheets > .sheet")].filter(it=>!it.hidden).map(it=>it.getBoundingClientRect().top-a.getBoundingClientRect().top):[];Y.length?h.setViewOffset(I,F,0,Math.round(Math.max(0,F-Math.min(...Y))/2),I,F):h.clearViewOffset()}}function Nn(I,F,q){const Y=q??i.cast.views[I]??i.cast.views[F[0].row];if(!Y)return;for(const gt of _)gt.group.visible=Y.arch==="both"||gt.arch===Y.arch;const it=_.filter(gt=>gt.group.visible);if(!it.length)return;const lt=new D().crossVectors(W,z).normalize();let ht=W.clone(),ut=z.clone();if(Y.view==="right")ht=lt.clone();else if(Y.view==="left")ht=lt.clone().negate();else if(Y.view==="back")ht=W.clone().negate();else if(Y.view==="occlusal"){const gt=i.cast.frames[it[0].arch];gt?(ht=new D(...gt.normal),ut=new D(...gt.up)):(ht=it[0].occlusal.clone(),ut=W.clone())}const at=[];for(const gt of it)for(const Vt of gt.teeth)Vt.pivot.visible&&at.push(Vt.pivot.localToWorld(Vt.centre.clone()));for(const gt of F)at.push(gt.a),gt.b&&at.push(gt.b),gt.path&&at.push(...gt.path);const mt=new Fe().setFromPoints(at).expandByScalar(6),zt=mt.getCenter(new D);h.up.copy(ut);const se=ft()?0:document.getElementById("sheet-study").offsetWidth+14,Z=ft()?.74:Math.max(.2,(1-se/Math.max(1,a.clientWidth))*.86),Bt=ft()?.56:.66;let _t=120;for(let gt=0;gt<3;gt++){h.position.copy(zt).addScaledVector(ht,_t),h.near=_t/100,h.far=_t*20,h.lookAt(zt),h.updateProjectionMatrix(),h.updateMatrixWorld(!0);const Vt=zt.clone().project(h);let jt=0,Ht=0;const qe=De=>{const Re=De.project(h);jt=Math.max(jt,Math.abs(Re.x-Vt.x)),Ht=Math.max(Ht,Math.abs(Re.y-Vt.y))};for(const De of at)qe(De.clone());for(const De of[mt.min.x,mt.max.x])for(const Re of[mt.min.y,mt.max.y])for(const gr of[mt.min.z,mt.max.z])qe(new D(De,Re,gr));const Ye=Math.max(jt/Z,Ht/Bt);Ye>.02&&(_t*=Ye)}h.position.copy(zt).addScaledVector(ht,_t),p.target.copy(zt),h.near=_t/100,h.far=_t*20,h.updateProjectionMatrix();for(const gt of document.querySelectorAll("[data-view]"))gt.classList.remove("on")}function fr(){const I=document.getElementById("sc-now");if(!J.group){I.hidden=!0;return}const F=J.rows.length===1?Ft.get(J.active)??[...Ft.values()].find(at=>at.id===J.rows[0])??null:null,q=i.cast.sections.find(at=>at.rows.some(mt=>J.rows.includes(mt.id)));I.innerHTML=\`<div class="t"><b></b><span></span></div>\${F?'<span class="v"></span>':""}\${ft()?"<button data-back>Table</button>":""}<button class="x" data-close aria-label="Clear the marks">✕</button>\`,I.querySelector("b").textContent=F?F.label:(q==null?void 0:q.title)??"Study cast analysis";const Y=J.when==="after"?\`After (aligner \${i.stages})\`:"Before";I.querySelector(".t span").textContent=F?[Y,F.expected].filter(Boolean).join(" · "):\`\${Y} · \${J.rows.length} measurements drawn\`;const it=I.querySelector(".v"),lt=F?J.when==="after"?F.after??"—":F.value:"",ht=F?J.when==="after"?F.afterLevel:F.level:"";it&&F&&(it.textContent=lt,ht&&it.classList.add(ht)),I.querySelector("[data-close]").onclick=()=>_n();const ut=I.querySelector("[data-back]");ut&&(ut.onclick=()=>_n()),I.hidden=!1}function pr(){On()}function Fn(I,F=!1){const q=Ae(I);if(!q.length)return;J.group&&(mu(J.group),J.group=null),J.saved||(J.saved={pos:h.position.clone(),target:p.target.clone(),up:h.up.clone(),vis:_.map(ut=>ut.group.visible),x:j}),j!==xe()&&Kt(xe()),Jt();const Y=ut=>new D(ut[0],ut[1],ut[2]),it=new Set,lt=q.filter(ut=>{const at=JSON.stringify([ut.a,ut.b,ut.text]);return it.has(at)?!1:(it.add(at),!0)}).map(ut=>{var at;return{...ut,a:Y(ut.a),b:ut.b&&Y(ut.b),path:(at=ut.path)==null?void 0:at.map(Y)}});J.rows=I.filter(Le),J.group=N_(lt,ft()?1.25:1),l.add(J.group),bt(),on();const ht=J.rows.map(ut=>i.cast.views[ut]).filter(Boolean);F||Nn(J.rows[0],lt,ht.some(ut=>ut.arch!==ht[0].arch)?{arch:"both",view:"front"}:void 0),J.arranged="",J.outline=null,fr(),pr()}function _n(I=!0){J.group&&(mu(J.group),J.group=null),J.rows=[],J.active="";const F=J.saved;J.saved=null,h.clearViewOffset(),F&&(_.forEach((q,Y)=>q.group.visible=F.vis[Y]??!0),h.up.copy(F.up),h.position.copy(F.pos),p.target.copy(F.target),I&&F.x!==j&&Kt(F.x)),fr(),pr(),bt()}const Ce=I=>I.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),Xi=I=>{const F=/^(?:Distal|Mesial) (.+) pw \\(Class (I+)\\)$|^Neutral \\(Class (I)\\)$/.exec(I);return F?F[3]?"Cl I":\`Cl \${F[2]} \${F[1]}\`:I.replace(/ mm$/,"")},Os=I=>{const F=I?Xi(I):"";return F&&F.length<=16&&(/^(neutral|none)$/.test(F)||/\\d/.test(F)&&!/[a-z]/i.test(F.replace(/\\b(to|flat)\\b/g,"")))?F:""},Bs=[{id:"upper",label:"Upper",of:I=>I.startsWith("upper-")},{id:"lower",label:"Lower",of:I=>I.startsWith("lower-")},{id:"bite",label:"Bite",of:I=>I.startsWith("occ-")},{id:"size",label:"Size",of:I=>I==="size"}];function On(){var lt,ht,ut;const I=document.getElementById("study-host");if(!I)return;const F=((lt=i.cast)==null?void 0:lt.sections)??[],q=[...Bs.filter(at=>F.some(mt=>at.of(mt.id)&&mt.rows.length)).map(at=>({id:at.id,label:at.label})),...(ht=i.faces)!=null&&ht.length?[{id:"face",label:"Face"}]:[]];q.some(at=>at.id===J.tab)||(J.tab=((ut=q[0])==null?void 0:ut.id)??"");const Y=document.getElementById("sc-when");Y.hidden=!ie||J.tab==="face",Y.innerHTML=ie?["before","after"].map(at=>\`<button data-when="\${at}" class="\${J.when===at?"on":""}">\${at==="before"?"Before":"After"}</button>\`).join(""):"";let it=q.length>1?\`<div class="an-tabs">\${q.map(at=>\`<button data-tab="\${at.id}" class="\${at.id===J.tab?"on":""}">\${at.label}</button>\`).join("")}</div>\`:"";if(J.tab==="face")it+=Uo();else{const at=Bs.find(gt=>gt.id===J.tab),mt=F.filter(gt=>at.of(gt.id)&&gt.rows.length),zt=ie?4:3,se=[],Z=[],Bt=mt.map(gt=>{const Vt=[];for(const Ht of gt.rows){if(Ht.value==="—"&&(Ht.after===void 0||Ht.after==="—")){Z.push(\`\${Ht.label}\${Ht.note?\` (\${Ht.note})\`:""}\`);continue}const qe=/-lund-\\d$/.test(Ht.id);if(qe&&!J.lund)continue;const Ye=\`\${Ht.id}|\${Ht.label}\`,De=Le(Ht.id);De&&!se.includes(Ht.id)&&se.push(Ht.id);const Re=J.active===Ye&&J.rows.length===1,gr=/-lund$/.test(Ht.id)&&gt.rows.some(Fo=>/-lund-\\d$/.test(Fo.id)),Su=Os(Ht.expected),Eu=Ht.after!==void 0&&Ht.after===Ht.value;if(Vt.push(\`<tr class="\${De?"can":""}\${Re?" on":""}\${qe?" lseg":""}" \${De?\`data-row="\${Ce(Ht.id)}" data-key="\${Ce(Ye)}" title="See it on the model"\`:""}>
            <td class="l">\${Ce(Ht.label)}\${gr?\` <button class="link" data-lund>\${J.lund?"hide S1–S6":"S1–S6"}</button>\`:""}</td>
            <td class="v \${Ht.level??""}" title="\${Ce(Ht.value)}"><span>\${Ce(Xi(Ht.value))}</span></td>
            \${ie?\`<td class="v \${Eu?"dim":Ht.afterLevel??""}" title="\${Ce(Ht.after??"")}"><span>\${Ce(Ht.after===void 0?"—":Eu?"=":Xi(Ht.after))}</span></td>\`:""}
            <td class="n">\${Ce(Su)}</td></tr>\`),Re){const Fo=[Xi(Ht.value)!==Ht.value.replace(/ mm$/,"")?\`Before: \${Ht.value}\${Ht.after?\` · After: \${Ht.after}\`:""}\`:"",Ht.expected&&!Su?Ht.expected:"",Ht.note].filter(Boolean).map(tx=>Ce(tx)).join(" · ");Fo&&Vt.push(\`<tr class="more"><td colspan="\${zt}">\${Fo}</td></tr>\`)}}return Vt.length?(mt.length>1?\`<tr class="sub"><td colspan="\${zt}">\${Ce(gt.title.replace(/^(Upper|Lower) arch: /,"").replace(/^Occlusion: /,""))}</td></tr>\`:"")+Vt.join(""):""}).join(""),_t=se.length>1&&se.every(gt=>J.rows.includes(gt))&&J.rows.length===se.length;it+=\`<table class="an"><thead><tr><th>\${se.length>1?\`<button class="an-all\${_t?" on":""}" data-all>\${_t?"Hide all":"Show all"}</button>\`:""}</th><th class="\${J.when==="before"&&J.group?"drawn":""}">Before</th>\${ie?\`<th class="\${J.when==="after"&&J.group?"drawn":""}">After</th>\`:""}<th>Norm</th></tr></thead><tbody>\${Bt}</tbody></table><p class="an-note">mm unless said. Before: the teeth at the start.\${ie?\` After: at the last aligner (\${i.stages}); = where it does not change.\`:""} A row with a dot can be drawn on the model: click it.</p>\`+(Z.length?\`<p class="an-note">Not measured: \${Z.map(Ce).join("; ")}.</p>\`:"")+\`<details class="an-more"><summary>How these are measured</summary>\${mt.map(gt=>\`<p><b>\${Ce(gt.title)}.</b> \${Ce(gt.method)}</p>\`).join("")}</details>\`}I.innerHTML=it}function Io(I){var q;ct.study=!0,(q=document.querySelector('[data-tool="study"]'))==null||q.classList.add("on"),bt(),J.group&&_n(),J.tab="face",On();const F=document.querySelector(\`.face-card[data-card="\${I}"]\`);F&&(F.scrollIntoView({block:"start",behavior:"smooth"}),F.classList.add("hl"),setTimeout(()=>F.classList.remove("hl"),1600))}function Uo(){return(i.faces??[]).map((I,F)=>\`<div class="face-card" data-card="\${F}"><img data-face="\${F}" src="\${I.src}" alt="\${Ce(I.label)}"><div class="fh"><b>\${I.view==="profile"?"Profile":I.view==="rest"?"Face at rest":"Smile"}</b><span>\${Ce(I.label)}</span></div>\`+(I.findings.length?\`<table class="an"><thead><tr><th></th><th>Value</th><th>Norm</th></tr></thead><tbody>\${I.findings.map(q=>\`<tr><td class="l">\${Ce(q.label)}\${q.note?\`<span class="n">\${Ce(q.note)}</span>\`:""}</td><td class="v \${q.level}"><span>\${Ce(q.value)}</span></td><td class="n">\${Ce(q.normal)}</td></tr>\`).join("")}</tbody></table>\`:'<p class="an-note">The points were not all placed: nothing measured yet.</p>')+\`<p class="an-note">\${Ce(I.note)} Read off the photograph: a tilted head or a wide-angle lens shifts these numbers.</p></div>\`).join("")}if((Mu=(yu=i.cast)==null?void 0:yu.sections)!=null&&Mu.length||(bu=i.faces)!=null&&bu.length){const I=document.getElementById("study-host");On(),document.getElementById("sc-when").addEventListener("click",F=>{const q=F.target.closest("[data-when]");q&&No(q.dataset.when)}),I.addEventListener("click",F=>{var ut;const q=F.target,Y=q.closest("[data-tab]");if(Y){J.group&&_n(),J.tab=Y.dataset.tab,On();return}const it=q.closest("[data-face]");if(it){it.classList.toggle("big");return}if(q.closest("[data-lund]")){J.lund=!J.lund,On();return}if(q.closest("[data-all]")){const at=Bs.find(zt=>zt.id===J.tab),mt=[...new Set((((ut=i.cast)==null?void 0:ut.sections)??[]).filter(zt=>at==null?void 0:at.of(zt.id)).flatMap(zt=>zt.rows.map(se=>se.id)).filter(Le))];J.rows.length===mt.length&&mt.every(zt=>J.rows.includes(zt))?_n():(J.active="",Fn(mt));return}const lt=q.closest("[data-row]");if(!lt)return;const ht=lt.dataset.key;J.active===ht&&J.rows.length===1?_n():(J.active=ht,Fn([lt.dataset.row]))})}function No(I){if(J.when===I)return;J.when=I;const F=J.rows.filter(Le);J.group&&F.length?Fn(F,!0):(J.group&&_n(),On())}const $i=document.getElementById("slider"),$c=document.getElementById("label"),R=document.getElementById("play");{const I=document.getElementById("ticks"),F=new Set((i.instructions??[]).map(q=>q.stage));for(let q=0;q<=i.stages;q++){const Y=document.createElement("i");Y.style.left=\`calc(\${i.stages?q/i.stages*100:0}% - 1px)\`,F.has(q)&&(Y.className="mark",Y.title=\`Aligner \${q}\`),I.appendChild(Y)}}let G=!1,j=0,et=0;const X=Math.max(.25,Math.min(.8,8/Math.max(1,i.stages))),Tt=I=>{G=I&&i.stages>0,R.textContent=G?"❚❚":"▶",R.setAttribute("aria-label",G?"Pause":"Play"),G&&j>=i.stages&&(j=0),et=performance.now()};R.onclick=()=>{G||Ot(),Tt(!G)};const Ot=()=>{J.group&&_n(!1)};$i.oninput=()=>{Ot(),Tt(!1),j=Number($i.value),y(j)},Kt=I=>{Tt(!1),j=Math.max(0,Math.min(i.stages,I)),$i.value=String(j),y(j)};for(const I of document.querySelectorAll("[data-ba]"))I.onclick=()=>{if(J.group&&ie){No(I.dataset.ba==="1"?"after":"before");return}I.dataset.ba==="1"&&Ot(),Tt(!1),j=I.dataset.ba==="1"?i.stages:0,$i.value=String(j),y(j)};const wt={scene:null,pick:0,mode:"simulate",items:[],baked:-1,layers:null,queued:0},Wt=document.getElementById("smile"),Qt=document.getElementById("sm-canvas"),ce=async I=>{const F=new Image;return F.src=I,await F.decode(),F},$t={target:null};function fe(I,F,q,Y,it=!1){var gt,Vt;const lt=new Set(_.map(jt=>jt.group)),ht=[];for(const jt of l.children)!lt.has(jt)&&jt!==h&&!jt.isLight&&jt.visible&&(jt.visible=!1,ht.push(jt));for(const jt of _)it&&((gt=jt.gum)!=null&&gt.visible)&&(jt.gum.visible=!1,ht.push(jt.gum));const ut=Y?(Vt=_.find(jt=>jt.arch==="lower"))==null?void 0:Vt.group:void 0,at=ut==null?void 0:ut.position.clone();ut&&Y&&(ut.position.add(new D().setFromMatrixPosition(Y)),ut.updateMatrixWorld(!0));const mt=l.background;l.background=null,l.add(I),I.updateMatrixWorld(!0);const zt=new Fe;for(const jt of _)zt.expandByObject(jt.group);const se=zt.getCenter(new D),Z=u.position.clone(),Bt=u.target.position.clone();l.add(u),l.add(u.target),u.position.copy(se).add(Z.clone().normalize().transformDirection(I.matrixWorld).multiplyScalar(200)),u.target.position.copy(se),u.target.updateMatrixWorld(!0);const _t=j_(o,l,I,F,q,$t);l.remove(I),l.remove(u.target),u.target.position.copy(Bt),u.target.updateMatrixWorld(!0),u.position.copy(Z),h.add(u),l.background=mt;for(const jt of ht)jt.visible=!0;return ut&&at&&(ut.position.copy(at),ut.updateMatrixWorld(!0)),_t}async function ye(){const I=i.smiles??[];if(!I.length)return;const F=document.getElementById("sm-pick");F.hidden=I.length<2,F.innerHTML=I.map((it,lt)=>\`<button data-smp="\${lt}" class="\${lt===wt.pick?"on":""}">\${it.label.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</button>\`).join(""),wt.scene||(wt.scene=new W_(_.flatMap(it=>it.teeth.map(lt=>lt.pivot.children[0]))),wt.scene.program=fe,wt.scene.lowerIds=new Set(_.flatMap(it=>it.teeth.map(()=>it.arch==="lower")).flatMap((it,lt)=>it?[lt+1]:[])));const q=wt.pick,Y=I[q];if(wt.scene.shiftCrowns(_.flatMap(it=>it.teeth.map(()=>it.arch==="lower")).flatMap((it,lt)=>it?[lt]:[]),Y.lower),!wt.items[q]){const[it,lt]=await Promise.all([ce(Y.src),ce(Y.teeth)]),ht=dr(it,{x0:0,y0:0,k:1,w:Y.w,h:Y.h}),ut=dr(lt,{x0:0,y0:0,k:1,w:Y.w,h:Y.h}).getContext("2d").getImageData(0,0,Y.w,Y.h).data,at=new Uint8Array(Y.w*Y.h);for(let mt=0;mt<at.length;mt++)at[mt]=ut[mt*4+3]<=127?0:ut[mt*4]>127?1:ut[mt*4+2]>127?2:0;wt.items[q]={img:it,pic:ht,teeth:at}}if(wt.baked!==q){const it=wt.items[q],lt=Et,ht=wt.scene,ut=ct.smile;ct.smile=!1,y(0),ht.colour=Y.colour,ht.bake(Y.camera,{x0:0,y0:0,k:1,w:Y.w,h:Y.h},it.pic,it.teeth,Y.dark),y(lt),ct.smile=ut,wt.baked=q,wt.layers=null}ve()}function ve(){!ct.smile||wt.queued||(wt.queued=requestAnimationFrame(()=>{var se,Z;wt.queued=0;const I=(se=i.smiles)==null?void 0:se[wt.pick],F=wt.items[wt.pick];if(!ct.smile||!I||!F||!wt.scene||wt.baked!==wt.pick)return;const q=Wt.getBoundingClientRect(),Y=Math.max(200,q.width-28),it=Math.max(160,q.height-62-128),lt=Math.min(Y/I.w,it/I.h,2),ht=Math.min(2,window.devicePixelRatio||1),ut=Math.round(I.w*lt),at=Math.round(I.h*lt);Qt.style.width=\`\${ut}px\`,Qt.style.height=\`\${at}px\`;const mt={x0:0,y0:0,k:lt*ht,w:Math.round(ut*ht),h:Math.round(at*ht)};(Qt.width!==mt.w||Qt.height!==mt.h)&&(Qt.width=mt.w,Qt.height=mt.h);const zt=\`\${wt.pick}|\${mt.w}x\${mt.h}\`;((Z=wt.layers)==null?void 0:Z.key)!==zt&&(wt.layers={key:zt,l:$_(mt,I.mouth,F.teeth,{x0:0,y0:0,k:1,w:I.w,h:I.h},I.dark,I.cast?F.teeth.map(Bt=>Bt?1:0):void 0,I.cast?F.img:void 0,!!I.side)}),wt.layers.l.bare=!!I.bare,Y_(Qt.getContext("2d"),F.img,mt,wt.scene,I.camera,wt.layers.l,wt.mode,1,I.cast?"cast":"photo")}))}Wt.addEventListener("click",I=>{const F=I.target.closest("button");if(F){if(F.dataset.smp!==void 0){wt.pick=Number(F.dataset.smp),ye();return}if(F.dataset.sm){wt.mode=F.dataset.sm;for(const q of Wt.querySelectorAll("[data-sm]"))q.classList.toggle("on",q===F);ve()}}}),new ResizeObserver(()=>{wt.layers=null,ve()}).observe(Wt);function $e(){const I=a.clientWidth,F=a.clientHeight;!I||!F||(o.setSize(I,F),h.aspect=I/F,on(),h.updateProjectionMatrix())}new ResizeObserver($e).observe(a),$e(),y(0),V("front"),bt(),o.setAnimationLoop(I=>{if(G&&(j=Math.min(i.stages,j+(I-et)/1e3/X),et=I,$i.value=String(j),y(j),j>=i.stages&&Tt(!1)),p.update(),Gt(),J.group){const F=[...h.position.toArray(),...h.quaternion.toArray(),h.aspect].map(q=>q.toFixed(3)).join();if(F!==J.arranged){if(J.arranged=F,!J.outline){J.outline=[];for(const it of _)if(it.group.visible)for(const lt of it.teeth){const ht=lt.pivot.children[0],ut=ht==null?void 0:ht.geometry.getAttribute("position");if(!ht||!ut||!lt.pivot.visible)continue;ht.updateMatrixWorld(!0);const at=Math.max(1,Math.floor(ut.count/150));for(let mt=0;mt<ut.count;mt+=at)J.outline.push(new D().fromBufferAttribute(ut,mt).applyMatrix4(ht.matrixWorld))}}const q=o.domElement.getBoundingClientRect(),Y=[...document.querySelectorAll("#sheet-study")].filter(it=>!it.hidden&&it.offsetParent!==null).map(it=>it.getBoundingClientRect()).filter(it=>it.width>0&&q.width>0).map(it=>({x0:(it.left-q.left)/q.width*2-1,x1:(it.right-q.left)/q.width*2-1,y0:1-(it.bottom-q.top)/q.height*2,y1:1-(it.top-q.top)/q.height*2}));F_(J.group,h,{outline:J.outline,avoid:Y,heightPx:q.height||800})}}o.render(l,h),_e()})}Q_().catch(i=>{document.body.textContent=\`This viewer could not open: \${i.message}. Try a recent Chrome, Safari or Edge.\`})})();
`;export{t as default};
