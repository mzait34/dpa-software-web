const t=`var W0=Object.defineProperty;var X0=(Bn,on,An)=>on in Bn?W0(Bn,on,{enumerable:!0,configurable:!0,writable:!0,value:An}):Bn[on]=An;var Tn=(Bn,on,An)=>X0(Bn,typeof on!="symbol"?on+"":on,An);(function(){"use strict";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bn="170",on={ROTATE:0,DOLLY:1,PAN:2},An={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_h=0,Gc=1,xh=2,Wc=1,vh=2,Xn=3,zn=0,qe=1,Ye=2,ci=0,$i=1,Xc=2,$c=3,qc=4,yh=5,Ti=100,Mh=101,bh=102,Sh=103,Eh=104,wh=200,Th=201,Ah=202,Rh=203,Do=204,Lo=205,Ch=206,Ph=207,Dh=208,Lh=209,Ih=210,Uh=211,Nh=212,Fh=213,Oh=214,Io=0,Uo=1,No=2,qi=3,Fo=4,Oo=5,Bo=6,zo=7,Yc=0,Bh=1,zh=2,$n=0,kh=1,Hh=2,Vh=3,jc=4,Gh=5,Wh=6,Xh=7,Zc=300,Yi=301,ji=302,ko=303,Ho=304,mr=306,Vo=1e3,Ai=1001,Go=1002,Rn=1003,$h=1004,gr=1005,Cn=1006,Wo=1007,Ri=1008,qn=1009,Kc=1010,Jc=1011,Os=1012,Xo=1013,Ci=1014,Yn=1015,Bs=1016,$o=1017,qo=1018,Zi=1020,Qc=35902,tl=1021,el=1022,Pn=1023,nl=1024,il=1025,Ki=1026,Ji=1027,sl=1028,Yo=1029,rl=1030,jo=1031,Zo=1033,_r=33776,xr=33777,vr=33778,yr=33779,Ko=35840,Jo=35841,Qo=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37808,ra=37809,oa=37810,aa=37811,ca=37812,la=37813,ua=37814,ha=37815,da=37816,fa=37817,pa=37818,ma=37819,ga=37820,_a=37821,Mr=36492,xa=36494,va=36495,ol=36283,ya=36284,Ma=36285,ba=36286,qh=3200,Yh=3201,al=0,jh=1,li="",Qe="srgb",Qi="srgb-linear",br="linear",ge="srgb",ts=7680,cl=519,Zh=512,Kh=513,Jh=514,ll=515,Qh=516,td=517,ed=518,nd=519,Sa=35044,ul="300 es",jn=2e3,Sr=2001;class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Er=Math.PI/180,Ea=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function id(i,t){return(i%t+t)%t}function wa(i,t,e){return(1-e)*i+e*t}function kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const sd={DEG2RAD:Er};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,s,r,a,o,c,u){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u)}set(t,e,n,s,r,a,o,c,u){const l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],l=n[4],d=n[7],h=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],v=s[4],_=s[7],T=s[2],S=s[5],w=s[8];return r[0]=a*x+o*b+c*T,r[3]=a*m+o*v+c*S,r[6]=a*f+o*_+c*w,r[1]=u*x+l*b+d*T,r[4]=u*m+l*v+d*S,r[7]=u*f+l*_+d*w,r[2]=h*x+p*b+g*T,r[5]=h*m+p*v+g*S,r[8]=h*f+p*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8];return e*a*l-e*o*u-n*r*l+n*o*c+s*r*u-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],d=l*a-o*u,h=o*c-l*r,p=u*r-a*c,g=e*d+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*u-l*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-u*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+t,-s*u,s*c,-s*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ta=new te;function hl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){const i=wr("canvas");return i.style.display="block",i}const dl={};function zs(i){i in dl||(dl[i]=!0,console.warn(i))}function od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ad(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const le={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?br:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const fl=[.64,.33,.3,.6,.15,.06],pl=[.2126,.7152,.0722],ml=[.3127,.329],gl=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[Qi]:{primaries:fl,whitePoint:ml,transfer:br,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:fl,whitePoint:ml,transfer:ge,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});let ns;class ld{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=wr("canvas")),ns.width=t.width,ns.height=t.height;const n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ud=0;class xl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Aa(s[a].image)):r.push(Aa(s[a]))}else r=Aa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ld.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hd=0;class tn extends Pi{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Ai,s=Ai,r=Cn,a=Ri,o=Pn,c=qn,u=tn.DEFAULT_ANISOTROPY,l=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ui(),this.name="",this.source=new xl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vo:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vo:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null,tn.DEFAULT_MAPPING=Zc,tn.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,u=c[0],l=c[4],d=c[8],h=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(l-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(u+1)/2,_=(p+1)/2,T=(f+1)/2,S=(l+h)/4,w=(d+x)/4,C=(g+m)/4;return v>_&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=w/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-l)*(h-l));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(h-l)/b,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dd extends Pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new xl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends dd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vl extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fd extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],u=n[s+1],l=n[s+2],d=n[s+3];const h=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=u,t[e+2]=l,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==h||u!==p||l!==g){let m=1-o;const f=c*h+u*p+l*g+d*x,b=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const T=Math.sqrt(v),S=Math.atan2(T,f*b);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}const _=o*b;if(c=c*m+h*_,u=u*m+p*_,l=l*m+g*_,d=d*m+x*_,m===1-o){const T=1/Math.sqrt(c*c+u*u+l*l+d*d);c*=T,u*=T,l*=T,d*=T}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],u=n[s+2],l=n[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+l*d+c*p-u*h,t[e+1]=c*g+l*h+u*d-o*p,t[e+2]=u*g+l*p+o*h-c*d,t[e+3]=l*g-o*d-c*h-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(n/2),l=o(s/2),d=o(r/2),h=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*l*d+u*p*g,this._y=u*p*d-h*l*g,this._z=u*l*g+h*p*d,this._w=u*l*d-h*p*g;break;case"YXZ":this._x=h*l*d+u*p*g,this._y=u*p*d-h*l*g,this._z=u*l*g-h*p*d,this._w=u*l*d+h*p*g;break;case"ZXY":this._x=h*l*d-u*p*g,this._y=u*p*d+h*l*g,this._z=u*l*g+h*p*d,this._w=u*l*d-h*p*g;break;case"ZYX":this._x=h*l*d-u*p*g,this._y=u*p*d+h*l*g,this._z=u*l*g-h*p*d,this._w=u*l*d+h*p*g;break;case"YZX":this._x=h*l*d+u*p*g,this._y=u*p*d+h*l*g,this._z=u*l*g-h*p*d,this._w=u*l*d-h*p*g;break;case"XZY":this._x=h*l*d-u*p*g,this._y=u*p*d-h*l*g,this._z=u*l*g+h*p*d,this._w=u*l*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],u=e[2],l=e[6],d=e[10],h=n+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-u)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(l-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+u)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-u)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+l)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+u)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,u=e._z,l=e._w;return this._x=n*l+a*o+s*u-r*c,this._y=s*l+a*c+r*o-n*u,this._z=r*l+a*u+n*c-s*o,this._w=a*l-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const u=Math.sqrt(c),l=Math.atan2(u,o),d=Math.sin((1-e)*l)/u,h=Math.sin(e*l)/u;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*s-o*n),l=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*u+a*d-o*l,this.y=n+c*l+o*u-r*d,this.z=s+c*d+r*l-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new P,yl=new xn;class ke{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Ar.subVectors(this.max,ks),is.subVectors(t.a,ks),ss.subVectors(t.b,ks),rs.subVectors(t.c,ks),di.subVectors(ss,is),fi.subVectors(rs,ss),Di.subVectors(is,rs);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Di.z,Di.y,di.z,0,-di.x,fi.z,0,-fi.x,Di.z,0,-Di.x,-di.y,di.x,0,-fi.y,fi.x,0,-Di.y,Di.x,0];return!Ca(e,is,ss,rs,Ar)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,is,ss,rs,Ar))?!1:(Rr.crossVectors(di,fi),e=[Rr.x,Rr.y,Rr.z],Ca(e,is,ss,rs,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Kn=[new P,new P,new P,new P,new P,new P,new P,new P],Dn=new P,Tr=new ke,is=new P,ss=new P,rs=new P,di=new P,fi=new P,Di=new P,ks=new P,Ar=new P,Rr=new P,Li=new P;function Ca(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);const o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),u=e.dot(Li),l=n.dot(Li);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}const pd=new ke,Hs=new P,Pa=new P;class Vs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);const e=Hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Pa)),this.expandByPoint(Hs.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new P,Da=new P,Cr=new P,pi=new P,La=new P,Pr=new P,Ia=new P;class Gs{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Da.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Da);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=pi.dot(this.direction),c=-pi.dot(Cr),u=pi.lengthSq(),l=Math.abs(1-a*a);let d,h,p,g;if(l>0)if(d=a*c-o,h=a*o-c,g=r*l,d>=0)if(h>=-g)if(h<=g){const x=1/l;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+u}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+u;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+u;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+u):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+u):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+u);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Da).addScaledVector(Cr,h),p}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const u=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(n=(t.min.x-h.x)*u,s=(t.max.x-h.x)*u):(n=(t.max.x-h.x)*u,s=(t.min.x-h.x)*u),l>=0?(r=(t.min.y-h.y)*l,a=(t.max.y-h.y)*l):(r=(t.max.y-h.y)*l,a=(t.min.y-h.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){La.subVectors(e,t),Pr.subVectors(n,t),Ia.crossVectors(La,Pr);let a=this.direction.dot(Ia),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pi.subVectors(this.origin,t);const c=o*this.direction.dot(Pr.crossVectors(pi,Pr));if(c<0)return null;const u=o*this.direction.dot(La.cross(pi));if(u<0||c+u>a)return null;const l=-o*pi.dot(Ia);return l<0?null:this.at(l/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,s,r,a,o,c,u,l,d,h,p,g,x,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u,l,d,h,p,g,x,m)}set(t,e,n,s,r,a,o,c,u,l,d,h,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=u,f[6]=l,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=a*l,p=a*d,g=o*l,x=o*d;e[0]=c*l,e[4]=-c*d,e[8]=u,e[1]=p+g*u,e[5]=h-x*u,e[9]=-o*c,e[2]=x-h*u,e[6]=g+p*u,e[10]=a*c}else if(t.order==="YXZ"){const h=c*l,p=c*d,g=u*l,x=u*d;e[0]=h+x*o,e[4]=g*o-p,e[8]=a*u,e[1]=a*d,e[5]=a*l,e[9]=-o,e[2]=p*o-g,e[6]=x+h*o,e[10]=a*c}else if(t.order==="ZXY"){const h=c*l,p=c*d,g=u*l,x=u*d;e[0]=h-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*l,e[9]=x-h*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const h=a*l,p=a*d,g=o*l,x=o*d;e[0]=c*l,e[4]=g*u-p,e[8]=h*u+x,e[1]=c*d,e[5]=x*u+h,e[9]=p*u-g,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const h=a*c,p=a*u,g=o*c,x=o*u;e[0]=c*l,e[4]=x-h*d,e[8]=g*d+p,e[1]=d,e[5]=a*l,e[9]=-o*l,e[2]=-u*l,e[6]=p*d+g,e[10]=h-x*d}else if(t.order==="XZY"){const h=a*c,p=a*u,g=o*c,x=o*u;e[0]=c*l,e[4]=-d,e[8]=u*l,e[1]=h*d+x,e[5]=a*l,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*l,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),mi.crossVectors(n,dn),mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),mi.crossVectors(n,dn)),mi.normalize(),Dr.crossVectors(dn,mi),s[0]=mi.x,s[4]=Dr.x,s[8]=dn.x,s[1]=mi.y,s[5]=Dr.y,s[9]=dn.y,s[2]=mi.z,s[6]=Dr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],l=n[1],d=n[5],h=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],v=n[7],_=n[11],T=n[15],S=s[0],w=s[4],C=s[8],M=s[12],y=s[1],D=s[5],U=s[9],R=s[13],N=s[2],V=s[6],k=s[10],K=s[14],W=s[3],tt=s[7],it=s[11],_t=s[15];return r[0]=a*S+o*y+c*N+u*W,r[4]=a*w+o*D+c*V+u*tt,r[8]=a*C+o*U+c*k+u*it,r[12]=a*M+o*R+c*K+u*_t,r[1]=l*S+d*y+h*N+p*W,r[5]=l*w+d*D+h*V+p*tt,r[9]=l*C+d*U+h*k+p*it,r[13]=l*M+d*R+h*K+p*_t,r[2]=g*S+x*y+m*N+f*W,r[6]=g*w+x*D+m*V+f*tt,r[10]=g*C+x*U+m*k+f*it,r[14]=g*M+x*R+m*K+f*_t,r[3]=b*S+v*y+_*N+T*W,r[7]=b*w+v*D+_*V+T*tt,r[11]=b*C+v*U+_*k+T*it,r[15]=b*M+v*R+_*K+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],u=t[13],l=t[2],d=t[6],h=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*u*d-r*o*h+n*u*h+s*o*p-n*c*p)+x*(+e*c*p-e*u*h+r*a*h-s*a*p+s*u*l-r*c*l)+m*(+e*u*d-e*o*p-r*a*d+n*a*p+r*o*l-n*u*l)+f*(-s*o*l-e*c*d+e*o*h+s*a*d-n*a*h+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],d=t[9],h=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],b=d*m*u-x*h*u+x*c*p-o*m*p-d*c*f+o*h*f,v=g*h*u-l*m*u-g*c*p+a*m*p+l*c*f-a*h*f,_=l*x*u-g*d*u+g*o*p-a*x*p-l*o*f+a*d*f,T=g*d*c-l*x*c-g*o*h+a*x*h+l*o*m-a*d*m,S=e*b+n*v+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return t[0]=b*w,t[1]=(x*h*r-d*m*r-x*s*p+n*m*p+d*s*f-n*h*f)*w,t[2]=(o*m*r-x*c*r+x*s*u-n*m*u-o*s*f+n*c*f)*w,t[3]=(d*c*r-o*h*r-d*s*u+n*h*u+o*s*p-n*c*p)*w,t[4]=v*w,t[5]=(l*m*r-g*h*r+g*s*p-e*m*p-l*s*f+e*h*f)*w,t[6]=(g*c*r-a*m*r-g*s*u+e*m*u+a*s*f-e*c*f)*w,t[7]=(a*h*r-l*c*r+l*s*u-e*h*u-a*s*p+e*c*p)*w,t[8]=_*w,t[9]=(g*d*r-l*x*r-g*n*p+e*x*p+l*n*f-e*d*f)*w,t[10]=(a*x*r-g*o*r+g*n*u-e*x*u-a*n*f+e*o*f)*w,t[11]=(l*o*r-a*d*r-l*n*u+e*d*u+a*n*p-e*o*p)*w,t[12]=T*w,t[13]=(l*x*s-g*d*s+g*n*h-e*x*h-l*n*m+e*d*m)*w,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*w,t[15]=(a*d*s-l*o*s+l*n*c-e*d*c-a*n*h+e*o*h)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,u=r*a,l=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,l*o+n,l*c-s*a,0,u*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,u=r+r,l=a+a,d=o+o,h=r*u,p=r*l,g=r*d,x=a*l,m=a*d,f=o*d,b=c*u,v=c*l,_=c*d,T=n.x,S=n.y,w=n.z;return s[0]=(1-(x+f))*T,s[1]=(p+_)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(h+f))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+v)*w,s[9]=(m-b)*w,s[10]=(1-(h+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);const u=1/r,l=1/a,d=1/o;return Ln.elements[0]*=u,Ln.elements[1]*=u,Ln.elements[2]*=u,Ln.elements[4]*=l,Ln.elements[5]*=l,Ln.elements[6]*=l,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,e.setFromRotationMatrix(Ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=jn){const c=this.elements,u=2*r/(e-t),l=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s);let p,g;if(o===jn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn){const c=this.elements,u=1/(e-t),l=1/(n-s),d=1/(a-r),h=(e+t)*u,p=(n+s)*l;let g,x;if(o===jn)g=(a+r)*d,x=-2*d;else if(o===Sr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new P,Ln=new ie,md=new P(0,0,0),gd=new P(1,1,1),mi=new P,Dr=new P,dn=new P,Ml=new ie,bl=new xn;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],l=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Ua{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const Sl=new P,as=new xn,Qn=new ie,Lr=new P,Ws=new P,xd=new P,vd=new xn,El=new P(1,0,0),wl=new P(0,1,0),Tl=new P(0,0,1),Al={type:"added"},yd={type:"removed"},cs={type:"childadded",child:null},Na={type:"childremoved",child:null};class De extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new P,e=new Hn,n=new xn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new te}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(wl,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(wl,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Ws,Lr,this.up):Qn.lookAt(Lr,Ws,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Qn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const d=c[u];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),u=a(t.textures),l=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const u in o){const l=o[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new P(0,1,0),De.DEFAULT_MATRIX_AUTO_UPDATE=!0,De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new P,ti=new P,Fa=new P,ei=new P,ls=new P,us=new P,Rl=new P,Oa=new P,Ba=new P,za=new P,ka=new xe,Ha=new xe,Va=new xe;class Ue{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ti.subVectors(n,e),Fa.subVectors(t,e);const a=In.dot(In),o=In.dot(ti),c=In.dot(Fa),u=ti.dot(ti),l=ti.dot(Fa),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(u*c-o*l)*h,g=(a*l-o*c)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ka.setScalar(0),Ha.setScalar(0),Va.setScalar(0),ka.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Va.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ka,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector(Va,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ti.subVectors(t,e),In.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ue.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ue.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ue.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ue.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ue.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ls.subVectors(s,n),us.subVectors(r,n),Oa.subVectors(t,n);const c=ls.dot(Oa),u=us.dot(Oa);if(c<=0&&u<=0)return e.copy(n);Ba.subVectors(t,s);const l=ls.dot(Ba),d=us.dot(Ba);if(l>=0&&d<=l)return e.copy(s);const h=c*d-l*u;if(h<=0&&c>=0&&l<=0)return a=c/(c-l),e.copy(n).addScaledVector(ls,a);za.subVectors(t,r);const p=ls.dot(za),g=us.dot(za);if(g>=0&&p<=g)return e.copy(r);const x=p*u-c*g;if(x<=0&&u>=0&&g<=0)return o=u/(u-g),e.copy(n).addScaledVector(us,o);const m=l*g-p*d;if(m<=0&&d-l>=0&&p-g>=0)return Rl.subVectors(r,s),o=(d-l)/(d-l+(p-g)),e.copy(s).addScaledVector(Rl,o);const f=1/(m+x+h);return a=x*f,o=h*f,e.copy(n).addScaledVector(ls,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=id(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ga(a,r,t+1/3),this.g=Ga(a,r,t),this.b=Ga(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\\#([A-Fa-f\\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=Cl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return le.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Ge(Ze.r*255,0,255))*65536+Math.round(Ge(Ze.g*255,0,255))*256+Math.round(Ge(Ze.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,u;const l=(o+a)/2;if(o===a)c=0,u=0;else{const d=a-o;switch(u=l<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Qe){le.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,s=Ze.b;return t!==Qe?\`color(\${t} \${e.toFixed(3)} \${n.toFixed(3)} \${s.toFixed(3)})\`:\`rgb(\${Math.round(e*255)},\${Math.round(n*255)},\${Math.round(s*255)})\`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ir);const n=wa(gi.h,Ir.h,e),s=wa(gi.s,Ir.s,e),r=wa(gi.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Yt;Yt.NAMES=Cl;let Md=0;class Ii extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ui(),this.name="",this.blending=$i,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Lo,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(\`THREE.Material: parameter '\${e}' has value of undefined.\`);continue}const s=this[e];if(s===void 0){console.warn(\`THREE.Material: '\${e}' is not a property of THREE.\${this.type}.\`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _i extends Ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new P,Ur=new Bt;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}}class Pl extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dl extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bd=0;const vn=new ie,Wa=new De,hs=new P,fn=new ke,Xs=new ke,Ve=new P;class an extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hl(t)?Dl:Pl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(fn.min,Xs.min),fn.expandByPoint(Ve),Ve.addVectors(fn.max,Xs.max),fn.expandByPoint(Ve)):(fn.expandByPoint(Xs.min),fn.expandByPoint(Xs.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Ve.fromBufferAttribute(o,u),c&&(hs.fromBufferAttribute(t,u),Ve.add(hs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;const u=new P,l=new P,d=new P,h=new Bt,p=new Bt,g=new Bt,x=new P,m=new P;function f(C,M,y){u.fromBufferAttribute(n,C),l.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),l.sub(u),d.sub(u),p.sub(h),g.sub(h);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(l,-g.x).multiplyScalar(D),o[C].add(x),o[M].add(x),o[y].add(x),c[C].add(m),c[M].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,M=b.length;C<M;++C){const y=b[C],D=y.start,U=y.count;for(let R=D,N=D+U;R<N;R+=3)f(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const v=new P,_=new P,T=new P,S=new P;function w(C){T.fromBufferAttribute(s,C),S.copy(T);const M=o[C];v.copy(M),v.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(S,M);const D=_.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,M=b.length;C<M;++C){const y=b[C],D=y.start,U=y.count;for(let R=D,N=D+U;R<N;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,u=new P,l=new P,d=new P;if(t)for(let h=0,p=t.count;h<p;h+=3){const g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,m),o.add(l),c.add(l),u.add(l),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),n.setXYZ(h+0,l.x,l.y,l.z),n.setXYZ(h+1,l.x,l.y,l.z),n.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){const u=o.array,l=o.itemSize,d=o.normalized,h=new u.constructor(c.length*l);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*l;for(let f=0;f<l;f++)h[g++]=u[p++]}return new He(h,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],u=t(c,n);e.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const c=[],u=r[o];for(let l=0,d=u.length;l<d;l++){const h=u[l],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const u=n[c];t.data.attributes[c]=u.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let d=0,h=u.length;d<h;d++){const p=u[d];l.push(p.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(e))}const r=t.morphAttributes;for(const u in r){const l=[],d=r[u];for(let h=0,p=d.length;h<p;h++)l.push(d[h].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let u=0,l=a.length;u<l;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new ie,Ui=new Gs,Nr=new Vs,Il=new P,Fr=new P,Or=new P,Br=new P,Xa=new P,zr=new P,Ul=new P,kr=new P;class ue extends De{constructor(t=new an,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){zr.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const l=o[c],d=r[c];l!==0&&(Xa.fromBufferAttribute(d,t),a?zr.addScaledVector(Xa,l):zr.addScaledVector(Xa.sub(e),l))}e.add(zr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(Nr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Nr,Il)===null||Ui.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Ll.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,T=v;_<T;_+=3){const S=o.getX(_),w=o.getX(_+1),C=o.getX(_+2);s=Hr(this,f,t,n,u,l,d,S,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const b=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=Hr(this,a,t,n,u,l,d,b,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,T=v;_<T;_+=3){const S=_,w=_+1,C=_+2;s=Hr(this,f,t,n,u,l,d,S,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const b=m,v=m+1,_=m+2;s=Hr(this,a,t,n,u,l,d,b,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sd(i,t,e,n,s,r,a,o){let c;if(t.side===qe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===zn,o),c===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(kr);return u<e.near||u>e.far?null:{distance:u,point:kr.clone(),object:i}}function Hr(i,t,e,n,s,r,a,o,c,u){i.getVertexPosition(o,Fr),i.getVertexPosition(c,Or),i.getVertexPosition(u,Br);const l=Sd(i,t,e,n,Fr,Or,Br,Ul);if(l){const d=new P;Ue.getBarycoord(Ul,Fr,Or,Br,d),s&&(l.uv=Ue.getInterpolatedAttribute(s,o,c,u,d,new Bt)),r&&(l.uv1=Ue.getInterpolatedAttribute(r,o,c,u,d,new Bt)),a&&(l.normal=Ue.getInterpolatedAttribute(a,o,c,u,d,new P),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const h={a:o,b:c,c:u,normal:new P,materialIndex:0};Ue.getNormal(Fr,Or,Br,h.normal),l.face=h,l.barycoord=d}return l}class ds extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],u=[],l=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(d,2));function g(x,m,f,b,v,_,T,S,w,C,M){const y=_/w,D=T/C,U=_/2,R=T/2,N=S/2,V=w+1,k=C+1;let K=0,W=0;const tt=new P;for(let it=0;it<k;it++){const _t=it*D-R;for(let Ct=0;Ct<V;Ct++){const mt=Ct*y-U;tt[x]=mt*b,tt[m]=_t*v,tt[f]=N,u.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[f]=S>0?1:-1,l.push(tt.x,tt.y,tt.z),d.push(Ct/w),d.push(1-it/C),K+=1}}for(let it=0;it<C;it++)for(let _t=0;_t<w;_t++){const Ct=h+_t+V*it,mt=h+_t+V*(it+1),J=h+(_t+1)+V*(it+1),ht=h+(_t+1)+V*it;c.push(Ct,mt,ht),c.push(mt,J,ht),W+=6}o.addGroup(p,W,M),p+=W,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=fs(i[e]);for(const s in n)t[s]=n[s]}return t}function Ed(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const wd={clone:fs,merge:en};var Td=\`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}\`,Ad=\`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}\`;class ni extends Ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fl extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new P,Ol=new Bt,Bl=new Bt;class cn extends Fl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Ol,Bl),e.subVectors(Bl,Ol)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ps=-90,ms=1;class Rd extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(ps,ms,t,e);s.layers=this.layers,this.add(s);const r=new cn(ps,ms,t,e);r.layers=this.layers,this.add(r);const a=new cn(ps,ms,t,e);a.layers=this.layers,this.add(a);const o=new cn(ps,ms,t,e);o.layers=this.layers,this.add(o);const c=new cn(ps,ms,t,e);c.layers=this.layers,this.add(c);const u=new cn(ps,ms,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const u of e)this.remove(u);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,u,l]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(d,h,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class zl extends tn{constructor(t,e,n,s,r,a,o,c,u,l){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,r,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cd extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:\`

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
			\`},s=new ds(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ci});r.uniforms.tEquirect.value=e;const a=new ue(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Cn),new Rd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const $a=new P,Pd=new P,Dd=new te;class Vn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$a.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dd.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new Vs,Vr=new P;class qa{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],u=s[4],l=s[5],d=s[6],h=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],v=s[14],_=s[15];if(n[0].setComponents(c-r,h-u,m-p,_-f).normalize(),n[1].setComponents(c+r,h+u,m+p,_+f).normalize(),n[2].setComponents(c+a,h+l,m+g,_+b).normalize(),n[3].setComponents(c-a,h-l,m-g,_-b).normalize(),n[4].setComponents(c-o,h-d,m-x,_-v).normalize(),e===jn)n[5].setComponents(c+o,h+d,m+x,_+v).normalize();else if(e===Sr)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ld(i){const t=new WeakMap;function e(o,c){const u=o.array,l=o.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,l),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,u){const l=c.array,d=c.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,l);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];i.bufferSubData(u,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=t.get(o);if(u===void 0)t.set(o,e(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:s,remove:r,update:a}}class Gr extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),u=o+1,l=c+1,d=t/o,h=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<l;f++){const b=f*h-a;for(let v=0;v<u;v++){const _=v*d-r;g.push(_,-b,0),x.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<o;b++){const v=b+u*f,_=b+u*(f+1),T=b+1+u*(f+1),S=b+1+u*f;p.push(v,_,S),p.push(_,T,S)}this.setIndex(p),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Id=\`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif\`,Ud=\`#ifdef USE_ALPHAHASH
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
#endif\`,Nd=\`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif\`,Fd=\`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif\`,Od=\`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif\`,Bd=\`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif\`,zd=\`#ifdef USE_AOMAP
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
#endif\`,kd=\`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif\`,Hd=\`#ifdef USE_BATCHING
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
#endif\`,Vd=\`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif\`,Gd=\`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif\`,Wd=\`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif\`,Xd=\`float G_BlinnPhong_Implicit( ) {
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
} // validated\`,$d=\`#ifdef USE_IRIDESCENCE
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
#endif\`,qd=\`#ifdef USE_BUMPMAP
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
#endif\`,Yd=\`#if NUM_CLIPPING_PLANES > 0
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
#endif\`,jd=\`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif\`,Zd=\`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif\`,Kd=\`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif\`,Jd=\`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif\`,Qd=\`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif\`,tf=\`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif\`,ef=\`#if defined( USE_COLOR_ALPHA )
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
#endif\`,nf=\`#define PI 3.141592653589793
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
} // validated\`,sf=\`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif\`,rf=\`vec3 transformedNormal = objectNormal;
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
#endif\`,of=\`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif\`,af=\`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif\`,cf=\`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif\`,lf=\`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif\`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=\`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}\`,df=\`#ifdef USE_ENVMAP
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
#endif\`,ff=\`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif\`,pf=\`#ifdef USE_ENVMAP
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
#endif\`,mf=\`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif\`,gf=\`#ifdef USE_ENVMAP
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
#endif\`,_f=\`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif\`,xf=\`#ifdef USE_FOG
	varying float vFogDepth;
#endif\`,vf=\`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif\`,yf=\`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif\`,Mf=\`#ifdef USE_GRADIENTMAP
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
}\`,bf=\`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif\`,Sf=\`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;\`,Ef=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert\`,wf=\`uniform bool receiveShadow;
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
#endif\`,Tf=\`#ifdef USE_ENVMAP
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
#endif\`,Af=\`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;\`,Rf=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon\`,Cf=\`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;\`,Pf=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong\`,Df=\`PhysicalMaterial material;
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
#endif\`,Lf=\`struct PhysicalMaterial {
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
}\`,If=\`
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
#endif\`,Uf=\`#if defined( RE_IndirectDiffuse )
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
#endif\`,Nf=\`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif\`,Ff=\`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif\`,Of=\`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif\`,Bf=\`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif\`,zf=\`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif\`,kf=\`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif\`,Hf=\`#ifdef USE_MAP
	uniform sampler2D map;
#endif\`,Vf=\`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif\`,Gf=\`#if defined( USE_POINTS_UV )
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
#endif\`,Wf=\`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif\`,Xf=\`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif\`,$f=\`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif\`,qf=\`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif\`,Yf=\`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif\`,jf=\`#ifdef USE_MORPHTARGETS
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
#endif\`,Zf=\`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif\`,Kf=\`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;\`,Jf=\`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif\`,Qf=\`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif\`,tp=\`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif\`,ep=\`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif\`,np=\`#ifdef USE_NORMALMAP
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
#endif\`,ip=\`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif\`,sp=\`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif\`,rp=\`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif\`,op=\`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif\`,ap=\`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );\`,cp=\`vec3 packNormalToRGB( const in vec3 normal ) {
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
}\`,lp=\`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif\`,up=\`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;\`,hp=\`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif\`,dp=\`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif\`,fp=\`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif\`,pp=\`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif\`,mp=\`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif\`,gp=\`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif\`,_p=\`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif\`,xp=\`float getShadowMask() {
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
}\`,vp=\`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif\`,yp=\`#ifdef USE_SKINNING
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
#endif\`,Mp=\`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif\`,bp=\`#ifdef USE_SKINNING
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
#endif\`,Sp=\`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif\`,Ep=\`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif\`,wp=\`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif\`,Tp=\`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }\`,Ap=\`#ifdef USE_TRANSMISSION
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
#endif\`,Rp=\`#ifdef USE_TRANSMISSION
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
#endif\`,Cp=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif\`,Pp=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif\`,Dp=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif\`,Lp=\`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif\`;const ne={alphahash_fragment:Id,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:kd,batching_pars_vertex:Hd,batching_vertex:Vd,begin_vertex:Gd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:$d,bumpmap_pars_fragment:qd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Kd,color_fragment:Jd,color_pars_fragment:Qd,color_pars_vertex:tf,color_vertex:ef,common:nf,cube_uv_reflection_fragment:sf,defaultnormal_vertex:rf,displacementmap_pars_vertex:of,displacementmap_vertex:af,emissivemap_fragment:cf,emissivemap_pars_fragment:lf,colorspace_fragment:uf,colorspace_pars_fragment:hf,envmap_fragment:df,envmap_common_pars_fragment:ff,envmap_pars_fragment:pf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:Tf,envmap_vertex:gf,fog_vertex:_f,fog_pars_vertex:xf,fog_fragment:vf,fog_pars_fragment:yf,gradientmap_pars_fragment:Mf,lightmap_pars_fragment:bf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:Ef,lights_pars_begin:wf,lights_toon_fragment:Af,lights_toon_pars_fragment:Rf,lights_phong_fragment:Cf,lights_phong_pars_fragment:Pf,lights_physical_fragment:Df,lights_physical_pars_fragment:Lf,lights_fragment_begin:If,lights_fragment_maps:Uf,lights_fragment_end:Nf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:kf,map_pars_fragment:Hf,map_particle_fragment:Vf,map_particle_pars_fragment:Gf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:$f,morphcolor_vertex:qf,morphnormal_vertex:Yf,morphtarget_pars_vertex:jf,morphtarget_vertex:Zf,normal_fragment_begin:Kf,normal_fragment_maps:Jf,normal_pars_fragment:Qf,normal_pars_vertex:tp,normal_vertex:ep,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:op,opaque_fragment:ap,packing:cp,premultiplied_alpha_fragment:lp,project_vertex:up,dithering_fragment:hp,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:_p,shadowmask_pars_fragment:xp,skinbase_vertex:vp,skinning_pars_vertex:yp,skinning_vertex:Mp,skinnormal_vertex:bp,specularmap_fragment:Sp,specularmap_pars_fragment:Ep,tonemapping_fragment:wp,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:Rp,uv_pars_fragment:Cp,uv_pars_vertex:Pp,uv_vertex:Dp,worldpos_vertex:Lp,background_vert:\`varying vec2 vUv;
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
}\`},St={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gn={basic:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:en([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:en([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:en([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:en([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:en([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:en([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:en([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:en([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:en([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:en([St.common,St.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:en([St.lights,St.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Gn.physical={uniforms:en([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Wr={r:0,b:0,g:0},Fi=new Hn,Ip=new ie;function Up(i,t,e,n,s,r,a){const o=new Yt(0);let c=r===!0?0:1,u,l,d=null,h=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1;const _=g(b);_===null?f(o,c):_&&_.isColor&&(f(_,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===mr)?(l===void 0&&(l=new ue(new ds(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:fs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(Fi)),l.material.toneMapped=le.getTransfer(_.colorSpace)!==ge,(d!==_||h!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new ue(new Gr(2,2),new ni({name:"BackgroundMaterial",uniforms:fs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=le.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function f(b,v){b.getRGB(Wr,Nl(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:x,addToRenderList:m}}function Np(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(y,D,U,R,N){let V=!1;const k=d(R,U,D);r!==k&&(r=k,u(r.object)),V=p(y,R,U,N),V&&g(y,R,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(y,D,U,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function u(y){return i.bindVertexArray(y)}function l(y){return i.deleteVertexArray(y)}function d(y,D,U){const R=U.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let V=N[D.id];V===void 0&&(V={},N[D.id]=V);let k=V[R];return k===void 0&&(k=h(c()),V[R]=k),k}function h(y){const D=[],U=[],R=[];for(let N=0;N<e;N++)D[N]=0,U[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:R,object:y,attributes:{},index:null}}function p(y,D,U,R){const N=r.attributes,V=D.attributes;let k=0;const K=U.getAttributes();for(const W in K)if(K[W].location>=0){const it=N[W];let _t=V[W];if(_t===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),it===void 0||it.attribute!==_t||_t&&it.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function g(y,D,U,R){const N={},V=D.attributes;let k=0;const K=U.getAttributes();for(const W in K)if(K[W].location>=0){let it=V[W];it===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const _t={};_t.attribute=it,it&&it.data&&(_t.data=it.data),N[W]=_t,k++}r.attributes=N,r.attributesNum=k,r.index=R}function x(){const y=r.newAttributes;for(let D=0,U=y.length;D<U;D++)y[D]=0}function m(y){f(y,0)}function f(y,D){const U=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;U[y]=1,R[y]===0&&(i.enableVertexAttribArray(y),R[y]=1),N[y]!==D&&(i.vertexAttribDivisor(y,D),N[y]=D)}function b(){const y=r.newAttributes,D=r.enabledAttributes;for(let U=0,R=D.length;U<R;U++)D[U]!==y[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function v(y,D,U,R,N,V,k){k===!0?i.vertexAttribIPointer(y,D,U,N,V):i.vertexAttribPointer(y,D,U,R,N,V)}function _(y,D,U,R){x();const N=R.attributes,V=U.getAttributes(),k=D.defaultAttributeValues;for(const K in V){const W=V[K];if(W.location>=0){let tt=N[K];if(tt===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const it=tt.normalized,_t=tt.itemSize,Ct=t.get(tt);if(Ct===void 0)continue;const mt=Ct.buffer,J=Ct.type,ht=Ct.bytesPerElement,Tt=J===i.INT||J===i.UNSIGNED_INT||tt.gpuType===Xo;if(tt.isInterleavedBufferAttribute){const vt=tt.data,Ht=vt.stride,Gt=tt.offset;if(vt.isInstancedInterleavedBuffer){for(let jt=0;jt<W.locationSize;jt++)f(W.location+jt,vt.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let jt=0;jt<W.locationSize;jt++)m(W.location+jt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let jt=0;jt<W.locationSize;jt++)v(W.location+jt,_t/W.locationSize,J,it,Ht*ht,(Gt+_t/W.locationSize*jt)*ht,Tt)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)f(W.location+vt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let vt=0;vt<W.locationSize;vt++)v(W.location+vt,_t/W.locationSize,J,it,_t*ht,_t/W.locationSize*vt*ht,Tt)}}else if(k!==void 0){const it=k[K];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}b()}function T(){C();for(const y in n){const D=n[y];for(const U in D){const R=D[U];for(const N in R)l(R[N].object),delete R[N];delete D[U]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const U in D){const R=D[U];for(const N in R)l(R[N].object),delete R[N];delete D[U]}delete n[y.id]}function w(y){for(const D in n){const U=n[D];if(U[y.id]===void 0)continue;const R=U[y.id];for(const N in R)l(R[N].object),delete R[N];delete U[y.id]}}function C(){M(),a=!0,r!==s&&(r=s,u(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Fp(i,t,e){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),e.update(l,n,1)}function a(u,l,d){d!==0&&(i.drawArraysInstanced(n,u,l,d),e.update(l,n,d))}function o(u,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,d);let p=0;for(let g=0;g<d;g++)p+=l[g];e.update(p,n,1)}function c(u,l,d,h){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u.length;g++)a(u[g],l[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,l,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=l[x]*h[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Op(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Pn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const C=w===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Yn&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const l=c(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function Bp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Vn,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=l(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?l(null):u();else{const b=r?0:n,v=b*4;let _=f.clippingState||null;c.value=_,_=l(g,h,v,p);for(let T=0;T!==v;++T)_[T]=e[T];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(d,h,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=p+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function zp(i){let t=new WeakMap;function e(a,o){return o===ko?a.mapping=Yi:o===Ho&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ko||o===Ho)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new Cd(c.height);return u.fromEquirectangularTexture(i,a),t.set(a,u),a.addEventListener("dispose",s),e(u.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Hl extends Fl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const gs=4,Vl=[.125,.215,.35,.446,.526,.582],Oi=20,Ya=new Hl,Gl=new Yt;let ja=null,Za=0,Ka=0,Ja=!1;const Bi=(1+Math.sqrt(5))/2,_s=1/Bi,Wl=[new P(-Bi,_s,0),new P(Bi,_s,0),new P(-_s,0,Bi),new P(_s,0,Bi),new P(0,Bi,-_s),new P(0,Bi,_s),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Qa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Za,Ka),this._renderer.xr.enabled=Ja,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Bs,format:Pn,colorSpace:Qi,depthBuffer:!1},s=Xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(r)),this._blurMaterial=Hp(r,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Ya)}_sceneToCubeUV(t,e,n,s){const o=new cn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,h=l.toneMapping;l.getClearColor(Gl),l.toneMapping=$n,l.autoClear=!1;const p=new _i({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new ue(new ds,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Gl),x=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(o.up.set(0,c[f],0),o.lookAt(u[f],0,0)):b===1?(o.up.set(0,0,c[f]),o.lookAt(0,u[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,u[f]));const v=this._cubeSize;Xr(s,b*v,f>2?v:0,v,v),l.setRenderTarget(s),x&&l.render(g,o),l.render(t,o)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=h,l.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Xr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ya)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wl[(s-r-1)%Wl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,d=new ue(this._lodPlanes[s],u),h=u.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Oi-1),x=r/g,m=isFinite(r)?1+Math.floor(l*x):Oi;m>Oi&&console.warn(\`sigmaRadians, \${r}, is too large and will clip, as it requested \${m} samples when the maximum is set to \${Oi}\`);const f=[];let b=0;for(let w=0;w<Oi;++w){const C=w/x,M=Math.exp(-C*C/2);f.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<f.length;w++)f[w]=f[w]/b;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;const _=this._sizeLods[s],T=3*_*(s>v-gs?s-v+gs:0),S=4*(this._cubeSize-_);Xr(e,T,S,3*_,2*_),c.setRenderTarget(e),c.render(d,Ya)}}function kp(i){const t=[],e=[],n=[];let s=i;const r=i-gs+1+Vl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-gs?c=Vl[a-i+gs-1]:a===0&&(c=0),n.push(c);const u=1/(o-2),l=-u,d=1+u,h=[l,l,d,l,d,d,l,l,d,d,l,d],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let S=0;S<p;S++){const w=S%3*2/3-1,C=S>2?0:-1,M=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(M,x*g*S),v.set(h,m*g*S);const y=[S,S,S,S,S,S];_.set(y,f*g*S)}const T=new an;T.setAttribute("position",new He(b,x)),T.setAttribute("uv",new He(v,m)),T.setAttribute("faceIndex",new He(_,f)),t.push(T),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xl(i,t,e){const n=new hi(i,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hp(i,t,e){const n=new Float32Array(Oi),s=new P(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:\`\${i}.0\`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:\`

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
		\`,blending:ci,depthTest:!1,depthWrite:!1})}function $l(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:\`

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
		\`,blending:ci,depthTest:!1,depthWrite:!1})}function ql(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:\`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		\`,blending:ci,depthTest:!1,depthWrite:!1})}function tc(){return\`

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
	\`}function Vp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,u=c===ko||c===Ho,l=c===Yi||c===ji;if(u||l){let d=t.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Qa(i)),d=u?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return u&&p&&p.height>0||l&&p&&s(p)?(e===null&&(e=new Qa(i)),d=u?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const u=6;for(let l=0;l<u;l++)o[l]!==void 0&&c++;return c===u}function r(o){const c=o.target;c.removeEventListener("dispose",r);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Gp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wp(i,t,e,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const x=h.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}h.removeEventListener("dispose",a),delete s[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(d){const h=d.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function u(d){const h=[],p=d.index,g=d.attributes.position;let x=0;if(p!==null){const b=p.array;x=p.version;for(let v=0,_=b.length;v<_;v+=3){const T=b[v+0],S=b[v+1],w=b[v+2];h.push(T,S,S,w,w,T)}}else if(g!==void 0){const b=g.array;x=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){const T=v+0,S=v+1,w=v+2;h.push(T,S,S,w,w,T)}}else return;const m=new(hl(h)?Dl:Pl)(h,1);m.version=x;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function l(d){const h=r.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&u(d)}else u(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:l}}function Xp(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,p){i.drawElements(n,p,r,h*a),e.update(p,n,1)}function u(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,h*a,g),e.update(p,n,g))}function l(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(h,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)u(h[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function $p(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qp(i,t,e){const n=new WeakMap,s=new xe;function r(a,o,c){const u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const S=new Float32Array(_*T*4*d),w=new vl(S,_,T,d);w.type=Yn,w.needsUpdate=!0;const C=v*4;for(let y=0;y<d;y++){const D=m[y],U=f[y],R=b[y],N=_*T*4*y;for(let V=0;V<D.count;V++){const k=V*C;p===!0&&(s.fromBufferAttribute(D,V),S[N+k+0]=s.x,S[N+k+1]=s.y,S[N+k+2]=s.z,S[N+k+3]=0),g===!0&&(s.fromBufferAttribute(U,V),S[N+k+4]=s.x,S[N+k+5]=s.y,S[N+k+6]=s.z,S[N+k+7]=0),x===!0&&(s.fromBufferAttribute(R,V),S[N+k+8]=s.x,S[N+k+9]=s.y,S[N+k+10]=s.z,S[N+k+11]=R.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new Bt(_,T)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<u.length;x++)p+=u[x];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Yp(i,t,e,n){let s=new WeakMap;function r(c){const u=n.render.frame,l=c.geometry,d=t.get(c,l);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}class Yl extends tn{constructor(t,e,n,s,r,a,o,c,u,l=Ki){if(l!==Ki&&l!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Ki&&(n=Ci),n===void 0&&l===Ji&&(n=Zi),super(null,s,r,a,o,c,l,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jl=new tn,Zl=new Yl(1,1),Kl=new vl,Jl=new fd,Ql=new zl,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Fe(e,n)}}function tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Fe(e,n)}}function em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Fe(e,n)}}function nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zl.compareFunction=ll,r=Zl):r=jl,e.setTexture2D(t||r,s)}function hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jl,s)}function dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ql,s)}function fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kl,s)}function pm(i){switch(i){case 5126:return jp;case 35664:return Zp;case 35665:return Kp;case 35666:return Jp;case 35674:return Qp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return om;case 36294:return am;case 36295:return cm;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(i,t){i.uniform1fv(this.addr,t)}function gm(i,t){const e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function _m(i,t){const e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function xm(i,t){const e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function vm(i,t){const e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ym(i,t){const e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mm(i,t){const e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bm(i,t){i.uniform1iv(this.addr,t)}function Sm(i,t){i.uniform2iv(this.addr,t)}function Em(i,t){i.uniform3iv(this.addr,t)}function wm(i,t){i.uniform4iv(this.addr,t)}function Tm(i,t){i.uniform1uiv(this.addr,t)}function Am(i,t){i.uniform2uiv(this.addr,t)}function Rm(i,t){i.uniform3uiv(this.addr,t)}function Cm(i,t){i.uniform4uiv(this.addr,t)}function Pm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||jl,r[a])}function Dm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jl,r[a])}function Lm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ql,r[a])}function Im(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kl,r[a])}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return vm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return Em;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Im}}class Nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}}class Om{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ec=/(\\w+)(\\])?(\\[|\\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function Bm(i,t,e){const n=i.name,s=n.length;for(ec.lastIndex=0;;){const r=ec.exec(n),a=ec.lastIndex;let o=r[1];const c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){ru(e,u===void 0?new Nm(o,i,t):new Fm(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Om(o),ru(e,d)),e=d}}}class qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Bm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ou(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zm=37297;let km=0;function Hm(i,t){const e=i.split(\`
\`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(\`\${o===t?">":" "} \${o}: \${e[a]}\`)}return n.join(\`
\`)}const au=new te;function Vm(i){le._getMatrix(au,le.workingColorSpace,i);const t=\`mat3( \${au.elements.map(e=>e.toFixed(4))} )\`;switch(le.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+\`

\`+s+\`

\`+Hm(i.getShaderSource(t),a)}else return s}function Gm(i,t){const e=Vm(t);return[\`vec4 \${i}( vec4 value ) {\`,\`	return \${e[1]}( vec4( value.rgb * \${e[0]}, value.a ) );\`,"}"].join(\`
\`)}function Wm(i,t){let e;switch(t){case kh:e="Linear";break;case Hh:e="Reinhard";break;case Vh:e="Cineon";break;case jc:e="ACESFilmic";break;case Wh:e="AgX";break;case Xh:e="Neutral";break;case Gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new P;function Xm(){le.getLuminanceCoefficients(Yr);const i=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",\`	const vec3 weights = vec3( \${i}, \${t}, \${e} );\`,"	return dot( weights, rgb );","}"].join(\`
\`)}function $m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(\`
\`)}function qm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(\`
\`)}function Ym(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $s(i){return i!==""}function lu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jm=/^[ \\t]*#include +<([\\w\\d./]+)>/gm;function nc(i){return i.replace(jm,Km)}const Zm=new Map;function Km(i,t){let e=ne[t];if(e===void 0){const n=Zm.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}const Jm=/#pragma unroll_loop_start\\s+for\\s*\\(\\s*int\\s+i\\s*=\\s*(\\d+)\\s*;\\s*i\\s*<\\s*(\\d+)\\s*;\\s*i\\s*\\+\\+\\s*\\)\\s*{([\\s\\S]+?)}\\s+#pragma unroll_loop_end/g;function hu(i){return i.replace(Jm,Qm)}function Qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\\[\\s*i\\s*\\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(i){let t=\`precision \${i.precision} float;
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
#define LOW_PRECISION\`),t}function tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function eg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case ji:t="ENVMAP_TYPE_CUBE";break;case mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ng(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function ig(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bh:t="ENVMAP_BLENDING_MIX";break;case zh:t="ENVMAP_BLENDING_ADD";break}return t}function sg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function rg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=tg(e),u=eg(e),l=ng(e),d=ig(e),h=sg(e),p=$m(e),g=qm(r),x=s.createProgram();let m,f,b=e.glslVersion?"#version "+e.glslVersion+\`
\`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(\`
\`),m.length>0&&(m+=\`
\`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(\`
\`),f.length>0&&(f+=\`
\`)):(m=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",\`
\`].filter($s).join(\`
\`),f=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?ne.tonemapping_pars_fragment:"",e.toneMapping!==$n?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",\`
\`].filter($s).join(\`
\`)),a=nc(a),a=lu(a,e),a=uu(a,e),o=nc(o),o=lu(o,e),o=uu(o,e),a=hu(a),o=hu(o),e.isRawShaderMaterial!==!0&&(b=\`#version 300 es
\`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(\`
\`)+\`
\`+m,f=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(\`
\`)+\`
\`+f);const v=b+m+a,_=b+f+o,T=ou(s,s.VERTEX_SHADER,v),S=ou(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(D){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(S).trim();let V=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{const K=cu(s,T,"vertex"),W=cu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+\`

Material Name: \`+D.name+\`
Material Type: \`+D.type+\`

Program Info Log: \`+U+\`
\`+K+\`
\`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(R===""||N==="")&&(k=!1);k&&(D.diagnostics={runnable:V,programLog:U,vertexShader:{log:R,prefix:m},fragmentShader:{log:N,prefix:f}})}s.deleteShader(T),s.deleteShader(S),C=new qr(s,x),M=Ym(s,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,zm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=km++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}let og=0;class ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cg(t),e.set(t,n)),n}}class cg{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}}function lg(i,t,e,n,s,r,a){const o=new Ua,c=new ag,u=new Set,l=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return u.add(M),M===0?"uv":\`uv\${M}\`}function m(M,y,D,U,R){const N=U.fog,V=R.geometry,k=M.isMeshStandardMaterial?U.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),W=K&&K.mapping===mr?K.image.height:null,tt=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=it!==void 0?it.length:0;let Ct=0;V.morphAttributes.position!==void 0&&(Ct=1),V.morphAttributes.normal!==void 0&&(Ct=2),V.morphAttributes.color!==void 0&&(Ct=3);let mt,J,ht,Tt;if(tt){const fe=Gn[tt];mt=fe.vertexShader,J=fe.fragmentShader}else mt=M.vertexShader,J=M.fragmentShader,c.update(M),ht=c.getVertexShaderID(M),Tt=c.getFragmentShaderID(M);const vt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),Gt=R.isInstancedMesh===!0,jt=R.isBatchedMesh===!0,Se=!!M.map,ee=!!M.matcap,we=!!K,H=!!M.aoMap,Re=!!M.lightMap,ae=!!M.bumpMap,se=!!M.normalMap,Vt=!!M.displacementMap,pe=!!M.emissiveMap,Wt=!!M.metalnessMap,L=!!M.roughnessMap,E=M.anisotropy>0,q=M.clearcoat>0,at=M.dispersion>0,ut=M.iridescence>0,st=M.sheen>0,Ft=M.transmission>0,yt=E&&!!M.anisotropyMap,Pt=q&&!!M.clearcoatMap,Jt=q&&!!M.clearcoatNormalMap,ft=q&&!!M.clearcoatRoughnessMap,At=ut&&!!M.iridescenceMap,Xt=ut&&!!M.iridescenceThicknessMap,$t=st&&!!M.sheenColorMap,Dt=st&&!!M.sheenRoughnessMap,re=!!M.specularMap,Qt=!!M.specularColorMap,ye=!!M.specularIntensityMap,B=Ft&&!!M.transmissionMap,Et=Ft&&!!M.thicknessMap,Q=!!M.gradientMap,z=!!M.alphaMap,wt=M.alphaTest>0,bt=!!M.alphaHash,Zt=!!M.extensions;let Ee=$n;M.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const Be={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:mt,fragmentShader:J,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:Tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:jt,batchingColor:jt&&R._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&R.instanceColor!==null,instancingMorph:Gt&&R.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Qi,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:ee,envMap:we,envMapMode:we&&K.mapping,envMapCubeUVHeight:W,aoMap:H,lightMap:Re,bumpMap:ae,normalMap:se,displacementMap:h&&Vt,emissiveMap:pe,normalMapObjectSpace:se&&M.normalMapType===jh,normalMapTangentSpace:se&&M.normalMapType===al,metalnessMap:Wt,roughnessMap:L,anisotropy:E,anisotropyMap:yt,clearcoat:q,clearcoatMap:Pt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ft,dispersion:at,iridescence:ut,iridescenceMap:At,iridescenceThicknessMap:Xt,sheen:st,sheenColorMap:$t,sheenRoughnessMap:Dt,specularMap:re,specularColorMap:Qt,specularIntensityMap:ye,transmission:Ft,transmissionMap:B,thicknessMap:Et,gradientMap:Q,opaque:M.transparent===!1&&M.blending===$i&&M.alphaToCoverage===!1,alphaMap:z,alphaTest:wt,alphaHash:bt,combine:M.combine,mapUv:Se&&x(M.map.channel),aoMapUv:H&&x(M.aoMap.channel),lightMapUv:Re&&x(M.lightMap.channel),bumpMapUv:ae&&x(M.bumpMap.channel),normalMapUv:se&&x(M.normalMap.channel),displacementMapUv:Vt&&x(M.displacementMap.channel),emissiveMapUv:pe&&x(M.emissiveMap.channel),metalnessMapUv:Wt&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:yt&&x(M.anisotropyMap.channel),clearcoatMapUv:Pt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(M.sheenRoughnessMap.channel),specularMapUv:re&&x(M.specularMap.channel),specularColorMapUv:Qt&&x(M.specularColorMap.channel),specularIntensityMapUv:ye&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:Et&&x(M.thicknessMap.channel),alphaMapUv:z&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(se||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!V.attributes.uv&&(Se||z),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ht,skinning:R.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ct,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ye,flipSided:M.side===qe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&M.extensions.multiDraw===!0||jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Be.vertexUv1s=u.has(1),Be.vertexUv2s=u.has(2),Be.vertexUv3s=u.has(3),u.clear(),Be}function f(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)y.push(D),y.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(b(y,M),v(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const y=g[M.type];let D;if(y){const U=Gn[y];D=wd.clone(U.uniforms)}else D=M.uniforms;return D}function T(M,y){let D;for(let U=0,R=l.length;U<R;U++){const N=l[U];if(N.cacheKey===y){D=N,++D.usedTimes;break}}return D===void 0&&(D=new rg(i,y,M,r),l.push(D)),D}function S(M){if(--M.usedTimes===0){const y=l.indexOf(M);l[y]=l[l.length-1],l.pop(),M.destroy()}}function w(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:C}}function ug(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,p,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function o(d,h,p,g,x,m){const f=a(d,h,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,h,p,g,x,m){const f=a(d,h,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function u(d,h){e.length>1&&e.sort(d||hg),n.length>1&&n.sort(h||fu),s.length>1&&s.sort(h||fu)}function l(){for(let d=t,h=i.length;d<h;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:l,sort:u}}function dg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new pu,i.set(n,[a])):s>=r.length?(a=new pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function fg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Yt};break;case"SpotLight":e={position:new P,direction:new P,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function pg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let mg=0;function gg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _g(i){const t=new fg,e=pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new P);const s=new P,r=new ie,a=new ie;function o(u){let l=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,v=0,_=0,T=0,S=0,w=0;u.sort(gg);for(let M=0,y=u.length;M<y;M++){const D=u[M],U=D.color,R=D.intensity,N=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=U.r*R,d+=U.g*R,h+=U.b*R;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],R);w++}else if(D.isDirectionalLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,W=e.get(D);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=D.shadow.matrix,b++}n.directional[p]=k,p++}else if(D.isSpotLight){const k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(U).multiplyScalar(R),k.distance=N,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[x]=k;const K=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,K.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[x]=K.matrix,D.castShadow){const W=e.get(D);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=V,_++}x++}else if(D.isRectAreaLight){const k=t.get(D);k.color.copy(U).multiplyScalar(R),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=k,m++}else if(D.isPointLight){const k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const K=D.shadow,W=e.get(D);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=k,g++}else if(D.isHemisphereLight){const k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(R),k.groundColor.copy(D.groundColor).multiplyScalar(R),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=w,n.version=mg++)}function c(u,l){let d=0,h=0,p=0,g=0,x=0;const m=l.matrixWorldInverse;for(let f=0,b=u.length;f<b;f++){const v=u[f];if(v.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function mu(i){const t=new _g(i),e=[],n=[];function s(l){u.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function a(l){n.push(l)}function o(){t.setup(e)}function c(l){t.setupView(e,l)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function xg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new mu(i),t.set(s,[o])):r>=a.length?(o=new mu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class vg extends Ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yg extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mg=\`void main() {
	gl_Position = vec4( position, 1.0 );
}\`,bg=\`uniform sampler2D shadow_pass;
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
}\`;function Sg(i,t,e){let n=new qa;const s=new Bt,r=new Bt,a=new xe,o=new vg({depthPacking:Yh}),c=new yg,u={},l=e.maxTextureSize,d={[zn]:qe,[qe]:zn,[Ye]:Ye},h=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Mg,fragmentShader:bg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ue(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let f=this.type;this.render=function(S,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ci),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const R=f!==Xn&&this.type===Xn,N=f===Xn&&this.type!==Xn;for(let V=0,k=S.length;V<k;V++){const K=S[V],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const tt=W.getFrameExtents();if(s.multiply(tt),r.copy(W.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y)),W.map===null||R===!0||N===!0){const _t=this.type!==Xn?{minFilter:Rn,magFilter:Rn}:{};W.map!==null&&W.map.dispose(),W.map=new hi(s.x,s.y,_t),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const it=W.getViewportCount();for(let _t=0;_t<it;_t++){const Ct=W.getViewport(_t);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),U.viewport(a),W.updateMatrices(K,_t),n=W.getFrustum(),_(w,C,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===Xn&&b(W,C),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,D)};function b(S,w){const C=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hi(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,C,h,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,C,p,x,null)}function v(S,w,C,M){let y=null;const D=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)y=D;else if(y=C.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const U=y.uuid,R=w.uuid;let N=u[U];N===void 0&&(N={},u[U]=N);let V=N[R];V===void 0&&(V=y.clone(),N[R]=V,w.addEventListener("dispose",T)),y=V}if(y.visible=w.visible,y.wireframe=w.wireframe,M===Xn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=i.properties.get(y);U.light=C}return y}function _(S,w,C,M,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Xn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const R=t.update(S),N=S.material;if(Array.isArray(N)){const V=R.groups;for(let k=0,K=V.length;k<K;k++){const W=V[k],tt=N[W.materialIndex];if(tt&&tt.visible){const it=v(S,tt,M,y);S.onBeforeShadow(i,S,w,C,R,it,W),i.renderBufferDirect(C,null,R,it,S,W),S.onAfterShadow(i,S,w,C,R,it,W)}}}else if(N.visible){const V=v(S,N,M,y);S.onBeforeShadow(i,S,w,C,R,V,null),i.renderBufferDirect(C,null,R,V,S,null),S.onAfterShadow(i,S,w,C,R,V,null)}}const U=S.children;for(let R=0,N=U.length;R<N;R++)_(U[R],w,C,M,y)}function T(S){S.target.removeEventListener("dispose",T);for(const C in u){const M=u[C],y=S.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Eg={[Io]:Uo,[No]:Bo,[Fo]:zo,[qi]:Oo,[Uo]:Io,[Bo]:No,[zo]:Fo,[Oo]:qi};function wg(i,t){function e(){let B=!1;const Et=new xe;let Q=null;const z=new xe(0,0,0,0);return{setMask:function(wt){Q!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),Q=wt)},setLocked:function(wt){B=wt},setClear:function(wt,bt,Zt,Ee,Be){Be===!0&&(wt*=Ee,bt*=Ee,Zt*=Ee),Et.set(wt,bt,Zt,Ee),z.equals(Et)===!1&&(i.clearColor(wt,bt,Zt,Ee),z.copy(Et))},reset:function(){B=!1,Q=null,z.set(-1,0,0,0)}}}function n(){let B=!1,Et=!1,Q=null,z=null,wt=null;return{setReversed:function(bt){if(Et!==bt){const Zt=t.get("EXT_clip_control");Et?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=wt;wt=null,this.setClear(Ee)}Et=bt},getReversed:function(){return Et},setTest:function(bt){bt?vt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(bt){Q!==bt&&!B&&(i.depthMask(bt),Q=bt)},setFunc:function(bt){if(Et&&(bt=Eg[bt]),z!==bt){switch(bt){case Io:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}z=bt}},setLocked:function(bt){B=bt},setClear:function(bt){wt!==bt&&(Et&&(bt=1-bt),i.clearDepth(bt),wt=bt)},reset:function(){B=!1,Q=null,z=null,wt=null,Et=!1}}}function s(){let B=!1,Et=null,Q=null,z=null,wt=null,bt=null,Zt=null,Ee=null,Be=null;return{setTest:function(fe){B||(fe?vt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(fe){Et!==fe&&!B&&(i.stencilMask(fe),Et=fe)},setFunc:function(fe,mn,En){(Q!==fe||z!==mn||wt!==En)&&(i.stencilFunc(fe,mn,En),Q=fe,z=mn,wt=En)},setOp:function(fe,mn,En){(bt!==fe||Zt!==mn||Ee!==En)&&(i.stencilOp(fe,mn,En),bt=fe,Zt=mn,Ee=En)},setLocked:function(fe){B=fe},setClear:function(fe){Be!==fe&&(i.clearStencil(fe),Be=fe)},reset:function(){B=!1,Et=null,Q=null,z=null,wt=null,bt=null,Zt=null,Ee=null,Be=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,u=new WeakMap;let l={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,v=null,_=null,T=null,S=null,w=new Yt(0,0,0),C=0,M=!1,y=null,D=null,U=null,R=null,N=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\\d)/.exec(W)[1]),k=K>=2);let tt=null,it={};const _t=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),mt=new xe().fromArray(_t),J=new xe().fromArray(Ct);function ht(B,Et,Q,z){const wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(B,bt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<Q;Zt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,z,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Et+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}const Tt={};Tt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(qi),ae(!1),se(Gc),vt(i.CULL_FACE),H(ci);function vt(B){l[B]!==!0&&(i.enable(B),l[B]=!0)}function Ht(B){l[B]!==!1&&(i.disable(B),l[B]=!1)}function Gt(B,Et){return d[B]!==Et?(i.bindFramebuffer(B,Et),d[B]=Et,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function jt(B,Et){let Q=p,z=!1;if(B){Q=h.get(Et),Q===void 0&&(Q=[],h.set(Et,Q));const wt=B.textures;if(Q.length!==wt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Zt=wt.length;bt<Zt;bt++)Q[bt]=i.COLOR_ATTACHMENT0+bt;Q.length=wt.length,z=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,z=!0);z&&i.drawBuffers(Q)}function Se(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const ee={[Ti]:i.FUNC_ADD,[Mh]:i.FUNC_SUBTRACT,[bh]:i.FUNC_REVERSE_SUBTRACT};ee[Sh]=i.MIN,ee[Eh]=i.MAX;const we={[wh]:i.ZERO,[Th]:i.ONE,[Ah]:i.SRC_COLOR,[Do]:i.SRC_ALPHA,[Ih]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ch]:i.DST_ALPHA,[Rh]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Uh]:i.CONSTANT_COLOR,[Nh]:i.ONE_MINUS_CONSTANT_COLOR,[Fh]:i.CONSTANT_ALPHA,[Oh]:i.ONE_MINUS_CONSTANT_ALPHA};function H(B,Et,Q,z,wt,bt,Zt,Ee,Be,fe){if(B===ci){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(vt(i.BLEND),x=!0),B!==yh){if(B!==m||fe!==M){if((f!==Ti||_!==Ti)&&(i.blendEquation(i.FUNC_ADD),f=Ti,_=Ti),fe)switch(B){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,v=null,T=null,S=null,w.set(0,0,0),C=0,m=B,M=fe}return}wt=wt||Et,bt=bt||Q,Zt=Zt||z,(Et!==f||wt!==_)&&(i.blendEquationSeparate(ee[Et],ee[wt]),f=Et,_=wt),(Q!==b||z!==v||bt!==T||Zt!==S)&&(i.blendFuncSeparate(we[Q],we[z],we[bt],we[Zt]),b=Q,v=z,T=bt,S=Zt),(Ee.equals(w)===!1||Be!==C)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Be),w.copy(Ee),C=Be),m=B,M=!1}function Re(B,Et){B.side===Ye?Ht(i.CULL_FACE):vt(i.CULL_FACE);let Q=B.side===qe;Et&&(Q=!Q),ae(Q),B.blending===$i&&B.transparent===!1?H(ci):H(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const z=B.stencilWrite;o.setTest(z),z&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function se(B){B!==_h?(vt(i.CULL_FACE),B!==D&&(B===Gc?i.cullFace(i.BACK):B===xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),D=B}function Vt(B){B!==U&&(k&&i.lineWidth(B),U=B)}function pe(B,Et,Q){B?(vt(i.POLYGON_OFFSET_FILL),(R!==Et||N!==Q)&&(i.polygonOffset(Et,Q),R=Et,N=Q)):Ht(i.POLYGON_OFFSET_FILL)}function Wt(B){B?vt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function L(B){B===void 0&&(B=i.TEXTURE0+V-1),tt!==B&&(i.activeTexture(B),tt=B)}function E(B,Et,Q){Q===void 0&&(tt===null?Q=i.TEXTURE0+V-1:Q=tt);let z=it[Q];z===void 0&&(z={type:void 0,texture:void 0},it[Q]=z),(z.type!==B||z.texture!==Et)&&(tt!==Q&&(i.activeTexture(Q),tt=Q),i.bindTexture(B,Et||Tt[B]),z.type=B,z.texture=Et)}function q(){const B=it[tt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $t(B){mt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),mt.copy(B))}function Dt(B){J.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function re(B,Et){let Q=u.get(Et);Q===void 0&&(Q=new WeakMap,u.set(Et,Q));let z=Q.get(B);z===void 0&&(z=i.getUniformBlockIndex(Et,B.name),Q.set(B,z))}function Qt(B,Et){const z=u.get(Et).get(B);c.get(Et)!==z&&(i.uniformBlockBinding(Et,z,B.__bindingPointIndex),c.set(Et,z))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},tt=null,it={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,v=null,_=null,T=null,S=null,w=new Yt(0,0,0),C=0,M=!1,y=null,D=null,U=null,R=null,N=null,mt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ht,bindFramebuffer:Gt,drawBuffers:jt,useProgram:Se,setBlending:H,setMaterial:Re,setFlipSided:ae,setCullFace:se,setLineWidth:Vt,setPolygonOffset:pe,setScissorTest:Wt,activeTexture:L,bindTexture:E,unbindTexture:q,compressedTexImage2D:at,compressedTexImage3D:ut,texImage2D:At,texImage3D:Xt,updateUBOMapping:re,uniformBlockBinding:Qt,texStorage2D:Jt,texStorage3D:ft,texSubImage2D:st,texSubImage3D:Ft,compressedTexSubImage2D:yt,compressedTexSubImage3D:Pt,scissor:$t,viewport:Dt,reset:ye}}function gu(i,t,e,n){const s=Tg(n);switch(e){case tl:return i*t;case nl:return i*t;case il:return i*t*2;case sl:return i*t/s.components*s.byteLength;case Yo:return i*t/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case jo:return i*t*2/s.components*s.byteLength;case el:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Zo:return i*t*4/s.components*s.byteLength;case _r:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case ta:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case Qo:return Math.max(i,8)*Math.max(t,8)/2;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mr:case xa:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ol:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(\`Unable to determine texture byte length for \${e} format.\`)}function Tg(i){switch(i){case qn:case Kc:return{byteLength:1,components:1};case Os:case Jc:case Bs:return{byteLength:2,components:1};case $o:case qo:return{byteLength:2,components:4};case Ci:case Xo:case Yn:return{byteLength:4,components:1};case Qc:return{byteLength:4,components:3}}throw new Error(\`Unknown texture type \${i}.\`)}function Ag(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Bt,l=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return p?new OffscreenCanvas(L,E):wr("canvas")}function x(L,E,q){let at=1;const ut=Wt(L);if((ut.width>q||ut.height>q)&&(at=q/Math.max(ut.width,ut.height)),at<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const st=Math.floor(at*ut.width),Ft=Math.floor(at*ut.height);d===void 0&&(d=g(st,Ft));const yt=E?g(st,Ft):d;return yt.width=st,yt.height=Ft,yt.getContext("2d").drawImage(L,0,0,st,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+Ft+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,E,q,at,ut=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let st=E;if(E===i.RED&&(q===i.FLOAT&&(st=i.R32F),q===i.HALF_FLOAT&&(st=i.R16F),q===i.UNSIGNED_BYTE&&(st=i.R8)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.R8UI),q===i.UNSIGNED_SHORT&&(st=i.R16UI),q===i.UNSIGNED_INT&&(st=i.R32UI),q===i.BYTE&&(st=i.R8I),q===i.SHORT&&(st=i.R16I),q===i.INT&&(st=i.R32I)),E===i.RG&&(q===i.FLOAT&&(st=i.RG32F),q===i.HALF_FLOAT&&(st=i.RG16F),q===i.UNSIGNED_BYTE&&(st=i.RG8)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RG8UI),q===i.UNSIGNED_SHORT&&(st=i.RG16UI),q===i.UNSIGNED_INT&&(st=i.RG32UI),q===i.BYTE&&(st=i.RG8I),q===i.SHORT&&(st=i.RG16I),q===i.INT&&(st=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGB8UI),q===i.UNSIGNED_SHORT&&(st=i.RGB16UI),q===i.UNSIGNED_INT&&(st=i.RGB32UI),q===i.BYTE&&(st=i.RGB8I),q===i.SHORT&&(st=i.RGB16I),q===i.INT&&(st=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),q===i.UNSIGNED_INT&&(st=i.RGBA32UI),q===i.BYTE&&(st=i.RGBA8I),q===i.SHORT&&(st=i.RGBA16I),q===i.INT&&(st=i.RGBA32I)),E===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),E===i.RGBA){const Ft=ut?br:le.getTransfer(at);q===i.FLOAT&&(st=i.RGBA32F),q===i.HALF_FLOAT&&(st=i.RGBA16F),q===i.UNSIGNED_BYTE&&(st=Ft===ge?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(L,E){let q;return L?E===null||E===Ci||E===Zi?q=i.DEPTH24_STENCIL8:E===Yn?q=i.DEPTH32F_STENCIL8:E===Os&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ci||E===Zi?q=i.DEPTH_COMPONENT24:E===Yn?q=i.DEPTH_COMPONENT32F:E===Os&&(q=i.DEPTH_COMPONENT16),q}function T(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function S(L){const E=L.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&l.delete(E)}function w(L){const E=L.target;E.removeEventListener("dispose",w),y(E)}function C(L){const E=n.get(L);if(E.__webglInit===void 0)return;const q=L.source,at=h.get(q);if(at){const ut=at[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&M(L),Object.keys(at).length===0&&h.delete(q)}n.remove(L)}function M(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const q=L.source,at=h.get(q);delete at[E.__cacheKey],a.memory.textures--}function y(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(E.__webglFramebuffer[at]))for(let ut=0;ut<E.__webglFramebuffer[at].length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[at][ut]);else i.deleteFramebuffer(E.__webglFramebuffer[at]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[at])}else{if(Array.isArray(E.__webglFramebuffer))for(let at=0;at<E.__webglFramebuffer.length;at++)i.deleteFramebuffer(E.__webglFramebuffer[at]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let at=0;at<E.__webglColorRenderbuffer.length;at++)E.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[at]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=L.textures;for(let at=0,ut=q.length;at<ut;at++){const st=n.get(q[at]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(q[at])}n.remove(L)}let D=0;function U(){D=0}function R(){const L=D;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function N(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function V(L,E){const q=n.get(L);if(L.isVideoTexture&&Vt(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){const at=L.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(q,L,E);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function k(L,E){const q=n.get(L);if(L.version>0&&q.__version!==L.version){J(q,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function K(L,E){const q=n.get(L);if(L.version>0&&q.__version!==L.version){J(q,L,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function W(L,E){const q=n.get(L);if(L.version>0&&q.__version!==L.version){ht(q,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}const tt={[Vo]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},it={[Rn]:i.NEAREST,[$h]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},_t={[Zh]:i.NEVER,[nd]:i.ALWAYS,[Kh]:i.LESS,[ll]:i.LEQUAL,[Jh]:i.EQUAL,[ed]:i.GEQUAL,[Qh]:i.GREATER,[td]:i.NOTEQUAL};function Ct(L,E){if(E.type===Yn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Cn||E.magFilter===Wo||E.magFilter===gr||E.magFilter===Ri||E.minFilter===Cn||E.minFilter===Wo||E.minFilter===gr||E.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,it[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,_t[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==gr&&E.minFilter!==Ri||E.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function mt(L,E){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",S));const at=E.source;let ut=h.get(at);ut===void 0&&(ut={},h.set(at,ut));const st=N(E);if(st!==L.__cacheKey){ut[st]===void 0&&(ut[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ut[st].usedTimes++;const Ft=ut[L.__cacheKey];Ft!==void 0&&(ut[L.__cacheKey].usedTimes--,Ft.usedTimes===0&&M(E)),L.__cacheKey=st,L.__webglTexture=ut[st].texture}return q}function J(L,E,q){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);const ut=mt(L,E),st=E.source;e.bindTexture(at,L.__webglTexture,i.TEXTURE0+q);const Ft=n.get(st);if(st.version!==Ft.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);const yt=le.getPrimaries(le.workingColorSpace),Pt=E.colorSpace===li?null:le.getPrimaries(E.colorSpace),Jt=E.colorSpace===li||yt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ft=x(E.image,!1,s.maxTextureSize);ft=pe(E,ft);const At=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type);let $t=v(E.internalFormat,At,Xt,E.colorSpace,E.isVideoTexture);Ct(at,E);let Dt;const re=E.mipmaps,Qt=E.isVideoTexture!==!0,ye=Ft.__version===void 0||ut===!0,B=st.dataReady,Et=T(E,ft);if(E.isDepthTexture)$t=_(E.format===Ji,E.type),ye&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,$t,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,$t,ft.width,ft.height,0,At,Xt,null));else if(E.isDataTexture)if(re.length>0){Qt&&ye&&e.texStorage2D(i.TEXTURE_2D,Et,$t,re[0].width,re[0].height);for(let Q=0,z=re.length;Q<z;Q++)Dt=re[Q],Qt?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,At,Xt,Dt.data):e.texImage2D(i.TEXTURE_2D,Q,$t,Dt.width,Dt.height,0,At,Xt,Dt.data);E.generateMipmaps=!1}else Qt?(ye&&e.texStorage2D(i.TEXTURE_2D,Et,$t,ft.width,ft.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,At,Xt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,$t,ft.width,ft.height,0,At,Xt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Qt&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,$t,re[0].width,re[0].height,ft.depth);for(let Q=0,z=re.length;Q<z;Q++)if(Dt=re[Q],E.format!==Pn)if(At!==null)if(Qt){if(B)if(E.layerUpdates.size>0){const wt=gu(Dt.width,Dt.height,E.format,E.type);for(const bt of E.layerUpdates){const Zt=Dt.data.subarray(bt*wt/Dt.data.BYTES_PER_ELEMENT,(bt+1)*wt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,bt,Dt.width,Dt.height,1,At,Zt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Dt.width,Dt.height,ft.depth,At,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,$t,Dt.width,Dt.height,ft.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Dt.width,Dt.height,ft.depth,At,Xt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,$t,Dt.width,Dt.height,ft.depth,0,At,Xt,Dt.data)}else{Qt&&ye&&e.texStorage2D(i.TEXTURE_2D,Et,$t,re[0].width,re[0].height);for(let Q=0,z=re.length;Q<z;Q++)Dt=re[Q],E.format!==Pn?At!==null?Qt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,At,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,$t,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,At,Xt,Dt.data):e.texImage2D(i.TEXTURE_2D,Q,$t,Dt.width,Dt.height,0,At,Xt,Dt.data)}else if(E.isDataArrayTexture)if(Qt){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,$t,ft.width,ft.height,ft.depth),B)if(E.layerUpdates.size>0){const Q=gu(ft.width,ft.height,E.format,E.type);for(const z of E.layerUpdates){const wt=ft.data.subarray(z*Q/ft.data.BYTES_PER_ELEMENT,(z+1)*Q/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,z,ft.width,ft.height,1,At,Xt,wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,At,Xt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,ft.width,ft.height,ft.depth,0,At,Xt,ft.data);else if(E.isData3DTexture)Qt?(ye&&e.texStorage3D(i.TEXTURE_3D,Et,$t,ft.width,ft.height,ft.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,At,Xt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,$t,ft.width,ft.height,ft.depth,0,At,Xt,ft.data);else if(E.isFramebufferTexture){if(ye)if(Qt)e.texStorage2D(i.TEXTURE_2D,Et,$t,ft.width,ft.height);else{let Q=ft.width,z=ft.height;for(let wt=0;wt<Et;wt++)e.texImage2D(i.TEXTURE_2D,wt,$t,Q,z,0,At,Xt,null),Q>>=1,z>>=1}}else if(re.length>0){if(Qt&&ye){const Q=Wt(re[0]);e.texStorage2D(i.TEXTURE_2D,Et,$t,Q.width,Q.height)}for(let Q=0,z=re.length;Q<z;Q++)Dt=re[Q],Qt?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At,Xt,Dt):e.texImage2D(i.TEXTURE_2D,Q,$t,At,Xt,Dt);E.generateMipmaps=!1}else if(Qt){if(ye){const Q=Wt(ft);e.texStorage2D(i.TEXTURE_2D,Et,$t,Q.width,Q.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Xt,ft)}else e.texImage2D(i.TEXTURE_2D,0,$t,At,Xt,ft);m(E)&&f(at),Ft.__version=st.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ht(L,E,q){if(E.image.length!==6)return;const at=mt(L,E),ut=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);const st=n.get(ut);if(ut.version!==st.__version||at===!0){e.activeTexture(i.TEXTURE0+q);const Ft=le.getPrimaries(le.workingColorSpace),yt=E.colorSpace===li?null:le.getPrimaries(E.colorSpace),Pt=E.colorSpace===li||Ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Jt=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,At=[];for(let z=0;z<6;z++)!Jt&&!ft?At[z]=x(E.image[z],!0,s.maxCubemapSize):At[z]=ft?E.image[z].image:E.image[z],At[z]=pe(E,At[z]);const Xt=At[0],$t=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),re=v(E.internalFormat,$t,Dt,E.colorSpace),Qt=E.isVideoTexture!==!0,ye=st.__version===void 0||at===!0,B=ut.dataReady;let Et=T(E,Xt);Ct(i.TEXTURE_CUBE_MAP,E);let Q;if(Jt){Qt&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,re,Xt.width,Xt.height);for(let z=0;z<6;z++){Q=At[z].mipmaps;for(let wt=0;wt<Q.length;wt++){const bt=Q[wt];E.format!==Pn?$t!==null?Qt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt,0,0,bt.width,bt.height,$t,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt,re,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt,0,0,bt.width,bt.height,$t,Dt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt,re,bt.width,bt.height,0,$t,Dt,bt.data)}}}else{if(Q=E.mipmaps,Qt&&ye){Q.length>0&&Et++;const z=Wt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,re,z.width,z.height)}for(let z=0;z<6;z++)if(ft){Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,At[z].width,At[z].height,$t,Dt,At[z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,re,At[z].width,At[z].height,0,$t,Dt,At[z].data);for(let wt=0;wt<Q.length;wt++){const Zt=Q[wt].image[z].image;Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt+1,0,0,Zt.width,Zt.height,$t,Dt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt+1,re,Zt.width,Zt.height,0,$t,Dt,Zt.data)}}else{Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,$t,Dt,At[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,re,$t,Dt,At[z]);for(let wt=0;wt<Q.length;wt++){const bt=Q[wt];Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt+1,0,0,$t,Dt,bt.image[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt+1,re,$t,Dt,bt.image[z])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),st.__version=ut.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Tt(L,E,q,at,ut,st){const Ft=r.convert(q.format,q.colorSpace),yt=r.convert(q.type),Pt=v(q.internalFormat,Ft,yt,q.colorSpace),Jt=n.get(E),ft=n.get(q);if(ft.__renderTarget=E,!Jt.__hasExternalTextures){const At=Math.max(1,E.width>>st),Xt=Math.max(1,E.height>>st);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,Pt,At,Xt,E.depth,0,Ft,yt,null):e.texImage2D(ut,st,Pt,At,Xt,0,Ft,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),se(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ut,ft.__webglTexture,0,ae(E)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ut,ft.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(L,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const at=E.depthTexture,ut=at&&at.isDepthTexture?at.type:null,st=_(E.stencilBuffer,ut),Ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=ae(E);se(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,st,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,st,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,st,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,L)}else{const at=E.textures;for(let ut=0;ut<at.length;ut++){const st=at[ut],Ft=r.convert(st.format,st.colorSpace),yt=r.convert(st.type),Pt=v(st.internalFormat,Ft,yt,st.colorSpace),Jt=ae(E);q&&se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Pt,E.width,E.height):se(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Pt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(E.depthTexture);at.__renderTarget=E,(!at.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);const ut=at.__webglTexture,st=ae(E);if(E.depthTexture.format===Ki)se(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(E.depthTexture.format===Ji)se(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Gt(L){const E=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const at=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){const ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",ut)};at.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=at}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Ht(E.__webglFramebuffer,L)}else if(q){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),vt(E.__webglDepthbuffer[at],L,!1);else{const ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),vt(E.__webglDepthbuffer,L,!1);else{const at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(L,E,q){const at=n.get(L);E!==void 0&&Tt(at.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Gt(L)}function Se(L){const E=L.texture,q=n.get(L),at=n.get(E);L.addEventListener("dispose",w);const ut=L.textures,st=L.isWebGLCubeRenderTarget===!0,Ft=ut.length>1;if(Ft||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,a.memory.textures++),st){q.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[yt]=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)q.__webglFramebuffer[yt][Pt]=i.createFramebuffer()}else q.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let yt=0;yt<E.mipmaps.length;yt++)q.__webglFramebuffer[yt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let yt=0,Pt=ut.length;yt<Pt;yt++){const Jt=n.get(ut[yt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&se(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let yt=0;yt<ut.length;yt++){const Pt=ut[yt];q.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[yt]);const Jt=r.convert(Pt.format,Pt.colorSpace),ft=r.convert(Pt.type),At=v(Pt.internalFormat,Jt,ft,Pt.colorSpace,L.isXRRenderTarget===!0),Xt=ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,At,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,q.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,E);for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)Tt(q.__webglFramebuffer[yt][Pt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt);else Tt(q.__webglFramebuffer[yt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(E)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let yt=0,Pt=ut.length;yt<Pt;yt++){const Jt=ut[yt],ft=n.get(Jt);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),Ct(i.TEXTURE_2D,Jt),Tt(q.__webglFramebuffer,L,Jt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Jt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,at.__webglTexture),Ct(yt,E),E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)Tt(q.__webglFramebuffer[Pt],L,E,i.COLOR_ATTACHMENT0,yt,Pt);else Tt(q.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,yt,0);m(E)&&f(yt),e.unbindTexture()}L.depthBuffer&&Gt(L)}function ee(L){const E=L.textures;for(let q=0,at=E.length;q<at;q++){const ut=E[q];if(m(ut)){const st=b(L),Ft=n.get(ut).__webglTexture;e.bindTexture(st,Ft),f(st),e.unbindTexture()}}}const we=[],H=[];function Re(L){if(L.samples>0){if(se(L)===!1){const E=L.textures,q=L.width,at=L.height;let ut=i.COLOR_BUFFER_BIT;const st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(L),yt=E.length>1;if(yt)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Pt]);const Jt=n.get(E[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,q,at,0,0,q,at,ut,i.NEAREST),c===!0&&(we.length=0,H.length=0,we.push(i.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(we.push(st),H.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Pt]);const Jt=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ae(L){return Math.min(s.maxSamples,L.samples)}function se(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(L){const E=a.render.frame;l.get(L)!==E&&(l.set(L,E),L.update())}function pe(L,E){const q=L.colorSpace,at=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Qi&&q!==li&&(le.getTransfer(q)===ge?(at!==Pn||ut!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=R,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=jt,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=se}function Rg(i,t){function e(n,s=li){let r;const a=le.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Bs)return i.HALF_FLOAT;if(n===tl)return i.ALPHA;if(n===el)return i.RGB;if(n===Pn)return i.RGBA;if(n===nl)return i.LUMINANCE;if(n===il)return i.LUMINANCE_ALPHA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===rl)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===_r||n===xr||n===vr||n===yr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===Jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ua||n===ha||n===da||n===fa||n===pa||n===ma||n===ga||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mr||n===xa||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mr)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===ya||n===Ma||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Cg extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class zi extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pg={type:"move"};class ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(u,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const l=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=l.position.distanceTo(d.position),p=.02,g=.005;u.inputState.pinching&&h>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Dg=\`
void main() {

	gl_Position = vec4( position, 1.0 );

}\`,Lg=\`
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

}\`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ni({vertexShader:Dg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends Pi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,u=null,l=null,d=null,h=null,p=null,g=null;const x=new Ig,m=e.getContextAttributes();let f=null,b=null;const v=[],_=[],T=new Bt;let S=null;const w=new cn;w.viewport=new xe;const C=new cn;C.viewport=new xe;const M=[w,C],y=new Cg;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=v[J];return ht===void 0&&(ht=new ic,v[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=v[J];return ht===void 0&&(ht=new ic,v[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=v[J];return ht===void 0&&(ht=new ic,v[J]=ht),ht.getHandSpace()};function R(J){const ht=_.indexOf(J.inputSource);if(ht===-1)return;const Tt=v[ht];Tt!==void 0&&(Tt.update(J.inputSource,J.frame,u||a),Tt.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let J=0;J<v.length;J++){const ht=_[J];ht!==null&&(_[J]=null,v[J].disconnect(ht))}D=null,U=null,x.reset(),t.setRenderTarget(f),p=null,h=null,d=null,s=null,b=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new hi(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,Tt=null,vt=null;m.depth&&(vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Ji:Ki,Tt=m.stencil?Zi:Ci);const Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new hi(h.textureWidth,h.textureHeight,{format:Pn,type:qn,depthTexture:new Yl(h.textureWidth,h.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(J){for(let ht=0;ht<J.removed.length;ht++){const Tt=J.removed[ht],vt=_.indexOf(Tt);vt>=0&&(_[vt]=null,v[vt].disconnect(Tt))}for(let ht=0;ht<J.added.length;ht++){const Tt=J.added[ht];let vt=_.indexOf(Tt);if(vt===-1){for(let Gt=0;Gt<v.length;Gt++)if(Gt>=_.length){_.push(Tt),vt=Gt;break}else if(_[Gt]===null){_[Gt]=Tt,vt=Gt;break}if(vt===-1)break}const Ht=v[vt];Ht&&Ht.connect(Tt)}}const k=new P,K=new P;function W(J,ht,Tt){k.setFromMatrixPosition(ht.matrixWorld),K.setFromMatrixPosition(Tt.matrixWorld);const vt=k.distanceTo(K),Ht=ht.projectionMatrix.elements,Gt=Tt.projectionMatrix.elements,jt=Ht[14]/(Ht[10]-1),Se=Ht[14]/(Ht[10]+1),ee=(Ht[9]+1)/Ht[5],we=(Ht[9]-1)/Ht[5],H=(Ht[8]-1)/Ht[0],Re=(Gt[8]+1)/Gt[0],ae=jt*H,se=jt*Re,Vt=vt/(-H+Re),pe=Vt*-H;if(ht.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(pe),J.translateZ(Vt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ht[10]===-1)J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Wt=jt+Vt,L=Se+Vt,E=ae-pe,q=se+(vt-pe),at=ee*Se/L*Wt,ut=we*Se/L*Wt;J.projectionMatrix.makePerspective(E,q,at,ut,Wt,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function tt(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ht=J.near,Tt=J.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),y.near=C.near=w.near=ht,y.far=C.far=w.far=Tt,(D!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,U=y.far),w.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,y.layers.mask=w.layers.mask|C.layers.mask;const vt=J.parent,Ht=y.cameras;tt(y,vt);for(let Gt=0;Gt<Ht.length;Gt++)tt(Ht[Gt],vt);Ht.length===2?W(y,w,C):y.projectionMatrix.copy(w.projectionMatrix),it(J,y,vt)};function it(J,ht,Tt){Tt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(Tt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ea*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(J){c=J,h!==null&&(h.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let _t=null;function Ct(J,ht){if(l=ht.getViewerPose(u||a),g=ht,l!==null){const Tt=l.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let vt=!1;Tt.length!==y.cameras.length&&(y.cameras.length=0,vt=!0);for(let Gt=0;Gt<Tt.length;Gt++){const jt=Tt[Gt];let Se=null;if(p!==null)Se=p.getViewport(jt);else{const we=d.getViewSubImage(h,jt);Se=we.viewport,Gt===0&&(t.setRenderTargetTextures(b,we.colorTexture,h.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(b))}let ee=M[Gt];ee===void 0&&(ee=new cn,ee.layers.enable(Gt),ee.viewport=new xe,M[Gt]=ee),ee.matrix.fromArray(jt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(jt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Se.x,Se.y,Se.width,Se.height),Gt===0&&(y.matrix.copy(ee.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),vt===!0&&y.cameras.push(ee)}const Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Gt=d.getDepthInformation(Tt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,s.renderState)}}for(let Tt=0;Tt<v.length;Tt++){const vt=_[Tt],Ht=v[Tt];vt!==null&&Ht!==void 0&&Ht.update(vt,ht,u||a)}_t&&_t(J,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const mt=new kl;mt.setAnimationLoop(Ct),this.setAnimationLoop=function(J){_t=J},this.dispose=function(){}}}const ki=new Hn,Ng=new ie;function Fg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Nl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),l(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,b,v):f.isSpriteMaterial?u(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=t.get(f),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,ki.copy(_),ki.x*=-1,ki.y*=-1,ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(ki)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Og(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){const _=v.program;n.uniformBlockBinding(b,_)}function u(b,v){let _=s[b.id];_===void 0&&(g(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",m));const T=v.program;n.updateUBOMapping(b,T);const S=t.render.frame;r[b.id]!==S&&(h(b),r[b.id]=S)}function l(b){const v=d();b.__bindingPointIndex=v;const _=i.createBuffer(),T=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const v=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,w=_.length;S<w;S++){const C=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,y=C.length;M<y;M++){const D=C[M];if(p(D,S,M,T)===!0){const U=D.__offset,R=Array.isArray(D.value)?D.value:[D.value];let N=0;for(let V=0;V<R.length;V++){const k=R[V],K=x(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+N,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,v,_,T){const S=b.value,w=v+"_"+_;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{const C=T[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[w]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(b){const v=b.uniforms;let _=0;const T=16;for(let w=0,C=v.length;w<C;w++){const M=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,D=M.length;y<D;y++){const U=M[y],R=Array.isArray(U.value)?U.value:[U.value];for(let N=0,V=R.length;N<V;N++){const k=R[N],K=x(k),W=_%T,tt=W%K.boundary,it=W+tt;_+=tt,it!==0&&T-it<K.storage&&(_+=T-it),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=K.storage}}}const S=_%T;return S>0&&(_+=T-S),b.__size=_,b.__cache={},this}function x(b){const v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){const v=b.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:u,dispose:f}}class _u{constructor(t={}){const{canvas:e=rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=$n,this.toneMappingExposure=1;const _=this;let T=!1,S=0,w=0,C=null,M=-1,y=null;const D=new xe,U=new xe;let R=null;const N=new Yt(0);let V=0,k=e.width,K=e.height,W=1,tt=null,it=null;const _t=new xe(0,0,k,K),Ct=new xe(0,0,k,K);let mt=!1;const J=new qa;let ht=!1,Tt=!1;const vt=new ie,Ht=new ie,Gt=new P,jt=new xe,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function we(){return C===null?W:1}let H=n;function Re(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",\`three.js r\${Bn}\`),e.addEventListener("webglcontextlost",z,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),H===null){const F="webgl2";if(H=Re(F,A),H===null)throw Re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ae,se,Vt,pe,Wt,L,E,q,at,ut,st,Ft,yt,Pt,Jt,ft,At,Xt,$t,Dt,re,Qt,ye,B;function Et(){ae=new Gp(H),ae.init(),Qt=new Rg(H,ae),se=new Op(H,ae,t,Qt),Vt=new wg(H,ae),se.reverseDepthBuffer&&h&&Vt.buffers.depth.setReversed(!0),pe=new $p(H),Wt=new ug,L=new Ag(H,ae,Vt,Wt,se,Qt,pe),E=new zp(_),q=new Vp(_),at=new Ld(H),ye=new Np(H,at),ut=new Wp(H,at,pe,ye),st=new Yp(H,ut,at,pe),$t=new qp(H,se,L),ft=new Bp(Wt),Ft=new lg(_,E,q,ae,se,ye,ft),yt=new Fg(_,Wt),Pt=new dg,Jt=new xg(ae),Xt=new Up(_,E,q,Vt,st,p,c),At=new Sg(_,st,se),B=new Og(H,pe,se,Vt),Dt=new Fp(H,ae,pe),re=new Xp(H,ae,pe),pe.programs=Ft.programs,_.capabilities=se,_.extensions=ae,_.properties=Wt,_.renderLists=Pt,_.shadowMap=At,_.state=Vt,_.info=pe}Et();const Q=new Ug(_,H);this.xr=Q,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(k,K,!1))},this.getSize=function(A){return A.set(k,K)},this.setSize=function(A,F,j=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,K=F,e.width=Math.floor(A*W),e.height=Math.floor(F*W),j===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(k*W,K*W).floor()},this.setDrawingBufferSize=function(A,F,j){k=A,K=F,W=j,e.width=Math.floor(A*j),e.height=Math.floor(F*j),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(_t)},this.setViewport=function(A,F,j,Z){A.isVector4?_t.set(A.x,A.y,A.z,A.w):_t.set(A,F,j,Z),Vt.viewport(D.copy(_t).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Ct)},this.setScissor=function(A,F,j,Z){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,F,j,Z),Vt.scissor(U.copy(Ct).multiplyScalar(W).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){Vt.setScissorTest(mt=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(A=!0,F=!0,j=!0){let Z=0;if(A){let G=!1;if(C!==null){const xt=C.texture.format;G=xt===Zo||xt===jo||xt===Yo}if(G){const xt=C.texture.type,dt=xt===qn||xt===Ci||xt===Os||xt===Zi||xt===$o||xt===qo,Nt=Xt.getClearColor(),Lt=Xt.getClearAlpha(),qt=Nt.r,Kt=Nt.g,Ut=Nt.b;dt?(g[0]=qt,g[1]=Kt,g[2]=Ut,g[3]=Lt,H.clearBufferuiv(H.COLOR,0,g)):(x[0]=qt,x[1]=Kt,x[2]=Ut,x[3]=Lt,H.clearBufferiv(H.COLOR,0,x))}else Z|=H.COLOR_BUFFER_BIT}F&&(Z|=H.DEPTH_BUFFER_BIT),j&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Pt.dispose(),Jt.dispose(),Wt.dispose(),E.dispose(),q.dispose(),st.dispose(),ye.dispose(),B.dispose(),Ft.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ur),Q.removeEventListener("sessionend",Ns),Xe.stop()};function z(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=pe.autoReset,F=At.enabled,j=At.autoUpdate,Z=At.needsUpdate,G=At.type;Et(),pe.autoReset=A,At.enabled=F,At.autoUpdate=j,At.needsUpdate=Z,At.type=G}function bt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){const F=A.target;F.removeEventListener("dispose",Zt),Ee(F)}function Ee(A){Be(A),Wt.remove(A)}function Be(A){const F=Wt.get(A).programs;F!==void 0&&(F.forEach(function(j){Ft.releaseProgram(j)}),A.isShaderMaterial&&Ft.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,j,Z,G,xt){F===null&&(F=Se);const dt=G.isMesh&&G.matrixWorld.determinant()<0,Nt=Xi(A,F,j,Z,G);Vt.setMaterial(Z,dt);let Lt=j.index,qt=1;if(Z.wireframe===!0){if(Lt=ut.getWireframeAttribute(j),Lt===void 0)return;qt=2}const Kt=j.drawRange,Ut=j.attributes.position;let ce=Kt.start*qt,me=(Kt.start+Kt.count)*qt;xt!==null&&(ce=Math.max(ce,xt.start*qt),me=Math.min(me,(xt.start+xt.count)*qt)),Lt!==null?(ce=Math.max(ce,0),me=Math.min(me,Lt.count)):Ut!=null&&(ce=Math.max(ce,0),me=Math.min(me,Ut.count));const Me=me-ce;if(Me<0||Me===1/0)return;ye.setup(G,Z,Nt,j,Lt);let $e,he=Dt;if(Lt!==null&&($e=at.get(Lt),he=re,he.setIndex($e)),G.isMesh)Z.wireframe===!0?(Vt.setLineWidth(Z.wireframeLinewidth*we()),he.setMode(H.LINES)):he.setMode(H.TRIANGLES);else if(G.isLine){let zt=Z.linewidth;zt===void 0&&(zt=1),Vt.setLineWidth(zt*we()),G.isLineSegments?he.setMode(H.LINES):G.isLineLoop?he.setMode(H.LINE_LOOP):he.setMode(H.LINE_STRIP)}else G.isPoints?he.setMode(H.POINTS):G.isSprite&&he.setMode(H.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)he.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const zt=G._multiDrawStarts,wn=G._multiDrawCounts,de=G._multiDrawCount,hn=Lt?at.get(Lt).bytesPerElement:1,ai=Wt.get(Z).currentProgram.getUniforms();for(let Ke=0;Ke<de;Ke++)ai.setValue(H,"_gl_DrawID",Ke),he.render(zt[Ke]/hn,wn[Ke])}else if(G.isInstancedMesh)he.renderInstances(ce,Me,G.count);else if(j.isInstancedBufferGeometry){const zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,wn=Math.min(j.instanceCount,zt);he.renderInstances(ce,Me,wn)}else he.render(ce,Me)};function fe(A,F,j){A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,Fs(A,F,j),A.side=zn,A.needsUpdate=!0,Fs(A,F,j),A.side=Ye):Fs(A,F,j)}this.compile=function(A,F,j=null){j===null&&(j=A),f=Jt.get(j),f.init(F),v.push(f),j.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),A!==j&&A.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();const Z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const xt=G.material;if(xt)if(Array.isArray(xt))for(let dt=0;dt<xt.length;dt++){const Nt=xt[dt];fe(Nt,j,G),Z.add(Nt)}else fe(xt,j,G),Z.add(xt)}),v.pop(),f=null,Z},this.compileAsync=function(A,F,j=null){const Z=this.compile(A,F,j);return new Promise(G=>{function xt(){if(Z.forEach(function(dt){Wt.get(dt).currentProgram.isReady()&&Z.delete(dt)}),Z.size===0){G(A);return}setTimeout(xt,10)}ae.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let mn=null;function En(A){mn&&mn(A)}function ur(){Xe.stop()}function Ns(){Xe.start()}const Xe=new kl;Xe.setAnimationLoop(En),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(A){mn=A,Q.setAnimationLoop(A),A===null?Xe.stop():Xe.start()},Q.addEventListener("sessionstart",ur),Q.addEventListener("sessionend",Ns),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(F),F=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,C),f=Jt.get(A,v.length),f.init(F),v.push(f),Ht.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Ht),Tt=this.localClippingEnabled,ht=ft.init(this.clippingPlanes,Tt),m=Pt.get(A,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){const xt=_.xr.getDepthSensingMesh();xt!==null&&Ae(xt,F,-1/0,_.sortObjects)}Ae(A,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,it),ee=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ee&&Xt.addToRenderList(m,A),this.info.render.frame++,ht===!0&&ft.beginShadows();const j=f.state.shadowsArray;At.render(j,A,F),ht===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,G=m.transmissive;if(f.setupLights(),F.isArrayCamera){const xt=F.cameras;if(G.length>0)for(let dt=0,Nt=xt.length;dt<Nt;dt++){const Lt=xt[dt];Ro(Z,G,A,Lt)}ee&&Xt.render(A);for(let dt=0,Nt=xt.length;dt<Nt;dt++){const Lt=xt[dt];Wi(m,A,Lt,Lt.viewport)}}else G.length>0&&Ro(Z,G,A,F),ee&&Xt.render(A),Wi(m,A,F);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,F),ye.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(f=v[v.length-1],ht===!0&&ft.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ae(A,F,j,Z){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){Z&&jt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ht);const dt=st.update(A),Nt=A.material;Nt.visible&&m.push(A,dt,Nt,j,jt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){const dt=st.update(A),Nt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),jt.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),jt.copy(dt.boundingSphere.center)),jt.applyMatrix4(A.matrixWorld).applyMatrix4(Ht)),Array.isArray(Nt)){const Lt=dt.groups;for(let qt=0,Kt=Lt.length;qt<Kt;qt++){const Ut=Lt[qt],ce=Nt[Ut.materialIndex];ce&&ce.visible&&m.push(A,dt,ce,j,jt.z,Ut)}}else Nt.visible&&m.push(A,dt,Nt,j,jt.z,null)}}const xt=A.children;for(let dt=0,Nt=xt.length;dt<Nt;dt++)Ae(xt[dt],F,j,Z)}function Wi(A,F,j,Z){const G=A.opaque,xt=A.transmissive,dt=A.transparent;f.setupLightsView(j),ht===!0&&ft.setGlobalState(_.clippingPlanes,j),Z&&Vt.viewport(D.copy(Z)),G.length>0&&Si(G,F,j),xt.length>0&&Si(xt,F,j),dt.length>0&&Si(dt,F,j),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function Ro(A,F,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new hi(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Bs:qn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const xt=f.state.transmissionRenderTarget[Z.id],dt=Z.viewport||D;xt.setSize(dt.z,dt.w);const Nt=_.getRenderTarget();_.setRenderTarget(xt),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ee&&Xt.render(j);const Lt=_.toneMapping;_.toneMapping=$n;const qt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),ht===!0&&ft.setGlobalState(_.clippingPlanes,Z),Si(A,j,Z),L.updateMultisampleRenderTarget(xt),L.updateRenderTargetMipmap(xt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ut=0,ce=F.length;Ut<ce;Ut++){const me=F[Ut],Me=me.object,$e=me.geometry,he=me.material,zt=me.group;if(he.side===Ye&&Me.layers.test(Z.layers)){const wn=he.side;he.side=qe,he.needsUpdate=!0,oi(Me,j,Z,$e,he,zt),he.side=wn,he.needsUpdate=!0,Kt=!0}}Kt===!0&&(L.updateMultisampleRenderTarget(xt),L.updateRenderTargetMipmap(xt))}_.setRenderTarget(Nt),_.setClearColor(N,V),qt!==void 0&&(Z.viewport=qt),_.toneMapping=Lt}function Si(A,F,j){const Z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,xt=A.length;G<xt;G++){const dt=A[G],Nt=dt.object,Lt=dt.geometry,qt=Z===null?dt.material:Z,Kt=dt.group;Nt.layers.test(j.layers)&&oi(Nt,F,j,Lt,qt,Kt)}}function oi(A,F,j,Z,G,xt){A.onBeforeRender(_,F,j,Z,G,xt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,F,j,Z,A,xt),G.transparent===!0&&G.side===Ye&&G.forceSinglePass===!1?(G.side=qe,G.needsUpdate=!0,_.renderBufferDirect(j,F,Z,G,A,xt),G.side=zn,G.needsUpdate=!0,_.renderBufferDirect(j,F,Z,G,A,xt),G.side=Ye):_.renderBufferDirect(j,F,Z,G,A,xt),A.onAfterRender(_,F,j,Z,G,xt)}function Fs(A,F,j){F.isScene!==!0&&(F=Se);const Z=Wt.get(A),G=f.state.lights,xt=f.state.shadowsArray,dt=G.state.version,Nt=Ft.getParameters(A,G.state,xt,F,j),Lt=Ft.getProgramCacheKey(Nt);let qt=Z.programs;Z.environment=A.isMeshStandardMaterial?F.environment:null,Z.fog=F.fog,Z.envMap=(A.isMeshStandardMaterial?q:E).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",Zt),qt=new Map,Z.programs=qt);let Kt=qt.get(Lt);if(Kt!==void 0){if(Z.currentProgram===Kt&&Z.lightsStateVersion===dt)return hr(A,Nt),Kt}else Nt.uniforms=Ft.getUniforms(A),A.onBeforeCompile(Nt,_),Kt=Ft.acquireProgram(Nt,Lt),qt.set(Lt,Kt),Z.uniforms=Nt.uniforms;const Ut=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=ft.uniform),hr(A,Nt),Z.needsLights=dr(A),Z.lightsStateVersion=dt,Z.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.lightProbe.value=G.state.probe,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.directionalShadowMap.value=G.state.directionalShadowMap,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotShadowMap.value=G.state.spotShadowMap,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMap.value=G.state.pointShadowMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Kt,Z.uniformsList=null,Kt}function Co(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function hr(A,F){const j=Wt.get(A);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function Xi(A,F,j,Z,G){F.isScene!==!0&&(F=Se),L.resetTextureUnits();const xt=F.fog,dt=Z.isMeshStandardMaterial?F.environment:null,Nt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Qi,Lt=(Z.isMeshStandardMaterial?q:E).get(Z.envMap||dt),qt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Kt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ut=!!j.morphAttributes.position,ce=!!j.morphAttributes.normal,me=!!j.morphAttributes.color;let Me=$n;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Me=_.toneMapping);const $e=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,he=$e!==void 0?$e.length:0,zt=Wt.get(Z),wn=f.state.lights;if(ht===!0&&(Tt===!0||A!==y)){const rn=A===y&&Z.id===M;ft.setState(Z,A,rn)}let de=!1;Z.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==wn.state.version||zt.outputColorSpace!==Nt||G.isBatchedMesh&&zt.batching===!1||!G.isBatchedMesh&&zt.batching===!0||G.isBatchedMesh&&zt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&zt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&zt.instancing===!1||!G.isInstancedMesh&&zt.instancing===!0||G.isSkinnedMesh&&zt.skinning===!1||!G.isSkinnedMesh&&zt.skinning===!0||G.isInstancedMesh&&zt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&zt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&zt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&zt.instancingMorph===!1&&G.morphTexture!==null||zt.envMap!==Lt||Z.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ft.numPlanes||zt.numIntersection!==ft.numIntersection)||zt.vertexAlphas!==qt||zt.vertexTangents!==Kt||zt.morphTargets!==Ut||zt.morphNormals!==ce||zt.morphColors!==me||zt.toneMapping!==Me||zt.morphTargetsCount!==he)&&(de=!0):(de=!0,zt.__version=Z.version);let hn=zt.currentProgram;de===!0&&(hn=Fs(Z,F,G));let ai=!1,Ke=!1,Ei=!1;const be=hn.getUniforms(),gn=zt.uniforms;if(Vt.useProgram(hn.program)&&(ai=!0,Ke=!0,Ei=!0),Z.id!==M&&(M=Z.id,Ke=!0),ai||y!==A){Vt.buffers.depth.getReversed()?(vt.copy(A.projectionMatrix),ad(vt),cd(vt),be.setValue(H,"projectionMatrix",vt)):be.setValue(H,"projectionMatrix",A.projectionMatrix),be.setValue(H,"viewMatrix",A.matrixWorldInverse);const Fn=be.map.cameraPosition;Fn!==void 0&&Fn.setValue(H,Gt.setFromMatrixPosition(A.matrixWorld)),se.logarithmicDepthBuffer&&be.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&be.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,Ke=!0,Ei=!0)}if(G.isSkinnedMesh){be.setOptional(H,G,"bindMatrix"),be.setOptional(H,G,"bindMatrixInverse");const rn=G.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),be.setValue(H,"boneTexture",rn.boneTexture,L))}G.isBatchedMesh&&(be.setOptional(H,G,"batchingTexture"),be.setValue(H,"batchingTexture",G._matricesTexture,L),be.setOptional(H,G,"batchingIdTexture"),be.setValue(H,"batchingIdTexture",G._indirectTexture,L),be.setOptional(H,G,"batchingColorTexture"),G._colorsTexture!==null&&be.setValue(H,"batchingColorTexture",G._colorsTexture,L));const wi=j.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&$t.update(G,j,hn),(Ke||zt.receiveShadow!==G.receiveShadow)&&(zt.receiveShadow=G.receiveShadow,be.setValue(H,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(gn.envMap.value=Lt,gn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),Ke&&(be.setValue(H,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Vc(gn,Ei),xt&&Z.fog===!0&&yt.refreshFogUniforms(gn,xt),yt.refreshMaterialUniforms(gn,Z,W,K,f.state.transmissionRenderTarget[A.id]),qr.upload(H,Co(zt),gn,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qr.upload(H,Co(zt),gn,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&be.setValue(H,"center",G.center),be.setValue(H,"modelViewMatrix",G.modelViewMatrix),be.setValue(H,"normalMatrix",G.normalMatrix),be.setValue(H,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const rn=Z.uniformsGroups;for(let Fn=0,On=rn.length;Fn<On;Fn++){const fr=rn[Fn];B.update(fr,hn),B.bind(fr,hn)}}return hn}function Vc(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function dr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,F,j){Wt.get(A.texture).__webglTexture=F,Wt.get(A.depthTexture).__webglTexture=j;const Z=Wt.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const j=Wt.get(A);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,j=0){C=A,S=F,w=j;let Z=!0,G=null,xt=!1,dt=!1;if(A){const Lt=Wt.get(A);if(Lt.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(H.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Lt.__hasExternalTextures)L.rebindTextures(A,Wt.get(A.texture).__webglTexture,Wt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ut=A.depthTexture;if(Lt.__boundDepthTexture!==Ut){if(Ut!==null&&Wt.has(Ut)&&(A.width!==Ut.image.width||A.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(dt=!0);const Kt=Wt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[F])?G=Kt[F][j]:G=Kt[F],xt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?G=Wt.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?G=Kt[j]:G=Kt,D.copy(A.viewport),U.copy(A.scissor),R=A.scissorTest}else D.copy(_t).multiplyScalar(W).floor(),U.copy(Ct).multiplyScalar(W).floor(),R=mt;if(Vt.bindFramebuffer(H.FRAMEBUFFER,G)&&Z&&Vt.drawBuffers(A,G),Vt.viewport(D),Vt.scissor(U),Vt.setScissorTest(R),xt){const Lt=Wt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,j)}else if(dt){const Lt=Wt.get(A.texture),qt=F||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Lt.__webglTexture,j||0,qt)}M=-1},this.readRenderTargetPixels=function(A,F,j,Z,G,xt,dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(Nt=Nt[dt]),Nt){Vt.bindFramebuffer(H.FRAMEBUFFER,Nt);try{const Lt=A.texture,qt=Lt.format,Kt=Lt.type;if(!se.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Z&&j>=0&&j<=A.height-G&&H.readPixels(F,j,Z,G,Qt.convert(qt),Qt.convert(Kt),xt)}finally{const Lt=C!==null?Wt.get(C).__webglFramebuffer:null;Vt.bindFramebuffer(H.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,F,j,Z,G,xt,dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(Nt=Nt[dt]),Nt){const Lt=A.texture,qt=Lt.format,Kt=Lt.type;if(!se.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-Z&&j>=0&&j<=A.height-G){Vt.bindFramebuffer(H.FRAMEBUFFER,Nt);const Ut=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ut),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels(F,j,Z,G,Qt.convert(qt),Qt.convert(Kt),0);const ce=C!==null?Wt.get(C).__webglFramebuffer:null;Vt.bindFramebuffer(H.FRAMEBUFFER,ce);const me=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await od(H,me,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ut),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.deleteBuffer(Ut),H.deleteSync(me),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,j=0){A.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const Z=Math.pow(2,-j),G=Math.floor(A.image.width*Z),xt=Math.floor(A.image.height*Z),dt=F!==null?F.x:0,Nt=F!==null?F.y:0;L.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,dt,Nt,G,xt),Vt.unbindTexture()},this.copyTextureToTexture=function(A,F,j=null,Z=null,G=0){A.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],F=arguments[2],G=arguments[3]||0,j=null);let xt,dt,Nt,Lt,qt,Kt,Ut,ce,me;const Me=A.isCompressedTexture?A.mipmaps[G]:A.image;j!==null?(xt=j.max.x-j.min.x,dt=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Lt=j.min.x,qt=j.min.y,Kt=j.isBox3?j.min.z:0):(xt=Me.width,dt=Me.height,Nt=Me.depth||1,Lt=0,qt=0,Kt=0),Z!==null?(Ut=Z.x,ce=Z.y,me=Z.z):(Ut=0,ce=0,me=0);const $e=Qt.convert(F.format),he=Qt.convert(F.type);let zt;F.isData3DTexture?(L.setTexture3D(F,0),zt=H.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),zt=H.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),zt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,F.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,F.unpackAlignment);const wn=H.getParameter(H.UNPACK_ROW_LENGTH),de=H.getParameter(H.UNPACK_IMAGE_HEIGHT),hn=H.getParameter(H.UNPACK_SKIP_PIXELS),ai=H.getParameter(H.UNPACK_SKIP_ROWS),Ke=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Me.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Lt),H.pixelStorei(H.UNPACK_SKIP_ROWS,qt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Kt);const Ei=A.isDataArrayTexture||A.isData3DTexture,be=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const gn=Wt.get(A),wi=Wt.get(F),rn=Wt.get(gn.__renderTarget),Fn=Wt.get(wi.__renderTarget);Vt.bindFramebuffer(H.READ_FRAMEBUFFER,rn.__webglFramebuffer),Vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<Nt;On++)Ei&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.get(A).__webglTexture,G,Kt+On),A.isDepthTexture?(be&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.get(F).__webglTexture,G,me+On),H.blitFramebuffer(Lt,qt,xt,dt,Ut,ce,xt,dt,H.DEPTH_BUFFER_BIT,H.NEAREST)):be?H.copyTexSubImage3D(zt,G,Ut,ce,me+On,Lt,qt,xt,dt):H.copyTexSubImage2D(zt,G,Ut,ce,me+On,Lt,qt,xt,dt);Vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else be?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(zt,G,Ut,ce,me,xt,dt,Nt,$e,he,Me.data):F.isCompressedArrayTexture?H.compressedTexSubImage3D(zt,G,Ut,ce,me,xt,dt,Nt,$e,Me.data):H.texSubImage3D(zt,G,Ut,ce,me,xt,dt,Nt,$e,he,Me):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,G,Ut,ce,xt,dt,$e,he,Me.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,G,Ut,ce,Me.width,Me.height,$e,Me.data):H.texSubImage2D(H.TEXTURE_2D,G,Ut,ce,xt,dt,$e,he,Me);H.pixelStorei(H.UNPACK_ROW_LENGTH,wn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,de),H.pixelStorei(H.UNPACK_SKIP_PIXELS,hn),H.pixelStorei(H.UNPACK_SKIP_ROWS,ai),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ke),G===0&&F.generateMipmaps&&H.generateMipmap(zt),Vt.unbindTexture()},this.copyTextureToTexture3D=function(A,F,j=null,Z=null,G=0){return A.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],F=arguments[3],G=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,j,Z,G)},this.initRenderTarget=function(A){Wt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Vt.unbindTexture()},this.resetState=function(){S=0,w=0,C=null,Vt.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class sc extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new P;class jr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xu extends Ii{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vs;const qs=new P,ys=new P,Ms=new P,bs=new Bt,Ys=new Bt,vu=new ie,Zr=new P,js=new P,Kr=new P,yu=new Bt,rc=new Bt,Mu=new Bt;class zg extends De{constructor(t=new xu){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bg(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new jr(n,3,0,!1)),vs.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),vu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ms.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Jr(Zr.set(-.5,-.5,0),Ms,a,ys,s,r),Jr(js.set(.5,-.5,0),Ms,a,ys,s,r),Jr(Kr.set(.5,.5,0),Ms,a,ys,s,r),yu.set(0,0),rc.set(1,0),Mu.set(1,1);let o=t.ray.intersectTriangle(Zr,js,Kr,!1,qs);if(o===null&&(Jr(js.set(-.5,.5,0),Ms,a,ys,s,r),rc.set(0,1),o=t.ray.intersectTriangle(Zr,Kr,js,!1,qs),o===null))return;const c=t.ray.origin.distanceTo(qs);c<t.near||c>t.far||e.push({distance:c,point:qs.clone(),uv:Ue.getInterpolation(qs,Zr,js,Kr,yu,rc,Mu,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Jr(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*bs.x-s*bs.y,Ys.y=s*bs.x+r*bs.y):Ys.copy(bs),i.copy(t),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(vu)}class bu extends Ii{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qr=new P,to=new P,Su=new ie,Zs=new Gs,eo=new Vs,oc=new P,Eu=new P;class kg extends De{constructor(t=new an,e=new bu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qr.fromBufferAttribute(e,s-1),to.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qr.distanceTo(to);t.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Su.copy(s).invert(),Zs.copy(t.ray).applyMatrix4(Su);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=this.isLineSegments?2:1,l=n.index,h=n.attributes.position;if(l!==null){const p=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=u){const f=l.getX(x),b=l.getX(x+1),v=no(this,t,Zs,c,f,b);v&&e.push(v)}if(this.isLineLoop){const x=l.getX(g-1),m=l.getX(p),f=no(this,t,Zs,c,x,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=u){const f=no(this,t,Zs,c,x,x+1);f&&e.push(f)}if(this.isLineLoop){const x=no(this,t,Zs,c,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function no(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Qr.fromBufferAttribute(a,s),to.fromBufferAttribute(a,r),e.distanceSqToSegment(Qr,to,oc,Eu)>n)return;oc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(oc);if(!(c<t.near||c>t.far))return{distance:c,point:Eu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const wu=new P,Tu=new P;class Hg extends kg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wu.fromBufferAttribute(e,s),Tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wu.distanceTo(Tu);t.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Au extends tn{constructor(t,e,n,s,r,a,o,c,u){super(t,e,n,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ks extends an{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],d=[],h=[],p=[];let g=0;const x=[],m=n/2;let f=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(p,2));function b(){const _=new P,T=new P;let S=0;const w=(e-t)/n;for(let C=0;C<=r;C++){const M=[],y=C/r,D=y*(e-t)+t;for(let U=0;U<=s;U++){const R=U/s,N=R*c+o,V=Math.sin(N),k=Math.cos(N);T.x=D*V,T.y=-y*n+m,T.z=D*k,d.push(T.x,T.y,T.z),_.set(V,w,k).normalize(),h.push(_.x,_.y,_.z),p.push(R,1-y),M.push(g++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){const y=x[M][C],D=x[M+1][C],U=x[M+1][C+1],R=x[M][C+1];(t>0||M!==0)&&(l.push(y,D,R),S+=3),(e>0||M!==r-1)&&(l.push(D,U,R),S+=3)}u.addGroup(f,S,0),f+=S}function v(_){const T=g,S=new Bt,w=new P;let C=0;const M=_===!0?t:e,y=_===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*y,0),h.push(0,y,0),p.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const N=U/s*c+o,V=Math.cos(N),k=Math.sin(N);w.x=M*k,w.y=m*y,w.z=M*V,d.push(w.x,w.y,w.z),h.push(0,y,0),S.x=V*.5+.5,S.y=k*.5*y+.5,p.push(S.x,S.y),g++}for(let U=0;U<s;U++){const R=T+U,N=D+U;_===!0?l.push(N,N+1,R):l.push(N+1,N,R),C+=3}u.addGroup(f,C,_===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ac extends Ks{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ac(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class io extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let u=0;const l=[],d=new P,h=new P,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const b=[],v=f/n;let _=0;f===0&&a===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const S=T/e;d.x=-t*Math.cos(s+S*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+S*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(S+_,1-v),b.push(u++)}l.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){const v=l[f][b+1],_=l[f][b],T=l[f+1][b],S=l[f+1][b+1];(f!==0||a>0)&&p.push(v,_,S),(f!==n-1||c<Math.PI)&&p.push(_,T,S)}this.setIndex(p),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new io(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cc extends Ii{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class so extends cc{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lc extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vg extends lc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const uc=new ie,Ru=new P,Cu=new P;class Pu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Du=new ie,Js=new P,hc=new P;class Gg extends Pu{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Js.setFromMatrixPosition(t.matrixWorld),n.position.copy(Js),hc.copy(n.position),hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hc),n.updateMatrixWorld(),s.makeTranslation(-Js.x,-Js.y,-Js.z),Du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}}class Wg extends lc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xg extends Pu{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $g extends lc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Xg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Lu=new ie;class qg{constructor(t,e,n=0,s=1/0){this.ray=new Gs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(t,e=!0,n=[]){return dc(t,this,n,e),n.sort(Iu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dc(t[s],this,n,e);return n.sort(Iu),n}}function Iu(i,t){return i.distance-t.distance}function dc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)dc(r[a],t,e,!0)}}class Uu{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Nu=new P,ro=new P;class ii{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Nu.subVectors(t,this.start),ro.subVectors(this.end,this.start);const n=ro.dot(ro);let r=ro.dot(Nu)/n;return e&&(r=Ge(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Yg extends Hg{constructor(t=10,e=10,n=4473924,s=8947848){n=new Yt(n),s=new Yt(s);const r=e/2,a=t/e,o=t/2,c=[],u=[];for(let h=0,p=0,g=-o;h<=e;h++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const x=h===r?n:s;x.toArray(u,p),p+=3,x.toArray(u,p),p+=3,x.toArray(u,p),p+=3,x.toArray(u,p),p+=3}const l=new an;l.setAttribute("position",new We(c,3)),l.setAttribute("color",new We(u,3));const d=new bu({vertexColors:!0,toneMapped:!1});super(l,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class jg extends Pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bn}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bn);const Fu={type:"change"},fc={type:"start"},Ou={type:"end"},oo=new Gs,Bu=new Vn,Zg=Math.cos(70*sd.DEG2RAD),Oe=new P,ln=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pc=1e-6;class Kg extends jg{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:on.ROTATE,MIDDLE:on.DOLLY,RIGHT:on.PAN},this.touches={ONE:An.ROTATE,TWO:An.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new xn,this._lastTargetPosition=new P,this._quat=new xn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Uu,this._sphericalDelta=new Uu,this._scale=1,this._panOffset=new P,this._rotateStart=new Bt,this._rotateEnd=new Bt,this._rotateDelta=new Bt,this._panStart=new Bt,this._panEnd=new Bt,this._panDelta=new Bt,this._dollyStart=new Bt,this._dollyEnd=new Bt,this._dollyDelta=new Bt,this._dollyDirection=new P,this._mouse=new Bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Qg.bind(this),this._onPointerDown=Jg.bind(this),this._onPointerUp=t_.bind(this),this._onContextMenu=a_.bind(this),this._onMouseWheel=i_.bind(this),this._onKeyDown=s_.bind(this),this._onTouchStart=r_.bind(this),this._onTouchMove=o_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=n_.bind(this),this._interceptControlDown=c_.bind(this),this._interceptControlUp=l_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fu),this.update(),this.state=ve.NONE}update(t=null){const e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Oe.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const u=new P(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),a=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(oo.origin.copy(this.object.position),oo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oo.direction))<Zg?this.object.lookAt(this.target):(Bu.setFromNormalAndCoplanarPoint(this.object.up,this.target),oo.intersectPlane(Bu,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pc||this._lastTargetPosition.distanceToSquared(this.target)>pc?(this.dispatchEvent(Fu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Oe.copy(s).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Jg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Qg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function t_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ou),this.state=ve.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function e_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case on.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case on.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case on.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(fc)}function n_(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function i_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(fc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ou))}function s_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function r_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case An.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case An.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case An.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case An.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(fc)}function o_(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function a_(i){this.enabled!==!1&&i.preventDefault()}function c_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class u_ extends sc{constructor(){super();const t=new ds;t.deleteAttribute("uv");const e=new cc({side:qe}),n=new cc,s=new Wg(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ue(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ue(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new ue(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new ue(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const u=new ue(t,n);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);const l=new ue(t,n);l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),this.add(l);const d=new ue(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const h=new ue(t,Ss(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const p=new ue(t,Ss(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new ue(t,Ss(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new ue(t,Ss(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new ue(t,Ss(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new ue(t,Ss(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ss(i){const t=new _i;return t.color.setScalar(i),t}function Wn(i,t){return t.kind==="f32"?new Float32Array(i,t.offset,t.length):t.kind==="u32"?new Uint32Array(i,t.offset,t.length):new Uint16Array(i,t.offset,t.length)}const zu=0,h_=1,d_=2,ku=2,mc=1.25,Hu=1,Qs=6*4+4+4,ao=65535,f_=Math.pow(2,-24),gc=Symbol("SKIP_GENERATION");function p_(i){return i.index?i.index.count:i.attributes.position.count}function Es(i){return p_(i)/3}function m_(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function g_(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=m_(e,n);i.setIndex(new He(s,1));for(let r=0;r<e;r++)s[r]=r}}function Vu(i,t){const e=Es(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,a=Math.max(0,s),o=Math.min(e,r)-a;return[{offset:Math.floor(a),count:Math.floor(o)}]}function Gu(i,t){if(!i.groups||!i.groups.length)return Vu(i,t);const e=[],n=new Set,s=t||i.drawRange,r=s.start/3,a=(s.start+s.count)/3;for(const c of i.groups){const u=c.start/3,l=(c.start+c.count)/3;n.add(Math.max(r,u)),n.add(Math.min(a,l))}const o=Array.from(n.values()).sort((c,u)=>c-u);for(let c=0;c<o.length-1;c++){const u=o[c],l=o[c+1];e.push({offset:Math.floor(u),count:Math.floor(l-u)})}return e}function __(i,t){const e=Es(i),n=Gu(i,t).sort((a,o)=>a.offset-o.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:a})=>r+=a),e!==r}function _c(i,t,e,n,s){let r=1/0,a=1/0,o=1/0,c=-1/0,u=-1/0,l=-1/0,d=1/0,h=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let f=t*6,b=(t+e)*6;f<b;f+=6){const v=i[f+0],_=i[f+1],T=v-_,S=v+_;T<r&&(r=T),S>c&&(c=S),v<d&&(d=v),v>g&&(g=v);const w=i[f+2],C=i[f+3],M=w-C,y=w+C;M<a&&(a=M),y>u&&(u=y),w<h&&(h=w),w>x&&(x=w);const D=i[f+4],U=i[f+5],R=D-U,N=D+U;R<o&&(o=R),N>l&&(l=N),D<p&&(p=D),D>m&&(m=D)}n[0]=r,n[1]=a,n[2]=o,n[3]=c,n[4]=u,n[5]=l,s[0]=d,s[1]=h,s[2]=p,s[3]=g,s[4]=x,s[5]=m}function x_(i,t=null,e=null,n=null){const s=i.attributes.position,r=i.index?i.index.array:null,a=Es(i),o=s.normalized;let c;t===null?(c=new Float32Array(a*6),e=0,n=a):(c=t,e=e||0,n=n||a);const u=s.array,l=s.offset||0;let d=3;s.isInterleavedBufferAttribute&&(d=s.data.stride);const h=["getX","getY","getZ"];for(let p=e;p<e+n;p++){const g=p*3,x=p*6;let m=g+0,f=g+1,b=g+2;r&&(m=r[m],f=r[f],b=r[b]),o||(m=m*d+l,f=f*d+l,b=b*d+l);for(let v=0;v<3;v++){let _,T,S;o?(_=s[h[v]](m),T=s[h[v]](f),S=s[h[v]](b)):(_=u[m+v],T=u[f+v],S=u[b+v]);let w=_;T<w&&(w=T),S<w&&(w=S);let C=_;T>C&&(C=T),S>C&&(C=S);const M=(C-w)/2,y=v*2;c[x+y+0]=w+M,c[x+y+1]=M+(Math.abs(w)+M)*f_}}return c}function Pe(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Wu(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Xu(i,t){t.set(i)}function $u(i,t,e){let n,s;for(let r=0;r<3;r++){const a=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[a],s=t[a],e[a]=n>s?n:s}}function co(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],a=s-r,o=s+r;a<e[n]&&(e[n]=a),o>e[n+3]&&(e[n+3]=o)}}function tr(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}const si=32,v_=(i,t)=>i.candidate-t.candidate,vi=new Array(si).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),lo=new Float32Array(6);function y_(i,t,e,n,s,r){let a=-1,o=0;if(r===zu)a=Wu(t),a!==-1&&(o=(t[a]+t[a+3])/2);else if(r===h_)a=Wu(i),a!==-1&&(o=M_(e,n,s,a));else if(r===d_){const c=tr(i);let u=mc*s;const l=n*6,d=(n+s)*6;for(let h=0;h<3;h++){const p=t[h],m=(t[h+3]-p)/si;if(s<si/4){const f=[...vi];f.length=s;let b=0;for(let _=l;_<d;_+=6,b++){const T=f[b];T.candidate=e[_+2*h],T.count=0;const{bounds:S,leftCacheBounds:w,rightCacheBounds:C}=T;for(let M=0;M<3;M++)C[M]=1/0,C[M+3]=-1/0,w[M]=1/0,w[M+3]=-1/0,S[M]=1/0,S[M+3]=-1/0;co(_,e,S)}f.sort(v_);let v=s;for(let _=0;_<v;_++){const T=f[_];for(;_+1<v&&f[_+1].candidate===T.candidate;)f.splice(_+1,1),v--}for(let _=l;_<d;_+=6){const T=e[_+2*h];for(let S=0;S<v;S++){const w=f[S];T>=w.candidate?co(_,e,w.rightCacheBounds):(co(_,e,w.leftCacheBounds),w.count++)}}for(let _=0;_<v;_++){const T=f[_],S=T.count,w=s-T.count,C=T.leftCacheBounds,M=T.rightCacheBounds;let y=0;S!==0&&(y=tr(C)/c);let D=0;w!==0&&(D=tr(M)/c);const U=Hu+mc*(y*S+D*w);U<u&&(a=h,u=U,o=T.candidate)}}else{for(let v=0;v<si;v++){const _=vi[v];_.count=0,_.candidate=p+m+v*m;const T=_.bounds;for(let S=0;S<3;S++)T[S]=1/0,T[S+3]=-1/0}for(let v=l;v<d;v+=6){let S=~~((e[v+2*h]-p)/m);S>=si&&(S=si-1);const w=vi[S];w.count++,co(v,e,w.bounds)}const f=vi[si-1];Xu(f.bounds,f.rightCacheBounds);for(let v=si-2;v>=0;v--){const _=vi[v],T=vi[v+1];$u(_.bounds,T.rightCacheBounds,_.rightCacheBounds)}let b=0;for(let v=0;v<si-1;v++){const _=vi[v],T=_.count,S=_.bounds,C=vi[v+1].rightCacheBounds;T!==0&&(b===0?Xu(S,lo):$u(S,lo,lo)),b+=T;let M=0,y=0;b!==0&&(M=tr(lo)/c);const D=s-b;D!==0&&(y=tr(C)/c);const U=Hu+mc*(M*b+y*D);U<u&&(a=h,u=U,o=_.candidate)}}}}else console.warn(\`MeshBVH: Invalid build strategy value \${r} used.\`);return{axis:a,pos:o}}function M_(i,t,e,n){let s=0;for(let r=t,a=t+e;r<a;r++)s+=i[r*6+n*2];return s/e}class xc{constructor(){this.boundingData=new Float32Array(6)}}function b_(i,t,e,n,s,r){let a=n,o=n+s-1;const c=r.pos,u=r.axis*2;for(;;){for(;a<=o&&e[a*6+u]<c;)a++;for(;a<=o&&e[o*6+u]>=c;)o--;if(a<o){for(let l=0;l<3;l++){let d=t[a*3+l];t[a*3+l]=t[o*3+l],t[o*3+l]=d}for(let l=0;l<6;l++){let d=e[a*6+l];e[a*6+l]=e[o*6+l],e[o*6+l]=d}a++,o--}else return a}}function S_(i,t,e,n,s,r){let a=n,o=n+s-1;const c=r.pos,u=r.axis*2;for(;;){for(;a<=o&&e[a*6+u]<c;)a++;for(;a<=o&&e[o*6+u]>=c;)o--;if(a<o){let l=i[a];i[a]=i[o],i[o]=l;for(let d=0;d<6;d++){let h=e[a*6+d];e[a*6+d]=e[o*6+d],e[o*6+d]=h}a++,o--}else return a}}function un(i,t){return t[i+15]===65535}function pn(i,t){return t[i+6]}function yn(i,t){return t[i+14]}function Mn(i){return i+8}function bn(i,t){return t[i+6]}function qu(i,t){return t[i+7]}function Tx(i){return i}let Yu,er,uo,ju;const E_=Math.pow(2,32);function vc(i){return"count"in i?1:1+vc(i.left)+vc(i.right)}function w_(i,t,e){return Yu=new Float32Array(e),er=new Uint32Array(e),uo=new Uint16Array(e),ju=new Uint8Array(e),yc(i,t)}function yc(i,t){const e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let a=0;a<6;a++)Yu[e+a]=r[a];if(s)if(t.buffer){const a=t.buffer;ju.set(new Uint8Array(a),i);for(let o=i,c=i+a.byteLength;o<c;o+=Qs){const u=o/2;un(u,uo)||(er[o/4+6]+=e)}return i+a.byteLength}else{const a=t.offset,o=t.count;return er[e+6]=a,uo[n+14]=o,uo[n+15]=ao,i+Qs}else{const a=t.left,o=t.right,c=t.splitAxis;let u;if(u=yc(i+Qs,a),u/4>E_)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return er[e+6]=u/4,u=yc(u,o),er[e+7]=c,u}}function T_(i,t){const e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),a=n?new Uint32Array(r):new Uint16Array(r);for(let o=0,c=a.length;o<c;o++)a[o]=o;return a}function A_(i,t,e,n,s){const{maxDepth:r,verbose:a,maxLeafTris:o,strategy:c,onProgress:u,indirect:l}=s,d=i._indirectBuffer,h=i.geometry,p=h.index?h.index.array:null,g=l?S_:b_,x=Es(h),m=new Float32Array(6);let f=!1;const b=new xc;return _c(t,e,n,b.boundingData,m),_(b,e,n,m),b;function v(T){u&&u(T/x)}function _(T,S,w,C=null,M=0){if(!f&&M>=r&&(f=!0,a&&(console.warn(\`MeshBVH: Max depth of \${r} reached when generating BVH. Consider increasing maxDepth.\`),console.warn(h))),w<=o||M>=r)return v(S+w),T.offset=S,T.count=w,T;const y=y_(T.boundingData,C,t,S,w,c);if(y.axis===-1)return v(S+w),T.offset=S,T.count=w,T;const D=g(d,p,t,S,w,y);if(D===S||D===S+w)v(S+w),T.offset=S,T.count=w;else{T.splitAxis=y.axis;const U=new xc,R=S,N=D-S;T.left=U,_c(t,R,N,U.boundingData,m),_(U,R,N,m,M+1);const V=new xc,k=D,K=w-N;T.right=V,_c(t,k,K,V.boundingData,m),_(V,k,K,m,M+1)}return T}}function R_(i,t){const e=i.geometry;t.indirect&&(i._indirectBuffer=T_(e,t.useSharedArrayBuffer),__(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||g_(e,t);const n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=x_(e),r=t.indirect?Vu(e,t.range):Gu(e,t.range);i._roots=r.map(a=>{const o=A_(i,s,a.offset,a.count,t),c=vc(o),u=new n(Qs*c);return w_(0,o,u),u})}class ri{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,a=t.length;r<a;r++){const c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,a=e.length;r<a;r++){const o=e[r],c=t.dot(o);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}ri.prototype.setFromBox=function(){const i=new P;return function(e,n){const s=n.min,r=n.max;let a=1/0,o=-1/0;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let l=0;l<=1;l++){i.x=s.x*c+r.x*(1-c),i.y=s.y*u+r.y*(1-u),i.z=s.z*l+r.z*(1-l);const d=e.dot(i);a=Math.min(d,a),o=Math.max(d,o)}this.min=a,this.max=o}}();const C_=function(){const i=new P,t=new P,e=new P;return function(s,r,a){const o=s.start,c=i,u=r.start,l=t;e.subVectors(o,u),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const d=e.dot(l),h=l.dot(c),p=l.dot(l),g=e.dot(c),m=c.dot(c)*p-h*h;let f,b;m!==0?f=(d*h-g*p)/m:f=0,b=(d+f*h)/p,a.x=f,a.y=b}}(),Mc=function(){const i=new Bt,t=new P,e=new P;return function(s,r,a,o){C_(s,r,i);let c=i.x,u=i.y;if(c>=0&&c<=1&&u>=0&&u<=1){s.at(c,a),r.at(u,o);return}else if(c>=0&&c<=1){u<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else if(u>=0&&u<=1){c<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let l;c<0?l=s.start:l=s.end;let d;u<0?d=r.start:d=r.end;const h=t,p=e;if(s.closestPointToPoint(d,!0,t),r.closestPointToPoint(l,!0,e),h.distanceToSquared(d)<=p.distanceToSquared(l)){a.copy(h),o.copy(d);return}else{a.copy(l),o.copy(p);return}}}}(),P_=function(){const i=new P,t=new P,e=new Vn,n=new ii;return function(r,a){const{radius:o,center:c}=r,{a:u,b:l,c:d}=a;if(n.start=u,n.end=l,n.closestPointToPoint(c,!0,i).distanceTo(c)<=o||(n.start=u,n.end=d,n.closestPointToPoint(c,!0,i).distanceTo(c)<=o)||(n.start=l,n.end=d,n.closestPointToPoint(c,!0,i).distanceTo(c)<=o))return!0;const x=a.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=o){const f=x.projectPoint(c,t);if(a.containsPoint(f))return!0}return!1}}(),D_=1e-15;function bc(i){return Math.abs(i)<D_}class Un extends Ue{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new ri),this.points=[this.a,this.b,this.c],this.sphere=new Vs,this.plane=new Vn,this.needsUpdate=!0}intersectsSphere(t){return P_(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,a=this.satBounds,o=r[0],c=a[0];this.getNormal(o),c.setFromPoints(o,s);const u=r[1],l=a[1];u.subVectors(t,e),l.setFromPoints(u,s);const d=r[2],h=a[2];d.subVectors(e,n),h.setFromPoints(d,s);const p=r[3],g=a[3];p.subVectors(n,t),g.setFromPoints(p,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(o,t),this.needsUpdate=!1}}Un.prototype.closestPointToSegment=function(){const i=new P,t=new P,e=new ii;return function(s,r=null,a=null){const{start:o,end:c}=s,u=this.points;let l,d=1/0;for(let h=0;h<3;h++){const p=(h+1)%3;e.start.copy(u[h]),e.end.copy(u[p]),Mc(e,s,i,t),l=i.distanceToSquared(t),l<d&&(d=l,r&&r.copy(i),a&&a.copy(t))}return this.closestPointToPoint(o,i),l=o.distanceToSquared(i),l<d&&(d=l,r&&r.copy(i),a&&a.copy(o)),this.closestPointToPoint(c,i),l=c.distanceToSquared(i),l<d&&(d=l,r&&r.copy(i),a&&a.copy(c)),Math.sqrt(d)}}(),Un.prototype.intersectsTriangle=function(){const i=new Un,t=new Array(3),e=new Array(3),n=new ri,s=new ri,r=new P,a=new P,o=new P,c=new P,u=new P,l=new ii,d=new ii,h=new ii,p=new P;function g(x,m,f){const b=x.points;let v=0,_=-1;for(let T=0;T<3;T++){const{start:S,end:w}=l;S.copy(b[T]),w.copy(b[(T+1)%3]),l.delta(a);const C=bc(m.distanceToPoint(S));if(bc(m.normal.dot(a))&&C){f.copy(l),v=2;break}const M=m.intersectLine(l,p);if(!M&&C&&p.copy(S),(M||C)&&!bc(p.distanceTo(w))){if(v<=1)(v===1?f.start:f.end).copy(p),C&&(_=v);else if(v>=2){(_===1?f.start:f.end).copy(p),v=2;break}if(v++,v===2&&_===-1)break}}return v}return function(m,f=null,b=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);const v=this.plane,_=m.plane;if(Math.abs(v.normal.dot(_.normal))>1-1e-10){const T=this.satBounds,S=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let M=0;M<4;M++){const y=T[M],D=S[M];if(n.setFromPoints(D,e),y.isSeparated(n))return!1}const w=m.satBounds,C=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let M=0;M<4;M++){const y=w[M],D=C[M];if(n.setFromPoints(D,t),y.isSeparated(n))return!1}for(let M=0;M<4;M++){const y=S[M];for(let D=0;D<4;D++){const U=C[D];if(r.crossVectors(y,U),n.setFromPoints(r,t),s.setFromPoints(r,e),n.isSeparated(s))return!1}}return f&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),f.start.set(0,0,0),f.end.set(0,0,0)),!0}else{const T=g(this,_,d);if(T===1&&m.containsPoint(d.end))return f&&(f.start.copy(d.end),f.end.copy(d.end)),!0;if(T!==2)return!1;const S=g(m,v,h);if(S===1&&this.containsPoint(h.end))return f&&(f.start.copy(h.end),f.end.copy(h.end)),!0;if(S!==2)return!1;if(d.delta(o),h.delta(c),o.dot(c)<0){let R=h.start;h.start=h.end,h.end=R}const w=d.start.dot(o),C=d.end.dot(o),M=h.start.dot(o),y=h.end.dot(o),D=C<M,U=w<y;return w!==y&&M!==C&&D===U?!1:(f&&(u.subVectors(d.start,h.start),u.dot(o)>0?f.start.copy(d.start):f.start.copy(h.start),u.subVectors(d.end,h.end),u.dot(o)<0?f.end.copy(d.end):f.end.copy(h.end)),!0)}}}(),Un.prototype.distanceToPoint=function(){const i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}(),Un.prototype.distanceToTriangle=function(){const i=new P,t=new P,e=["a","b","c"],n=new ii,s=new ii;return function(a,o=null,c=null){const u=o||c?n:null;if(this.intersectsTriangle(a,u))return(o||c)&&(o&&u.getCenter(o),c&&u.getCenter(c)),0;let l=1/0;for(let d=0;d<3;d++){let h;const p=e[d],g=a[p];this.closestPointToPoint(g,i),h=g.distanceToSquared(i),h<l&&(l=h,o&&o.copy(i),c&&c.copy(g));const x=this[p];a.closestPointToPoint(x,i),h=x.distanceToSquared(i),h<l&&(l=h,o&&o.copy(x),c&&c.copy(i))}for(let d=0;d<3;d++){const h=e[d],p=e[(d+1)%3];n.set(this[h],this[p]);for(let g=0;g<3;g++){const x=e[g],m=e[(g+1)%3];s.set(a[x],a[m]),Mc(n,s,i,t);const f=i.distanceToSquared(t);f<l&&(l=f,o&&o.copy(i),c&&c.copy(t))}}return Math.sqrt(l)}}();class sn{constructor(t,e,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new ie,this.invMatrix=new ie,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new ri),this.alignedSatBounds=new Array(3).fill().map(()=>new ri),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}sn.prototype.update=function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let u=0;u<=1;u++)for(let l=0;l<=1;l++)for(let d=0;d<=1;d++){const h=1*u|2*l|4*d,p=s[h];p.x=u?n.x:e.x,p.y=l?n.y:e.y,p.z=d?n.z:e.z,p.applyMatrix4(t)}const r=this.satBounds,a=this.satAxes,o=s[0];for(let u=0;u<3;u++){const l=a[u],d=r[u],h=1<<u,p=s[h];l.subVectors(o,p),d.setFromPoints(l,s)}const c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}(),sn.prototype.intersectsBox=function(){const i=new ri;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,o[0].isSeparated(i)||(i.min=n.y,i.max=s.y,o[1].isSeparated(i))||(i.min=n.z,i.max=s.z,o[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){const u=a[c],l=r[c];if(i.setFromBox(u,e),l.isSeparated(i))return!1}return!0}}(),sn.prototype.intersectsTriangle=function(){const i=new Un,t=new Array(3),e=new ri,n=new ri,s=new P;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(i.copy(a),i.update(),a=i);const o=this.satBounds,c=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let h=0;h<3;h++){const p=o[h],g=c[h];if(e.setFromPoints(g,t),p.isSeparated(e))return!1}const u=a.satBounds,l=a.satAxes,d=this.points;for(let h=0;h<3;h++){const p=u[h],g=l[h];if(e.setFromPoints(g,d),p.isSeparated(e))return!1}for(let h=0;h<3;h++){const p=c[h];for(let g=0;g<4;g++){const x=l[g];if(s.crossVectors(p,x),e.setFromPoints(s,t),n.setFromPoints(s,d),e.isSeparated(n))return!1}}return!0}}(),sn.prototype.closestPointToPoint=function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}}(),sn.prototype.distanceToPoint=function(){const i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}}(),sn.prototype.distanceToBox=function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new ii),e=new Array(12).fill().map(()=>new ii),n=new P,s=new P;return function(a,o=0,c=null,u=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(c||u)&&(a.getCenter(s),this.closestPointToPoint(s,n),a.closestPointToPoint(n,s),c&&c.copy(n),u&&u.copy(s)),0;const l=o*o,d=a.min,h=a.max,p=this.points;let g=1/0;for(let m=0;m<8;m++){const f=p[m];s.copy(f).clamp(d,h);const b=f.distanceToSquared(s);if(b<g&&(g=b,c&&c.copy(f),u&&u.copy(s),b<l))return Math.sqrt(b)}let x=0;for(let m=0;m<3;m++)for(let f=0;f<=1;f++)for(let b=0;b<=1;b++){const v=(m+1)%3,_=(m+2)%3,T=f<<v|b<<_,S=1<<m|f<<v|b<<_,w=p[T],C=p[S];t[x].set(w,C);const y=i[m],D=i[v],U=i[_],R=e[x],N=R.start,V=R.end;N[y]=d[y],N[D]=f?d[D]:h[D],N[U]=b?d[U]:h[D],V[y]=h[y],V[D]=f?d[D]:h[D],V[U]=b?d[U]:h[D],x++}for(let m=0;m<=1;m++)for(let f=0;f<=1;f++)for(let b=0;b<=1;b++){s.x=m?h.x:d.x,s.y=f?h.y:d.y,s.z=b?h.z:d.z,this.closestPointToPoint(s,n);const v=s.distanceToSquared(n);if(v<g&&(g=v,c&&c.copy(n),u&&u.copy(s),v<l))return Math.sqrt(v)}for(let m=0;m<12;m++){const f=t[m];for(let b=0;b<12;b++){const v=e[b];Mc(f,v,n,s);const _=n.distanceToSquared(s);if(_<g&&(g=_,c&&c.copy(n),u&&u.copy(s),_<l))return Math.sqrt(_)}}return Math.sqrt(g)}}();class Sc{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class L_ extends Sc{constructor(){super(()=>new Un)}}const Sn=new L_;class I_{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const Te=new I_;let yi,ws;const Ts=[],ho=new Sc(()=>new ke);function U_(i,t,e,n,s,r){yi=ho.getPrimitive(),ws=ho.getPrimitive(),Ts.push(yi,ws),Te.setBuffer(i._roots[t]);const a=Ec(0,i.geometry,e,n,s,r);Te.clearBuffer(),ho.releasePrimitive(yi),ho.releasePrimitive(ws),Ts.pop(),Ts.pop();const o=Ts.length;return o>0&&(ws=Ts[o-1],yi=Ts[o-2]),a}function Ec(i,t,e,n,s=null,r=0,a=0){const{float32Array:o,uint16Array:c,uint32Array:u}=Te;let l=i*2;if(un(l,c)){const h=pn(i,u),p=yn(l,c);return Pe(i,o,yi),n(h,p,!1,a,r+i,yi)}else{let y=function(U){const{uint16Array:R,uint32Array:N}=Te;let V=U*2;for(;!un(V,R);)U=Mn(U),V=U*2;return pn(U,N)},D=function(U){const{uint16Array:R,uint32Array:N}=Te;let V=U*2;for(;!un(V,R);)U=bn(U,N),V=U*2;return pn(U,N)+yn(V,R)};const h=Mn(i),p=bn(i,u);let g=h,x=p,m,f,b,v;if(s&&(b=yi,v=ws,Pe(g,o,b),Pe(x,o,v),m=s(b),f=s(v),f<m)){g=p,x=h;const U=m;m=f,f=U,b=v}b||(b=yi,Pe(g,o,b));const _=un(g*2,c),T=e(b,_,m,a+1,r+g);let S;if(T===ku){const U=y(g),N=D(g)-U;S=n(U,N,!0,a+1,r+g,b)}else S=T&&Ec(g,t,e,n,s,r,a+1);if(S)return!0;v=ws,Pe(x,o,v);const w=un(x*2,c),C=e(v,w,f,a+1,r+x);let M;if(C===ku){const U=y(x),N=D(x)-U;M=n(U,N,!0,a+1,r+x,v)}else M=C&&Ec(x,t,e,n,s,r,a+1);return!!M}}const nr=new P,wc=new P;function N_(i,t,e={},n=0,s=1/0){const r=n*n,a=s*s;let o=1/0,c=null;if(i.shapecast({boundsTraverseOrder:l=>(nr.copy(t).clamp(l.min,l.max),nr.distanceToSquared(t)),intersectsBounds:(l,d,h)=>h<o&&h<a,intersectsTriangle:(l,d)=>{l.closestPointToPoint(t,nr);const h=t.distanceToSquared(nr);return h<o&&(wc.copy(nr),o=h,c=d),h<r}}),o===1/0)return null;const u=Math.sqrt(o);return e.point?e.point.copy(wc):e.point=wc.clone(),e.distance=u,e.faceIndex=c,e}const F_=parseInt(Bn)>=169,Hi=new P,Vi=new P,Gi=new P,fo=new Bt,po=new Bt,mo=new Bt,Zu=new P,Ku=new P,Ju=new P,ir=new P;function O_(i,t,e,n,s,r,a,o){let c;if(r===qe?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==Ye,s),c===null)return null;const u=i.origin.distanceTo(s);return u<a||u>o?null:{distance:u,point:s.clone()}}function B_(i,t,e,n,s,r,a,o,c,u,l){Hi.fromBufferAttribute(t,r),Vi.fromBufferAttribute(t,a),Gi.fromBufferAttribute(t,o);const d=O_(i,Hi,Vi,Gi,ir,c,u,l);if(d){const h=new P;Ue.getBarycoord(ir,Hi,Vi,Gi,h),n&&(fo.fromBufferAttribute(n,r),po.fromBufferAttribute(n,a),mo.fromBufferAttribute(n,o),d.uv=Ue.getInterpolation(ir,Hi,Vi,Gi,fo,po,mo,new Bt)),s&&(fo.fromBufferAttribute(s,r),po.fromBufferAttribute(s,a),mo.fromBufferAttribute(s,o),d.uv1=Ue.getInterpolation(ir,Hi,Vi,Gi,fo,po,mo,new Bt)),e&&(Zu.fromBufferAttribute(e,r),Ku.fromBufferAttribute(e,a),Ju.fromBufferAttribute(e,o),d.normal=Ue.getInterpolation(ir,Hi,Vi,Gi,Zu,Ku,Ju,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const p={a:r,b:a,c:o,normal:new P,materialIndex:0};Ue.getNormal(Hi,Vi,Gi,p.normal),d.face=p,d.faceIndex=r,F_&&(d.barycoord=h)}return d}function go(i,t,e,n,s,r,a){const o=n*3;let c=o+0,u=o+1,l=o+2;const d=i.index;i.index&&(c=d.getX(c),u=d.getX(u),l=d.getX(l));const{position:h,normal:p,uv:g,uv1:x}=i.attributes,m=B_(e,h,p,g,x,c,u,l,t,r,a);return m?(m.faceIndex=n,s&&s.push(m),m):null}function Ie(i,t,e,n){const s=i.a,r=i.b,a=i.c;let o=t,c=t+1,u=t+2;e&&(o=e.getX(o),c=e.getX(c),u=e.getX(u)),s.x=n.getX(o),s.y=n.getY(o),s.z=n.getZ(o),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),a.x=n.getX(u),a.y=n.getY(u),a.z=n.getZ(u)}function z_(i,t,e,n,s,r,a,o){const{geometry:c,_indirectBuffer:u}=i;for(let l=n,d=n+s;l<d;l++)go(c,t,e,l,r,a,o)}function k_(i,t,e,n,s,r,a){const{geometry:o,_indirectBuffer:c}=i;let u=1/0,l=null;for(let d=n,h=n+s;d<h;d++){let p;p=go(o,t,e,d,null,r,a),p&&p.distance<u&&(l=p,u=p.distance)}return l}function H_(i,t,e,n,s,r,a){const{geometry:o}=e,{index:c}=o,u=o.attributes.position;for(let l=i,d=t+i;l<d;l++){let h;if(h=l,Ie(a,h*3,c,u),a.needsUpdate=!0,n(a,h,s,r))return!0}return!1}function V_(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,a,o,c,u=0;const l=i._roots;for(let h=0,p=l.length;h<p;h++)r=l[h],a=new Uint32Array(r),o=new Uint16Array(r),c=new Float32Array(r),d(0,u),u+=r.byteLength;function d(h,p,g=!1){const x=h*2;if(o[x+15]===ao){const f=a[h+6],b=o[x+14];let v=1/0,_=1/0,T=1/0,S=-1/0,w=-1/0,C=-1/0;for(let M=3*f,y=3*(f+b);M<y;M++){let D=n[M];const U=s.getX(D),R=s.getY(D),N=s.getZ(D);U<v&&(v=U),U>S&&(S=U),R<_&&(_=R),R>w&&(w=R),N<T&&(T=N),N>C&&(C=N)}return c[h+0]!==v||c[h+1]!==_||c[h+2]!==T||c[h+3]!==S||c[h+4]!==w||c[h+5]!==C?(c[h+0]=v,c[h+1]=_,c[h+2]=T,c[h+3]=S,c[h+4]=w,c[h+5]=C,!0):!1}else{const f=h+8,b=a[h+6],v=f+p,_=b+p;let T=g,S=!1,w=!1;t?T||(S=t.has(v),w=t.has(_),T=!S&&!w):(S=!0,w=!0);const C=T||S,M=T||w;let y=!1;C&&(y=d(f,p,T));let D=!1;M&&(D=d(b,p,T));const U=y||D;if(U)for(let R=0;R<3;R++){const N=f+R,V=b+R,k=c[N],K=c[N+3],W=c[V],tt=c[V+3];c[h+R]=k<W?k:W,c[h+R+3]=K>tt?K:tt}return U}}}function Mi(i,t,e,n,s){let r,a,o,c,u,l;const d=1/e.direction.x,h=1/e.direction.y,p=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z;let f=t[i],b=t[i+3],v=t[i+1],_=t[i+3+1],T=t[i+2],S=t[i+3+2];return d>=0?(r=(f-g)*d,a=(b-g)*d):(r=(b-g)*d,a=(f-g)*d),h>=0?(o=(v-x)*h,c=(_-x)*h):(o=(_-x)*h,c=(v-x)*h),r>c||o>a||((o>r||isNaN(r))&&(r=o),(c<a||isNaN(a))&&(a=c),p>=0?(u=(T-m)*p,l=(S-m)*p):(u=(S-m)*p,l=(T-m)*p),r>l||u>a)?!1:((u>r||r!==r)&&(r=u),(l<a||a!==a)&&(a=l),r<=s&&a>=n)}function G_(i,t,e,n,s,r,a,o){const{geometry:c,_indirectBuffer:u}=i;for(let l=n,d=n+s;l<d;l++){let h=u?u[l]:l;go(c,t,e,h,r,a,o)}}function W_(i,t,e,n,s,r,a){const{geometry:o,_indirectBuffer:c}=i;let u=1/0,l=null;for(let d=n,h=n+s;d<h;d++){let p;p=go(o,t,e,c?c[d]:d,null,r,a),p&&p.distance<u&&(l=p,u=p.distance)}return l}function X_(i,t,e,n,s,r,a){const{geometry:o}=e,{index:c}=o,u=o.attributes.position;for(let l=i,d=t+i;l<d;l++){let h;if(h=e.resolveTriangleIndex(l),Ie(a,h*3,c,u),a.needsUpdate=!0,n(a,h,s,r))return!0}return!1}function $_(i,t,e,n,s,r,a){Te.setBuffer(i._roots[t]),Tc(0,i,e,n,s,r,a),Te.clearBuffer()}function Tc(i,t,e,n,s,r,a){const{float32Array:o,uint16Array:c,uint32Array:u}=Te,l=i*2;if(un(l,c)){const h=pn(i,u),p=yn(l,c);z_(t,e,n,h,p,s,r,a)}else{const h=Mn(i);Mi(h,o,n,r,a)&&Tc(h,t,e,n,s,r,a);const p=bn(i,u);Mi(p,o,n,r,a)&&Tc(p,t,e,n,s,r,a)}}const q_=["x","y","z"];function Y_(i,t,e,n,s,r){Te.setBuffer(i._roots[t]);const a=Ac(0,i,e,n,s,r);return Te.clearBuffer(),a}function Ac(i,t,e,n,s,r){const{float32Array:a,uint16Array:o,uint32Array:c}=Te;let u=i*2;if(un(u,o)){const d=pn(i,c),h=yn(u,o);return k_(t,e,n,d,h,s,r)}else{const d=qu(i,c),h=q_[d],g=n.direction[h]>=0;let x,m;g?(x=Mn(i),m=bn(i,c)):(x=bn(i,c),m=Mn(i));const b=Mi(x,a,n,s,r)?Ac(x,t,e,n,s,r):null;if(b){const T=b.point[h];if(g?T<=a[m+d]:T>=a[m+d+3])return b}const _=Mi(m,a,n,s,r)?Ac(m,t,e,n,s,r):null;return b&&_?b.distance<=_.distance?b:_:b||_||null}}const _o=new ke,As=new Un,Rs=new Un,sr=new ie,Qu=new sn,xo=new sn;function j_(i,t,e,n){Te.setBuffer(i._roots[t]);const s=Rc(0,i,e,n);return Te.clearBuffer(),s}function Rc(i,t,e,n,s=null){const{float32Array:r,uint16Array:a,uint32Array:o}=Te;let c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Qu.set(e.boundingBox.min,e.boundingBox.max,n),s=Qu),un(c,a)){const l=t.geometry,d=l.index,h=l.attributes.position,p=e.index,g=e.attributes.position,x=pn(i,o),m=yn(c,a);if(sr.copy(n).invert(),e.boundsTree)return Pe(i,r,xo),xo.matrix.copy(sr),xo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:b=>xo.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let v=x*3,_=(m+x)*3;v<_;v+=3)if(Ie(Rs,v,d,h),Rs.needsUpdate=!0,b.intersectsTriangle(Rs))return!0;return!1}});for(let f=x*3,b=(m+x)*3;f<b;f+=3){Ie(As,f,d,h),As.a.applyMatrix4(sr),As.b.applyMatrix4(sr),As.c.applyMatrix4(sr),As.needsUpdate=!0;for(let v=0,_=p.count;v<_;v+=3)if(Ie(Rs,v,p,g),Rs.needsUpdate=!0,As.intersectsTriangle(Rs))return!0}}else{const l=i+8,d=o[i+6];return Pe(l,r,_o),!!(s.intersectsBox(_o)&&Rc(l,t,e,n,s)||(Pe(d,r,_o),s.intersectsBox(_o)&&Rc(d,t,e,n,s)))}}const vo=new ie,Cc=new sn,rr=new sn,Z_=new P,K_=new P,J_=new P,Q_=new P;function t0(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),Cc.set(t.boundingBox.min,t.boundingBox.max,e),Cc.needsUpdate=!0;const o=i.geometry,c=o.attributes.position,u=o.index,l=t.attributes.position,d=t.index,h=Sn.getPrimitive(),p=Sn.getPrimitive();let g=Z_,x=K_,m=null,f=null;s&&(m=J_,f=Q_);let b=1/0,v=null,_=null;return vo.copy(e).invert(),rr.matrix.copy(vo),i.shapecast({boundsTraverseOrder:T=>Cc.distanceToBox(T),intersectsBounds:(T,S,w)=>w<b&&w<a?(S&&(rr.min.copy(T.min),rr.max.copy(T.max),rr.needsUpdate=!0),!0):!1,intersectsRange:(T,S)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:C=>rr.distanceToBox(C),intersectsBounds:(C,M,y)=>y<b&&y<a,intersectsRange:(C,M)=>{for(let y=C,D=C+M;y<D;y++){Ie(p,3*y,d,l),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let U=T,R=T+S;U<R;U++){Ie(h,3*U,u,c),h.needsUpdate=!0;const N=h.distanceToTriangle(p,g,m);if(N<b&&(x.copy(g),f&&f.copy(m),b=N,v=U,_=y),N<r)return!0}}}});{const w=Es(t);for(let C=0,M=w;C<M;C++){Ie(p,3*C,d,l),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let y=T,D=T+S;y<D;y++){Ie(h,3*y,u,c),h.needsUpdate=!0;const U=h.distanceToTriangle(p,g,m);if(U<b&&(x.copy(g),f&&f.copy(m),b=U,v=y,_=C),U<r)return!0}}}}}),Sn.releasePrimitive(h),Sn.releasePrimitive(p),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=v,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(vo),x.applyMatrix4(vo),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function e0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,a,o,c,u=0;const l=i._roots;for(let h=0,p=l.length;h<p;h++)r=l[h],a=new Uint32Array(r),o=new Uint16Array(r),c=new Float32Array(r),d(0,u),u+=r.byteLength;function d(h,p,g=!1){const x=h*2;if(o[x+15]===ao){const f=a[h+6],b=o[x+14];let v=1/0,_=1/0,T=1/0,S=-1/0,w=-1/0,C=-1/0;for(let M=f,y=f+b;M<y;M++){const D=3*i.resolveTriangleIndex(M);for(let U=0;U<3;U++){let R=D+U;R=n?n[R]:R;const N=s.getX(R),V=s.getY(R),k=s.getZ(R);N<v&&(v=N),N>S&&(S=N),V<_&&(_=V),V>w&&(w=V),k<T&&(T=k),k>C&&(C=k)}}return c[h+0]!==v||c[h+1]!==_||c[h+2]!==T||c[h+3]!==S||c[h+4]!==w||c[h+5]!==C?(c[h+0]=v,c[h+1]=_,c[h+2]=T,c[h+3]=S,c[h+4]=w,c[h+5]=C,!0):!1}else{const f=h+8,b=a[h+6],v=f+p,_=b+p;let T=g,S=!1,w=!1;t?T||(S=t.has(v),w=t.has(_),T=!S&&!w):(S=!0,w=!0);const C=T||S,M=T||w;let y=!1;C&&(y=d(f,p,T));let D=!1;M&&(D=d(b,p,T));const U=y||D;if(U)for(let R=0;R<3;R++){const N=f+R,V=b+R,k=c[N],K=c[N+3],W=c[V],tt=c[V+3];c[h+R]=k<W?k:W,c[h+R+3]=K>tt?K:tt}return U}}}function n0(i,t,e,n,s,r,a){Te.setBuffer(i._roots[t]),Pc(0,i,e,n,s,r,a),Te.clearBuffer()}function Pc(i,t,e,n,s,r,a){const{float32Array:o,uint16Array:c,uint32Array:u}=Te,l=i*2;if(un(l,c)){const h=pn(i,u),p=yn(l,c);G_(t,e,n,h,p,s,r,a)}else{const h=Mn(i);Mi(h,o,n,r,a)&&Pc(h,t,e,n,s,r,a);const p=bn(i,u);Mi(p,o,n,r,a)&&Pc(p,t,e,n,s,r,a)}}const i0=["x","y","z"];function s0(i,t,e,n,s,r){Te.setBuffer(i._roots[t]);const a=Dc(0,i,e,n,s,r);return Te.clearBuffer(),a}function Dc(i,t,e,n,s,r){const{float32Array:a,uint16Array:o,uint32Array:c}=Te;let u=i*2;if(un(u,o)){const d=pn(i,c),h=yn(u,o);return W_(t,e,n,d,h,s,r)}else{const d=qu(i,c),h=i0[d],g=n.direction[h]>=0;let x,m;g?(x=Mn(i),m=bn(i,c)):(x=bn(i,c),m=Mn(i));const b=Mi(x,a,n,s,r)?Dc(x,t,e,n,s,r):null;if(b){const T=b.point[h];if(g?T<=a[m+d]:T>=a[m+d+3])return b}const _=Mi(m,a,n,s,r)?Dc(m,t,e,n,s,r):null;return b&&_?b.distance<=_.distance?b:_:b||_||null}}const yo=new ke,Cs=new Un,Ps=new Un,or=new ie,th=new sn,Mo=new sn;function r0(i,t,e,n){Te.setBuffer(i._roots[t]);const s=Lc(0,i,e,n);return Te.clearBuffer(),s}function Lc(i,t,e,n,s=null){const{float32Array:r,uint16Array:a,uint32Array:o}=Te;let c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),th.set(e.boundingBox.min,e.boundingBox.max,n),s=th),un(c,a)){const l=t.geometry,d=l.index,h=l.attributes.position,p=e.index,g=e.attributes.position,x=pn(i,o),m=yn(c,a);if(or.copy(n).invert(),e.boundsTree)return Pe(i,r,Mo),Mo.matrix.copy(or),Mo.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:b=>Mo.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let v=x,_=m+x;v<_;v++)if(Ie(Ps,3*t.resolveTriangleIndex(v),d,h),Ps.needsUpdate=!0,b.intersectsTriangle(Ps))return!0;return!1}});for(let f=x,b=m+x;f<b;f++){const v=t.resolveTriangleIndex(f);Ie(Cs,3*v,d,h),Cs.a.applyMatrix4(or),Cs.b.applyMatrix4(or),Cs.c.applyMatrix4(or),Cs.needsUpdate=!0;for(let _=0,T=p.count;_<T;_+=3)if(Ie(Ps,_,p,g),Ps.needsUpdate=!0,Cs.intersectsTriangle(Ps))return!0}}else{const l=i+8,d=o[i+6];return Pe(l,r,yo),!!(s.intersectsBox(yo)&&Lc(l,t,e,n,s)||(Pe(d,r,yo),s.intersectsBox(yo)&&Lc(d,t,e,n,s)))}}const bo=new ie,Ic=new sn,ar=new sn,o0=new P,a0=new P,c0=new P,l0=new P;function u0(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),Ic.set(t.boundingBox.min,t.boundingBox.max,e),Ic.needsUpdate=!0;const o=i.geometry,c=o.attributes.position,u=o.index,l=t.attributes.position,d=t.index,h=Sn.getPrimitive(),p=Sn.getPrimitive();let g=o0,x=a0,m=null,f=null;s&&(m=c0,f=l0);let b=1/0,v=null,_=null;return bo.copy(e).invert(),ar.matrix.copy(bo),i.shapecast({boundsTraverseOrder:T=>Ic.distanceToBox(T),intersectsBounds:(T,S,w)=>w<b&&w<a?(S&&(ar.min.copy(T.min),ar.max.copy(T.max),ar.needsUpdate=!0),!0):!1,intersectsRange:(T,S)=>{if(t.boundsTree){const w=t.boundsTree;return w.shapecast({boundsTraverseOrder:C=>ar.distanceToBox(C),intersectsBounds:(C,M,y)=>y<b&&y<a,intersectsRange:(C,M)=>{for(let y=C,D=C+M;y<D;y++){const U=w.resolveTriangleIndex(y);Ie(p,3*U,d,l),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let R=T,N=T+S;R<N;R++){const V=i.resolveTriangleIndex(R);Ie(h,3*V,u,c),h.needsUpdate=!0;const k=h.distanceToTriangle(p,g,m);if(k<b&&(x.copy(g),f&&f.copy(m),b=k,v=R,_=y),k<r)return!0}}}})}else{const w=Es(t);for(let C=0,M=w;C<M;C++){Ie(p,3*C,d,l),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let y=T,D=T+S;y<D;y++){const U=i.resolveTriangleIndex(y);Ie(h,3*U,u,c),h.needsUpdate=!0;const R=h.distanceToTriangle(p,g,m);if(R<b&&(x.copy(g),f&&f.copy(m),b=R,v=y,_=C),R<r)return!0}}}}}),Sn.releasePrimitive(h),Sn.releasePrimitive(p),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=v,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(bo),x.applyMatrix4(bo),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function h0(){return typeof SharedArrayBuffer<"u"}const cr=new Te.constructor,So=new Te.constructor,bi=new Sc(()=>new ke),Ds=new ke,Ls=new ke,Uc=new ke,Nc=new ke;let Fc=!1;function d0(i,t,e,n){if(Fc)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Fc=!0;const s=i._roots,r=t._roots;let a,o=0,c=0;const u=new ie().copy(e).invert();for(let l=0,d=s.length;l<d;l++){cr.setBuffer(s[l]),c=0;const h=bi.getPrimitive();Pe(0,cr.float32Array,h),h.applyMatrix4(u);for(let p=0,g=r.length;p<g&&(So.setBuffer(r[p]),a=Nn(0,0,e,u,n,o,c,0,0,h),So.clearBuffer(),c+=r[p].length,!a);p++);if(bi.releasePrimitive(h),cr.clearBuffer(),o+=s[l].length,a)break}return Fc=!1,a}function Nn(i,t,e,n,s,r=0,a=0,o=0,c=0,u=null,l=!1){let d,h;l?(d=So,h=cr):(d=cr,h=So);const p=d.float32Array,g=d.uint32Array,x=d.uint16Array,m=h.float32Array,f=h.uint32Array,b=h.uint16Array,v=i*2,_=t*2,T=un(v,x),S=un(_,b);let w=!1;if(S&&T)l?w=s(pn(t,f),yn(t*2,b),pn(i,g),yn(i*2,x),c,a+t,o,r+i):w=s(pn(i,g),yn(i*2,x),pn(t,f),yn(t*2,b),o,r+i,c,a+t);else if(S){const C=bi.getPrimitive();Pe(t,m,C),C.applyMatrix4(e);const M=Mn(i),y=bn(i,g);Pe(M,p,Ds),Pe(y,p,Ls);const D=C.intersectsBox(Ds),U=C.intersectsBox(Ls);w=D&&Nn(t,M,n,e,s,a,r,c,o+1,C,!l)||U&&Nn(t,y,n,e,s,a,r,c,o+1,C,!l),bi.releasePrimitive(C)}else{const C=Mn(t),M=bn(t,f);Pe(C,m,Uc),Pe(M,m,Nc);const y=u.intersectsBox(Uc),D=u.intersectsBox(Nc);if(y&&D)w=Nn(i,C,e,n,s,r,a,o,c+1,u,l)||Nn(i,M,e,n,s,r,a,o,c+1,u,l);else if(y)if(T)w=Nn(i,C,e,n,s,r,a,o,c+1,u,l);else{const U=bi.getPrimitive();U.copy(Uc).applyMatrix4(e);const R=Mn(i),N=bn(i,g);Pe(R,p,Ds),Pe(N,p,Ls);const V=U.intersectsBox(Ds),k=U.intersectsBox(Ls);w=V&&Nn(C,R,n,e,s,a,r,c,o+1,U,!l)||k&&Nn(C,N,n,e,s,a,r,c,o+1,U,!l),bi.releasePrimitive(U)}else if(D)if(T)w=Nn(i,M,e,n,s,r,a,o,c+1,u,l);else{const U=bi.getPrimitive();U.copy(Nc).applyMatrix4(e);const R=Mn(i),N=bn(i,g);Pe(R,p,Ds),Pe(N,p,Ls);const V=U.intersectsBox(Ds),k=U.intersectsBox(Ls);w=V&&Nn(M,R,n,e,s,a,r,c,o+1,U,!l)||k&&Nn(M,N,n,e,s,a,r,c,o+1,U,!l),bi.releasePrimitive(U)}}return w}const Eo=new sn,eh=new ke,f0={strategy:zu,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null};class Oc{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,a=n.getIndex();let o;return e.cloneBuffers?o={roots:s.map(c=>c.slice()),index:a?a.array.slice():null,indirectBuffer:r?r.slice():null}:o={roots:s,index:a?a.array:null,indirectBuffer:r},o}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:a}=t,o=new Oc(e,{...n,[gc]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){const c=e.getIndex();if(c===null){const u=new He(t.index,1,!1);e.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return o}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...f0,[gc]:!1},e),e.useSharedArrayBuffer&&!h0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[gc]||(R_(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ke))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?e0:V_)(this,t)}traverse(t,e=0){const n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);a(0);function a(o,c=0){const u=o*2,l=r[u+15]===ao;if(l){const d=s[o+6],h=r[u+14];t(c,l,new Float32Array(n,o*4,6),d,h)}else{const d=o+Qs/4,h=s[o+6],p=s[o+7];t(c,l,new Float32Array(n,o*4,6),p)||(a(d,c+1),a(h,c+1))}}}raycast(t,e=zn,n=0,s=1/0){const r=this._roots,a=this.geometry,o=[],c=e.isMaterial,u=Array.isArray(e),l=a.groups,d=c?e.side:e,h=this.indirect?n0:$_;for(let p=0,g=r.length;p<g;p++){const x=u?e[l[p].materialIndex].side:d,m=o.length;if(h(this,p,x,t,o,n,s),u){const f=l[p].materialIndex;for(let b=m,v=o.length;b<v;b++)o[b].face.materialIndex=f}}return o}raycastFirst(t,e=zn,n=0,s=1/0){const r=this._roots,a=this.geometry,o=e.isMaterial,c=Array.isArray(e);let u=null;const l=a.groups,d=o?e.side:e,h=this.indirect?s0:Y_;for(let p=0,g=r.length;p<g;p++){const x=c?e[l[p].materialIndex].side:d,m=h(this,p,x,t,n,s);m!=null&&(u==null||m.distance<u.distance)&&(u=m,c&&(m.face.materialIndex=l[p].materialIndex))}return u}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?r0:j_;for(let a=0,o=s.length;a<o&&(n=r(this,a,t,e),!n);a++);return n}shapecast(t){const e=Sn.getPrimitive(),n=this.indirect?X_:H_;let{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:a,intersectsTriangle:o}=t;if(a&&o){const d=a;a=(h,p,g,x,m)=>d(h,p,g,x,m)?!0:n(h,p,this,o,g,x,e)}else a||(o?a=(d,h,p,g)=>n(d,h,this,o,p,g,e):a=(d,h,p)=>p);let c=!1,u=0;const l=this._roots;for(let d=0,h=l.length;d<h;d++){const p=l[d];if(c=U_(this,d,r,a,s,u),c)break;u+=p.byteLength}return Sn.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const a=Sn.getPrimitive(),o=this.geometry.index,c=this.geometry.attributes.position,u=this.indirect?g=>{const x=this.resolveTriangleIndex(g);Ie(a,x*3,o,c)}:g=>{Ie(a,g*3,o,c)},l=Sn.getPrimitive(),d=t.geometry.index,h=t.geometry.attributes.position,p=t.indirect?g=>{const x=t.resolveTriangleIndex(g);Ie(l,x*3,d,h)}:g=>{Ie(l,g*3,d,h)};if(r){const g=(x,m,f,b,v,_,T,S)=>{for(let w=f,C=f+b;w<C;w++){p(w),l.a.applyMatrix4(e),l.b.applyMatrix4(e),l.c.applyMatrix4(e),l.needsUpdate=!0;for(let M=x,y=x+m;M<y;M++)if(u(M),a.needsUpdate=!0,r(a,l,M,w,v,_,T,S))return!0}return!1};if(s){const x=s;s=function(m,f,b,v,_,T,S,w){return x(m,f,b,v,_,T,S,w)?!0:g(m,f,b,v,_,T,S,w)}}else s=g}return d0(this,t,e,s)}intersectsBox(t,e){return Eo.set(t.min,t.max,e),Eo.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Eo.intersectsBox(n),intersectsTriangle:n=>Eo.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,a=1/0){return(this.indirect?u0:t0)(this,t,e,n,s,r,a)}closestPointToPoint(t,e={},n=0,s=1/0){return N_(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Pe(0,new Float32Array(n),eh),t.union(eh)}),t}}function p0(i){const t=i.getIndex(),e=t.count/3,n=i.getAttribute("position").count,s=new Map,r=(o,c)=>o<c?o*n+c:c*n+o;for(let o=0;o<e;o++)for(let c=0;c<3;c++){const u=r(t.getX(o*3+c),t.getX(o*3+(c+1)%3));s.set(u,(s.get(u)??0)+1)}const a=new Uint8Array(e);for(let o=0;o<e;o++)for(let c=0;c<3;c++)s.get(r(t.getX(o*3+c),t.getX(o*3+(c+1)%3)))===1&&(a[o]=1);return a}function nh(i){const t=i.userData;if(t.contactPrep&&t.contactPrep.bvh===i.boundsTree)return t.contactPrep;i.boundsTree||(i.boundsTree=new Oc(i));const e=i.getAttribute("position"),n=i.getIndex(),s=e.count,r=n.count/3,a=new Float32Array(s*3),o=new Map,c=(x,m)=>x<m?x*s+m:m*s+x,u=[new P,new P,new P],l=new P,d=new P,h=new P;for(let x=0;x<r;x++){const m=[n.getX(x*3),n.getX(x*3+1),n.getX(x*3+2)];for(let f=0;f<3;f++)u[f].fromBufferAttribute(e,m[f]);if(h.subVectors(u[1],u[0]).cross(d.subVectors(u[2],u[0])),h.lengthSq()!==0){h.normalize();for(let f=0;f<3;f++){l.subVectors(u[(f+1)%3],u[f]).normalize(),d.subVectors(u[(f+2)%3],u[f]).normalize();const b=Math.acos(Math.min(1,Math.max(-1,l.dot(d))));a[m[f]*3]+=h.x*b,a[m[f]*3+1]+=h.y*b,a[m[f]*3+2]+=h.z*b;const v=c(m[f],m[(f+1)%3]),_=o.get(v);_?(_[0]+=h.x,_[1]+=h.y,_[2]+=h.z):o.set(v,[h.x,h.y,h.z])}}}const p=p0(i),g={bvh:i.boundsTree,border:p,vertexN:a,edgeN:o,nv:s,closed:!p.some(x=>x)};return t.contactPrep=g,g}const wo=new P,Is=new P,lr=new P,Us=new P,To=new P,m0={point:new P,distance:0,faceIndex:0};function g0(i,t,e){const n=nh(i),s=n.bvh.closestPointToPoint(t,m0,0,e);if(!s||n.border[s.faceIndex])return null;if(s.distance<1e-6)return{d:0,point:s.point};const r=i.getAttribute("position"),a=i.getIndex(),o=[a.getX(s.faceIndex*3),a.getX(s.faceIndex*3+1),a.getX(s.faceIndex*3+2)];wo.fromBufferAttribute(r,o[0]),Is.fromBufferAttribute(r,o[1]),lr.fromBufferAttribute(r,o[2]),Ue.getBarycoord(s.point,wo,Is,lr,To);const c=[To.x,To.y,To.z],u=1e-4,l=c.map(g=>g<u),d=l.filter(Boolean).length;if(d>=2){const g=c.indexOf(Math.max(...c));Us.fromArray(n.vertexN,o[g]*3)}else if(d===1){const g=l.indexOf(!0),x=n.edgeN.get(o[(g+1)%3]<o[(g+2)%3]?o[(g+1)%3]*n.nv+o[(g+2)%3]:o[(g+2)%3]*n.nv+o[(g+1)%3]);x?Us.set(x[0],x[1],x[2]):Us.subVectors(lr,Is).cross(wo.clone().sub(Is))}else Us.subVectors(lr,Is).cross(wo.sub(Is));const h=Us.length(),p=Us.dot(lr.subVectors(t,s.point));return h<1e-9||p/(h*s.distance)>-.05?{d:s.distance,point:s.point}:n.closed&&s.distance>.02&&!x0(n.bvh,t)?{d:s.distance,point:s.point}:{d:-s.distance,point:s.point}}const _0=[new P(.577,.613,.539).normalize(),new P(-.71,.13,.69).normalize(),new P(.21,-.88,.42).normalize()],ih=new Gs;function x0(i,t){let e=0;for(const n of _0)ih.set(t,n),i.raycast(ih,Ye).length%2===1&&e++;return e>=2}const sh=new ie,Bc=new P,rh=new ke;new ie,new ie;function v0(i,t,e){const n=i.mesh.geometry;n.boundingSphere||n.computeBoundingSphere();const s=n.boundingSphere.clone().applyMatrix4(i.mesh.matrixWorld);return t.filter(r=>{r.mesh.geometry.boundingSphere||r.mesh.geometry.computeBoundingSphere();const a=r.mesh.geometry.boundingSphere.clone().applyMatrix4(r.mesh.matrixWorld);return s.center.distanceTo(a.center)<=s.radius+a.radius+e})}function y0(i,t,e=1.5){const n=i.mesh.geometry.getAttribute("position"),s=new Float32Array(n.count).fill(NaN),r=new Float32Array(n.count).fill(1/0);for(const a of v0(i,t,e)){const o=a.mesh.geometry;nh(o),sh.copy(a.mesh.matrixWorld).invert().multiply(i.mesh.matrixWorld),o.boundingBox||o.computeBoundingBox(),rh.copy(o.boundingBox).expandByScalar(e);for(let c=0;c<n.count;c++){if(Bc.fromBufferAttribute(n,c).applyMatrix4(sh),!rh.containsPoint(Bc))continue;const u=g0(o,Bc,Math.min(e,r[c]));!u||Math.abs(u.d)>=r[c]||(r[c]=Math.abs(u.d),s[c]=u.d)}}return s}const oh=[{max:-.05,color:[.85,.1,.1],label:"Penetration"},{max:.1,color:[1,.55,0],label:"Contact ≤ 0.1"},{max:.3,color:[1,.9,.2],label:"0.1–0.3"},{max:.6,color:[.3,.8,.35],label:"0.3–0.6"},{max:1,color:[.25,.55,.95],label:"0.6–1.0"}];function M0(i){if(Number.isNaN(i))return null;for(const t of oh)if(i<=t.max)return t.color;return null}const b0={main:681176,other:14177290},S0={main:"#0a64d8",other:"#d8540a"};function zc(i){return new _i({color:b0[i],depthTest:!1,depthWrite:!1,transparent:!0})}function ah(i,t,e=1,n){return E0(i,t,e,n)}function E0(i,t,e,n){const c='600 44px system-ui, -apple-system, "Segoe UI", sans-serif',u='500 30px system-ui, -apple-system, "Segoe UI", sans-serif',l=document.createElement("canvas");let d=l.getContext("2d");d.font=c;let h=d.measureText(i).width;n&&(d.font=u,h=Math.max(h,d.measureText(n).width));const p=Math.ceil(h)+14*2,g=44+14*2+(n?34:0);l.width=p,l.height=g,d=l.getContext("2d");const x=14;d.beginPath(),d.moveTo(x,2),d.arcTo(p-2,2,p-2,g-2,x),d.arcTo(p-2,g-2,2,g-2,x),d.arcTo(2,g-2,2,2,x),d.arcTo(2,2,p-2,2,x),d.closePath(),d.fillStyle="rgba(255,255,255,0.94)",d.fill(),d.lineWidth=4,d.strokeStyle=S0[t],d.stroke(),d.textBaseline="middle",d.textAlign="center",n&&(d.font=u,d.fillStyle="#4b5563",d.fillText(n,p/2,14+30/2+2)),d.font=c,d.fillStyle="#10141a",d.fillText(i,p/2,g-14-44/2+2);const m=new Au(l);m.colorSpace=Qe;const f=new zg(new xu({map:m,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,transparent:!0})),b=.025*e/(44+14*2);return f.scale.set(p*b,g*b,1),f.renderOrder=1002,f.userData.label=!0,f}function ch(i,t,e,n){const s=i.distanceTo(t),r=new ue(new Ks(e,e,Math.max(s,.001),8,1,!0),n);return r.position.copy(i).lerp(t,.5),r.quaternion.setFromUnitVectors(new P(0,1,0),t.clone().sub(i).normalize()),r.renderOrder=1e3,r}function w0(i,t=1){const e=new zi,n={main:zc("main"),other:zc("other")},s=new _i({color:16777215,depthTest:!1,depthWrite:!1,transparent:!0}),r=(c,u)=>{const l=new ue(new io(.52,16,12),s);l.position.copy(c),l.renderOrder=1e3,e.add(l);const d=new ue(new io(.36,16,12),n[u]);d.position.copy(c),d.renderOrder=1001,d.userData.dot=!0,e.add(d)},a=new Map,o=c=>{const u=a.get(c)??0;return a.set(c,u+1),\`\${c}#\${u}\`};for(const c of i){const u=c.tone??"main";if(c.path&&c.path.length>1){for(let l=1;l<c.path.length;l++)e.add(ch(c.path[l-1],c.path[l],.14,n[u]));if(c.text){const l=ah(c.text,u,t,c.name);l.position.copy(c.path[Math.floor(c.path.length/2)]),l.userData.want=[.5,.5],l.userData.anchor=l.position.clone(),l.userData.tone=u,l.userData.key=o(c.row),e.add(l)}continue}if(c.b?(e.add(ch(c.a,c.b,.14,n[u])),c.bare||(r(c.a,u),r(c.b,u))):c.bare||r(c.a,u),c.text){const l=ah(c.text,u,t,c.name);l.position.copy(c.b?c.a.clone().lerp(c.b,c.at??.5):c.a);const d=c.place??(c.b?"on":"beside");l.center.set(...lh[d]),l.userData.want=lh[d],l.userData.anchor=l.position.clone(),l.userData.tone=u,l.userData.key=o(c.row),c.rail&&(d==="above"||d==="below")&&(l.userData.rail=d),e.add(l)}}return e}const lh={on:[.5,.5],beside:[-.12,.5],above:[.5,-.55],below:[.5,1.55]};function T0(i,t,e){t.updateMatrixWorld(!0);const n=t.aspect,s=t.projectionMatrix.elements[0],r=t.projectionMatrix.elements[5],a=i.children.filter(R=>!!R.userData.label&&!!R.userData.anchor),o=new P,c=.022,u=Math.ceil(2*n/c),l=Math.ceil(2/c),d=new Uint8Array(u*l),h=(R,N)=>[Math.floor((R+n)/c),Math.floor((N+1)/c)],p=(R,N,V)=>{const[k,K]=h(R,N);for(let W=-V;W<=V;W++)for(let tt=-V;tt<=V;tt++){const it=k+tt,_t=K+W;it>=0&&_t>=0&&it<u&&_t<l&&(d[_t*u+it]=1)}},g=[];for(const R of e.outline)o.copy(R).project(t),o.z<1&&(p(o.x*n,o.y,1),g.push([o.x*n,o.y]));for(const R of i.children)R.userData.dot&&(o.copy(R.position).project(t),o.z<1&&p(o.x*n,o.y,1));const x=R=>{const[N,V]=h(R.x0,R.y0),[k,K]=h(R.x1,R.y1);let W=0,tt=0;for(let it=V;it<=K;it++)for(let _t=N;_t<=k;_t++)tt++,_t>=0&&it>=0&&_t<u&&it<l&&d[it*u+_t]&&W++;return tt?W/tt:0},m=e.avoid.map(R=>({x0:R.x0*n,x1:R.x1*n,y0:R.y0,y1:R.y1})),f=(R,N)=>Math.max(0,Math.min(R.x1,N.x1)-Math.max(R.x0,N.x0))*Math.max(0,Math.min(R.y1,N.y1)-Math.max(R.y0,N.y0)),b=(R,N)=>{const V=(it,_t,Ct)=>(_t[0]-it[0])*(Ct[1]-it[1])-(_t[1]-it[1])*(Ct[0]-it[0]),k=[R[0],R[1]],K=[R[2],R[3]],W=[N[0],N[1]],tt=[N[2],N[3]];return V(k,K,W)*V(k,K,tt)<0&&V(W,tt,k)*V(W,tt,K)<0},v=a.map(R=>{const N=R.userData.anchor;return o.copy(N).project(t),{sp:R,anchor:N,ax:o.x*n,ay:o.y,az:o.z,W:R.scale.x*s*n,H:R.scale.y*r}}),_=[],T=[],S=(R,N,V)=>{const k=R.ax-N,K=R.ay-V,W=Math.min(Math.abs(k)>1e-9?R.W/2/Math.abs(k):1/0,Math.abs(K)>1e-9?R.H/2/Math.abs(K):1/0,1);return[N+k*W,V+K*W,R.ax,R.ay]},w=(R,N,V,k)=>{const K={x0:N-R.W/2,x1:N+R.W/2,y0:V-R.H/2,y1:V+R.H/2};_.push(K),T.push(k);for(let it=K.x0;it<=K.x1;it+=c)for(let _t=K.y0;_t<=K.y1;_t+=c)p(it,_t,0);R.sp.userData.box={x0:K.x0/n,x1:K.x1/n,y0:K.y0,y1:K.y1},R.sp.userData.offset=[N-R.ax,V-R.ay],R.sp.position.set(N/n,V,R.az).unproject(t),R.sp.center.set(.5,.5);const W=new P(k[0]/n,k[1],R.az).unproject(t),tt=new P(R.ax/n,R.ay+2/e.heightPx,R.az).unproject(t).distanceTo(new P(R.ax/n,R.ay,R.az).unproject(t));D0(i,R.sp,W,R.anchor,tt)},C=R=>{var N;return(N=e.fixed)==null?void 0:N[R.sp.userData.key]};for(const R of v){const N=C(R);if(N){const V=R.ax+N[0],k=R.ay+N[1];w(R,V,k,S(R,V,k))}}const M=new Set;for(const R of["above","below"]){const N=v.filter(mt=>mt.sp.userData.rail===R&&!C(mt)).sort((mt,J)=>mt.ax-J.ax);if(!N.length)continue;const V=R==="above"?1:-1,k=.012,W=N.reduce((mt,J)=>mt+J.W+k,-k)>2*n*.94?[N.filter((mt,J)=>J%2===0),N.filter((mt,J)=>J%2===1)]:[N],tt=N[0].ax-.08,it=N[N.length-1].ax+.08;let _t=Math.max(...N.map(mt=>V*mt.ay));for(const[mt,J]of g)mt>=tt&&mt<=it&&(_t=Math.max(_t,V*J));let Ct=V*_t+V*.05;for(const mt of W){const J=Math.max(...mt.map(vt=>vt.H)),ht=Ct+V*J/2,Tt=A0(mt.map(vt=>({x:vt.ax,w:vt.W})),k,-n,n);mt.forEach((vt,Ht)=>{w(vt,Tt[Ht],ht,S(vt,Tt[Ht],ht)),M.add(vt)}),Ct+=V*(J+.015)}}const y=24,D=[.05,.09,.14,.2,.27,.36,.48];for(const R of v){if(C(R)||M.has(R))continue;const N=R.sp.userData.callout,V=R.W*R.H;let k=null;for(let W=0;W<D.length;W++)for(let tt=0;tt<y;tt++){const it=tt/y*Math.PI*2,_t=Math.cos(it),Ct=Math.sin(it),mt=D[W]+Math.abs(_t)*R.W/2+Math.abs(Ct)*R.H/2,J=R.ax+_t*mt,ht=R.ay+Ct*mt,Tt={x0:J-R.W/2,x1:J+R.W/2,y0:ht-R.H/2,y1:ht+R.H/2},vt=_.reduce((H,Re)=>H+f(Tt,Re),0)/V,Ht=m.reduce((H,Re)=>H+f(Tt,Re),0)/V,Gt=((Math.max(0,-n-Tt.x0)+Math.max(0,Tt.x1-n))*R.H+(Math.max(0,-1-Tt.y0)+Math.max(0,Tt.y1-1))*R.W)/V,jt=S(R,J,ht),Se=T.reduce((H,Re)=>H+(b(jt,Re)?1:0),0)+_.reduce((H,Re)=>H+(R0(jt,Re)?1:0),0),ee=N&&N[0]===W&&N[1]===tt?-.25:0,we=x(Tt)*40+vt*120+Ht*120+Gt*120+Se*6+D[W]*12+ee;(!k||we<k.cost)&&(k={x:J,y:ht,cost:we,key:[W,tt],edge:jt})}const K=k;R.sp.userData.callout=K.key,w(R,K.x,K.y,K.edge)}return v.map(R=>R.sp.userData.box)}function A0(i,t,e,n){const s=[];i.forEach((c,u)=>{let l={first:u,n:1,width:c.w,sum:c.x-c.w/2,left:c.x-c.w/2};for(;s.length;){const d=s[s.length-1];if(d.left+d.width+t<=l.left)break;s.pop();const h=d.sum+l.sum-l.n*(d.width+t),p=d.n+l.n;l={first:d.first,n:p,width:d.width+t+l.width,sum:h,left:h/p}}s.push(l)});let r=e-t;for(const c of s)c.left=Math.max(c.left,r+t),r=c.left+c.width;let a=n+t;for(let c=s.length-1;c>=0;c--){const u=s[c];u.left=Math.min(u.left,a-t-u.width),a=u.left}const o=[];for(const c of s){let u=c.left;for(let l=c.first;l<c.first+c.n;l++)o.push(u+i[l].w/2),u+=i[l].w+t}return o}function R0(i,t){for(let e=1;e<8;e++){const n=e/8,s=i[0]+(i[2]-i[0])*n,r=i[1]+(i[3]-i[1])*n;if(s>t.x0&&s<t.x1&&r>t.y0&&r<t.y1)return!0}return!1}const C0=new Ks(1,1,1,8,1,!0),P0=new ac(1,1,14);function D0(i,t,e,n,s){let r=t.userData.leader;if(!r){const p=zc(t.userData.tone??"main");r={rod:new ue(C0,p),cone:new ue(P0,p)},r.rod.renderOrder=r.cone.renderOrder=999,r.rod.userData.shared=r.cone.userData.shared=!0,i.add(r.rod,r.cone),t.userData.leader=r}const a=n.clone().sub(e),o=a.length();a.normalize();const c=Math.min(s*11,o*.5),u=n.clone().addScaledVector(a,-Math.min(.6,o*.3)),l=u.clone().addScaledVector(a,-c),d=new xn().setFromUnitVectors(new P(0,1,0),a),h=Math.max(.001,e.distanceTo(l));r.rod.position.copy(e).lerp(l,.5),r.rod.quaternion.copy(d),r.rod.scale.set(s*.85,h,s*.85),r.cone.position.copy(l).lerp(u,.5),r.cone.quaternion.copy(d),r.cone.scale.set(s*4.2,c,s*4.2),r.rod.visible=r.cone.visible=o>s*4}function uh(i){i.traverse(t=>{var s;const e=t;e.geometry&&!t.userData.shared&&e.geometry.dispose();const n=t.material;n&&((s=n.map)==null||s.dispose(),n.dispose())}),i.removeFromParent()}function Ao(i){const t=Math.hypot(i[0],i[1],i[2]);if(t<1e-12)return[1,0,0,0,1,0,0,0,1];const e=i[0]/t,n=i[1]/t,s=i[2]/t,r=Math.cos(t),a=Math.sin(t),o=1-r;return[r+e*e*o,e*n*o-s*a,e*s*o+n*a,n*e*o+s*a,r+n*n*o,n*s*o-e*a,s*e*o-n*a,s*n*o+e*a,r+s*s*o]}function kc(i,t,e=Ao(i.r)){const n=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+i.t[0],s=e[3]*t[0]+e[4]*t[1]+e[5]*t[2]+i.t[1],r=e[6]*t[0]+e[7]*t[1]+e[8]*t[2]+i.t[2];return{u:i.cx+i.f*n/r,v:i.cy+i.f*s/r,z:r}}function Hc(i,t,e=2,n=3e3){const s=Ao(i.r),r=i.t,a=new P(-(s[0]*r[0]+s[3]*r[1]+s[6]*r[2]),-(s[1]*r[0]+s[4]*r[1]+s[7]*r[2]),-(s[2]*r[0]+s[5]*r[1]+s[8]*r[2])),o=new P(s[0],s[1],s[2]),c=new P(-s[3],-s[4],-s[5]),u=new P(-s[6],-s[7],-s[8]),l=new cn,d=new ie().makeBasis(o,c,u).setPosition(a);l.matrixAutoUpdate=!1,l.matrix.copy(d),l.matrixWorld.copy(d),l.matrixWorldInverse.copy(d).invert(),l.position.copy(a),l.quaternion.setFromRotationMatrix(d);const h=i.f*t.k,p=(i.cx-t.x0)*t.k,g=(i.cy-t.y0)*t.k;return l.near=e,l.far=n,l.projectionMatrix.makePerspective(-p*e/h,(t.w-p)*e/h,g*e/h,-(t.h-g)*e/h,e,n),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l}const L0=\`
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
}\`,I0=\`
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
}\`;class U0{constructor(t){Tn(this,"scene",new sc);Tn(this,"material");Tn(this,"white",new _i({color:16777215,side:Ye}));Tn(this,"proxies",[]);Tn(this,"renderer",null);Tn(this,"target",null);Tn(this,"texture",null);Tn(this,"pieces",[]);Tn(this,"back",null);Tn(this,"backAll",null);Tn(this,"backView",null);this.material=new ni({vertexShader:L0,fragmentShader:I0,side:Ye,uniforms:{photo:{value:null},useMap:{value:0},colour:{value:new Yt(15656664)}}}),t.forEach((e,n)=>{const s=e.geometry,r=new an;r.setAttribute("position",s.getAttribute("position")),s.index&&r.setIndex(s.index),s.getAttribute("normal")?r.setAttribute("normal",s.getAttribute("normal")):r.computeVertexNormals();const a=s.getAttribute("position").count;r.setAttribute("uv",new He(new Float32Array(a*2),2)),r.setAttribute("vis",new He(new Float32Array(a),1));const o=new ue(r,this.material);o.matrixAutoUpdate=!1,o.frustumCulled=!1,this.scene.add(o),this.proxies.push({src:e,m:o,id:n+1})})}sync(){var t;for(const{src:e,m:n}of this.proxies)e.updateWorldMatrix(!0,!1),n.matrix.copy(e.matrixWorld),n.matrixWorld.copy(e.matrixWorld),n.visible=e.visible&&(((t=e.parent)==null?void 0:t.visible)??!0)}draw(t,e){this.renderer||(this.renderer=new _u({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Qe,this.renderer.toneMapping=$n);const n=this.renderer.getSize(new Bt);return(n.x!==t||n.y!==e)&&this.renderer.setSize(t,e,!1),this.renderer}readIds(t,e,n){var u;const s=this.draw(t.w,t.h);(!this.target||this.target.width!==t.w||this.target.height!==t.h)&&((u=this.target)==null||u.dispose(),this.target=new hi(t.w,t.h,{depthBuffer:!0}));const r=this.proxies.map(l=>l.m.material),a=[];for(const l of this.proxies)if(n){const d=new _i({color:new Yt(l.id/255,0,0),side:Ye});a.push(d),l.m.material=d}else l.m.material=this.white;s.setRenderTarget(this.target),s.setClearColor(0,1),s.clear(),s.render(this.scene,Hc(e,t));const o=new Uint8Array(t.w*t.h*4);s.readRenderTargetPixels(this.target,0,0,t.w,t.h,o),s.setRenderTarget(null),this.proxies.forEach((l,d)=>{l.m.material=r[d]});for(const l of a)l.dispose();const c=new Uint8Array(t.w*t.h);for(let l=0;l<t.h;l++){const d=(t.h-1-l)*t.w;for(let h=0;h<t.w;h++)c[l*t.w+h]=n?o[(d+h)*4]:o[(d+h)*4]>127?1:0}return c}silhouette(t,e){return this.readIds(e,t,!1)}idMap(t,e){return this.readIds(e,t,!0)}samples(t=160){this.sync();const e=new P;return this.proxies.map(({m:n})=>{const s=n.geometry.getAttribute("position"),r=Math.max(1,Math.floor(s.count/t)),a=[];for(let o=0;o<s.count;o+=r)e.fromBufferAttribute(s,o).applyMatrix4(n.matrixWorld),a.push(e.x,e.y,e.z);return new Float32Array(a)})}bake(t,e,n,s,r=[40,20,18]){var m;this.sync();const a=this.idMap(t,e),o=Ao(t.r),c=Hc(t,e).position.clone(),u=new P,l=new P,d=new P,h=new te,{w:p,h:g}=e;for(const f of this.proxies){const b=f.m.geometry,v=b.getAttribute("position"),_=b.getAttribute("normal"),T=b.getAttribute("uv"),S=b.getAttribute("vis");h.getNormalMatrix(f.m.matrixWorld);for(let w=0;w<v.count;w++){u.fromBufferAttribute(v,w).applyMatrix4(f.m.matrixWorld);const C=kc(t,[u.x,u.y,u.z],o),M=(C.u-e.x0)*e.k,y=(C.v-e.y0)*e.k;T.setXY(w,M/p,1-y/g);let D=0;if(f.m.visible&&C.z>0&&M>=1&&y>=1&&M<p-1&&y<g-1){l.fromBufferAttribute(_,w).applyMatrix3(h).normalize();const U=Math.abs(l.dot(d.copy(c).sub(u).normalize())),R=Math.round(M),N=Math.round(y);let V=!1,k=!1;for(let K=-1;K<=1;K++)for(let W=-1;W<=1;W++){const tt=(N+K)*p+R+W;a[tt]===f.id&&(V=!0),s[tt]===1&&(k=!0)}V&&k&&(D=Math.min(1,Math.max(0,(U-.05)/.3)))}S.setX(w,D)}T.needsUpdate=!0,S.needsUpdate=!0}(m=this.texture)==null||m.dispose();const x=new Au(n);x.colorSpace=Qe,x.minFilter=Cn,x.generateMipmaps=!1,this.texture=x,this.material.uniforms.photo.value=x,this.material.uniforms.useMap.value=1,this.cut(t,e,n,s,a,o,r)}cut(t,e,n,s,r,a,o){const{w:c,h:u}=e,l=new Uint8Array(c*u),d=new Float64Array(256),h=new Float64Array(256);for(let v=0;v<l.length;v++)r[v]&&(d[r[v]]++,s[v]===1&&h[r[v]]++);const p=c*u*4e-4,g=255;let x=[];for(let v=0;v<l.length;v++)if(s[v]===1&&r[v]){const _=r[v];h[_]>=.55*d[_]&&h[_]>=p?(l[v]=_,x.push(v)):l[v]=g}for(let v=Math.max(2,Math.round(c/220));v>0&&x.length;v--){const _=[];for(const T of x){const S=T%c,w=(T-S)/c;for(const[C,M]of[[1,0],[-1,0],[0,1],[0,-1]]){const y=S+C,D=w+M;if(y<0||D<0||y>=c||D>=u)continue;const U=D*c+y;s[U]===1&&!l[U]&&(l[U]=l[T],_.push(U))}}x=_}for(let v=0;v<l.length;v++)s[v]===1&&(!l[v]||l[v]===g)&&(s[v]=0);const m=n.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,c,u).data;this.behind(e,s,m,o);const f=new P,b=3;this.pieces=[];for(const v of this.proxies){let _=c,T=u,S=-1,w=-1;for(let tt=0;tt<u;tt++)for(let it=0;it<c;it++)l[tt*c+it]===v.id&&(it<_&&(_=it),it>S&&(S=it),tt<T&&(T=tt),tt>w&&(w=tt));if(S<0)continue;_=Math.max(0,_-b),T=Math.max(0,T-b),S=Math.min(c-1,S+b),w=Math.min(u-1,w+b);const C=S-_+1,M=w-T+1,y=new Uint8Array(C*M);for(let tt=0;tt<M;tt++)for(let it=0;it<C;it++)y[tt*C+it]=l[(tt+T)*c+it+_]===v.id?1:0;const D=F0(y,C,M,b),U=document.createElement("canvas");U.width=C,U.height=M;const R=U.getContext("2d"),N=R.createImageData(C,M);for(let tt=0;tt<M;tt++)for(let it=0;it<C;it++){const _t=(tt*C+it)*4;if(!D[tt*C+it])continue;const Ct=((tt+T)*c+it+_)*4;N.data[_t]=m[Ct],N.data[_t+1]=m[Ct+1],N.data[_t+2]=m[Ct+2],N.data[_t+3]=255}R.putImageData(N,0,0);const V=v.m.geometry.getAttribute("position"),k=Math.max(1,Math.floor(V.count/300)),K=[],W=[];for(let tt=0;tt<V.count;tt+=k){f.fromBufferAttribute(V,tt),K.push(f.x,f.y,f.z),f.applyMatrix4(v.m.matrixWorld);const it=kc(t,[f.x,f.y,f.z],a);W.push(it.u,it.v)}this.pieces.push({p:v,pic:U,x:_,y:T,x0:e.x0,y0:e.y0,k:e.k,pts:new Float32Array(K),at:new Float32Array(W)})}}behind(t,e,n,s){const{w:r,h:a}=t,o=new Int32Array(r).fill(-1),c=new Float32Array(r*3);let u=r,l=-1;for(let v=0;v<r;v++){for(let T=0;T<a;T++)if(e[T*r+v]===1){o[v]=T;break}if(o[v]<0)continue;v<u&&(u=v),v>l&&(l=v);let _=0;for(let T=o[v]-3;T>=Math.max(0,o[v]-9);T--){const S=(T*r+v)*4;c[v*3]+=n[S],c[v*3+1]+=n[S+1],c[v*3+2]+=n[S+2],_++}for(let T=0;T<3;T++)c[v*3+T]=_?c[v*3+T]/_:s[T]}const d=document.createElement("canvas");d.width=r,d.height=a;const h=d.getContext("2d"),p=h.createImageData(r,a),g=h.createImageData(r,a),x=Math.max(2,Math.round(r/80)),m=Math.max(4,r/40),f=Math.max(1,l-u);for(let v=u;v<=l;v++){if(o[v]<0)continue;const _=[0,0,0];let T=0;for(let C=-x;C<=x;C++){const M=v+C;M>=0&&M<r&&o[M]>=0&&(_[0]+=c[M*3],_[1]+=c[M*3+1],_[2]+=c[M*3+2],T++)}const S=Math.min(v-u,l-v)/f,w=Math.min(1,Math.max(0,(S-.06)/.14));for(let C=o[v];C<a;C++){if(e[C*r+v]!==1)continue;const M=Math.min(1,(C-o[v])/m),y=M*M*(3-2*M),D=.6-.12*Math.min(1,(C-o[v])/(m*4)),U=(C*r+v)*4;for(let R=0;R<3;R++)g.data[U+R]=p.data[U+R]=_[R]/T*.8*(1-y)+s[R]*D*y;p.data[U+3]=255*w,g.data[U+3]=255}}h.putImageData(p,0,0),this.back=d;const b=document.createElement("canvas");b.width=r,b.height=a,b.getContext("2d").putImageData(g,0,0),this.backAll=b,this.backView=t}backOn(t,e=!1){const n=document.createElement("canvas");n.width=t.w,n.height=t.h;const s=e?this.backAll:this.back,r=this.backView;if(!s||!r)return n;const a=n.getContext("2d"),o=t.k/r.k;return a.filter=\`blur(\${Math.max(.5,t.w/1400).toFixed(2)}px)\`,a.drawImage(s,(r.x0-t.x0)*t.k,(r.y0-t.y0)*t.k,r.w*o,r.h*o),n}get cutUp(){return this.pieces.length>0}drawPieces(t,e,n){const s=Ao(e.r),r=new P,a=[];for(const o of this.pieces){if(!o.p.m.visible)continue;const c=o.pts.length/3;let u=0,l=0,d=0,h=0,p=0,g=0,x=0,m=0,f=0,b=0,v=0,_=0;for(let Ct=0;Ct<c;Ct++){r.set(o.pts[Ct*3],o.pts[Ct*3+1],o.pts[Ct*3+2]).applyMatrix4(o.p.m.matrixWorld);const mt=kc(e,[r.x,r.y,r.z],s),J=o.at[Ct*2],ht=o.at[Ct*2+1];u+=J,l+=ht,d+=J*J,h+=J*ht,p+=ht*ht,g+=mt.u,x+=mt.v,m+=J*mt.u,f+=ht*mt.u,b+=J*mt.v,v+=ht*mt.v,_+=mt.z}const T=u/c,S=l/c,w=g/c,C=x/c,M=d-c*T*T,y=h-c*T*S,D=p-c*S*S,U=M*D-y*y;if(Math.abs(U)<1e-9)continue;const R=m-c*T*w,N=f-c*S*w,V=b-c*T*C,k=v-c*S*C,K=(R*D-N*y)/U,W=(N*M-R*y)/U,tt=(V*D-k*y)/U,it=(k*M-V*y)/U,_t=K*it-tt*W;_t<.2||_t>4||a.push({z:_/c,q:o,a:[K,tt,W,it,w-K*T-W*S,C-tt*T-it*S]})}a.sort((o,c)=>c.z-o.z),t.save(),t.imageSmoothingQuality="high";for(const{q:o,a:c}of a){const u=1/o.k,l=o.x0+o.x/o.k,d=o.y0+o.y/o.k,h=c[0]*l+c[2]*d+c[4],p=c[1]*l+c[3]*d+c[5];t.setTransform(c[0]*u*n.k,c[1]*u*n.k,c[2]*u*n.k,c[3]*u*n.k,(h-n.x0)*n.k,(p-n.y0)*n.k),t.drawImage(o.pic,0,0)}t.restore()}plain(t,e){const n=new Set(this.pieces.map(o=>o.p)),s=this.proxies.map(o=>o.m.visible);for(const o of this.proxies)n.has(o)||(o.m.visible=!1);const r=this.material.uniforms.useMap.value;this.material.uniforms.useMap.value=0;const a=this.picture(t,e);return this.material.uniforms.useMap.value=r,this.proxies.forEach((o,c)=>{o.m.visible=s[c]}),a}plainAll(t,e){const n=this.material.uniforms.useMap.value;this.material.uniforms.useMap.value=0;const s=this.picture(t,e);return this.material.uniforms.useMap.value=n,s}picture(t,e){const n=this.draw(e.w,e.h);return n.setRenderTarget(null),n.setClearColor(0,0),n.clear(),n.render(this.scene,Hc(t,e)),n.domElement}edges(t,e){const n=this.idMap(t,e),{w:s,h:r}=e,a=new Uint8Array(s*r);for(let o=0;o<r-1;o++)for(let c=0;c<s-1;c++){const u=o*s+c,l=n[u];l!==n[u+1]&&(a[u]=1,a[u+1]=1),l!==n[u+s]&&(a[u]=1,a[u+s]=1)}return a}drawnColour(t,e){const n=this.material.uniforms.useMap.value;this.material.uniforms.useMap.value=0;const s=this.picture(t,e);this.material.uniforms.useMap.value=n;const r=document.createElement("canvas");r.width=e.w,r.height=e.h;const a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);const o=a.getImageData(0,0,e.w,e.h).data,c=[0,0,0];let u=0;for(let l=0;l<o.length;l+=4)o[l+3]>250&&(c[0]+=o[l],c[1]+=o[l+1],c[2]+=o[l+2],u++);return u?[c[0]/u,c[1]/u,c[2]/u]:null}matchColour(t,e,n){const s=a=>(a/=255,a<=.04045?a/12.92:((a+.055)/1.055)**2.4),r=this.material.uniforms.colour.value;r.set(15656664),this.sync();for(let a=0;a<3;a++){const o=this.drawnColour(t,e);if(!o)return;const c=[0,1,2].map(u=>Math.min(2,Math.max(.4,s(n[u])/Math.max(1e-4,s(o[u])))));r.setRGB(Math.min(1,r.r*c[0]),Math.min(1,r.g*c[1]),Math.min(1,r.b*c[2]))}}get colour(){const t=this.material.uniforms.colour.value;return[t.r,t.g,t.b]}set colour(t){this.material.uniforms.colour.value.setRGB(t[0],t[1],t[2])}dispose(){var t,e,n,s;(t=this.target)==null||t.dispose(),(e=this.texture)==null||e.dispose(),(n=this.renderer)==null||n.dispose(),(s=this.renderer)==null||s.forceContextLoss(),this.renderer=null,this.white.dispose(),this.material.dispose();for(const r of this.proxies)r.m.geometry.deleteAttribute("uv"),r.m.geometry.deleteAttribute("vis")}}function hh(i,t){const e=document.createElement("canvas");e.width=t.w,e.height=t.h;const n=e.getContext("2d",{willReadFrequently:!0});return n.imageSmoothingQuality="high",n.drawImage(i,t.x0,t.y0,t.w/t.k,t.h/t.k,0,0,t.w,t.h),e}const N0=(i,t)=>i.map(e=>[(e[0]-t.x0)*t.k,(e[1]-t.y0)*t.k]);function F0(i,t,e,n){const s=Math.abs(Math.round(n));if(!s)return i.slice();const r=new Uint8Array(t*e),a=new Uint8Array(t*e);for(let o=0;o<e;o++)for(let c=0;c<t;c++){let u=0;for(let l=-s;l<=s;l++){const d=c+l;if(d>=0&&d<t?i[o*t+d]:0){u=1;break}}r[o*t+c]=u}for(let o=0;o<e;o++)for(let c=0;c<t;c++){let u=0;for(let l=-s;l<=s;l++){const d=o+l;if(d>=0&&d<e?r[d*t+c]:0){u=1;break}}a[o*t+c]=u}return a}function O0(i,t,e,n,s){const{w:r,h:a}=i,o=N0(t,i),c=document.createElement("canvas");c.width=r,c.height=a;const u=c.getContext("2d");u.filter=\`blur(\${Math.max(.5,r/1400).toFixed(2)}px)\`,u.fillStyle="#fff",u.beginPath(),o.forEach((M,y)=>y?u.lineTo(M[0],M[1]):u.moveTo(M[0],M[1])),u.closePath(),u.fill(),u.filter="none";const l=document.createElement("canvas");l.width=r,l.height=a,l.getContext("2d").drawImage(c,0,0);const d=i.k/n.k,h=(M,y,D)=>{const U=document.createElement("canvas");U.width=n.w,U.height=n.h;const R=U.getContext("2d"),N=R.createImageData(n.w,n.h);for(let V=0;V<e.length;V++)e[V]===M&&(N.data[V*4+3]=255);R.putImageData(N,0,0),D.filter=\`blur(\${y.toFixed(2)}px)\`,D.drawImage(U,(n.x0-i.x0)*i.k,(n.y0-i.y0)*i.k,n.w*d,n.h*d),D.filter="none"};e.includes(2)&&(u.globalCompositeOperation="destination-out",h(2,Math.max(.5,r/1400),u),u.globalCompositeOperation="source-over");const p=document.createElement("canvas");p.width=n.w,p.height=n.h;const g=p.getContext("2d"),x=g.createImageData(n.w,n.h),m=e.map(M=>M===1?1:0);for(let M=0;M<m.length;M++)m[M]===1&&(x.data[M*4+3]=255);g.putImageData(x,0,0);const f=document.createElement("canvas");f.width=r,f.height=a;const b=f.getContext("2d");b.filter=\`blur(\${Math.max(.5,r/1400).toFixed(2)}px)\`,b.drawImage(p,(n.x0-i.x0)*i.k,(n.y0-i.y0)*i.k,n.w*d,n.h*d),b.filter="none",b.globalCompositeOperation="source-in";const[v,_,T]=s,S=o.map(M=>M[1]),w=b.createLinearGradient(0,Math.min(...S),0,Math.max(...S)),C=M=>\`rgb(\${Math.round(v*M)},\${Math.round(_*M)},\${Math.round(T*M)})\`;return w.addColorStop(0,C(.5)),w.addColorStop(.5,C(.6)),w.addColorStop(1,C(.45)),b.fillStyle=w,b.fillRect(0,0,r,a),b.globalCompositeOperation="destination-in",b.drawImage(l,0,0),{dark:f,clip:c,lips:l}}function B0(i,t,e,n,s,r,a,o=1,c="photo"){const{w:u,h:l}=e;if(i.save(),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,u,l),i.imageSmoothingQuality="high",i.drawImage(t,e.x0,e.y0,u/e.k,l/e.k,0,0,u,l),a==="photo"){i.restore();return}if(n.sync(),a==="check"){const m=n.edges(s,e),f=document.createElement("canvas");f.width=u,f.height=l;const b=f.getContext("2d"),v=b.createImageData(u,l);for(let _=0;_<m.length;_++)if(m[_]){const T=_*4;v.data[T]=0,v.data[T+1]=214,v.data[T+2]=200,v.data[T+3]=255}b.putImageData(v,0,0),i.globalAlpha=Math.max(.35,o),i.drawImage(f,0,0),i.restore();return}if(i.globalAlpha=o,n.cutUp){const m=c==="cast",f=n.backOn(e,m),b=f.getContext("2d");b.globalCompositeOperation="destination-in",b.drawImage(r.lips,0,0),i.drawImage(f,0,0);const v=document.createElement("canvas");v.width=u,v.height=l;const _=v.getContext("2d"),T=m?n.plainAll(s,e):n.plain(s,e),S=Math.max(2,u/110);for(let w=0;w<12;w++){const C=w*Math.PI/6,M=w%2?S:S/2;_.drawImage(T,Math.cos(C)*M,Math.sin(C)*M,u,l)}if(_.globalCompositeOperation="destination-in",_.drawImage(f,0,0),i.drawImage(v,0,0),_.globalCompositeOperation="source-over",_.clearRect(0,0,u,l),_.drawImage(T,0,0,u,l),_.globalCompositeOperation="destination-in",_.drawImage(r.clip,0,0),i.drawImage(v,0,0),m){i.restore();return}_.globalCompositeOperation="source-over",_.clearRect(0,0,u,l),n.drawPieces(_,s,e),_.globalCompositeOperation="destination-in",_.drawImage(r.lips,0,0),i.drawImage(v,0,0),i.restore();return}i.drawImage(r.dark,0,0);const d=Math.max(1,Math.min(2,2600/Math.max(u,l))),h={...e,k:e.k*d,w:Math.round(u*d),h:Math.round(l*d)},p=n.picture(s,h),g=document.createElement("canvas");g.width=u,g.height=l;const x=g.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(p,0,0,u,l),x.globalCompositeOperation="destination-in",x.drawImage(r.clip,0,0),i.drawImage(g,0,0),i.restore()}const z0=7238262,k0=\`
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
#who b { display: block; font-size: 13px; color: #fff; }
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
  #contact-key { left: 8px; top: 104px; font-size: 10px; }
  #occ { left: 8px; top: 156px; }
  #sheets { right: 8px; left: 8px; width: auto; bottom: 104px; top: 130px; }
  /* On a phone the row of tools is wider than the screen; it wraps rather than
     running off the edge, where the last tool was cut in half. */
  #tools { flex-wrap: wrap; justify-content: center; overflow-x: visible; row-gap: 2px; }
  #tools button { padding: 4px 8px; }
  /* The note sits above the play bar rather than behind it. */
  #disclaimer { left: 8px; right: 8px; max-width: none; bottom: 126px; text-align: center; }
}
\`;async function H0(i){const t=atob(i.trim()),e=new Uint8Array(t.length);for(let s=0;s<t.length;s++)e[s]=t.charCodeAt(s);const n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(n).arrayBuffer()}async function V0(){var me,Me,$e,he,zt,wn,de,hn,ai,Ke,Ei,be,gn,wi,rn,Fn,On,fr,dh,fh,ph;const i=JSON.parse(document.getElementById("case-meta").textContent),t=document.getElementById("case-data").textContent,e=document.createElement("style");e.textContent=k0,document.head.appendChild(e);const n=((me=document.getElementById("brand-logo"))==null?void 0:me.innerHTML)??"",s=i.patient;document.body.innerHTML=\`
    <div id="app">
      <div id="tools"></div>
      <div id="stage3d">
        <div id="loading">Loading your treatment…</div>
        <svg id="leaders"></svg>
        <div id="overlay"></div>
        <div id="who"><b></b><div id="who-id"></div><div id="who-dr"></div></div>
        <div id="brand">\${n}</div>
        <div id="views"></div>
        <p id="disclaimer"></p>
        <div id="contact-key" hidden></div>
        <div id="occ" hidden><b>Occlusion map (mm)</b><div id="occ-ramp"></div><p id="occ-note"></p></div>
        <div id="photos" hidden></div>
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
    </div>\`;const r=document.getElementById("who");s!=null&&s.name&&(r.querySelector("b").textContent=s.name),document.getElementById("who-id").textContent=s!=null&&s.id?\`ID: \${s.id}\`:"",document.getElementById("who-dr").textContent=s!=null&&s.doctor?\`Doctor: \${s.doctor}\`:"",r.hidden=!(s!=null&&s.name)&&!(s!=null&&s.id)&&!(s!=null&&s.doctor),document.getElementById("disclaimer").textContent=i.footnote??"Simulation of the planned movement; actual results may vary.",document.getElementById("clinic").textContent=(s==null?void 0:s.clinic)??"",document.title=i.title;const a=await H0(t);document.getElementById("loading").remove();const o=document.getElementById("stage3d"),c=new _u({antialias:!0});c.setPixelRatio(Math.min(window.devicePixelRatio,2)),c.toneMapping=jc,c.toneMappingExposure=1,o.prepend(c.domElement);const u=new sc;u.background=new Yt(z0);const l=new cn(35,1,.5,5e3),d=new Qa(c);u.environment=d.fromScene(new u_,.04).texture,d.dispose(),u.add(new Vg(16777215,4864827,.5));const h=new $g(16777215,.8);h.position.set(.3,.5,1),l.add(h),u.add(l);const p=new Kg(l,c.domElement);p.enableDamping=!0,p.screenSpacePanning=!0;const g=new xn().setFromAxisAngle(new P(1,0,0),Math.PI/2),x=new so({color:16183782,roughness:.32,metalness:0,clearcoat:.55,clearcoatRoughness:.22,envMapIntensity:.9,side:Ye}),m=new so({color:13200244,roughness:.82,metalness:0,sheen:.18,sheenColor:new Yt(14258068),envMapIntensity:.3,side:Ye}),f=new so({color:14721286,roughness:.3,clearcoat:.4,envMapIntensity:.8}),b=new so({color:2060152,roughness:.4,metalness:0,clearcoat:.4}),v=(I,O)=>{const X=new an;return X.setAttribute("position",new He(new Float32Array(Wn(a,i.buffers[I])),3)),X.setIndex(new He(new Uint32Array(Wn(a,i.buffers[O])),1)),X.computeVertexNormals(),X},_=i.jaws.map(I=>{var et;const O=new zi;u.add(O);const X=I.teeth.map(ct=>{const rt=new De,lt=new ue(v(ct.pos,ct.idx),x);rt.add(lt),O.add(rt);const nt=ct.attachments.map(It=>{const Mt=new ue(v(It.pos,It.idx),f);return lt.add(Mt),{mesh:Mt,fromStage:It.fromStage}}),ot=Wn(a,i.buffers[ct.poses]),$=new ie().compose(new P(ot[0],ot[1],ot[2]),new xn(ot[3],ot[4],ot[5],ot[6]),new P(1,1,1)),kt=ct.scales!==void 0?Wn(a,i.buffers[ct.scales]):void 0;lt.geometry.boundingSphere||lt.geometry.computeBoundingSphere();const gt=lt.geometry.boundingSphere.center.clone();return{fdi:ct.fdi,centre:gt,pivot:rt,poses:ot,restInv:$.invert(),attachments:nt,scales:kt}}),Y={arch:I.arch,occlusal:new P(...I.occlusal),group:O,teeth:X};if((et=I.numbers)!=null&&et.length&&(Y.numbers=I.numbers.map(ct=>{const rt=new ue(v(ct.pos,ct.idx),b);return rt.visible=!1,X[ct.tooth].pivot.children[0].add(rt),{mesh:rt,stage:ct.stage}})),I.group!==void 0&&(Y.groupPoses=Wn(a,i.buffers[I.group])),I.gum){Y.gum=new ue(v(I.gum.pos,I.gum.idx),m),O.add(Y.gum),Y.rest=Y.gum.geometry.getAttribute("position").array.slice();const ct=I.gum.morph;ct&&(Y.morph={idx:Wn(a,i.buffers[ct.idx]),t1:Wn(a,i.buffers[ct.t1]),w1:Wn(a,i.buffers[ct.w1]),t2:Wn(a,i.buffers[ct.t2]),w2:Wn(a,i.buffers[ct.w2])})}return Y}),T=new xn,S=new xn,w=new P,C=new P,M=new ie;function y(I){var ct;const O=Math.min(i.stages,Math.floor(I)),X=Math.min(i.stages,O+1),Y=I-O;for(const rt of _){if(rt.groupPoses){const gt=O*7,It=X*7,Mt=rt.groupPoses;w.set(Mt[gt],Mt[gt+1],Mt[gt+2]),C.set(Mt[It],Mt[It+1],Mt[It+2]),T.set(Mt[gt+3],Mt[gt+4],Mt[gt+5],Mt[gt+6]),S.set(Mt[It+3],Mt[It+4],Mt[It+5],Mt[It+6]),rt.group.position.lerpVectors(w,C,Y),rt.group.quaternion.slerpQuaternions(T,S,Y)}const lt=[];if(rt.numbers)for(const gt of rt.numbers)gt.mesh.visible=mt.cast&&gt.stage===O;for(const gt of rt.teeth){const It=O*7,Mt=X*7,pt=gt.poses;w.set(pt[It],pt[It+1],pt[It+2]),C.set(pt[Mt],pt[Mt+1],pt[Mt+2]),T.set(pt[It+3],pt[It+4],pt[It+5],pt[It+6]),S.set(pt[Mt+3],pt[Mt+4],pt[Mt+5],pt[Mt+6]),gt.pivot.position.lerpVectors(w,C,Y),gt.pivot.quaternion.slerpQuaternions(T,S,Y),gt.pivot.updateMatrix();for(const Ot of gt.attachments)Ot.mesh.userData.worn=O>=Ot.fromStage,Ot.mesh.visible=mt.attach&&Ot.mesh.userData.worn;if(gt.scales){const Ot=gt.scales[O],oe=gt.scales[X];gt.pivot.visible=Ot>0&&(oe>0||Y<.5),gt.pivot.scale.set(oe>0&&Ot>0?Ot+(oe-Ot)*Y:Ot||oe,1,1),gt.pivot.updateMatrix()}lt.push(M.copy(gt.pivot.matrix).multiply(gt.restInv).elements.slice())}const nt=rt.morph,ot=rt.rest,$=(ct=rt.gum)==null?void 0:ct.geometry;if(!nt||!ot||!$)continue;const kt=$.getAttribute("position").array;for(let gt=0;gt<nt.idx.length;gt++){const It=nt.idx[gt]*3,Mt=ot[It],pt=ot[It+1],Ot=ot[It+2],oe=lt[nt.t1[gt]],Rt=lt[nt.t2[gt]],ze=nt.w1[gt],_n=nt.w2[gt],Je=1-ze-_n;kt[It]=Je*Mt+ze*(oe[0]*Mt+oe[4]*pt+oe[8]*Ot+oe[12])+_n*(Rt[0]*Mt+Rt[4]*pt+Rt[8]*Ot+Rt[12]),kt[It+1]=Je*pt+ze*(oe[1]*Mt+oe[5]*pt+oe[9]*Ot+oe[13])+_n*(Rt[1]*Mt+Rt[5]*pt+Rt[9]*Ot+Rt[13]),kt[It+2]=Je*Ot+ze*(oe[2]*Mt+oe[6]*pt+oe[10]*Ot+oe[14])+_n*(Rt[2]*Mt+Rt[6]*pt+Rt[10]*Ot+Rt[14])}$.getAttribute("position").needsUpdate=!0,$.computeVertexNormals()}Ct=I,mt.occ&&ae();const et=i.stages;Vc.textContent=I<=0?"Before treatment":I>=et?V(et):N(Math.ceil(I),et);for(const rt of document.querySelectorAll("[data-ba]"))rt.classList.toggle("on",rt.dataset.ba==="0"&&I<=0||rt.dataset.ba==="1"&&I>=et);mt.smile&&Ut()}const D=i.jaws.map(I=>({arch:I.arch,total:I.aligners})).filter(I=>typeof I.total=="number"),U=D.length<2||D.every(I=>I.total===D[0].total),R={upper:"Upper",lower:"Lower"};function N(I,O){return U?\`Aligner \${I} of \${O}\`:D.map(X=>I>=X.total?\`\${R[X.arch]} done at \${X.total}\`:\`\${R[X.arch]} \${I} of \${X.total}\`).join(" · ")}function V(I){return U?\`After treatment · \${I} aligners\`:\`After treatment · \${D.map(O=>\`\${R[O.arch].toLowerCase()} \${O.total}\`).join(", ")}\`}const k=new P(...i.up),K=new P(...i.anterior);function W(I){for(const $ of _)$.group.visible=I==="upper"||I==="lower"?$.arch===I:!0;const O=new ke;for(const $ of _)$.group.visible&&O.expandByObject($.group);if(O.isEmpty())return;const X=O.getCenter(new P),Y=O.getSize(new P).length()/2,et=l.fov*Math.PI/180,ct=2*Math.atan(Math.tan(et/2)*l.aspect),rt=Y/Math.sin(Math.min(et,ct)/2)*.8,lt=new P().crossVectors(K,k).normalize();let nt=K.clone(),ot=k.clone();I==="right"&&(nt=lt.clone()),I==="left"&&(nt=lt.clone().negate()),(I==="upper"||I==="lower")&&(nt=_.find($=>$.arch===I).occlusal.clone(),ot=K.clone()),l.up.copy(ot),l.position.copy(X).addScaledVector(nt,rt),p.target.copy(X),l.near=rt/100,l.far=rt*20,l.updateProjectionMatrix();for(const $ of document.querySelectorAll("[data-view]"))$.classList.toggle("on",$.dataset.view===I)}const tt=[["front","Front"],["right","Right"],["left","Left"]];_.some(I=>I.arch==="upper")&&tt.push(["upper","Upper"]),_.some(I=>I.arch==="lower")&&tt.push(["lower","Lower"]);const it=document.getElementById("views"),_t=document.createElement("div");_t.className="pad";for(const[I,O]of tt){const X=document.createElement("button");X.dataset.view=I,X.textContent=O,X.onclick=()=>W(I),_t.appendChild(X)}if(it.appendChild(_t),_.length>1){const I=document.createElement("div");I.className="pad";for(const O of _){const X=document.createElement("button");X.textContent=O.arch==="upper"?"Show upper":"Show lower",X.onclick=()=>{O.group.visible=!O.group.visible,X.classList.toggle("off",!O.group.visible)},I.appendChild(X)}it.appendChild(I)}let Ct=0;const mt={ipr:!0,num:!1,attach:!0,cast:!0,super:!1,grid:!1,occ:!1,table:!1,notes:!1,measure:!1,study:!1,photos:!1,smile:!1},J=[["ipr","◇","IPR"],["num","①","Num"],["attach","■","Attach"],["cast","⑦","Number"],["super","◎","Super"],["grid","⊞","Grid"],["occ","◐","Occlusion"],["table","☷","Table"],["notes","☰","Notes"],["measure","⟷","Measure"],["study","⌖","Analysis"],["photos","▣","Photos"],["smile","☺","Smile preview"]],ht=_.some(I=>{var O;return!!((O=I.numbers)!=null&&O.length)}),Tt=document.getElementById("tools");for(const[I,O,X]of J){if(I==="ipr"&&!((Me=i.ipr)!=null&&Me.length)&&!(($e=i.gaps)!=null&&$e.length)||I==="table"&&!((he=i.movements)!=null&&he.length)||I==="notes"&&!((zt=i.instructions)!=null&&zt.length)||I==="measure"&&(!((wn=i.analyses)!=null&&wn.length)||(hn=(de=i.cast)==null?void 0:de.sections)!=null&&hn.length)||I==="study"&&!((Ke=(ai=i.cast)==null?void 0:ai.sections)!=null&&Ke.length)&&!((Ei=i.faces)!=null&&Ei.length)||I==="photos"&&!((be=i.photos)!=null&&be.length)||I==="smile"&&!((gn=i.smiles)!=null&&gn.length)||I==="attach"&&!_.some(et=>et.teeth.some(ct=>ct.attachments.length))||I==="cast"&&!ht||I==="occ"&&!(_.some(et=>et.arch==="upper")&&_.some(et=>et.arch==="lower")))continue;const Y=document.createElement("button");Y.innerHTML="<i></i><span></span>",Y.querySelector("i").textContent=O,Y.querySelector("span").textContent=X,Y.classList.toggle("on",mt[I]),Y.dataset.tool=I,Y.onclick=()=>{mt[I]=!mt[I],Y.classList.toggle("on",mt[I]),Vt()},Tt.appendChild(Y)}const vt=new _i({color:3900150,transparent:!0,opacity:.22,depthWrite:!1}),Ht=[];for(const I of _)for(const O of I.teeth){const X=new ue(O.pivot.children[0].geometry,vt),Y=O.poses;X.position.set(Y[0],Y[1],Y[2]),X.quaternion.set(Y[3],Y[4],Y[5],Y[6]),X.visible=!1,I.group.add(X),Ht.push(X)}const Gt=new zi;for(const[I,O,X]of[[120,13226974,.45],[24,8360872,.8]]){const Y=new Yg(120,I,O,O),et=Y.material;et.transparent=!0,et.opacity=X,et.depthTest=!1,et.depthWrite=!1,Gt.add(Y)}Gt.renderOrder=20,Gt.visible=!1,u.add(Gt);const jt=new P;function Se(){Gt.visible&&(Gt.quaternion.copy(l.quaternion).multiply(g),jt.subVectors(p.target,l.position).normalize(),Gt.position.copy(p.target).addScaledVector(jt,-60))}const ee=x.clone();ee.vertexColors=!0,ee.color.setHex(16777215),ee.clearcoat=.15,ee.envMapIntensity=.45;const we=document.getElementById("occ");document.getElementById("occ-ramp").innerHTML=oh.map(I=>\`<div class="row"><span class="sw" style="background:rgb(\${I.color.map(O=>Math.round(O*255)).join(",")})"></span>\${I.label}</div>\`).join("");let H=0,Re=0;function ae(){clearTimeout(H);const I=()=>{Re=performance.now(),se()};if(performance.now()-Re>320){I();return}H=window.setTimeout(I,140)}function se(){we.hidden=!mt.occ;const I=nt=>nt.teeth.filter(ot=>ot.fdi>0&&ot.pivot.visible);if(!mt.occ){for(const nt of _)for(const ot of nt.teeth)ot.pivot.children[0].material=x;return}u.updateMatrixWorld(!0);const O=nt=>({id:nt.fdi,mesh:nt.pivot.children[0]}),X=_.filter(nt=>nt.arch==="upper").flatMap(I),Y=_.filter(nt=>nt.arch==="lower").flatMap(I),et=x.color;let ct=1/0,rt=0;for(const[nt,ot]of[[Y,X],[X,Y]]){const $=ot.map(O);for(const kt of nt){const gt=kt.pivot.children[0],It=y0(O(kt),$),Mt=new Float32Array(It.length*3);for(let pt=0;pt<It.length;pt++){const Ot=M0(It[pt]);Number.isNaN(It[pt])||(ct=Math.min(ct,It[pt]),rt=Math.max(rt,-It[pt])),Mt[pt*3]=Ot?Ot[0]:et.r,Mt[pt*3+1]=Ot?Ot[1]:et.g,Mt[pt*3+2]=Ot?Ot[2]:et.b}gt.geometry.setAttribute("color",new He(Mt,3)),gt.material=ee}}const lt=Ct<=0?"Before treatment":Ct>=i.stages?"After the last aligner":\`Aligner \${Math.ceil(Ct)}\`;document.getElementById("occ-note").textContent=Number.isFinite(ct)?rt>.05?\`\${lt}: deepest overlap \${rt.toFixed(2)} mm.\`:\`\${lt}: closest \${Math.max(0,ct).toFixed(2)} mm.\`:\`\${lt}: the arches are more than 1.5 mm apart everywhere.\`}function Vt(){const I=!!z.group;!mt.study&&I&&Xe();for(const O of _)for(const X of O.teeth)for(const Y of X.attachments)Y.mesh.visible=!I&&mt.attach&&Y.mesh.userData.worn===!0;for(const O of _)if(O.numbers)for(const X of O.numbers)X.mesh.visible=!I&&mt.cast&&X.stage===Ct;for(const O of Ht)O.visible=mt.super;Gt.visible=mt.grid,se(),document.getElementById("sheet-table").hidden=!mt.table,document.getElementById("sheet-notes").hidden=!mt.notes,document.getElementById("sheet-measure").hidden=!mt.measure,document.getElementById("sheet-study").hidden=!mt.study||!!z.group&&Q(),document.getElementById("photos").hidden=!mt.photos,document.getElementById("smile").hidden=!mt.smile,mt.smile?Kt():Ut(),pe.hidden=I||!mt.ipr&&!mt.num,Wt.style.display=I?"none":"",Qt()}const pe=document.getElementById("overlay"),Wt=document.getElementById("leaders"),L=new Map,E=new Map;for(const I of _)for(const O of I.teeth)L.set(O.fdi,O),E.set(O.fdi,I);const q=new P;{let I=0;for(const O of _)for(const X of O.teeth)q.add(X.centre),I++;I&&q.divideScalar(I)}const at=[],ut=new P,st=new P,Ft=[];{const I=(Y,et)=>Y<et?\`\${Y}/\${et}\`:\`\${et}/\${Y}\`,O=new Map,X=(Y,et)=>{const ct=O.get(I(Y,et));if(ct)return ct;const rt=L.get(Y),lt=L.get(et),nt=E.get(Y);if(!rt||!lt||!nt)return null;const ot=document.createElement("div");ot.className="chip",ot.innerHTML="<b></b><i></i>",pe.appendChild(ot);const $=document.createElementNS("http://www.w3.org/2000/svg","line"),kt=document.createElementNS("http://www.w3.org/2000/svg","circle");kt.setAttribute("r","3.5"),Wt.append($,kt);const gt={a:Y,b:et,ta:rt,tb:lt,jaw:nt,el:ot,line:$,dot:kt,out:new P,x:0,y:0,ax:0,ay:0,on:!1,state:""};return ot.addEventListener("click",It=>{It.stopPropagation(),$t(gt)}),O.set(I(Y,et),gt),Ft.push(gt),gt};for(const Y of i.ipr??[]){const et=X(Y.a,Y.b);et&&(et.ipr={mm:Y.mm,stage:Y.stage??i.stages})}for(const Y of i.gaps??[]){const et=X(Y.a,Y.b);et&&(et.gap=Y.mm)}}const yt=I=>I.toFixed(1),Pt=(I,O)=>I.gap?I.gap[Math.min(I.gap.length-1,Math.max(0,O))]??0:0,Jt=document.createElement("div");Jt.id="contact-card",Jt.hidden=!0,o.appendChild(Jt);let ft=null,At=()=>{};function Xt(){Jt.hidden=!0,ft==null||ft.el.classList.remove("picked"),ft=null}function $t(I){var lt,nt;(lt=document.querySelector("#tooth-card:not([hidden]) button"))==null||lt.click(),ft==null||ft.el.classList.remove("picked"),ft=I,I.el.classList.add("picked");const O=Math.ceil(Ct),X=Pt(I,O),Y=[],et=[];let ct=null;const rt=I.gap?(()=>{let ot=-1;return I.gap.forEach(($,kt)=>{$>=.05&&(ot=kt)}),ot})():-1;if(X>=.05){const ot=Math.max(...I.gap),$=I.gap.indexOf(ot);Y.push(\`<tr><td>Space now</td><td class="v">\${yt(X)} mm</td></tr>\`),ot>X+.05&&Y.push(\`<tr><td>Widest</td><td class="v">\${yt(ot)} mm at aligner \${$}</td></tr>\`),rt>=I.gap.length-1?Y.push(\`<tr><td>At the end</td><td class="v">\${yt(I.gap[rt])} mm left open</td></tr>\`):(Y.push(\`<tr><td>Closed by</td><td class="v">aligner \${rt+1}</td></tr>\`),ct=rt+1),I.ipr&&et.push(\`Once it has closed: IPR \${yt(I.ipr.mm)} mm here, at aligner \${I.ipr.stage}.\`)}else I.ipr&&(Y.push(\`<tr><td>Enamel to remove</td><td class="v">\${yt(I.ipr.mm)} mm</td></tr>\`),Y.push(\`<tr><td>From each tooth</td><td class="v">about \${(I.ipr.mm/2).toFixed(2)} mm</td></tr>\`),Y.push(\`<tr><td>When</td><td class="v">\${O>I.ipr.stage?\`done at aligner \${I.ipr.stage}\`:O===I.ipr.stage?"at this aligner":\`at aligner \${I.ipr.stage}\`}</td></tr>\`),O!==I.ipr.stage&&(ct=I.ipr.stage),rt>=0&&rt<I.ipr.stage&&O<=rt&&et.push(\`A space is open here up to aligner \${rt}.\`));Jt.innerHTML=\`<h4>\${X>=.05?"Space":"IPR"} between \${I.a} and \${I.b}<button aria-label="Close">✕</button></h4><table>\${Y.join("")}</table>\`+et.map(ot=>\`<div class="muted">\${ot}</div>\`).join("")+(ct!==null?\`<button class="plain" data-go="\${ct}">Go to aligner \${ct}</button>\`:""),Jt.querySelector("h4 button").addEventListener("click",Xt),(nt=Jt.querySelector("[data-go]"))==null||nt.addEventListener("click",ot=>{const $=Number(ot.currentTarget.dataset.go);At($),$t(I)}),Jt.hidden=!1}c.domElement.addEventListener("pointerdown",()=>{ft&&Xt()});const Dt=document.getElementById("contact-key");let re="";for(const I of _)for(const O of I.teeth){const X=document.createElement("div");X.className="num",X.textContent=String(O.fdi),X.dataset.kind="num",pe.appendChild(X);const Y=I.occlusal.clone().multiplyScalar(-6);at.push({el:X,jaw:I,out:new P,anchor:()=>ut.copy(O.centre).applyMatrix4(O.pivot.matrixWorld).add(Y)})}function Qt(){const I=c.domElement.getBoundingClientRect(),O=pe.getBoundingClientRect(),X=$=>($+1)/2*I.width+(I.left-O.left),Y=$=>(1-$)/2*I.height+(I.top-O.top);for(const $ of at){const gt=mt.num&&!($.jaw&&!$.jaw.group.visible)?$.anchor():null;if(!gt){$.el.style.display="none";continue}const It=$.out.copy(gt).project(l);$.el.style.display=It.z>1?"none":"",$.el.style.left=\`\${X(It.x)}px\`,$.el.style.top=\`\${Y(It.y)}px\`}const et=Math.ceil(Ct),ct=[];for(const $ of Ft){const kt=Pt($,et),gt=!mt.ipr||!$.jaw.group.visible?"":kt>=.05?"gap":$.ipr?et>$.ipr.stage?"done":et===$.ipr.stage?"due":"later":"",It=gt==="gap"?\`gap \${yt(kt)}\`:gt?\`\${gt} \${yt($.ipr.mm)}\`:"";if(It!==$.state){$.state=It,$.el.className=\`chip\${gt==="gap"?" gap":gt==="due"?" due":gt==="done"?" done":""}\${$===ft?" picked":""}\`,$.el.children[0].textContent=gt==="gap"?\`−\${yt(kt)}\`:gt?\`+\${yt($.ipr.mm)}\`:"",$.el.children[1].textContent=gt==="done"?"✓":gt&&gt!=="gap"?String($.ipr.stage):"",$.el.title=gt==="gap"?\`Space of \${yt(kt)} mm between \${$.a} and \${$.b}\`:gt?\`IPR \${yt($.ipr.mm)} mm between \${$.a} and \${$.b}, at aligner \${$.ipr.stage}\`:"";const Mt=gt==="gap"?"c-gap":gt==="done"?"c-done":"c-ipr";$.line.setAttribute("class",gt==="gap"?"c-gap":"c-ipr"),$.dot.setAttribute("class",Mt),$===ft&&!Jt.hidden&&(gt?$t($):Xt())}if($.on=!1,gt){ut.copy($.ta.centre).applyMatrix4($.ta.pivot.matrixWorld),st.copy($.tb.centre).applyMatrix4($.tb.pivot.matrixWorld);const Mt=ut.add(st).multiplyScalar(.5);$.out.copy(Mt).sub(q).setY(0).normalize().multiplyScalar(9).add(Mt);const pt=Mt.clone().project(l),Ot=$.out.clone().project(l);Ot.z<=1&&($.on=!0,$.x=X(Ot.x),$.y=Y(Ot.y),$.ax=X(pt.x),$.ay=Y(pt.y),ct.push($))}$.on||($.el.style.display=$.line.style.display=$.dot.style.display="none")}const rt=52,lt=28;for(let $=0;$<6;$++)for(let kt=0;kt<ct.length;kt++)for(let gt=kt+1;gt<ct.length;gt++){const It=ct[kt],Mt=ct[gt],pt=Mt.x-It.x,Ot=Mt.y-It.y,oe=rt-Math.abs(pt),Rt=lt-Math.abs(Ot);if(!(oe<=0||Rt<=0))if(oe<Rt){const ze=oe/2*(pt<0?-1:1);It.x-=ze,Mt.x+=ze}else{const ze=Rt/2*(Ot<0?-1:1);It.y-=ze,Mt.y+=ze}}for(const $ of ct)$.el.style.display=$.line.style.display=$.dot.style.display="",$.el.style.left=\`\${$.x}px\`,$.el.style.top=\`\${$.y}px\`,$.line.setAttribute("x1",String($.x)),$.line.setAttribute("y1",String($.y)),$.line.setAttribute("x2",String($.ax)),$.line.setAttribute("y2",String($.ay)),$.dot.setAttribute("cx",String($.ax)),$.dot.setAttribute("cy",String($.ay));const nt=_.filter($=>$.group.visible&&Ft.some(kt=>kt.jaw===$)),ot=mt.ipr&&Ft.length?nt.map($=>$.arch).join("+")||"none":"";if(ot!==re){re=ot,Dt.hidden=!ot;const $=nt.map(kt=>{const gt=Ft.filter(It=>It.jaw===kt&&It.ipr).reduce((It,Mt)=>It+Mt.ipr.mm,0);return gt>=.05?\`\${kt.arch==="upper"?"Upper":"Lower"} \${yt(gt)} mm\`:""}).filter(Boolean);Dt.innerHTML=\`<span class="ipr">+</span>IPR<span class="gap">−</span>Space\${$.length?\`<div>IPR in all: \${$.join(" · ")}</div>\`:""}<div>Tap a number for details</div>\`}}const ye=["Lingual / Buccal, mm","Mesial / Distal, mm","Intrusion / Extrusion, mm","Tip, °","Torque, °","Rotation, °"];let B=((wi=_[0])==null?void 0:wi.arch)??"upper";function Et(){var ct;const I=document.getElementById("table-host");if(!I||!((ct=i.movements)!=null&&ct.length))return;const O=document.querySelector(".arch-pick");O.innerHTML="";for(const rt of[...new Set(i.movements.map(lt=>lt.arch))]){const lt=document.createElement("button");lt.className="plain",lt.textContent=rt==="upper"?"Upper":"Lower",lt.classList.toggle("on",rt===B),lt.onclick=()=>{B=rt,Et()},O.appendChild(lt)}const X=i.movements.filter(rt=>rt.arch===B).sort((rt,lt)=>rt.fdi-lt.fdi),Y=X.map(rt=>\`<th>\${rt.fdi}</th>\`).join(""),et=ye.map((rt,lt)=>{const nt=X.map(ot=>\`<td>\${ot.v[lt]?ot.v[lt].toFixed(lt<3?2:1):"–"}</td>\`).join("");return\`<tr><th>\${rt}</th>\${nt}</tr>\`}).join("");I.innerHTML=\`<table><thead><tr><th>Tooth</th>\${Y}</tr></thead><tbody>\${et}</tbody></table>\`}Et();{const I=[["lingual","buccal"],["mesial","distal"],["intrusion","extrusion"],["tip mesial","tip distal"],["torque buccal","torque lingual"],["rotation mesial","rotation distal"]],O=["mm","mm","mm","°","°","°"],X=document.createElement("div");X.id="tooth-card",X.hidden=!0,o.appendChild(X);const Y=[],et=new Map;for(const Mt of _)for(const pt of Mt.teeth){const Ot=pt.pivot.children.find(oe=>oe.isMesh);Ot&&(Y.push(Ot),et.set(Ot,{fdi:pt.fdi,arch:Mt.arch}))}let ct=null,rt=null;const lt=x.clone();lt.color.set(16765562),lt.emissive=new Yt(3811840);const nt=()=>{ct&&rt&&(ct.material=rt),ct=null,rt=null},ot=()=>{X.hidden=!0,nt()},$=Mt=>{var _n,Je;const pt=et.get(Mt),Ot=((_n=i.movements)==null?void 0:_n.find(Ce=>Ce.fdi===pt.fdi&&Ce.arch===pt.arch))??((Je=i.movements)==null?void 0:Je.find(Ce=>Ce.fdi===pt.fdi)),oe=Ot?Ot.v.map((Ce,pr)=>({v:Ce,i:pr})).filter(Ce=>Math.abs(Ce.v)>=(Ce.i<3?.05:.5)):[],Rt=oe.length?oe.map(Ce=>\`<tr><td>\${I[Ce.i][Ce.v>0?1:0]}</td><td class="v">\${Math.abs(Ce.v).toFixed(Ce.i<3?2:1)} \${O[Ce.i]}</td></tr>\`).join(""):"<tr><td>Does not move in this plan.</td><td></td></tr>",ze=Ot?Math.hypot(Ot.v[0],Ot.v[1],Ot.v[2]):0;X.innerHTML=\`<h4>Tooth \${pt.fdi}<button aria-label="Close">✕</button></h4><table>\${Rt}</table>\`+(Ot&&ze>=.05?\`<div class="muted">Moves \${ze.toFixed(2)} mm in all, over the whole treatment.</div>\`:""),X.querySelector("button").addEventListener("click",ot),X.hidden=!1,nt(),ct=Mt,rt=Mt.material,Mt.material=lt},kt=new qg,gt=new Bt;let It=null;c.domElement.addEventListener("pointerdown",Mt=>{It={x:Mt.clientX,y:Mt.clientY}}),c.domElement.addEventListener("pointerup",Mt=>{if(!It||Math.hypot(Mt.clientX-It.x,Mt.clientY-It.y)>6){It=null;return}It=null;const pt=c.domElement.getBoundingClientRect();gt.set((Mt.clientX-pt.left)/pt.width*2-1,-((Mt.clientY-pt.top)/pt.height)*2+1),kt.setFromCamera(gt,l);const Ot=kt.intersectObjects(Y.filter(oe=>{var Rt;return oe.visible&&((Rt=oe.parent)==null?void 0:Rt.visible)!==!1}),!1)[0];Ot?$(Ot.object):ot()})}{const I=document.getElementById("photos"),O=(i.faces??[]).map((X,Y)=>({label:X.label,i:Y}));for(const X of i.photos??[]){const Y=document.createElement("div");Y.className="ph";const et=document.createElement("img");et.src=X.src,et.alt=X.label,et.title=X.label,et.onclick=()=>et.classList.toggle("big"),Y.appendChild(et);const ct=O.findIndex(rt=>rt.label===X.label);if(ct>=0){const rt=O.splice(ct,1)[0].i,lt=document.createElement("button");lt.className="ph-an",lt.textContent="✓ Analysed · open",lt.title="Open the analysis of this photograph",lt.onclick=()=>Fs(rt),Y.appendChild(lt)}I.appendChild(Y)}}{const I=document.getElementById("measure-host");if(I&&((rn=i.analyses)!=null&&rn.length))for(const O of i.analyses){const X=document.createElement("h3");X.textContent=O.arch==="upper"?"Upper":"Lower",I.appendChild(X);const Y=document.createElement("table");Y.className="findings";const et=O.findings.some(ct=>ct.after!==void 0);if(et){const ct=document.createElement("tr");for(const rt of["","Before","After",""]){const lt=document.createElement("th");lt.textContent=rt,ct.appendChild(lt)}Y.appendChild(ct)}for(const ct of O.findings){const rt=document.createElement("tr"),lt=[[ct.label,""]];lt.push([ct.value,\`v \${ct.level??""}\`]),et&&lt.push([ct.after??"–",\`v \${ct.afterLevel??""}\`]),lt.push([ct.expected?\`normal \${ct.expected}\`:"","muted"]);for(const[nt,ot]of lt){const $=document.createElement("td");ot&&($.className=ot.trim()),$.textContent=nt,rt.appendChild($)}Y.appendChild(rt)}I.appendChild(Y)}}{const I=document.getElementById("notes-host");if(I){const O=nt=>nt.replace(/&/g,"&amp;").replace(/</g,"&lt;"),X=(nt,ot)=>\`<button class="al" data-al="\${nt}" title="Show aligner \${nt}">\${ot}</button>\`;let Y="";const et=new Map,ct=new Set;for(const nt of i.jaws)for(const ot of nt.teeth)ct.add(ot.fdi),ot.attachments.length&&et.set(ot.fdi,Math.min(...ot.attachments.map($=>$.fromStage)));if(et.size){const nt=Math.min(...et.values()),ot=[...et.values()].some(Mt=>Mt!==nt),$=Mt=>\`<div class="chart-row">\${Mt.map((pt,Ot)=>{const oe=Ot===8?'<span class="midline"></span>':"";if(!ct.has(pt))return\`\${oe}<span class="tooth none"></span>\`;const Rt=et.get(pt);return\`\${oe}<span class="tooth\${Rt!==void 0?" on":""}" title="\${pt}\${Rt!==void 0?\`: attachment, bonded before aligner \${Rt+1}\`:""}">\${Rt!==void 0?"<i></i>":""}<b>\${pt}</b>\${Rt!==void 0&&Rt!==nt?\`<em>\${Rt+1}</em>\`:""}</span>\`}).join("")}</div>\`,kt=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],gt=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],It=Mt=>Mt.some(pt=>ct.has(pt));Y+=\`<div class="note-card"><div class="note-head"><span class="dot att"></span><b>Attachments</b><span class="muted">\${et.size} teeth · bond before aligner \${nt+1}</span></div>
          <div class="chart">\${It(kt)?$(kt):""}\${It(gt)?$(gt):""}</div>
          \${ot?'<p class="muted small">A number on a tooth: its attachment is bonded before that aligner instead.</p>':""}</div>\`}const rt=[...i.ipr??[]].sort((nt,ot)=>(nt.stage??i.stages)-(ot.stage??i.stages));if(rt.length){const nt=new Map;for(const $ of rt){const kt=$.stage??i.stages;nt.set(kt,[...nt.get(kt)??[],$])}const ot=rt.reduce(($,kt)=>$+kt.mm,0);Y+=\`<div class="note-card"><div class="note-head"><span class="dot ipr"></span><b>IPR</b><span class="muted">\${rt.length} contact\${rt.length===1?"":"s"} · \${ot.toFixed(1)} mm in all</span></div>
          \${[...nt].map(([$,kt])=>\`<div class="ipr-line">\${X($,\`Aligner \${$}\`)}<span class="ipr-chips">\${kt.map(gt=>\`<span class="ipr-chip"><b>\${gt.a}|\${gt.b}</b>\${gt.mm.toFixed(1)} mm</span>\`).join("")}</span></div>\`).join("")}
          <p class="muted small">Do each reduction before fitting that aligner.</p></div>\`}const lt=(i.instructions??[]).map(nt=>({stage:nt.stage,lines:nt.lines.filter(ot=>!/^(IPR|Attachment):/.test(ot))})).filter(nt=>nt.lines.length);lt.length&&(Y+=\`<div class="note-card"><div class="note-head"><span class="dot aux"></span><b>Elastics and buttons</b></div>
          \${lt.map(nt=>\`<div class="ipr-line">\${X(nt.stage,\`Aligner \${nt.stage}\`)}<span class="aux-lines">\${nt.lines.map(ot=>\`<span>\${O(ot.replace(/ from this aligner,/,"").replace(/\\.$/,""))}</span>\`).join("")}</span></div>\`).join("")}</div>\`),I.innerHTML=Y||'<p class="muted">Nothing to do beyond wearing the aligners.</p>';for(const nt of I.querySelectorAll("[data-al]"))nt.addEventListener("click",()=>At(Number(nt.dataset.al)))}}const Q=()=>o.clientWidth<760,z={group:null,rows:[],saved:null,arranged:"",outline:null,when:"before",tab:"",active:"",lund:!1},wt=new Map;for(const I of((Fn=i.cast)==null?void 0:Fn.sections)??[])for(const O of I.rows)wt.set(\`\${O.id}|\${O.label}\`,O);const bt=i.stages>0&&!!((On=i.cast)!=null&&On.marksAfter)&&(((fr=i.cast)==null?void 0:fr.sections)??[]).some(I=>I.rows.some(O=>O.after!==void 0)),Zt=(I,O=z.when)=>{var X,Y;return((O==="after"?(X=i.cast)==null?void 0:X.marksAfter:(Y=i.cast)==null?void 0:Y.marks)??[]).filter(et=>I.some(ct=>et.row===ct||et.row.startsWith(\`\${ct}-\`)))},Ee=I=>Zt([I]).length>0,Be=()=>z.when==="after"?i.stages:0;function fe(){const I=o.clientWidth,O=o.clientHeight,X=document.getElementById("sheet-study");z.group&&!X.hidden&&!Q()?l.setViewOffset(I,O,Math.round((X.offsetWidth+14)/2),0,I,O):z.group&&Q()?l.setViewOffset(I,O,0,46,I,O):l.clearViewOffset()}function mn(I,O,X){const Y=X??i.cast.views[I]??i.cast.views[O[0].row];if(!Y)return;for(const pt of _)pt.group.visible=Y.arch==="both"||pt.arch===Y.arch;const et=_.filter(pt=>pt.group.visible);if(!et.length)return;const ct=new P().crossVectors(K,k).normalize();let rt=K.clone(),lt=k.clone();if(Y.view==="right")rt=ct.clone();else if(Y.view==="left")rt=ct.clone().negate();else if(Y.view==="back")rt=K.clone().negate();else if(Y.view==="occlusal"){const pt=i.cast.frames[et[0].arch];pt?(rt=new P(...pt.normal),lt=new P(...pt.up)):(rt=et[0].occlusal.clone(),lt=K.clone())}const nt=[];for(const pt of et)for(const Ot of pt.teeth)Ot.pivot.visible&&nt.push(Ot.pivot.localToWorld(Ot.centre.clone()));for(const pt of O)nt.push(pt.a),pt.b&&nt.push(pt.b),pt.path&&nt.push(...pt.path);const ot=new ke().setFromPoints(nt).expandByScalar(6),$=ot.getCenter(new P);l.up.copy(lt);const kt=Q()?0:document.getElementById("sheet-study").offsetWidth+14,gt=Q()?.74:Math.max(.2,(1-kt/Math.max(1,o.clientWidth))*.86),It=Q()?.56:.66;let Mt=120;for(let pt=0;pt<3;pt++){l.position.copy($).addScaledVector(rt,Mt),l.near=Mt/100,l.far=Mt*20,l.lookAt($),l.updateProjectionMatrix(),l.updateMatrixWorld(!0);const Ot=$.clone().project(l);let oe=0,Rt=0;const ze=Je=>{const Ce=Je.project(l);oe=Math.max(oe,Math.abs(Ce.x-Ot.x)),Rt=Math.max(Rt,Math.abs(Ce.y-Ot.y))};for(const Je of nt)ze(Je.clone());for(const Je of[ot.min.x,ot.max.x])for(const Ce of[ot.min.y,ot.max.y])for(const pr of[ot.min.z,ot.max.z])ze(new P(Je,Ce,pr));const _n=Math.max(oe/gt,Rt/It);_n>.02&&(Mt*=_n)}l.position.copy($).addScaledVector(rt,Mt),p.target.copy($),l.near=Mt/100,l.far=Mt*20,l.updateProjectionMatrix();for(const pt of document.querySelectorAll("[data-view]"))pt.classList.remove("on")}function En(){const I=document.getElementById("sc-now");if(!z.group){I.hidden=!0;return}const O=z.rows.length===1?wt.get(z.active)??[...wt.values()].find(nt=>nt.id===z.rows[0])??null:null,X=i.cast.sections.find(nt=>nt.rows.some(ot=>z.rows.includes(ot.id)));I.innerHTML=\`<div class="t"><b></b><span></span></div>\${O?'<span class="v"></span>':""}\${Q()?"<button data-back>Table</button>":""}<button class="x" data-close aria-label="Clear the marks">✕</button>\`,I.querySelector("b").textContent=O?O.label:(X==null?void 0:X.title)??"Study cast analysis";const Y=z.when==="after"?\`After (aligner \${i.stages})\`:"Before";I.querySelector(".t span").textContent=O?[Y,O.expected].filter(Boolean).join(" · "):\`\${Y} · \${z.rows.length} measurements drawn\`;const et=I.querySelector(".v"),ct=O?z.when==="after"?O.after??"—":O.value:"",rt=O?z.when==="after"?O.afterLevel:O.level:"";et&&O&&(et.textContent=ct,rt&&et.classList.add(rt)),I.querySelector("[data-close]").onclick=()=>Xe();const lt=I.querySelector("[data-back]");lt&&(lt.onclick=()=>Xe()),I.hidden=!1}function ur(){oi()}function Ns(I,O=!1){const X=Zt(I);if(!X.length)return;z.group&&(uh(z.group),z.group=null),z.saved||(z.saved={pos:l.position.clone(),target:p.target.clone(),up:l.up.clone(),vis:_.map(lt=>lt.group.visible),x:F}),F!==Be()&&At(Be()),Xt();const Y=lt=>new P(lt[0],lt[1],lt[2]),et=new Set,ct=X.filter(lt=>{const nt=JSON.stringify([lt.a,lt.b,lt.text]);return et.has(nt)?!1:(et.add(nt),!0)}).map(lt=>{var nt;return{...lt,a:Y(lt.a),b:lt.b&&Y(lt.b),path:(nt=lt.path)==null?void 0:nt.map(Y)}});z.rows=I.filter(Ee),z.group=w0(ct,Q()?1.25:1),u.add(z.group),Vt(),fe();const rt=z.rows.map(lt=>i.cast.views[lt]).filter(Boolean);O||mn(z.rows[0],ct,rt.some(lt=>lt.arch!==rt[0].arch)?{arch:"both",view:"front"}:void 0),z.arranged="",z.outline=null,En(),ur()}function Xe(I=!0){z.group&&(uh(z.group),z.group=null),z.rows=[],z.active="";const O=z.saved;z.saved=null,l.clearViewOffset(),O&&(_.forEach((X,Y)=>X.group.visible=O.vis[Y]??!0),l.up.copy(O.up),l.position.copy(O.pos),p.target.copy(O.target),I&&O.x!==F&&At(O.x)),En(),ur(),Vt()}const Ae=I=>I.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),Wi=I=>{const O=/^(?:Distal|Mesial) (.+) pw \\(Class (I+)\\)$|^Neutral \\(Class (I)\\)$/.exec(I);return O?O[3]?"Cl I":\`Cl \${O[2]} \${O[1]}\`:I.replace(/ mm$/,"")},Ro=I=>{const O=I?Wi(I):"";return O&&O.length<=16&&(/^(neutral|none)$/.test(O)||/\\d/.test(O)&&!/[a-z]/i.test(O.replace(/\\b(to|flat)\\b/g,"")))?O:""},Si=[{id:"upper",label:"Upper",of:I=>I.startsWith("upper-")},{id:"lower",label:"Lower",of:I=>I.startsWith("lower-")},{id:"bite",label:"Bite",of:I=>I.startsWith("occ-")},{id:"size",label:"Size",of:I=>I==="size"}];function oi(){var ct,rt,lt;const I=document.getElementById("study-host");if(!I)return;const O=((ct=i.cast)==null?void 0:ct.sections)??[],X=[...Si.filter(nt=>O.some(ot=>nt.of(ot.id)&&ot.rows.length)).map(nt=>({id:nt.id,label:nt.label})),...(rt=i.faces)!=null&&rt.length?[{id:"face",label:"Face"}]:[]];X.some(nt=>nt.id===z.tab)||(z.tab=((lt=X[0])==null?void 0:lt.id)??"");const Y=document.getElementById("sc-when");Y.hidden=!bt||z.tab==="face",Y.innerHTML=bt?["before","after"].map(nt=>\`<button data-when="\${nt}" class="\${z.when===nt?"on":""}">\${nt==="before"?"Before":"After"}</button>\`).join(""):"";let et=X.length>1?\`<div class="an-tabs">\${X.map(nt=>\`<button data-tab="\${nt.id}" class="\${nt.id===z.tab?"on":""}">\${nt.label}</button>\`).join("")}</div>\`:"";if(z.tab==="face")et+=Co();else{const nt=Si.find(pt=>pt.id===z.tab),ot=O.filter(pt=>nt.of(pt.id)&&pt.rows.length),$=bt?4:3,kt=[],gt=[],It=ot.map(pt=>{const Ot=[];for(const Rt of pt.rows){if(Rt.value==="—"&&(Rt.after===void 0||Rt.after==="—")){gt.push(\`\${Rt.label}\${Rt.note?\` (\${Rt.note})\`:""}\`);continue}const ze=/-lund-\\d$/.test(Rt.id);if(ze&&!z.lund)continue;const _n=\`\${Rt.id}|\${Rt.label}\`,Je=Ee(Rt.id);Je&&!kt.includes(Rt.id)&&kt.push(Rt.id);const Ce=z.active===_n&&z.rows.length===1,pr=/-lund$/.test(Rt.id)&&pt.rows.some(Po=>/-lund-\\d$/.test(Po.id)),mh=Ro(Rt.expected),gh=Rt.after!==void 0&&Rt.after===Rt.value;if(Ot.push(\`<tr class="\${Je?"can":""}\${Ce?" on":""}\${ze?" lseg":""}" \${Je?\`data-row="\${Ae(Rt.id)}" data-key="\${Ae(_n)}" title="See it on the model"\`:""}>
            <td class="l">\${Ae(Rt.label)}\${pr?\` <button class="link" data-lund>\${z.lund?"hide S1–S6":"S1–S6"}</button>\`:""}</td>
            <td class="v \${Rt.level??""}" title="\${Ae(Rt.value)}"><span>\${Ae(Wi(Rt.value))}</span></td>
            \${bt?\`<td class="v \${gh?"dim":Rt.afterLevel??""}" title="\${Ae(Rt.after??"")}"><span>\${Ae(Rt.after===void 0?"—":gh?"=":Wi(Rt.after))}</span></td>\`:""}
            <td class="n">\${Ae(mh)}</td></tr>\`),Ce){const Po=[Wi(Rt.value)!==Rt.value.replace(/ mm$/,"")?\`Before: \${Rt.value}\${Rt.after?\` · After: \${Rt.after}\`:""}\`:"",Rt.expected&&!mh?Rt.expected:"",Rt.note].filter(Boolean).map(G0=>Ae(G0)).join(" · ");Po&&Ot.push(\`<tr class="more"><td colspan="\${$}">\${Po}</td></tr>\`)}}return Ot.length?(ot.length>1?\`<tr class="sub"><td colspan="\${$}">\${Ae(pt.title.replace(/^(Upper|Lower) arch: /,"").replace(/^Occlusion: /,""))}</td></tr>\`:"")+Ot.join(""):""}).join(""),Mt=kt.length>1&&kt.every(pt=>z.rows.includes(pt))&&z.rows.length===kt.length;et+=\`<table class="an"><thead><tr><th>\${kt.length>1?\`<button class="an-all\${Mt?" on":""}" data-all>\${Mt?"Hide all":"Show all"}</button>\`:""}</th><th class="\${z.when==="before"&&z.group?"drawn":""}">Before</th>\${bt?\`<th class="\${z.when==="after"&&z.group?"drawn":""}">After</th>\`:""}<th>Norm</th></tr></thead><tbody>\${It}</tbody></table><p class="an-note">mm unless said. Before: the teeth at the start.\${bt?\` After: at the last aligner (\${i.stages}); = where it does not change.\`:""} A row with a dot can be drawn on the model: click it.</p>\`+(gt.length?\`<p class="an-note">Not measured: \${gt.map(Ae).join("; ")}.</p>\`:"")+\`<details class="an-more"><summary>How these are measured</summary>\${ot.map(pt=>\`<p><b>\${Ae(pt.title)}.</b> \${Ae(pt.method)}</p>\`).join("")}</details>\`}I.innerHTML=et}function Fs(I){var X;mt.study=!0,(X=document.querySelector('[data-tool="study"]'))==null||X.classList.add("on"),Vt(),z.group&&Xe(),z.tab="face",oi();const O=document.querySelector(\`.face-card[data-card="\${I}"]\`);O&&(O.scrollIntoView({block:"start",behavior:"smooth"}),O.classList.add("hl"),setTimeout(()=>O.classList.remove("hl"),1600))}function Co(){return(i.faces??[]).map((I,O)=>\`<div class="face-card" data-card="\${O}"><img data-face="\${O}" src="\${I.src}" alt="\${Ae(I.label)}"><div class="fh"><b>\${I.view==="profile"?"Profile":I.view==="rest"?"Face at rest":"Smile"}</b><span>\${Ae(I.label)}</span></div>\`+(I.findings.length?\`<table class="an"><thead><tr><th></th><th>Value</th><th>Norm</th></tr></thead><tbody>\${I.findings.map(X=>\`<tr><td class="l">\${Ae(X.label)}\${X.note?\`<span class="n">\${Ae(X.note)}</span>\`:""}</td><td class="v \${X.level}"><span>\${Ae(X.value)}</span></td><td class="n">\${Ae(X.normal)}</td></tr>\`).join("")}</tbody></table>\`:'<p class="an-note">The points were not all placed: nothing measured yet.</p>')+\`<p class="an-note">\${Ae(I.note)} Read off the photograph: a tilted head or a wide-angle lens shifts these numbers.</p></div>\`).join("")}if((fh=(dh=i.cast)==null?void 0:dh.sections)!=null&&fh.length||(ph=i.faces)!=null&&ph.length){const I=document.getElementById("study-host");oi(),document.getElementById("sc-when").addEventListener("click",O=>{const X=O.target.closest("[data-when]");X&&hr(X.dataset.when)}),I.addEventListener("click",O=>{var lt;const X=O.target,Y=X.closest("[data-tab]");if(Y){z.group&&Xe(),z.tab=Y.dataset.tab,oi();return}const et=X.closest("[data-face]");if(et){et.classList.toggle("big");return}if(X.closest("[data-lund]")){z.lund=!z.lund,oi();return}if(X.closest("[data-all]")){const nt=Si.find($=>$.id===z.tab),ot=[...new Set((((lt=i.cast)==null?void 0:lt.sections)??[]).filter($=>nt==null?void 0:nt.of($.id)).flatMap($=>$.rows.map(kt=>kt.id)).filter(Ee))];z.rows.length===ot.length&&ot.every($=>z.rows.includes($))?Xe():(z.active="",Ns(ot));return}const ct=X.closest("[data-row]");if(!ct)return;const rt=ct.dataset.key;z.active===rt&&z.rows.length===1?Xe():(z.active=rt,Ns([ct.dataset.row]))})}function hr(I){if(z.when===I)return;z.when=I;const O=z.rows.filter(Ee);z.group&&O.length?Ns(O,!0):(z.group&&Xe(),oi())}const Xi=document.getElementById("slider"),Vc=document.getElementById("label"),dr=document.getElementById("play");{const I=document.getElementById("ticks"),O=new Set((i.instructions??[]).map(X=>X.stage));for(let X=0;X<=i.stages;X++){const Y=document.createElement("i");Y.style.left=\`calc(\${i.stages?X/i.stages*100:0}% - 1px)\`,O.has(X)&&(Y.className="mark",Y.title=\`Aligner \${X}\`),I.appendChild(Y)}}let A=!1,F=0,j=0;const Z=Math.max(.25,Math.min(.8,8/Math.max(1,i.stages))),G=I=>{A=I&&i.stages>0,dr.textContent=A?"❚❚":"▶",dr.setAttribute("aria-label",A?"Pause":"Play"),A&&F>=i.stages&&(F=0),j=performance.now()};dr.onclick=()=>{A||xt(),G(!A)};const xt=()=>{z.group&&Xe(!1)};Xi.oninput=()=>{xt(),G(!1),F=Number(Xi.value),y(F)},At=I=>{G(!1),F=Math.max(0,Math.min(i.stages,I)),Xi.value=String(F),y(F)};for(const I of document.querySelectorAll("[data-ba]"))I.onclick=()=>{if(z.group&&bt){hr(I.dataset.ba==="1"?"after":"before");return}I.dataset.ba==="1"&&xt(),G(!1),F=I.dataset.ba==="1"?i.stages:0,Xi.value=String(F),y(F)};const dt={scene:null,pick:0,mode:"simulate",items:[],baked:-1,layers:null,queued:0},Nt=document.getElementById("smile"),Lt=document.getElementById("sm-canvas"),qt=async I=>{const O=new Image;return O.src=I,await O.decode(),O};async function Kt(){const I=i.smiles??[];if(!I.length)return;const O=document.getElementById("sm-pick");O.hidden=I.length<2,O.innerHTML=I.map((et,ct)=>\`<button data-smp="\${ct}" class="\${ct===dt.pick?"on":""}">\${et.label.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</button>\`).join(""),dt.scene||(dt.scene=new U0((_.some(et=>et.arch==="upper")?_.filter(et=>et.arch==="upper"):_).flatMap(et=>et.teeth.map(ct=>ct.pivot.children[0]))));const X=dt.pick,Y=I[X];if(!dt.items[X]){const[et,ct]=await Promise.all([qt(Y.src),qt(Y.teeth)]),rt=hh(et,{x0:0,y0:0,k:1,w:Y.w,h:Y.h}),lt=hh(ct,{x0:0,y0:0,k:1,w:Y.w,h:Y.h}).getContext("2d").getImageData(0,0,Y.w,Y.h).data,nt=new Uint8Array(Y.w*Y.h);for(let ot=0;ot<nt.length;ot++)nt[ot]=lt[ot*4+3]<=127?0:lt[ot*4]>127?1:lt[ot*4+2]>127?2:0;dt.items[X]={img:et,pic:rt,teeth:nt}}if(dt.baked!==X){const et=dt.items[X],ct=Ct,rt=dt.scene,lt=mt.smile;mt.smile=!1,y(0),rt.colour=Y.colour,rt.bake(Y.camera,{x0:0,y0:0,k:1,w:Y.w,h:Y.h},et.pic,et.teeth,Y.dark),y(ct),mt.smile=lt,dt.baked=X,dt.layers=null}Ut()}function Ut(){!mt.smile||dt.queued||(dt.queued=requestAnimationFrame(()=>{var kt,gt;dt.queued=0;const I=(kt=i.smiles)==null?void 0:kt[dt.pick],O=dt.items[dt.pick];if(!mt.smile||!I||!O||!dt.scene||dt.baked!==dt.pick)return;const X=Nt.getBoundingClientRect(),Y=Math.max(200,X.width-28),et=Math.max(160,X.height-62-128),ct=Math.min(Y/I.w,et/I.h,2),rt=Math.min(2,window.devicePixelRatio||1),lt=Math.round(I.w*ct),nt=Math.round(I.h*ct);Lt.style.width=\`\${lt}px\`,Lt.style.height=\`\${nt}px\`;const ot={x0:0,y0:0,k:ct*rt,w:Math.round(lt*rt),h:Math.round(nt*rt)};(Lt.width!==ot.w||Lt.height!==ot.h)&&(Lt.width=ot.w,Lt.height=ot.h);const $=\`\${dt.pick}|\${ot.w}x\${ot.h}\`;((gt=dt.layers)==null?void 0:gt.key)!==$&&(dt.layers={key:$,l:O0(ot,I.mouth,O.teeth,{x0:0,y0:0,k:1,w:I.w,h:I.h},I.dark)}),B0(Lt.getContext("2d"),O.img,ot,dt.scene,I.camera,dt.layers.l,dt.mode,1)}))}Nt.addEventListener("click",I=>{const O=I.target.closest("button");if(O){if(O.dataset.smp!==void 0){dt.pick=Number(O.dataset.smp),Kt();return}if(O.dataset.sm){dt.mode=O.dataset.sm;for(const X of Nt.querySelectorAll("[data-sm]"))X.classList.toggle("on",X===O);Ut()}}}),new ResizeObserver(()=>{dt.layers=null,Ut()}).observe(Nt);function ce(){const I=o.clientWidth,O=o.clientHeight;!I||!O||(c.setSize(I,O),l.aspect=I/O,fe(),l.updateProjectionMatrix())}new ResizeObserver(ce).observe(o),ce(),y(0),W("front"),Vt(),c.setAnimationLoop(I=>{if(A&&(F=Math.min(i.stages,F+(I-j)/1e3/Z),j=I,Xi.value=String(F),y(F),F>=i.stages&&G(!1)),p.update(),Se(),z.group){const O=[...l.position.toArray(),...l.quaternion.toArray(),l.aspect].map(X=>X.toFixed(3)).join();if(O!==z.arranged){if(z.arranged=O,!z.outline){z.outline=[];for(const et of _)if(et.group.visible)for(const ct of et.teeth){const rt=ct.pivot.children[0],lt=rt==null?void 0:rt.geometry.getAttribute("position");if(!rt||!lt||!ct.pivot.visible)continue;rt.updateMatrixWorld(!0);const nt=Math.max(1,Math.floor(lt.count/150));for(let ot=0;ot<lt.count;ot+=nt)z.outline.push(new P().fromBufferAttribute(lt,ot).applyMatrix4(rt.matrixWorld))}}const X=c.domElement.getBoundingClientRect(),Y=[...document.querySelectorAll("#sheet-study")].filter(et=>!et.hidden&&et.offsetParent!==null).map(et=>et.getBoundingClientRect()).filter(et=>et.width>0&&X.width>0).map(et=>({x0:(et.left-X.left)/X.width*2-1,x1:(et.right-X.left)/X.width*2-1,y0:1-(et.bottom-X.top)/X.height*2,y1:1-(et.top-X.top)/X.height*2}));T0(z.group,l,{outline:z.outline,avoid:Y,heightPx:X.height||800})}}c.render(u,l),Qt()})}V0().catch(i=>{document.body.textContent=\`This viewer could not open: \${i.message}. Try a recent Chrome, Safari or Edge.\`})})();
`;export{t as default};
