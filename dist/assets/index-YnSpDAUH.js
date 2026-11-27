(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const co="169",Jc=0,Oo=1,Qc=2,Ql=1,tc=2,Mi=3,ki=0,ze=1,Qe=2,Oi=0,sn=1,an=2,Fo=3,ko=4,th=5,ji=100,eh=101,ih=102,nh=103,sh=104,rh=200,ah=201,oh=202,lh=203,fa=204,pa=205,ch=206,hh=207,uh=208,dh=209,fh=210,ph=211,mh=212,gh=213,vh=214,ma=0,ga=1,va=2,On=3,xa=4,_a=5,ya=6,Ma=7,ec=0,xh=1,_h=2,Fi=0,yh=1,Mh=2,Sh=3,ic=4,bh=5,wh=6,Eh=7,nc=300,Fn=301,kn=302,Sa=303,ba=304,pr=306,wa=1e3,Ji=1001,Ea=1002,Ge=1003,Th=1004,gs=1005,ai=1006,Tr=1007,Qi=1008,Ei=1009,sc=1010,rc=1011,ls=1012,ho=1013,on=1014,di=1015,ds=1016,uo=1017,fo=1018,Bn=1020,ac=35902,oc=1021,lc=1022,li=1023,cc=1024,hc=1025,Un=1026,Vn=1027,po=1028,mo=1029,uc=1030,go=1031,vo=1033,Zs=33776,Js=33777,Qs=33778,tr=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,La=37492,Da=37496,Ia=37808,Na=37809,Ua=37810,za=37811,Oa=37812,Fa=37813,ka=37814,Ba=37815,Va=37816,Ha=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,er=36492,Ya=36494,Ka=36495,dc=36283,$a=36284,ja=36285,Za=36286,Ah=3200,Ch=3201,fc=0,Rh=1,Ui="",Je="srgb",Bi="srgb-linear",xo="display-p3",mr="display-p3-linear",rr="linear",ce="srgb",ar="rec709",or="p3",vn=7680,Bo=519,Ph=512,Lh=513,Dh=514,pc=515,Ih=516,Nh=517,Uh=518,zh=519,Vo=35044,Ho="300 es",bi=2e3,lr=2001;class Gn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ar=Math.PI/180,cr=180/Math.PI;function Wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[s&255]+De[s>>8&255]+De[s>>16&255]+De[s>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Le(s,t,e){return Math.max(t,Math.min(e,s))}function Oh(s,t){return(s%t+t)%t}function Cr(s,t,e){return(1-e)*s+e*t}function qn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,n,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=n[0],p=n[3],g=n[6],M=n[1],_=n[4],y=n[7],L=n[2],E=n[5],T=n[8];return r[0]=a*v+o*M+l*L,r[3]=a*p+o*_+l*E,r[6]=a*g+o*y+l*T,r[1]=c*v+h*M+u*L,r[4]=c*p+h*_+u*E,r[7]=c*g+h*y+u*T,r[2]=d*v+f*M+m*L,r[5]=d*p+f*_+m*E,r[8]=d*g+f*y+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new Yt;function mc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fh(){const s=hr("canvas");return s.style.display="block",s}const Go={};function ir(s){s in Go||(Go[s]=!0,console.warn(s))}function kh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Bh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wo=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xo=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Yn={[Bi]:{transfer:rr,primaries:ar,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Je]:{transfer:ce,primaries:ar,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[mr]:{transfer:rr,primaries:or,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Xo),fromReference:s=>s.applyMatrix3(Wo)},[xo]:{transfer:ce,primaries:or,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Xo),fromReference:s=>s.applyMatrix3(Wo).convertLinearToSRGB()}},Hh=new Set([Bi,mr]),se={enabled:!0,_workingColorSpace:Bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Hh.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const i=Yn[t].toReference,n=Yn[e].fromReference;return n(i(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Yn[s].primaries},getTransfer:function(s){return s===Ui?rr:Yn[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Yn[t].luminanceCoefficients)}};function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xn;class Gh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xn===void 0&&(xn=hr("canvas")),xn.width=t.width,xn.height=t.height;const i=xn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=hr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zn(e[i]/255)*255):e[i]=zn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wh=0;class gc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Lr(n[a].image)):r.push(Lr(n[a]))}else r=Lr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Lr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xh=0;class Oe extends Gn{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=Ji,n=Ji,r=ai,a=Qi,o=li,l=Ei,c=Oe.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Wn(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=nc;Oe.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,n=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(f+1)/2,L=(g+1)/2,E=(h+d)/4,T=(u+v)/4,R=(m+p)/4;return _>y&&_>L?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=E/i,r=T/i):y>L?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=E/n,r=R/n):L<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(L),i=T/r,n=R/r),this.set(i,n,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qh extends Gn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Oe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new gc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends qh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class vc extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let p=1-o;const g=l*d+c*f+h*m+u*v,M=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const L=Math.sqrt(_),E=Math.atan2(L,g*M);p=Math.sin(p*E)/L,o=Math.sin(o*E)/L}const y=o*M;if(l=l*p+d*y,c=c*p+f*y,h=h*p+m*y,u=u*p+v*y,p===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new P,qo=new wi;class fn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vs.copy(i.boundingBox)),vs.applyMatrix4(t.matrixWorld),this.union(vs)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kn),xs.subVectors(this.max,Kn),_n.subVectors(t.a,Kn),yn.subVectors(t.b,Kn),Mn.subVectors(t.c,Kn),Ai.subVectors(yn,_n),Ci.subVectors(Mn,yn),Hi.subVectors(_n,Mn);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Hi.z,Hi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Hi.z,0,-Hi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Hi.y,Hi.x,0];return!Ir(e,_n,yn,Mn,xs)||(e=[1,0,0,0,1,0,0,0,1],!Ir(e,_n,yn,Mn,xs))?!1:(_s.crossVectors(Ai,Ci),e=[_s.x,_s.y,_s.z],Ir(e,_n,yn,Mn,xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gi=[new P,new P,new P,new P,new P,new P,new P,new P],ei=new P,vs=new fn,_n=new P,yn=new P,Mn=new P,Ai=new P,Ci=new P,Hi=new P,Kn=new P,xs=new P,_s=new P,Gi=new P;function Ir(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Gi.fromArray(s,r);const o=n.x*Math.abs(Gi.x)+n.y*Math.abs(Gi.y)+n.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=i.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Kh=new fn,$n=new P,Nr=new P;class pn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Kh.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$n.subVectors(t,this.center);const e=$n.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector($n,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($n.copy(t.center).add(Nr)),this.expandByPoint($n.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new P,Ur=new P,ys=new P,Ri=new P,zr=new P,Ms=new P,Or=new P;class _o{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ur.copy(t).add(e).multiplyScalar(.5),ys.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Ur);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ys),o=Ri.dot(this.direction),l=-Ri.dot(ys),c=Ri.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ur).addScaledVector(ys,d),f}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const i=vi.dot(this.direction),n=vi.dot(vi)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,n,r){zr.subVectors(e,t),Ms.subVectors(i,t),Or.crossVectors(zr,Ms);let a=this.direction.dot(Or),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);const l=o*this.direction.dot(Ms.crossVectors(Ri,Ms));if(l<0)return null;const c=o*this.direction.dot(zr.cross(Ri));if(c<0||l+c>a)return null;const h=-o*Ri.dot(Or);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,m,v,p){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,v,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,v,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Sn.setFromMatrixColumn(t,0).length(),r=1/Sn.setFromMatrixColumn(t,1).length(),a=1/Sn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($h,t,jh)}lookAt(t,e,i){const n=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Pi.crossVectors(i,qe),Pi.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Pi.crossVectors(i,qe)),Pi.normalize(),Ss.crossVectors(qe,Pi),n[0]=Pi.x,n[4]=Ss.x,n[8]=qe.x,n[1]=Pi.y,n[5]=Ss.y,n[9]=qe.y,n[2]=Pi.z,n[6]=Ss.z,n[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],M=i[3],_=i[7],y=i[11],L=i[15],E=n[0],T=n[4],R=n[8],U=n[12],x=n[1],b=n[5],I=n[9],O=n[13],V=n[2],X=n[6],F=n[10],k=n[14],H=n[3],lt=n[7],ht=n[11],mt=n[15];return r[0]=a*E+o*x+l*V+c*H,r[4]=a*T+o*b+l*X+c*lt,r[8]=a*R+o*I+l*F+c*ht,r[12]=a*U+o*O+l*k+c*mt,r[1]=h*E+u*x+d*V+f*H,r[5]=h*T+u*b+d*X+f*lt,r[9]=h*R+u*I+d*F+f*ht,r[13]=h*U+u*O+d*k+f*mt,r[2]=m*E+v*x+p*V+g*H,r[6]=m*T+v*b+p*X+g*lt,r[10]=m*R+v*I+p*F+g*ht,r[14]=m*U+v*O+p*k+g*mt,r[3]=M*E+_*x+y*V+L*H,r[7]=M*T+_*b+y*X+L*lt,r[11]=M*R+_*I+y*F+L*ht,r[15]=M*U+_*O+y*k+L*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],p=t[11],g=t[15];return m*(+r*l*u-n*c*u-r*o*d+i*c*d+n*o*f-i*l*f)+v*(+e*l*f-e*c*d+r*a*d-n*a*f+n*c*h-r*l*h)+p*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+g*(-n*o*h-e*l*u+e*o*d+n*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],p=t[14],g=t[15],M=u*p*c-v*d*c+v*l*f-o*p*f-u*l*g+o*d*g,_=m*d*c-h*p*c-m*l*f+a*p*f+h*l*g-a*d*g,y=h*v*c-m*u*c+m*o*f-a*v*f-h*o*g+a*u*g,L=m*u*l-h*v*l-m*o*d+a*v*d+h*o*p-a*u*p,E=e*M+i*_+n*y+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(v*d*r-u*p*r-v*n*f+i*p*f+u*n*g-i*d*g)*T,t[2]=(o*p*r-v*l*r+v*n*c-i*p*c-o*n*g+i*l*g)*T,t[3]=(u*l*r-o*d*r-u*n*c+i*d*c+o*n*f-i*l*f)*T,t[4]=_*T,t[5]=(h*p*r-m*d*r+m*n*f-e*p*f-h*n*g+e*d*g)*T,t[6]=(m*l*r-a*p*r-m*n*c+e*p*c+a*n*g-e*l*g)*T,t[7]=(a*d*r-h*l*r+h*n*c-e*d*c-a*n*f+e*l*f)*T,t[8]=y*T,t[9]=(m*u*r-h*v*r-m*i*f+e*v*f+h*i*g-e*u*g)*T,t[10]=(a*v*r-m*o*r+m*i*c-e*v*c-a*i*g+e*o*g)*T,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*T,t[12]=L*T,t[13]=(h*v*n-m*u*n+m*i*d-e*v*d-h*i*p+e*u*p)*T,t[14]=(m*o*n-a*v*n-m*i*l+e*v*l+a*i*p-e*o*p)*T,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*d+e*o*d)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,M=l*c,_=l*h,y=l*u,L=i.x,E=i.y,T=i.z;return n[0]=(1-(v+g))*L,n[1]=(f+y)*L,n[2]=(m-_)*L,n[3]=0,n[4]=(f-y)*E,n[5]=(1-(d+g))*E,n[6]=(p+M)*E,n[7]=0,n[8]=(m+_)*T,n[9]=(p-M)*T,n[10]=(1-(d+v))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=Sn.set(n[0],n[1],n[2]).length();const a=Sn.set(n[4],n[5],n[6]).length(),o=Sn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],ii.copy(this);const c=1/r,h=1/a,u=1/o;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=bi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,m;if(o===bi)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===lr)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=bi){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),d=(e+t)*c,f=(i+n)*h;let m,v;if(o===bi)m=(a+r)*u,v=-2*u;else if(o===lr)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Sn=new P,ii=new jt,$h=new P(0,0,0),jh=new P(1,1,1),Pi=new P,Ss=new P,qe=new P,Yo=new jt,Ko=new wi;class fi{constructor(t=0,e=0,i=0,n=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ko.setFromEuler(this),this.setFromQuaternion(Ko,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zh=0;const $o=new P,bn=new wi,xi=new jt,bs=new P,jn=new P,Jh=new P,Qh=new wi,jo=new P(1,0,0),Zo=new P(0,1,0),Jo=new P(0,0,1),Qo={type:"added"},tu={type:"removed"},wn={type:"childadded",child:null},Fr={type:"childremoved",child:null};class he extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=he.DEFAULT_UP.clone();const t=new P,e=new fi,i=new wi,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Yt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=he.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bn.setFromAxisAngle(t,e),this.quaternion.multiply(bn),this}rotateOnWorldAxis(t,e){return bn.setFromAxisAngle(t,e),this.quaternion.premultiply(bn),this}rotateX(t){return this.rotateOnAxis(jo,t)}rotateY(t){return this.rotateOnAxis(Zo,t)}rotateZ(t){return this.rotateOnAxis(Jo,t)}translateOnAxis(t,e){return $o.copy(t).applyQuaternion(this.quaternion),this.position.add($o.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jo,t)}translateY(t){return this.translateOnAxis(Zo,t)}translateZ(t){return this.translateOnAxis(Jo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bs.copy(t):bs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(jn,bs,this.up):xi.lookAt(bs,jn,this.up),this.quaternion.setFromRotationMatrix(xi),n&&(xi.extractRotation(n.matrixWorld),bn.setFromRotationMatrix(xi),this.quaternion.premultiply(bn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qo),wn.child=t,this.dispatchEvent(wn),wn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tu),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qo),wn.child=t,this.dispatchEvent(wn),wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,t,Jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,Qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}he.DEFAULT_UP=new P(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new P,_i=new P,kr=new P,yi=new P,En=new P,Tn=new P,tl=new P,Br=new P,Vr=new P,Hr=new P,Gr=new ae,Wr=new ae,Xr=new ae;class oi{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ni.subVectors(t,e),n.cross(ni);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ni.subVectors(n,e),_i.subVectors(i,e),kr.subVectors(t,e);const a=ni.dot(ni),o=ni.dot(_i),l=ni.dot(kr),c=_i.dot(_i),h=_i.dot(kr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Gr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Gr.fromBufferAttribute(t,e),Wr.fromBufferAttribute(t,i),Xr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Gr,r.x),a.addScaledVector(Wr,r.y),a.addScaledVector(Xr,r.z),a}static isFrontFacing(t,e,i,n){return ni.subVectors(i,e),_i.subVectors(t,e),ni.cross(_i).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ni.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return oi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;En.subVectors(n,i),Tn.subVectors(r,i),Br.subVectors(t,i);const l=En.dot(Br),c=Tn.dot(Br);if(l<=0&&c<=0)return e.copy(i);Vr.subVectors(t,n);const h=En.dot(Vr),u=Tn.dot(Vr);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(En,a);Hr.subVectors(t,r);const f=En.dot(Hr),m=Tn.dot(Hr);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Tn,o);const p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return tl.subVectors(r,n),o=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(tl,o);const g=1/(p+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(En,a).addScaledVector(Tn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ws={h:0,s:0,l:0};function qr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=se.workingColorSpace){if(t=Oh(t,1),e=Le(e,0,1),i=Le(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qr(a,r,t+1/3),this.g=qr(a,r,t),this.b=qr(a,r,t-1/3)}return se.toWorkingColorSpace(this,n),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const i=_c[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return se.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Le(Ie.r*255,0,255))*65536+Math.round(Le(Ie.g*255,0,255))*256+Math.round(Le(Ie.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ie.copy(this),e);const i=Ie.r,n=Ie.g,r=Ie.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Je){se.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,i=Ie.g,n=Ie.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ws);const i=Cr(Li.h,ws.h,e),n=Cr(Li.s,ws.s,e),r=Cr(Li.l,ws.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new wt;wt.NAMES=_c;let eu=0;class mn extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=sn,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=pa,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vn,this.stencilZFail=vn,this.stencilZPass=vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sn&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fa&&(i.blendSrc=this.blendSrc),this.blendDst!==pa&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class cn extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new P,Es=new at;class ye{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vo,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Es.fromBufferAttribute(this,e),Es.applyMatrix3(t),this.setXY(e,Es.x,Es.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vo&&(t.usage=this.usage),t}}class yc extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Mc extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ue extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}}let iu=0;const Ze=new jt,Yr=new he,An=new P,Ye=new fn,Zn=new fn,Te=new P;class Ee extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?Mc:yc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,i){return Ze.makeTranslation(t,e,i),this.applyMatrix4(Ze),this}scale(t,e,i){return Ze.makeScale(t,e,i),this.applyMatrix4(Ze),this}lookAt(t){return Yr.lookAt(t),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(An).negate(),this.translate(An.x,An.y,An.z),this}setFromPoints(t){const e=[];for(let i=0,n=t.length;i<n;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Zn.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Ye.min,Zn.min),Ye.expandByPoint(Te),Te.addVectors(Ye.max,Zn.max),Ye.expandByPoint(Te)):(Ye.expandByPoint(Zn.min),Ye.expandByPoint(Zn.max))}Ye.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Te.fromBufferAttribute(o,c),l&&(An.fromBufferAttribute(t,c),Te.add(An)),n=Math.max(n,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new P,l[R]=new P;const c=new P,h=new P,u=new P,d=new at,f=new at,m=new at,v=new P,p=new P;function g(R,U,x){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const b=1/(f.x*m.y-m.x*f.y);isFinite(b)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(b),o[R].add(v),o[U].add(v),o[x].add(v),l[R].add(p),l[U].add(p),l[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,U=M.length;R<U;++R){const x=M[R],b=x.start,I=x.count;for(let O=b,V=b+I;O<V;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new P,y=new P,L=new P,E=new P;function T(R){L.fromBufferAttribute(n,R),E.copy(L);const U=o[R];_.copy(U),_.sub(L.multiplyScalar(L.dot(U))).normalize(),y.crossVectors(E,U);const b=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,b)}for(let R=0,U=M.length;R<U;++R){const x=M[R],b=x.start,I=x.count;for(let O=b,V=b+I;O<V;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const el=new jt,Wi=new _o,Ts=new pn,il=new P,As=new P,Cs=new P,Rs=new P,Kr=new P,Ps=new P,nl=new P,Ls=new P;class st extends he{constructor(t=new Ee,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){Ps.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Kr.fromBufferAttribute(u,t),a?Ps.addScaledVector(Kr,h):Ps.addScaledVector(Kr.sub(e),h))}e.add(Ps)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere),Ts.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Ts.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Ts,il)===null||Wi.origin.distanceToSquared(il)>(t.far-t.near)**2))&&(el.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(el),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,L=_;y<L;y+=3){const E=o.getX(y),T=o.getX(y+1),R=o.getX(y+2);n=Ds(this,g,t,i,c,h,u,E,T,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const M=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);n=Ds(this,a,t,i,c,h,u,M,_,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],M=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=M,L=_;y<L;y+=3){const E=y,T=y+1,R=y+2;n=Ds(this,g,t,i,c,h,u,E,T,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const M=p,_=p+1,y=p+2;n=Ds(this,a,t,i,c,h,u,M,_,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}}function nu(s,t,e,i,n,r,a,o){let l;if(t.side===ze?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ki,o),l===null)return null;Ls.copy(o),Ls.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ls);return c<e.near||c>e.far?null:{distance:c,point:Ls.clone(),object:s}}function Ds(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,As),s.getVertexPosition(l,Cs),s.getVertexPosition(c,Rs);const h=nu(s,t,e,i,As,Cs,Rs,nl);if(h){const u=new P;oi.getBarycoord(nl,As,Cs,Rs,u),n&&(h.uv=oi.getInterpolatedAttribute(n,o,l,c,u,new at)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,l,c,u,new at)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};oi.getNormal(As,Cs,Rs,d.normal),h.face=d,h.barycoord=u}return h}class Ct extends Ee{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function m(v,p,g,M,_,y,L,E,T,R,U){const x=y/T,b=L/R,I=y/2,O=L/2,V=E/2,X=T+1,F=R+1;let k=0,H=0;const lt=new P;for(let ht=0;ht<F;ht++){const mt=ht*b-O;for(let Ht=0;Ht<X;Ht++){const te=Ht*x-I;lt[v]=te*M,lt[p]=mt*_,lt[g]=V,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[p]=0,lt[g]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Ht/T),u.push(1-ht/R),k+=1}}for(let ht=0;ht<R;ht++)for(let mt=0;mt<T;mt++){const Ht=d+mt+X*ht,te=d+mt+X*(ht+1),Y=d+(mt+1)+X*(ht+1),it=d+(mt+1)+X*ht;l.push(Ht,te,it),l.push(te,Y,it),H+=6}o.addGroup(f,H,U),f+=H,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Fe(s){const t={};for(let e=0;e<s.length;e++){const i=Hn(s[e]);for(const n in i)t[n]=i[n]}return t}function su(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const ru={clone:Hn,merge:Fe};var au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hn(t.uniforms),this.uniformsGroups=su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class bc extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new P,sl=new at,rl=new at;class He extends bc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,sl,rl),e.subVectors(rl,sl)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Cn=-90,Rn=1;class lu extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new He(Cn,Rn,t,e);n.layers=this.layers,this.add(n);const r=new He(Cn,Rn,t,e);r.layers=this.layers,this.add(r);const a=new He(Cn,Rn,t,e);a.layers=this.layers,this.add(a);const o=new He(Cn,Rn,t,e);o.layers=this.layers,this.add(o);const l=new He(Cn,Rn,t,e);l.layers=this.layers,this.add(l);const c=new He(Cn,Rn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class wc extends Oe{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Fn,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cu extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new wc(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ct(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Hn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:Oi});r.uniforms.tEquirect.value=e;const a=new st(n,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=ai),new lu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const $r=new P,hu=new P,uu=new Yt;class Ki{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=$r.subVectors(i,e).cross(hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta($r),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||uu.getNormalMatrix(t),n=this.coplanarPoint($r).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new pn,Is=new P;class yo{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,r=new Ki,a=new Ki){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],m=n[9],v=n[10],p=n[11],g=n[12],M=n[13],_=n[14],y=n[15];if(i[0].setComponents(l-r,d-c,p-f,y-g).normalize(),i[1].setComponents(l+r,d+c,p+f,y+g).normalize(),i[2].setComponents(l+a,d+h,p+m,y+M).normalize(),i[3].setComponents(l-a,d-h,p-m,y-M).normalize(),i[4].setComponents(l-o,d-u,p-v,y-_).normalize(),e===bi)i[5].setComponents(l+o,d+u,p+v,y+_).normalize();else if(e===lr)i[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Is.x=n.normal.x>0?t.max.x:t.min.x,Is.y=n.normal.y>0?t.max.y:t.min.y,Is.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Is)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ec(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function du(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}class rn extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const M=g*d-a;for(let _=0;_<c;_++){const y=_*u-r;m.push(y,-M,0),v.push(0,0,1),p.push(_/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const _=M+c*g,y=M+c*(g+1),L=M+1+c*(g+1),E=M+1+c*g;f.push(_,y,E),f.push(y,L,E)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.widthSegments,t.heightSegments)}}var fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_u=`#ifdef USE_AOMAP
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
#endif`,yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mu=`#ifdef USE_BATCHING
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
#endif`,Su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tu=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zu=`#define PI 3.141592653589793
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
} // validated`,Ou=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fu=`vec3 transformedNormal = objectNormal;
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
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`struct PhysicalMaterial {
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
}`,dd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sd=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Td=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,tf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,of=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pf=`uniform sampler2D t2D;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`#include <common>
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
}`,yf=`#if DEPTH_PACKING == 3200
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
}`,Mf=`#define DISTANCE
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
}`,Sf=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`uniform float scale;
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Af=`#include <common>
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Rf=`#define LAMBERT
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
}`,Pf=`#define LAMBERT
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
}`,Lf=`#define MATCAP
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
}`,Df=`#define MATCAP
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
}`,If=`#define NORMAL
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
}`,Nf=`#define NORMAL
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
}`,Uf=`#define PHONG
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
}`,zf=`#define PHONG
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
}`,Of=`#define STANDARD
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
}`,Ff=`#define STANDARD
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
}`,kf=`#define TOON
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
}`,Bf=`#define TOON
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
}`,Vf=`uniform float size;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Gf=`#include <common>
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
}`,Wf=`uniform vec3 color;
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
}`,Xf=`uniform float rotation;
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
}`,qf=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:fu,alphahash_pars_fragment:pu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:vu,alphatest_pars_fragment:xu,aomap_fragment:_u,aomap_pars_fragment:yu,batching_pars_vertex:Mu,batching_vertex:Su,begin_vertex:bu,beginnormal_vertex:wu,bsdfs:Eu,iridescence_fragment:Tu,bumpmap_pars_fragment:Au,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:Ru,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Lu,color_fragment:Du,color_pars_fragment:Iu,color_pars_vertex:Nu,color_vertex:Uu,common:zu,cube_uv_reflection_fragment:Ou,defaultnormal_vertex:Fu,displacementmap_pars_vertex:ku,displacementmap_vertex:Bu,emissivemap_fragment:Vu,emissivemap_pars_fragment:Hu,colorspace_fragment:Gu,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:qu,envmap_pars_fragment:Yu,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:rd,envmap_vertex:$u,fog_vertex:ju,fog_pars_vertex:Zu,fog_fragment:Ju,fog_pars_fragment:Qu,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:id,lights_lambert_pars_fragment:nd,lights_pars_begin:sd,lights_toon_fragment:ad,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:fd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:xd,map_fragment:_d,map_pars_fragment:yd,map_particle_fragment:Md,map_particle_pars_fragment:Sd,metalnessmap_fragment:bd,metalnessmap_pars_fragment:wd,morphinstance_vertex:Ed,morphcolor_vertex:Td,morphnormal_vertex:Ad,morphtarget_pars_vertex:Cd,morphtarget_vertex:Rd,normal_fragment_begin:Pd,normal_fragment_maps:Ld,normal_pars_fragment:Dd,normal_pars_vertex:Id,normal_vertex:Nd,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Fd,iridescence_pars_fragment:kd,opaque_fragment:Bd,packing:Vd,premultiplied_alpha_fragment:Hd,project_vertex:Gd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:$d,shadowmap_vertex:jd,shadowmask_pars_fragment:Zd,skinbase_vertex:Jd,skinning_pars_vertex:Qd,skinning_vertex:tf,skinnormal_vertex:ef,specularmap_fragment:nf,specularmap_pars_fragment:sf,tonemapping_fragment:rf,tonemapping_pars_fragment:af,transmission_fragment:of,transmission_pars_fragment:lf,uv_pars_fragment:cf,uv_pars_vertex:hf,uv_vertex:uf,worldpos_vertex:df,background_vert:ff,background_frag:pf,backgroundCube_vert:mf,backgroundCube_frag:gf,cube_vert:vf,cube_frag:xf,depth_vert:_f,depth_frag:yf,distanceRGBA_vert:Mf,distanceRGBA_frag:Sf,equirect_vert:bf,equirect_frag:wf,linedashed_vert:Ef,linedashed_frag:Tf,meshbasic_vert:Af,meshbasic_frag:Cf,meshlambert_vert:Rf,meshlambert_frag:Pf,meshmatcap_vert:Lf,meshmatcap_frag:Df,meshnormal_vert:If,meshnormal_frag:Nf,meshphong_vert:Uf,meshphong_frag:zf,meshphysical_vert:Of,meshphysical_frag:Ff,meshtoon_vert:kf,meshtoon_frag:Bf,points_vert:Vf,points_frag:Hf,shadow_vert:Gf,shadow_frag:Wf,sprite_vert:Xf,sprite_frag:qf},ft={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ui={basic:{uniforms:Fe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Fe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new wt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Fe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Fe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Fe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new wt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Fe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Fe([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Fe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Fe([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Fe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Fe([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Fe([ft.common,ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Fe([ft.lights,ft.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};ui.physical={uniforms:Fe([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ns={r:0,b:0,g:0},qi=new fi,Yf=new jt;function Kf(s,t,e,i,n,r,a){const o=new wt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const y=m(M);y===null?g(o,l):y&&y.isColor&&(g(y,1),_=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(M,_){const y=m(_);y&&(y.isCubeTexture||y.mapping===pr)?(h===void 0&&(h=new st(new Ct(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Hn(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),qi.copy(_.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(qi)),h.material.toneMapped=se.getTransfer(y.colorSpace)!==ce,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new st(new rn(2,2),new $e({name:"BackgroundMaterial",uniforms:Hn(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=se.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,_){M.getRGB(Ns,Sc(s)),i.buffers.color.setClear(Ns.r,Ns.g,Ns.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(o,l)},render:v,addToRenderList:p}}function $f(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let r=n,a=!1;function o(x,b,I,O,V){let X=!1;const F=u(O,I,b);r!==F&&(r=F,c(r.object)),X=f(x,O,I,V),X&&m(x,O,I,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(x,b,I,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,b,I){const O=I.wireframe===!0;let V=i[x.id];V===void 0&&(V={},i[x.id]=V);let X=V[b.id];X===void 0&&(X={},V[b.id]=X);let F=X[O];return F===void 0&&(F=d(l()),X[O]=F),F}function d(x){const b=[],I=[],O=[];for(let V=0;V<e;V++)b[V]=0,I[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,b,I,O){const V=r.attributes,X=b.attributes;let F=0;const k=I.getAttributes();for(const H in k)if(k[H].location>=0){const ht=V[H];let mt=X[H];if(mt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(mt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(mt=x.instanceColor)),ht===void 0||ht.attribute!==mt||mt&&ht.data!==mt.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function m(x,b,I,O){const V={},X=b.attributes;let F=0;const k=I.getAttributes();for(const H in k)if(k[H].location>=0){let ht=X[H];ht===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor));const mt={};mt.attribute=ht,ht&&ht.data&&(mt.data=ht.data),V[H]=mt,F++}r.attributes=V,r.attributesNum=F,r.index=O}function v(){const x=r.newAttributes;for(let b=0,I=x.length;b<I;b++)x[b]=0}function p(x){g(x,0)}function g(x,b){const I=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;I[x]=1,O[x]===0&&(s.enableVertexAttribArray(x),O[x]=1),V[x]!==b&&(s.vertexAttribDivisor(x,b),V[x]=b)}function M(){const x=r.newAttributes,b=r.enabledAttributes;for(let I=0,O=b.length;I<O;I++)b[I]!==x[I]&&(s.disableVertexAttribArray(I),b[I]=0)}function _(x,b,I,O,V,X,F){F===!0?s.vertexAttribIPointer(x,b,I,V,X):s.vertexAttribPointer(x,b,I,O,V,X)}function y(x,b,I,O){v();const V=O.attributes,X=I.getAttributes(),F=b.defaultAttributeValues;for(const k in X){const H=X[k];if(H.location>=0){let lt=V[k];if(lt===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor)),lt!==void 0){const ht=lt.normalized,mt=lt.itemSize,Ht=t.get(lt);if(Ht===void 0)continue;const te=Ht.buffer,Y=Ht.type,it=Ht.bytesPerElement,Et=Y===s.INT||Y===s.UNSIGNED_INT||lt.gpuType===ho;if(lt.isInterleavedBufferAttribute){const pt=lt.data,Ot=pt.stride,Ut=lt.offset;if(pt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<H.locationSize;Wt++)g(H.location+Wt,pt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Wt=0;Wt<H.locationSize;Wt++)p(H.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Wt=0;Wt<H.locationSize;Wt++)_(H.location+Wt,mt/H.locationSize,Y,ht,Ot*it,(Ut+mt/H.locationSize*Wt)*it,Et)}else{if(lt.isInstancedBufferAttribute){for(let pt=0;pt<H.locationSize;pt++)g(H.location+pt,lt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let pt=0;pt<H.locationSize;pt++)p(H.location+pt);s.bindBuffer(s.ARRAY_BUFFER,te);for(let pt=0;pt<H.locationSize;pt++)_(H.location+pt,mt/H.locationSize,Y,ht,mt*it,mt/H.locationSize*pt*it,Et)}}else if(F!==void 0){const ht=F[k];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(H.location,ht);break;case 3:s.vertexAttrib3fv(H.location,ht);break;case 4:s.vertexAttrib4fv(H.location,ht);break;default:s.vertexAttrib1fv(H.location,ht)}}}}M()}function L(){R();for(const x in i){const b=i[x];for(const I in b){const O=b[I];for(const V in O)h(O[V].object),delete O[V];delete b[I]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;const b=i[x.id];for(const I in b){const O=b[I];for(const V in O)h(O[V].object),delete O[V];delete b[I]}delete i[x.id]}function T(x){for(const b in i){const I=i[b];if(I[x.id]===void 0)continue;const O=I[x.id];for(const V in O)h(O[V].object),delete O[V];delete I[x.id]}}function R(){U(),a=!0,r!==n&&(r=n,c(r.object))}function U(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function jf(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v];for(let v=0;v<d.length;v++)e.update(m,i,d[v])}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zf(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==li&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ei&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==di&&!R)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:E}}function Jf(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Ki,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{const M=r?0:i,_=M*4;let y=g.clippingState||null;l.value=y,y=h(m,d,_,f);for(let L=0;L!==_;++L)y[L]=e[L];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Qf(s){let t=new WeakMap;function e(a,o){return o===Sa?a.mapping=Fn:o===ba&&(a.mapping=kn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Sa||o===ba)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cu(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Tc extends bc{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Dn=4,al=[.125,.215,.35,.446,.526,.582],Zi=20,jr=new Tc,ol=new wt;let Zr=null,Jr=0,Qr=0,ta=!1;const $i=(1+Math.sqrt(5))/2,Pn=1/$i,ll=[new P(-$i,Pn,0),new P($i,Pn,0),new P(-Pn,0,$i),new P(Pn,0,$i),new P(0,$i,-Pn),new P(0,$i,Pn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Ja{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Zr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zr,Jr,Qr),this._renderer.xr.enabled=ta,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fn||t.mapping===kn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:ds,format:li,colorSpace:Bi,depthBuffer:!1},n=cl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tp(r)),this._blurMaterial=ep(r,t,e)}return n}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,jr)}_sceneToCubeUV(t,e,i,n){const o=new He(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ol),h.toneMapping=Fi,h.autoClear=!1;const f=new cn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new st(new Ct,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(ol),v=!0);for(let g=0;g<6;g++){const M=g%3;M===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):M===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));const _=this._cubeSize;Us(n,M*_,g>2?_:0,_,_),h.setRenderTarget(n),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Fn||t.mapping===kn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hl());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Us(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,jr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ll[(n-r-1)%ll.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),v=r/m,p=isFinite(r)?1+Math.floor(h*v):Zi;p>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zi}`);const g=[];let M=0;for(let T=0;T<Zi;++T){const R=T/v,U=Math.exp(-R*R/2);g.push(U),T===0?M+=U:T<p&&(M+=2*U)}for(let T=0;T<g.length;T++)g[T]=g[T]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;const y=this._sizeLods[n],L=3*y*(n>_-Dn?n-_+Dn:0),E=4*(this._cubeSize-y);Us(e,L,E,3*y,2*y),l.setRenderTarget(e),l.render(u,jr)}}function tp(s){const t=[],e=[],i=[];let n=s;const r=s-Dn+1+al.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>s-Dn?l=al[a-s+Dn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,p=2,g=1,M=new Float32Array(v*m*f),_=new Float32Array(p*m*f),y=new Float32Array(g*m*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,R=E>2?0:-1,U=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(U,v*m*E),_.set(d,p*m*E);const x=[E,E,E,E,E,E];y.set(x,g*m*E)}const L=new Ee;L.setAttribute("position",new ye(M,v)),L.setAttribute("uv",new ye(_,p)),L.setAttribute("faceIndex",new ye(y,g)),t.push(L),n>Dn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cl(s,t,e){const i=new ln(s,t,e);return i.texture.mapping=pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Us(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function ep(s,t,e){const i=new Float32Array(Zi),n=new P(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Mo(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function hl(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mo(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function ul(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Mo(){return`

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
	`}function ip(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Sa||l===ba,h=l===Fn||l===kn;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ja(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Ja(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function np(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&ir("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function sp(s,t,e,i){const n={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let p=0,g=v.length;p<g;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete n[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const v=f[m];for(let p=0,g=v.length;p<g;p++)t.update(v[p],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let _=0,y=M.length;_<y;_+=3){const L=M[_+0],E=M[_+1],T=M[_+2];d.push(L,E,E,T,T,L)}}else if(m!==void 0){const M=m.array;v=m.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const L=_+0,E=_+1,T=_+2;d.push(L,E,E,T,T,L)}}else return;const p=new(mc(d)?Mc:yc)(d,1);p.version=v;const g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function rp(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,d*a,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];e.update(p,i,1)}function u(d,f,m,v){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/a,f[g],v[g]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,m);let g=0;for(let M=0;M<m;M++)g+=f[M];for(let M=0;M<v.length;M++)e.update(g,i,v[M])}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ap(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function op(s,t,e){const i=new WeakMap,n=new ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let x=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),p===!0&&(y=3);let L=o.attributes.position.count*y,E=1;L>t.maxTextureSize&&(E=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const T=new Float32Array(L*E*4*u),R=new vc(T,L,E,u);R.type=di,R.needsUpdate=!0;const U=y*4;for(let b=0;b<u;b++){const I=g[b],O=M[b],V=_[b],X=L*E*4*b;for(let F=0;F<I.count;F++){const k=F*U;m===!0&&(n.fromBufferAttribute(I,F),T[X+k+0]=n.x,T[X+k+1]=n.y,T[X+k+2]=n.z,T[X+k+3]=0),v===!0&&(n.fromBufferAttribute(O,F),T[X+k+4]=n.x,T[X+k+5]=n.y,T[X+k+6]=n.z,T[X+k+7]=0),p===!0&&(n.fromBufferAttribute(V,F),T[X+k+8]=n.x,T[X+k+9]=n.y,T[X+k+10]=n.z,T[X+k+11]=V.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new at(L,E)},i.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function lp(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Ac extends Oe{constructor(t,e,i,n,r,a,o,l,c,h=Un){if(h!==Un&&h!==Vn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Un&&(i=on),i===void 0&&h===Vn&&(i=Bn),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ge,this.minFilter=l!==void 0?l:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Cc=new Oe,dl=new Ac(1,1),Rc=new vc,Pc=new Yh,Lc=new wc,fl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),vl=new Float32Array(4);function Xn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=fl[n];if(r===void 0&&(r=new Float32Array(n),fl[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function gr(s,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function cp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function fp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,i))return;vl.set(i),s.uniformMatrix2fv(this.addr,!1,vl),we(e,i)}}function pp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,i))return;gl.set(i),s.uniformMatrix3fv(this.addr,!1,gl),we(e,i)}}function mp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,i))return;ml.set(i),s.uniformMatrix4fv(this.addr,!1,ml),we(e,i)}}function gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function yp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function wp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(dl.compareFunction=pc,r=dl):r=Cc,e.setTexture2D(t||r,n)}function Ep(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Pc,n)}function Tp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Lc,n)}function Ap(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Rc,n)}function Cp(s){switch(s){case 5126:return cp;case 35664:return hp;case 35665:return up;case 35666:return dp;case 35674:return fp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return vp;case 35668:case 35672:return xp;case 35669:case 35673:return _p;case 5125:return yp;case 36294:return Mp;case 36295:return Sp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return Tp;case 36289:case 36303:case 36311:case 36292:return Ap}}function Rp(s,t){s.uniform1fv(this.addr,t)}function Pp(s,t){const e=Xn(t,this.size,2);s.uniform2fv(this.addr,e)}function Lp(s,t){const e=Xn(t,this.size,3);s.uniform3fv(this.addr,e)}function Dp(s,t){const e=Xn(t,this.size,4);s.uniform4fv(this.addr,e)}function Ip(s,t){const e=Xn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Np(s,t){const e=Xn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Up(s,t){const e=Xn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zp(s,t){s.uniform1iv(this.addr,t)}function Op(s,t){s.uniform2iv(this.addr,t)}function Fp(s,t){s.uniform3iv(this.addr,t)}function kp(s,t){s.uniform4iv(this.addr,t)}function Bp(s,t){s.uniform1uiv(this.addr,t)}function Vp(s,t){s.uniform2uiv(this.addr,t)}function Hp(s,t){s.uniform3uiv(this.addr,t)}function Gp(s,t){s.uniform4uiv(this.addr,t)}function Wp(s,t,e){const i=this.cache,n=t.length,r=gr(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Cc,r[a])}function Xp(s,t,e){const i=this.cache,n=t.length,r=gr(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Pc,r[a])}function qp(s,t,e){const i=this.cache,n=t.length,r=gr(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Lc,r[a])}function Yp(s,t,e){const i=this.cache,n=t.length,r=gr(e,n);be(i,r)||(s.uniform1iv(this.addr,r),we(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Rc,r[a])}function Kp(s){switch(s){case 5126:return Rp;case 35664:return Pp;case 35665:return Lp;case 35666:return Dp;case 35674:return Ip;case 35675:return Np;case 35676:return Up;case 5124:case 35670:return zp;case 35667:case 35671:return Op;case 35668:case 35672:return Fp;case 35669:case 35673:return kp;case 5125:return Bp;case 36294:return Vp;case 36295:return Hp;case 36296:return Gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Yp}}class $p{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cp(e.type)}}class jp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kp(e.type)}}class Zp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function xl(s,t){s.seq.push(t),s.map[t.id]=t}function Jp(s,t,e){const i=s.name,n=i.length;for(ea.lastIndex=0;;){const r=ea.exec(i),a=ea.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){xl(e,c===void 0?new $p(o,s,t):new jp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Zp(o),xl(e,u)),e=u}}}class nr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Jp(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function _l(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Qp=37297;let tm=0;function em(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function im(s){const t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(s);let i;switch(t===e?i="":t===or&&e===ar?i="LinearDisplayP3ToLinearSRGB":t===ar&&e===or&&(i="LinearSRGBToLinearDisplayP3"),s){case Bi:case mr:return[i,"LinearTransferOETF"];case Je:case xo:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function yl(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+em(s.getShaderSource(t),a)}else return n}function nm(s,t){const e=im(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sm(s,t){let e;switch(t){case yh:e="Linear";break;case Mh:e="Reinhard";break;case Sh:e="Cineon";break;case ic:e="ACESFilmic";break;case wh:e="AgX";break;case Eh:e="Neutral";break;case bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zs=new P;function rm(){se.getLuminanceCoefficients(zs);const s=zs.x.toFixed(4),t=zs.y.toFixed(4),e=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function am(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function om(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lm(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function is(s){return s!==""}function Ml(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(s){return s.replace(cm,um)}const hm=new Map;function um(s,t){let e=qt[t];if(e===void 0){const i=hm.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}const dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(s){return s.replace(dm,fm)}function fm(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function wl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function pm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===tc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function mm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fn:case kn:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case kn:t="ENVMAP_MODE_REFRACTION";break}return t}function vm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ec:t="ENVMAP_BLENDING_MULTIPLY";break;case xh:t="ENVMAP_BLENDING_MIX";break;case _h:t="ENVMAP_BLENDING_ADD";break}return t}function xm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function _m(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=pm(e),c=mm(e),h=gm(e),u=vm(e),d=xm(e),f=am(e),m=om(r),v=n.createProgram();let p,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(is).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(is).join(`
`),g.length>0&&(g+=`
`)):(p=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),g=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,nm("linearToOutputTexel",e.outputColorSpace),rm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),a=Qa(a),a=Ml(a,e),a=Sl(a,e),o=Qa(o),o=Ml(o,e),o=Sl(o,e),a=bl(a),o=bl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=M+p+a,y=M+g+o,L=_l(n,n.VERTEX_SHADER,_),E=_l(n,n.FRAGMENT_SHADER,y);n.attachShader(v,L),n.attachShader(v,E),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function T(b){if(s.debug.checkShaderErrors){const I=n.getProgramInfoLog(v).trim(),O=n.getShaderInfoLog(L).trim(),V=n.getShaderInfoLog(E).trim();let X=!0,F=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,L,E);else{const k=yl(n,L,"vertex"),H=yl(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+k+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(O===""||V==="")&&(F=!1);F&&(b.diagnostics={runnable:X,programLog:I,vertexShader:{log:O,prefix:p},fragmentShader:{log:V,prefix:g}})}n.deleteShader(L),n.deleteShader(E),R=new nr(n,v),U=lm(n,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let U;this.getAttributes=function(){return U===void 0&&T(this),U};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(v,Qp)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=E,this}let ym=0;class Mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Sm(t),e.set(t,i)),i}}class Sm{constructor(t){this.id=ym++,this.code=t,this.usedTimes=0}}function bm(s,t,e,i,n,r,a){const o=new xc,l=new Mm,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.reverseDepthBuffer,f=n.vertexTextures;let m=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,O,V){const X=O.fog,F=V.geometry,k=x.isMeshStandardMaterial?O.environment:null,H=(x.isMeshStandardMaterial?e:t).get(x.envMap||k),lt=H&&H.mapping===pr?H.image.height:null,ht=v[x.type];x.precision!==null&&(m=n.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const mt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ht=mt!==void 0?mt.length:0;let te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let Y,it,Et,pt;if(ht){const Be=ui[ht];Y=Be.vertexShader,it=Be.fragmentShader}else Y=x.vertexShader,it=x.fragmentShader,l.update(x),Et=l.getVertexShaderID(x),pt=l.getFragmentShaderID(x);const Ot=s.getRenderTarget(),Ut=V.isInstancedMesh===!0,Wt=V.isBatchedMesh===!0,Kt=!!x.map,j=!!x.matcap,C=!!H,ct=!!x.aoMap,ot=!!x.lightMap,et=!!x.bumpMap,ut=!!x.normalMap,Dt=!!x.displacementMap,_t=!!x.emissiveMap,A=!!x.metalnessMap,S=!!x.roughnessMap,B=x.anisotropy>0,K=x.clearcoat>0,Z=x.dispersion>0,$=x.iridescence>0,Rt=x.sheen>0,dt=x.transmission>0,St=B&&!!x.anisotropyMap,Zt=K&&!!x.clearcoatMap,nt=K&&!!x.clearcoatNormalMap,bt=K&&!!x.clearcoatRoughnessMap,Bt=$&&!!x.iridescenceMap,Vt=$&&!!x.iridescenceThicknessMap,Tt=Rt&&!!x.sheenColorMap,Jt=Rt&&!!x.sheenRoughnessMap,Xt=!!x.specularMap,oe=!!x.specularColorMap,D=!!x.specularIntensityMap,yt=dt&&!!x.transmissionMap,q=dt&&!!x.thicknessMap,J=!!x.gradientMap,vt=!!x.alphaMap,Mt=x.alphaTest>0,Qt=!!x.alphaHash,ve=!!x.extensions;let ke=Fi;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ke=s.toneMapping);const ee={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:Y,fragmentShader:it,defines:x.defines,customVertexShaderID:Et,customFragmentShaderID:pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:Wt,batchingColor:Wt&&V._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&V.instanceColor!==null,instancingMorph:Ut&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ot===null?s.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Bi,alphaToCoverage:!!x.alphaToCoverage,map:Kt,matcap:j,envMap:C,envMapMode:C&&H.mapping,envMapCubeUVHeight:lt,aoMap:ct,lightMap:ot,bumpMap:et,normalMap:ut,displacementMap:f&&Dt,emissiveMap:_t,normalMapObjectSpace:ut&&x.normalMapType===Rh,normalMapTangentSpace:ut&&x.normalMapType===fc,metalnessMap:A,roughnessMap:S,anisotropy:B,anisotropyMap:St,clearcoat:K,clearcoatMap:Zt,clearcoatNormalMap:nt,clearcoatRoughnessMap:bt,dispersion:Z,iridescence:$,iridescenceMap:Bt,iridescenceThicknessMap:Vt,sheen:Rt,sheenColorMap:Tt,sheenRoughnessMap:Jt,specularMap:Xt,specularColorMap:oe,specularIntensityMap:D,transmission:dt,transmissionMap:yt,thicknessMap:q,gradientMap:J,opaque:x.transparent===!1&&x.blending===sn&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:Mt,alphaHash:Qt,combine:x.combine,mapUv:Kt&&p(x.map.channel),aoMapUv:ct&&p(x.aoMap.channel),lightMapUv:ot&&p(x.lightMap.channel),bumpMapUv:et&&p(x.bumpMap.channel),normalMapUv:ut&&p(x.normalMap.channel),displacementMapUv:Dt&&p(x.displacementMap.channel),emissiveMapUv:_t&&p(x.emissiveMap.channel),metalnessMapUv:A&&p(x.metalnessMap.channel),roughnessMapUv:S&&p(x.roughnessMap.channel),anisotropyMapUv:St&&p(x.anisotropyMap.channel),clearcoatMapUv:Zt&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:nt&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&p(x.sheenRoughnessMap.channel),specularMapUv:Xt&&p(x.specularMap.channel),specularColorMapUv:oe&&p(x.specularColorMap.channel),specularIntensityMapUv:D&&p(x.specularIntensityMap.channel),transmissionMapUv:yt&&p(x.transmissionMap.channel),thicknessMapUv:q&&p(x.thicknessMap.channel),alphaMapUv:vt&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ut||B),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!F.attributes.uv&&(Kt||vt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:V.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ke,decodeVideoTexture:Kt&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ve&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&x.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function M(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(_(b,x),y(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function _(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function y(x,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),x.push(o.mask)}function L(x){const b=v[x.type];let I;if(b){const O=ui[b];I=ru.clone(O.uniforms)}else I=x.uniforms;return I}function E(x,b){let I;for(let O=0,V=h.length;O<V;O++){const X=h[O];if(X.cacheKey===b){I=X,++I.usedTimes;break}}return I===void 0&&(I=new _m(s,b,x,r),h.push(I)),I}function T(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function R(x){l.remove(x)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:L,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:U}}function wm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Em(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function El(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tl(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,f,m,v,p){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:p},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=v,g.group=p),t++,g}function o(u,d,f,m,v,p){const g=a(u,d,f,m,v,p);f.transmission>0?i.push(g):f.transparent===!0?n.push(g):e.push(g)}function l(u,d,f,m,v,p){const g=a(u,d,f,m,v,p);f.transmission>0?i.unshift(g):f.transparent===!0?n.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||Em),i.length>1&&i.sort(d||El),n.length>1&&n.sort(d||El)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function Tm(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new Tl,s.set(i,[a])):n>=r.length?(a=new Tl,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Am(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new wt};break;case"SpotLight":e={position:new P,direction:new P,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Cm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Rm=0;function Pm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Lm(s){const t=new Am,e=Cm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const n=new P,r=new jt,a=new jt;function o(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,M=0,_=0,y=0,L=0,E=0,T=0;c.sort(Pm);for(let U=0,x=c.length;U<x;U++){const b=c[U],I=b.color,O=b.intensity,V=b.distance,X=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=I.r*O,u+=I.g*O,d+=I.b*O;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],O);T++}else if(b.isDirectionalLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const k=b.shadow,H=e.get(b);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=b.shadow.matrix,M++}i.directional[f]=F,f++}else if(b.isSpotLight){const F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(I).multiplyScalar(O),F.distance=V,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[v]=F;const k=b.shadow;if(b.map&&(i.spotLightMap[L]=b.map,L++,k.updateMatrices(b),b.castShadow&&E++),i.spotLightMatrix[v]=k.matrix,b.castShadow){const H=e.get(b);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=X,y++}v++}else if(b.isRectAreaLight){const F=t.get(b);F.color.copy(I).multiplyScalar(O),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=F,p++}else if(b.isPointLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const k=b.shadow,H=e.get(b);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=b.shadow.matrix,_++}i.point[m]=F,m++}else if(b.isHemisphereLight){const F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(O),F.groundColor.copy(b.groundColor).multiplyScalar(O),i.hemi[g]=F,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==g||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==L||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+L-E,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,R.directionalLength=f,R.pointLength=m,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=g,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=L,R.numLightProbes=T,i.version=Rm++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0;const p=h.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){const _=c[g];if(_.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(p),u++}else if(_.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(p),f++}else if(_.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Al(s){const t=new Lm(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Dm(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new Al(s),t.set(n,[o])):r>=a.length?(o=new Al(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Im extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nm extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zm=`uniform sampler2D shadow_pass;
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
}`;function Om(s,t,e){let i=new yo;const n=new at,r=new at,a=new ae,o=new Im({depthPacking:Ch}),l=new Nm,c={},h=e.maxTextureSize,u={[ki]:ze,[ze]:ki,[Qe]:Qe},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Um,fragmentShader:zm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ee;m.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new st(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let g=this.type;this.render=function(E,T,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const U=s.getRenderTarget(),x=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Oi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=g!==Mi&&this.type===Mi,V=g===Mi&&this.type!==Mi;for(let X=0,F=E.length;X<F;X++){const k=E[X],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const lt=H.getFrameExtents();if(n.multiply(lt),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/lt.x),n.x=r.x*lt.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/lt.y),n.y=r.y*lt.y,H.mapSize.y=r.y)),H.map===null||O===!0||V===!0){const mt=this.type!==Mi?{minFilter:Ge,magFilter:Ge}:{};H.map!==null&&H.map.dispose(),H.map=new ln(n.x,n.y,mt),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ht=H.getViewportCount();for(let mt=0;mt<ht;mt++){const Ht=H.getViewport(mt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),I.viewport(a),H.updateMatrices(k,mt),i=H.getFrustum(),y(T,R,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===Mi&&M(H,R),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(U,x,b)};function M(E,T){const R=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ln(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,R,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,R,f,v,null)}function _(E,T,R,U){let x=null;const b=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)x=b;else if(x=R.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=x.uuid,O=T.uuid;let V=c[I];V===void 0&&(V={},c[I]=V);let X=V[O];X===void 0&&(X=x.clone(),V[O]=X,T.addEventListener("dispose",L)),x=X}if(x.visible=T.visible,x.wireframe=T.wireframe,U===Mi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=s.properties.get(x);I.light=R}return x}function y(E,T,R,U,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Mi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const O=t.update(E),V=E.material;if(Array.isArray(V)){const X=O.groups;for(let F=0,k=X.length;F<k;F++){const H=X[F],lt=V[H.materialIndex];if(lt&&lt.visible){const ht=_(E,lt,U,x);E.onBeforeShadow(s,E,T,R,O,ht,H),s.renderBufferDirect(R,null,O,ht,E,H),E.onAfterShadow(s,E,T,R,O,ht,H)}}}else if(V.visible){const X=_(E,V,U,x);E.onBeforeShadow(s,E,T,R,O,X,null),s.renderBufferDirect(R,null,O,X,E,null),E.onAfterShadow(s,E,T,R,O,X,null)}}const I=E.children;for(let O=0,V=I.length;O<V;O++)y(I[O],T,R,U,x)}function L(E){E.target.removeEventListener("dispose",L);for(const R in c){const U=c[R],x=E.target.uuid;x in U&&(U[x].dispose(),delete U[x])}}}const Fm={[ma]:ga,[va]:ya,[xa]:Ma,[On]:_a,[ga]:ma,[ya]:va,[Ma]:xa,[_a]:On};function km(s){function t(){let D=!1;const yt=new ae;let q=null;const J=new ae(0,0,0,0);return{setMask:function(vt){q!==vt&&!D&&(s.colorMask(vt,vt,vt,vt),q=vt)},setLocked:function(vt){D=vt},setClear:function(vt,Mt,Qt,ve,ke){ke===!0&&(vt*=ve,Mt*=ve,Qt*=ve),yt.set(vt,Mt,Qt,ve),J.equals(yt)===!1&&(s.clearColor(vt,Mt,Qt,ve),J.copy(yt))},reset:function(){D=!1,q=null,J.set(-1,0,0,0)}}}function e(){let D=!1,yt=!1,q=null,J=null,vt=null;return{setReversed:function(Mt){yt=Mt},setTest:function(Mt){Mt?Et(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function(Mt){q!==Mt&&!D&&(s.depthMask(Mt),q=Mt)},setFunc:function(Mt){if(yt&&(Mt=Fm[Mt]),J!==Mt){switch(Mt){case ma:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case va:s.depthFunc(s.LESS);break;case On:s.depthFunc(s.LEQUAL);break;case xa:s.depthFunc(s.EQUAL);break;case _a:s.depthFunc(s.GEQUAL);break;case ya:s.depthFunc(s.GREATER);break;case Ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=Mt}},setLocked:function(Mt){D=Mt},setClear:function(Mt){vt!==Mt&&(s.clearDepth(Mt),vt=Mt)},reset:function(){D=!1,q=null,J=null,vt=null}}}function i(){let D=!1,yt=null,q=null,J=null,vt=null,Mt=null,Qt=null,ve=null,ke=null;return{setTest:function(ee){D||(ee?Et(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(ee){yt!==ee&&!D&&(s.stencilMask(ee),yt=ee)},setFunc:function(ee,Be,mi){(q!==ee||J!==Be||vt!==mi)&&(s.stencilFunc(ee,Be,mi),q=ee,J=Be,vt=mi)},setOp:function(ee,Be,mi){(Mt!==ee||Qt!==Be||ve!==mi)&&(s.stencilOp(ee,Be,mi),Mt=ee,Qt=Be,ve=mi)},setLocked:function(ee){D=ee},setClear:function(ee){ke!==ee&&(s.clearStencil(ee),ke=ee)},reset:function(){D=!1,yt=null,q=null,J=null,vt=null,Mt=null,Qt=null,ve=null,ke=null}}}const n=new t,r=new e,a=new i,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],f=null,m=!1,v=null,p=null,g=null,M=null,_=null,y=null,L=null,E=new wt(0,0,0),T=0,R=!1,U=null,x=null,b=null,I=null,O=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,F=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=F>=2);let H=null,lt={};const ht=s.getParameter(s.SCISSOR_BOX),mt=s.getParameter(s.VIEWPORT),Ht=new ae().fromArray(ht),te=new ae().fromArray(mt);function Y(D,yt,q,J){const vt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(D,Mt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<q;Qt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(yt+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return Mt}const it={};it[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Et(s.DEPTH_TEST),r.setFunc(On),ot(!1),et(Oo),Et(s.CULL_FACE),C(Oi);function Et(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function pt(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function Ot(D,yt){return h[D]!==yt?(s.bindFramebuffer(D,yt),h[D]=yt,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=yt),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Ut(D,yt){let q=d,J=!1;if(D){q=u.get(yt),q===void 0&&(q=[],u.set(yt,q));const vt=D.textures;if(q.length!==vt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Qt=vt.length;Mt<Qt;Mt++)q[Mt]=s.COLOR_ATTACHMENT0+Mt;q.length=vt.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function Wt(D){return f!==D?(s.useProgram(D),f=D,!0):!1}const Kt={[ji]:s.FUNC_ADD,[eh]:s.FUNC_SUBTRACT,[ih]:s.FUNC_REVERSE_SUBTRACT};Kt[nh]=s.MIN,Kt[sh]=s.MAX;const j={[rh]:s.ZERO,[ah]:s.ONE,[oh]:s.SRC_COLOR,[fa]:s.SRC_ALPHA,[fh]:s.SRC_ALPHA_SATURATE,[uh]:s.DST_COLOR,[ch]:s.DST_ALPHA,[lh]:s.ONE_MINUS_SRC_COLOR,[pa]:s.ONE_MINUS_SRC_ALPHA,[dh]:s.ONE_MINUS_DST_COLOR,[hh]:s.ONE_MINUS_DST_ALPHA,[ph]:s.CONSTANT_COLOR,[mh]:s.ONE_MINUS_CONSTANT_COLOR,[gh]:s.CONSTANT_ALPHA,[vh]:s.ONE_MINUS_CONSTANT_ALPHA};function C(D,yt,q,J,vt,Mt,Qt,ve,ke,ee){if(D===Oi){m===!0&&(pt(s.BLEND),m=!1);return}if(m===!1&&(Et(s.BLEND),m=!0),D!==th){if(D!==v||ee!==R){if((p!==ji||_!==ji)&&(s.blendEquation(s.FUNC_ADD),p=ji,_=ji),ee)switch(D){case sn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case an:s.blendFunc(s.ONE,s.ONE);break;case Fo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ko:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case sn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case an:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Fo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ko:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,M=null,y=null,L=null,E.set(0,0,0),T=0,v=D,R=ee}return}vt=vt||yt,Mt=Mt||q,Qt=Qt||J,(yt!==p||vt!==_)&&(s.blendEquationSeparate(Kt[yt],Kt[vt]),p=yt,_=vt),(q!==g||J!==M||Mt!==y||Qt!==L)&&(s.blendFuncSeparate(j[q],j[J],j[Mt],j[Qt]),g=q,M=J,y=Mt,L=Qt),(ve.equals(E)===!1||ke!==T)&&(s.blendColor(ve.r,ve.g,ve.b,ke),E.copy(ve),T=ke),v=D,R=!1}function ct(D,yt){D.side===Qe?pt(s.CULL_FACE):Et(s.CULL_FACE);let q=D.side===ze;yt&&(q=!q),ot(q),D.blending===sn&&D.transparent===!1?C(Oi):C(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),n.setMask(D.colorWrite);const J=D.stencilWrite;a.setTest(J),J&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Et(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(D){U!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),U=D)}function et(D){D!==Jc?(Et(s.CULL_FACE),D!==x&&(D===Oo?s.cullFace(s.BACK):D===Qc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),x=D}function ut(D){D!==b&&(X&&s.lineWidth(D),b=D)}function Dt(D,yt,q){D?(Et(s.POLYGON_OFFSET_FILL),(I!==yt||O!==q)&&(s.polygonOffset(yt,q),I=yt,O=q)):pt(s.POLYGON_OFFSET_FILL)}function _t(D){D?Et(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+V-1),H!==D&&(s.activeTexture(D),H=D)}function S(D,yt,q){q===void 0&&(H===null?q=s.TEXTURE0+V-1:q=H);let J=lt[q];J===void 0&&(J={type:void 0,texture:void 0},lt[q]=J),(J.type!==D||J.texture!==yt)&&(H!==q&&(s.activeTexture(q),H=q),s.bindTexture(D,yt||it[D]),J.type=D,J.texture=yt)}function B(){const D=lt[H];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Vt(D){Ht.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ht.copy(D))}function Tt(D){te.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function Jt(D,yt){let q=l.get(yt);q===void 0&&(q=new WeakMap,l.set(yt,q));let J=q.get(D);J===void 0&&(J=s.getUniformBlockIndex(yt,D.name),q.set(D,J))}function Xt(D,yt){const J=l.get(yt).get(D);o.get(yt)!==J&&(s.uniformBlockBinding(yt,J,D.__bindingPointIndex),o.set(yt,J))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},H=null,lt={},h={},u=new WeakMap,d=[],f=null,m=!1,v=null,p=null,g=null,M=null,_=null,y=null,L=null,E=new wt(0,0,0),T=0,R=!1,U=null,x=null,b=null,I=null,O=null,Ht.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),a.reset()}return{buffers:{color:n,depth:r,stencil:a},enable:Et,disable:pt,bindFramebuffer:Ot,drawBuffers:Ut,useProgram:Wt,setBlending:C,setMaterial:ct,setFlipSided:ot,setCullFace:et,setLineWidth:ut,setPolygonOffset:Dt,setScissorTest:_t,activeTexture:A,bindTexture:S,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:bt,texImage3D:Bt,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:Zt,texStorage3D:nt,texSubImage2D:$,texSubImage3D:Rt,compressedTexSubImage2D:dt,compressedTexSubImage3D:St,scissor:Vt,viewport:Tt,reset:oe}}function Cl(s,t,e,i){const n=Bm(i);switch(e){case oc:return s*t;case cc:return s*t;case hc:return s*t*2;case po:return s*t/n.components*n.byteLength;case mo:return s*t/n.components*n.byteLength;case uc:return s*t*2/n.components*n.byteLength;case go:return s*t*2/n.components*n.byteLength;case lc:return s*t*3/n.components*n.byteLength;case li:return s*t*4/n.components*n.byteLength;case vo:return s*t*4/n.components*n.byteLength;case Zs:case Js:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qs:case tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(s,16)*Math.max(t,8)/4;case Ta:case Ca:return Math.max(s,8)*Math.max(t,8)/2;case Pa:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case er:case Ya:case Ka:return Math.ceil(s/4)*Math.ceil(t/4)*16;case dc:case $a:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ja:case Za:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(s){switch(s){case Ei:case sc:return{byteLength:1,components:1};case ls:case rc:case ds:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case on:case ho:case di:return{byteLength:4,components:1};case ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Vm(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return f?new OffscreenCanvas(A,S):hr("canvas")}function v(A,S,B){let K=1;const Z=_t(A);if((Z.width>B||Z.height>B)&&(K=B/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(K*Z.width),Rt=Math.floor(K*Z.height);u===void 0&&(u=m($,Rt));const dt=S?m($,Rt):u;return dt.width=$,dt.height=Rt,dt.getContext("2d").drawImage(A,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+$+"x"+Rt+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function p(A){return A.generateMipmaps&&A.minFilter!==Ge&&A.minFilter!==ai}function g(A){s.generateMipmap(A)}function M(A,S,B,K,Z=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=S;if(S===s.RED&&(B===s.FLOAT&&($=s.R32F),B===s.HALF_FLOAT&&($=s.R16F),B===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.R8UI),B===s.UNSIGNED_SHORT&&($=s.R16UI),B===s.UNSIGNED_INT&&($=s.R32UI),B===s.BYTE&&($=s.R8I),B===s.SHORT&&($=s.R16I),B===s.INT&&($=s.R32I)),S===s.RG&&(B===s.FLOAT&&($=s.RG32F),B===s.HALF_FLOAT&&($=s.RG16F),B===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RG8UI),B===s.UNSIGNED_SHORT&&($=s.RG16UI),B===s.UNSIGNED_INT&&($=s.RG32UI),B===s.BYTE&&($=s.RG8I),B===s.SHORT&&($=s.RG16I),B===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGB8UI),B===s.UNSIGNED_SHORT&&($=s.RGB16UI),B===s.UNSIGNED_INT&&($=s.RGB32UI),B===s.BYTE&&($=s.RGB8I),B===s.SHORT&&($=s.RGB16I),B===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGBA8UI),B===s.UNSIGNED_SHORT&&($=s.RGBA16UI),B===s.UNSIGNED_INT&&($=s.RGBA32UI),B===s.BYTE&&($=s.RGBA8I),B===s.SHORT&&($=s.RGBA16I),B===s.INT&&($=s.RGBA32I)),S===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){const Rt=Z?rr:se.getTransfer(K);B===s.FLOAT&&($=s.RGBA32F),B===s.HALF_FLOAT&&($=s.RGBA16F),B===s.UNSIGNED_BYTE&&($=Rt===ce?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(A,S){let B;return A?S===null||S===on||S===Bn?B=s.DEPTH24_STENCIL8:S===di?B=s.DEPTH32F_STENCIL8:S===ls&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===on||S===Bn?B=s.DEPTH_COMPONENT24:S===di?B=s.DEPTH_COMPONENT32F:S===ls&&(B=s.DEPTH_COMPONENT16),B}function y(A,S){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ge&&A.minFilter!==ai?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){const S=A.target;S.removeEventListener("dispose",L),T(S),S.isVideoTexture&&h.delete(S)}function E(A){const S=A.target;S.removeEventListener("dispose",E),U(S)}function T(A){const S=i.get(A);if(S.__webglInit===void 0)return;const B=A.source,K=d.get(B);if(K){const Z=K[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(A),Object.keys(K).length===0&&d.delete(B)}i.remove(A)}function R(A){const S=i.get(A);s.deleteTexture(S.__webglTexture);const B=A.source,K=d.get(B);delete K[S.__cacheKey],a.memory.textures--}function U(A){const S=i.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Z=0;Z<S.__webglFramebuffer[K].length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[K][Z]);else s.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)s.deleteFramebuffer(S.__webglFramebuffer[K]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=A.textures;for(let K=0,Z=B.length;K<Z;K++){const $=i.get(B[K]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(B[K])}i.remove(A)}let x=0;function b(){x=0}function I(){const A=x;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),x+=1,A}function O(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function V(A,S){const B=i.get(A);if(A.isVideoTexture&&ut(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(B,A,S);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function X(A,S){const B=i.get(A);if(A.version>0&&B.__version!==A.version){te(B,A,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function F(A,S){const B=i.get(A);if(A.version>0&&B.__version!==A.version){te(B,A,S);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function k(A,S){const B=i.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}const H={[wa]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},lt={[Ge]:s.NEAREST,[Th]:s.NEAREST_MIPMAP_NEAREST,[gs]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[Tr]:s.LINEAR_MIPMAP_NEAREST,[Qi]:s.LINEAR_MIPMAP_LINEAR},ht={[Ph]:s.NEVER,[zh]:s.ALWAYS,[Lh]:s.LESS,[pc]:s.LEQUAL,[Dh]:s.EQUAL,[Uh]:s.GEQUAL,[Ih]:s.GREATER,[Nh]:s.NOTEQUAL};function mt(A,S){if(S.type===di&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ai||S.magFilter===Tr||S.magFilter===gs||S.magFilter===Qi||S.minFilter===ai||S.minFilter===Tr||S.minFilter===gs||S.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,H[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,H[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,H[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,lt[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,lt[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ge||S.minFilter!==gs&&S.minFilter!==Qi||S.type===di&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",L));const K=S.source;let Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));const $=O(S);if($!==A.__cacheKey){Z[$]===void 0&&(Z[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[$].usedTimes++;const Rt=Z[A.__cacheKey];Rt!==void 0&&(Z[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&R(S)),A.__cacheKey=$,A.__webglTexture=Z[$].texture}return B}function te(A,S,B){let K=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=s.TEXTURE_3D);const Z=Ht(A,S),$=S.source;e.bindTexture(K,A.__webglTexture,s.TEXTURE0+B);const Rt=i.get($);if($.version!==Rt.__version||Z===!0){e.activeTexture(s.TEXTURE0+B);const dt=se.getPrimaries(se.workingColorSpace),St=S.colorSpace===Ui?null:se.getPrimaries(S.colorSpace),Zt=S.colorSpace===Ui||dt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let nt=v(S.image,!1,n.maxTextureSize);nt=Dt(S,nt);const bt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type);let Vt=M(S.internalFormat,bt,Bt,S.colorSpace,S.isVideoTexture);mt(K,S);let Tt;const Jt=S.mipmaps,Xt=S.isVideoTexture!==!0,oe=Rt.__version===void 0||Z===!0,D=$.dataReady,yt=y(S,nt);if(S.isDepthTexture)Vt=_(S.format===Vn,S.type),oe&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,Vt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Vt,nt.width,nt.height,0,bt,Bt,null));else if(S.isDataTexture)if(Jt.length>0){Xt&&oe&&e.texStorage2D(s.TEXTURE_2D,yt,Vt,Jt[0].width,Jt[0].height);for(let q=0,J=Jt.length;q<J;q++)Tt=Jt[q],Xt?D&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,bt,Bt,Tt.data):e.texImage2D(s.TEXTURE_2D,q,Vt,Tt.width,Tt.height,0,bt,Bt,Tt.data);S.generateMipmaps=!1}else Xt?(oe&&e.texStorage2D(s.TEXTURE_2D,yt,Vt,nt.width,nt.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,bt,Bt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,Vt,nt.width,nt.height,0,bt,Bt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Vt,Jt[0].width,Jt[0].height,nt.depth);for(let q=0,J=Jt.length;q<J;q++)if(Tt=Jt[q],S.format!==li)if(bt!==null)if(Xt){if(D)if(S.layerUpdates.size>0){const vt=Cl(Tt.width,Tt.height,S.format,S.type);for(const Mt of S.layerUpdates){const Qt=Tt.data.subarray(Mt*vt/Tt.data.BYTES_PER_ELEMENT,(Mt+1)*vt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,Mt,Tt.width,Tt.height,1,bt,Qt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,nt.depth,bt,Tt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Vt,Tt.width,Tt.height,nt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,nt.depth,bt,Bt,Tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Vt,Tt.width,Tt.height,nt.depth,0,bt,Bt,Tt.data)}else{Xt&&oe&&e.texStorage2D(s.TEXTURE_2D,yt,Vt,Jt[0].width,Jt[0].height);for(let q=0,J=Jt.length;q<J;q++)Tt=Jt[q],S.format!==li?bt!==null?Xt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,bt,Tt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Vt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?D&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Tt.width,Tt.height,bt,Bt,Tt.data):e.texImage2D(s.TEXTURE_2D,q,Vt,Tt.width,Tt.height,0,bt,Bt,Tt.data)}else if(S.isDataArrayTexture)if(Xt){if(oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Vt,nt.width,nt.height,nt.depth),D)if(S.layerUpdates.size>0){const q=Cl(nt.width,nt.height,S.format,S.type);for(const J of S.layerUpdates){const vt=nt.data.subarray(J*q/nt.data.BYTES_PER_ELEMENT,(J+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,bt,Bt,vt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,bt,Bt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,nt.width,nt.height,nt.depth,0,bt,Bt,nt.data);else if(S.isData3DTexture)Xt?(oe&&e.texStorage3D(s.TEXTURE_3D,yt,Vt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,bt,Bt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,nt.width,nt.height,nt.depth,0,bt,Bt,nt.data);else if(S.isFramebufferTexture){if(oe)if(Xt)e.texStorage2D(s.TEXTURE_2D,yt,Vt,nt.width,nt.height);else{let q=nt.width,J=nt.height;for(let vt=0;vt<yt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Vt,q,J,0,bt,Bt,null),q>>=1,J>>=1}}else if(Jt.length>0){if(Xt&&oe){const q=_t(Jt[0]);e.texStorage2D(s.TEXTURE_2D,yt,Vt,q.width,q.height)}for(let q=0,J=Jt.length;q<J;q++)Tt=Jt[q],Xt?D&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,bt,Bt,Tt):e.texImage2D(s.TEXTURE_2D,q,Vt,bt,Bt,Tt);S.generateMipmaps=!1}else if(Xt){if(oe){const q=_t(nt);e.texStorage2D(s.TEXTURE_2D,yt,Vt,q.width,q.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Bt,nt)}else e.texImage2D(s.TEXTURE_2D,0,Vt,bt,Bt,nt);p(S)&&g(K),Rt.__version=$.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Y(A,S,B){if(S.image.length!==6)return;const K=Ht(A,S),Z=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);const $=i.get(Z);if(Z.version!==$.__version||K===!0){e.activeTexture(s.TEXTURE0+B);const Rt=se.getPrimaries(se.workingColorSpace),dt=S.colorSpace===Ui?null:se.getPrimaries(S.colorSpace),St=S.colorSpace===Ui||Rt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let J=0;J<6;J++)!Zt&&!nt?bt[J]=v(S.image[J],!0,n.maxCubemapSize):bt[J]=nt?S.image[J].image:S.image[J],bt[J]=Dt(S,bt[J]);const Bt=bt[0],Vt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Jt=M(S.internalFormat,Vt,Tt,S.colorSpace),Xt=S.isVideoTexture!==!0,oe=$.__version===void 0||K===!0,D=Z.dataReady;let yt=y(S,Bt);mt(s.TEXTURE_CUBE_MAP,S);let q;if(Zt){Xt&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Jt,Bt.width,Bt.height);for(let J=0;J<6;J++){q=bt[J].mipmaps;for(let vt=0;vt<q.length;vt++){const Mt=q[vt];S.format!==li?Vt!==null?Xt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,0,0,Mt.width,Mt.height,Vt,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,Jt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,0,0,Mt.width,Mt.height,Vt,Tt,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,Jt,Mt.width,Mt.height,0,Vt,Tt,Mt.data)}}}else{if(q=S.mipmaps,Xt&&oe){q.length>0&&yt++;const J=_t(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Jt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,bt[J].width,bt[J].height,Vt,Tt,bt[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,bt[J].width,bt[J].height,0,Vt,Tt,bt[J].data);for(let vt=0;vt<q.length;vt++){const Qt=q[vt].image[J].image;Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,0,0,Qt.width,Qt.height,Vt,Tt,Qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,Jt,Qt.width,Qt.height,0,Vt,Tt,Qt.data)}}else{Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Vt,Tt,bt[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,Vt,Tt,bt[J]);for(let vt=0;vt<q.length;vt++){const Mt=q[vt];Xt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,0,0,Vt,Tt,Mt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,Jt,Vt,Tt,Mt.image[J])}}}p(S)&&g(s.TEXTURE_CUBE_MAP),$.__version=Z.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function it(A,S,B,K,Z,$){const Rt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),St=M(B.internalFormat,Rt,dt,B.colorSpace);if(!i.get(S).__hasExternalTextures){const nt=Math.max(1,S.width>>$),bt=Math.max(1,S.height>>$);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,$,St,nt,bt,S.depth,0,Rt,dt,null):e.texImage2D(Z,$,St,nt,bt,0,Rt,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),et(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Z,i.get(B).__webglTexture,0,ot(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Z,i.get(B).__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(A,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){const K=S.depthTexture,Z=K&&K.isDepthTexture?K.type:null,$=_(S.stencilBuffer,Z),Rt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=ot(S);et(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,$,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,A)}else{const K=S.textures;for(let Z=0;Z<K.length;Z++){const $=K[Z],Rt=r.convert($.format,$.colorSpace),dt=r.convert($.type),St=M($.internalFormat,Rt,dt,$.colorSpace),Zt=ot(S);B&&et(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,St,S.width,S.height):et(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,St,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,St,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const K=i.get(S.depthTexture).__webglTexture,Z=ot(S);if(S.depthTexture.format===Un)et(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(S.depthTexture.format===Vn)et(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ot(A){const S=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=K}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");pt(S.__webglFramebuffer,A)}else if(B){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=s.createRenderbuffer(),Et(S.__webglDepthbuffer[K],A,!1);else{const Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Et(S.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(A,S,B){const K=i.get(A);S!==void 0&&it(K.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ot(A)}function Wt(A){const S=A.texture,B=i.get(A),K=i.get(S);A.addEventListener("dispose",E);const Z=A.textures,$=A.isWebGLCubeRenderTarget===!0,Rt=Z.length>1;if(Rt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=S.version,a.memory.textures++),$){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let St=0;St<S.mipmaps.length;St++)B.__webglFramebuffer[dt][St]=s.createFramebuffer()}else B.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)B.__webglFramebuffer[dt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let dt=0,St=Z.length;dt<St;dt++){const Zt=i.get(Z[dt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&et(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<Z.length;dt++){const St=Z[dt];B.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);const Zt=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),bt=M(St.internalFormat,Zt,nt,St.colorSpace,A.isXRRenderTarget===!0),Bt=ot(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,bt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Et(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),mt(s.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)it(B.__webglFramebuffer[dt][St],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,St);else it(B.__webglFramebuffer[dt],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);p(S)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let dt=0,St=Z.length;dt<St;dt++){const Zt=Z[dt],nt=i.get(Zt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),mt(s.TEXTURE_2D,Zt),it(B.__webglFramebuffer,A,Zt,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),p(Zt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),mt(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)it(B.__webglFramebuffer[St],A,S,s.COLOR_ATTACHMENT0,dt,St);else it(B.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,dt,0);p(S)&&g(dt),e.unbindTexture()}A.depthBuffer&&Ot(A)}function Kt(A){const S=A.textures;for(let B=0,K=S.length;B<K;B++){const Z=S[B];if(p(Z)){const $=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Rt=i.get(Z).__webglTexture;e.bindTexture($,Rt),g($),e.unbindTexture()}}}const j=[],C=[];function ct(A){if(A.samples>0){if(et(A)===!1){const S=A.textures,B=A.width,K=A.height;let Z=s.COLOR_BUFFER_BIT;const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(A),dt=S.length>1;if(dt)for(let St=0;St<S.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);const Zt=i.get(S[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,B,K,0,0,B,K,Z,s.NEAREST),l===!0&&(j.length=0,C.length=0,j.push(s.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.resolveDepthBuffer===!1&&(j.push($),C.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<S.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);const Zt=i.get(S[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ot(A){return Math.min(n.maxSamples,A.samples)}function et(A){const S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Dt(A,S){const B=A.colorSpace,K=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Bi&&B!==Ui&&(se.getTransfer(B)===ce?(K!==li||Z!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function _t(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=b,this.setTexture2D=V,this.setTexture2DArray=X,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=Ut,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=it,this.useMultisampledRTT=et}function Hm(s,t){function e(i,n=Ui){let r;const a=se.getTransfer(n);if(i===Ei)return s.UNSIGNED_BYTE;if(i===uo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===fo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ac)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===sc)return s.BYTE;if(i===rc)return s.SHORT;if(i===ls)return s.UNSIGNED_SHORT;if(i===ho)return s.INT;if(i===on)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===ds)return s.HALF_FLOAT;if(i===oc)return s.ALPHA;if(i===lc)return s.RGB;if(i===li)return s.RGBA;if(i===cc)return s.LUMINANCE;if(i===hc)return s.LUMINANCE_ALPHA;if(i===Un)return s.DEPTH_COMPONENT;if(i===Vn)return s.DEPTH_STENCIL;if(i===po)return s.RED;if(i===mo)return s.RED_INTEGER;if(i===uc)return s.RG;if(i===go)return s.RG_INTEGER;if(i===vo)return s.RGBA_INTEGER;if(i===Zs||i===Js||i===Qs||i===tr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ta||i===Aa||i===Ca||i===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===La||i===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pa||i===La)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Da)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ia||i===Na||i===Ua||i===za||i===Oa||i===Fa||i===ka||i===Ba||i===Va||i===Ha||i===Ga||i===Wa||i===Xa||i===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ia)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ua)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ba)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ha)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===er||i===Ya||i===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===er)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===$a||i===ja||i===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===er)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Gm extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ae extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wm={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qm=`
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

}`;class Ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Oe,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new $e({vertexShader:Xm,fragmentShader:qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends Gn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=new Ym,p=e.getContextAttributes();let g=null,M=null;const _=[],y=[],L=new at;let E=null;const T=new He;T.layers.enable(1),T.viewport=new ae;const R=new He;R.layers.enable(2),R.viewport=new ae;const U=[T,R],x=new Gm;x.layers.enable(1),x.layers.enable(2);let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=_[Y];return it===void 0&&(it=new ia,_[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=_[Y];return it===void 0&&(it=new ia,_[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=_[Y];return it===void 0&&(it=new ia,_[Y]=it),it.getHandSpace()};function O(Y){const it=y.indexOf(Y.inputSource);if(it===-1)return;const Et=_[it];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||a),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",X);for(let Y=0;Y<_.length;Y++){const it=y[Y];it!==null&&(y[Y]=null,_[Y].disconnect(it))}b=null,I=null,v.reset(),t.setRenderTarget(g),f=null,d=null,u=null,n=null,M=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(g=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",V),n.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),n.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ln(f.framebufferWidth,f.framebufferHeight,{format:li,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,Et=null,pt=null;p.depth&&(pt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?Vn:Un,Et=p.stencil?Bn:on);const Ot={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Ot),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:li,type:Ei,depthTexture:new Ac(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),te.setContext(n),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Y){for(let it=0;it<Y.removed.length;it++){const Et=Y.removed[it],pt=y.indexOf(Et);pt>=0&&(y[pt]=null,_[pt].disconnect(Et))}for(let it=0;it<Y.added.length;it++){const Et=Y.added[it];let pt=y.indexOf(Et);if(pt===-1){for(let Ut=0;Ut<_.length;Ut++)if(Ut>=y.length){y.push(Et),pt=Ut;break}else if(y[Ut]===null){y[Ut]=Et,pt=Ut;break}if(pt===-1)break}const Ot=_[pt];Ot&&Ot.connect(Et)}}const F=new P,k=new P;function H(Y,it,Et){F.setFromMatrixPosition(it.matrixWorld),k.setFromMatrixPosition(Et.matrixWorld);const pt=F.distanceTo(k),Ot=it.projectionMatrix.elements,Ut=Et.projectionMatrix.elements,Wt=Ot[14]/(Ot[10]-1),Kt=Ot[14]/(Ot[10]+1),j=(Ot[9]+1)/Ot[5],C=(Ot[9]-1)/Ot[5],ct=(Ot[8]-1)/Ot[0],ot=(Ut[8]+1)/Ut[0],et=Wt*ct,ut=Wt*ot,Dt=pt/(-ct+ot),_t=Dt*-ct;if(it.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(Dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ot[10]===-1)Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const A=Wt+Dt,S=Kt+Dt,B=et-_t,K=ut+(pt-_t),Z=j*Kt/S*A,$=C*Kt/S*A;Y.projectionMatrix.makePerspective(B,K,Z,$,A,S),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function lt(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let it=Y.near,Et=Y.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),x.near=R.near=T.near=it,x.far=R.far=T.far=Et,(b!==x.near||I!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,I=x.far);const pt=Y.parent,Ot=x.cameras;lt(x,pt);for(let Ut=0;Ut<Ot.length;Ut++)lt(Ot[Ut],pt);Ot.length===2?H(x,T,R):x.projectionMatrix.copy(T.projectionMatrix),ht(Y,x,pt)};function ht(Y,it,Et){Et===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=cr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let mt=null;function Ht(Y,it){if(h=it.getViewerPose(c||a),m=it,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let pt=!1;Et.length!==x.cameras.length&&(x.cameras.length=0,pt=!0);for(let Ut=0;Ut<Et.length;Ut++){const Wt=Et[Ut];let Kt=null;if(f!==null)Kt=f.getViewport(Wt);else{const C=u.getViewSubImage(d,Wt);Kt=C.viewport,Ut===0&&(t.setRenderTargetTextures(M,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(M))}let j=U[Ut];j===void 0&&(j=new He,j.layers.enable(Ut),j.viewport=new ae,U[Ut]=j),j.matrix.fromArray(Wt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Wt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ut===0&&(x.matrix.copy(j.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),pt===!0&&x.cameras.push(j)}const Ot=n.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Ut=u.getDepthInformation(Et[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,n.renderState)}}for(let Et=0;Et<_.length;Et++){const pt=y[Et],Ot=_[Et];pt!==null&&Ot!==void 0&&Ot.update(pt,it,c||a)}mt&&mt(Y,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}const te=new Ec;te.setAnimationLoop(Ht),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}}const Yi=new fi,$m=new jt;function jm(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Sc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,M,_,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,M,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ze&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ze&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=t.get(g),_=M.envMap,y=M.envMapRotation;_&&(p.envMap.value=_,Yi.copy(y),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),p.envMapRotation.value.setFromMatrix4($m.makeRotationFromEuler(Yi)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ze&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Zm(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const y=_.program;i.uniformBlockBinding(M,y)}function c(M,_){let y=n[M.id];y===void 0&&(m(M),y=h(M),n[M.id]=y,M.addEventListener("dispose",p));const L=_.program;i.updateUBOMapping(M,L);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const y=s.createBuffer(),L=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,L,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=n[M.id],y=M.uniforms,L=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,T=y.length;E<T;E++){const R=Array.isArray(y[E])?y[E]:[y[E]];for(let U=0,x=R.length;U<x;U++){const b=R[U];if(f(b,E,U,L)===!0){const I=b.__offset,O=Array.isArray(b.value)?b.value:[b.value];let V=0;for(let X=0;X<O.length;X++){const F=O[X],k=v(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,I+V,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,V),V+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,_,y,L){const E=M.value,T=_+"_"+y;if(L[T]===void 0)return typeof E=="number"||typeof E=="boolean"?L[T]=E:L[T]=E.clone(),!0;{const R=L[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return L[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(M){const _=M.uniforms;let y=0;const L=16;for(let T=0,R=_.length;T<R;T++){const U=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,b=U.length;x<b;x++){const I=U[x],O=Array.isArray(I.value)?I.value:[I.value];for(let V=0,X=O.length;V<X;V++){const F=O[V],k=v(F),H=y%L,lt=H%k.boundary,ht=H+lt;y+=lt,ht!==0&&L-ht<k.storage&&(y+=L-ht),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=k.storage}}}const E=y%L;return E>0&&(y+=L-E),M.__size=y,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){const _=M.target;_.removeEventListener("dispose",p);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(const M in n)s.deleteBuffer(n[M]);a=[],n={},r={}}return{bind:l,update:c,dispose:g}}class Jm{constructor(t={}){const{canvas:e=Fh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),m=new Int32Array(4);let v=null,p=null;const g=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Fi,this.toneMappingExposure=1;const _=this;let y=!1,L=0,E=0,T=null,R=-1,U=null;const x=new ae,b=new ae;let I=null;const O=new wt(0);let V=0,X=e.width,F=e.height,k=1,H=null,lt=null;const ht=new ae(0,0,X,F),mt=new ae(0,0,X,F);let Ht=!1;const te=new yo;let Y=!1,it=!1;const Et=new jt,pt=new jt,Ot=new P,Ut=new ae,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function j(){return T===null?k:1}let C=i;function ct(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${co}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),C===null){const N="webgl2";if(C=ct(N,w),C===null)throw ct(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ot,et,ut,Dt,_t,A,S,B,K,Z,$,Rt,dt,St,Zt,nt,bt,Bt,Vt,Tt,Jt,Xt,oe,D;function yt(){ot=new np(C),ot.init(),Xt=new Hm(C,ot),et=new Zf(C,ot,t,Xt),ut=new km(C),et.reverseDepthBuffer&&ut.buffers.depth.setReversed(!0),Dt=new ap(C),_t=new wm,A=new Vm(C,ot,ut,_t,et,Xt,Dt),S=new Qf(_),B=new ip(_),K=new du(C),oe=new $f(C,K),Z=new sp(C,K,Dt,oe),$=new lp(C,Z,K,Dt),Vt=new op(C,et,A),nt=new Jf(_t),Rt=new bm(_,S,B,ot,et,oe,nt),dt=new jm(_,_t),St=new Tm,Zt=new Dm(ot),Bt=new Kf(_,S,B,ut,$,d,l),bt=new Om(_,$,et),D=new Zm(C,Dt,et,ut),Tt=new jf(C,ot,Dt),Jt=new rp(C,ot,Dt),Dt.programs=Rt.programs,_.capabilities=et,_.extensions=ot,_.properties=_t,_.renderLists=St,_.shadowMap=bt,_.state=ut,_.info=Dt}yt();const q=new Km(_,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(X,F,!1))},this.getSize=function(w){return w.set(X,F)},this.setSize=function(w,N,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,F=N,e.width=Math.floor(w*k),e.height=Math.floor(N*k),G===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(X*k,F*k).floor()},this.setDrawingBufferSize=function(w,N,G){X=w,F=N,k=G,e.width=Math.floor(w*G),e.height=Math.floor(N*G),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(x)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,N,G,W){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,N,G,W),ut.viewport(x.copy(ht).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(mt)},this.setScissor=function(w,N,G,W){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,N,G,W),ut.scissor(b.copy(mt).multiplyScalar(k).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){ut.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){H=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(w=!0,N=!0,G=!0){let W=0;if(w){let z=!1;if(T!==null){const rt=T.texture.format;z=rt===vo||rt===go||rt===mo}if(z){const rt=T.texture.type,xt=rt===Ei||rt===on||rt===ls||rt===Bn||rt===uo||rt===fo,At=Bt.getClearColor(),Pt=Bt.getClearAlpha(),Ft=At.r,kt=At.g,Lt=At.b;xt?(f[0]=Ft,f[1]=kt,f[2]=Lt,f[3]=Pt,C.clearBufferuiv(C.COLOR,0,f)):(m[0]=Ft,m[1]=kt,m[2]=Lt,m[3]=Pt,C.clearBufferiv(C.COLOR,0,m))}else W|=C.COLOR_BUFFER_BIT}N&&(W|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),St.dispose(),Zt.dispose(),_t.dispose(),S.dispose(),B.dispose(),$.dispose(),oe.dispose(),D.dispose(),Rt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ro),q.removeEventListener("sessionend",Po),Vi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const w=Dt.autoReset,N=bt.enabled,G=bt.autoUpdate,W=bt.needsUpdate,z=bt.type;yt(),Dt.autoReset=w,bt.enabled=N,bt.autoUpdate=G,bt.needsUpdate=W,bt.type=z}function Mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){const N=w.target;N.removeEventListener("dispose",Qt),ve(N)}function ve(w){ke(w),_t.remove(w)}function ke(w){const N=_t.get(w).programs;N!==void 0&&(N.forEach(function(G){Rt.releaseProgram(G)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,W,z,rt){N===null&&(N=Wt);const xt=z.isMesh&&z.matrixWorld.determinant()<0,At=Kc(w,N,G,W,z);ut.setMaterial(W,xt);let Pt=G.index,Ft=1;if(W.wireframe===!0){if(Pt=Z.getWireframeAttribute(G),Pt===void 0)return;Ft=2}const kt=G.drawRange,Lt=G.attributes.position;let re=kt.start*Ft,le=(kt.start+kt.count)*Ft;rt!==null&&(re=Math.max(re,rt.start*Ft),le=Math.min(le,(rt.start+rt.count)*Ft)),Pt!==null?(re=Math.max(re,0),le=Math.min(le,Pt.count)):Lt!=null&&(re=Math.max(re,0),le=Math.min(le,Lt.count));const fe=le-re;if(fe<0||fe===1/0)return;oe.setup(z,W,At,G,Pt);let We,ie=Tt;if(Pt!==null&&(We=K.get(Pt),ie=Jt,ie.setIndex(We)),z.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*j()),ie.setMode(C.LINES)):ie.setMode(C.TRIANGLES);else if(z.isLine){let It=W.linewidth;It===void 0&&(It=1),ut.setLineWidth(It*j()),z.isLineSegments?ie.setMode(C.LINES):z.isLineLoop?ie.setMode(C.LINE_LOOP):ie.setMode(C.LINE_STRIP)}else z.isPoints?ie.setMode(C.POINTS):z.isSprite&&ie.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ie.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const It=z._multiDrawStarts,Ce=z._multiDrawCounts,ne=z._multiDrawCount,ti=Pt?K.get(Pt).bytesPerElement:1,gn=_t.get(W).currentProgram.getUniforms();for(let Xe=0;Xe<ne;Xe++)gn.setValue(C,"_gl_DrawID",Xe),ie.render(It[Xe]/ti,Ce[Xe])}else if(z.isInstancedMesh)ie.renderInstances(re,fe,z.count);else if(G.isInstancedBufferGeometry){const It=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ce=Math.min(G.instanceCount,It);ie.renderInstances(re,fe,Ce)}else ie.render(re,fe)};function ee(w,N,G){w.transparent===!0&&w.side===Qe&&w.forceSinglePass===!1?(w.side=ze,w.needsUpdate=!0,ms(w,N,G),w.side=ki,w.needsUpdate=!0,ms(w,N,G),w.side=Qe):ms(w,N,G)}this.compile=function(w,N,G=null){G===null&&(G=w),p=Zt.get(G),p.init(N),M.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==G&&w.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const W=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let xt=0;xt<rt.length;xt++){const At=rt[xt];ee(At,G,z),W.add(At)}else ee(rt,G,z),W.add(rt)}),M.pop(),p=null,W},this.compileAsync=function(w,N,G=null){const W=this.compile(w,N,G);return new Promise(z=>{function rt(){if(W.forEach(function(xt){_t.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){z(w);return}setTimeout(rt,10)}ot.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Be=null;function mi(w){Be&&Be(w)}function Ro(){Vi.stop()}function Po(){Vi.start()}const Vi=new Ec;Vi.setAnimationLoop(mi),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(w){Be=w,q.setAnimationLoop(w),w===null?Vi.stop():Vi.start()},q.addEventListener("sessionstart",Ro),q.addEventListener("sessionend",Po),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,T),p=Zt.get(w,M.length),p.init(N),M.push(p),pt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te.setFromProjectionMatrix(pt),it=this.localClippingEnabled,Y=nt.init(this.clippingPlanes,it),v=St.get(w,g.length),v.init(),g.push(v),q.enabled===!0&&q.isPresenting===!0){const rt=_.xr.getDepthSensingMesh();rt!==null&&Sr(rt,N,-1/0,_.sortObjects)}Sr(w,N,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(H,lt),Kt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Kt&&Bt.addToRenderList(v,w),this.info.render.frame++,Y===!0&&nt.beginShadows();const G=p.state.shadowsArray;bt.render(G,w,N),Y===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=v.opaque,z=v.transmissive;if(p.setupLights(),N.isArrayCamera){const rt=N.cameras;if(z.length>0)for(let xt=0,At=rt.length;xt<At;xt++){const Pt=rt[xt];Do(W,z,w,Pt)}Kt&&Bt.render(w);for(let xt=0,At=rt.length;xt<At;xt++){const Pt=rt[xt];Lo(v,w,Pt,Pt.viewport)}}else z.length>0&&Do(W,z,w,N),Kt&&Bt.render(w),Lo(v,w,N);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(_,w,N),oe.resetDefaultState(),R=-1,U=null,M.pop(),M.length>0?(p=M[M.length-1],Y===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function Sr(w,N,G,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||te.intersectsSprite(w)){W&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pt);const xt=$.update(w),At=w.material;At.visible&&v.push(w,xt,At,G,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||te.intersectsObject(w))){const xt=$.update(w),At=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ut.copy(xt.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(pt)),Array.isArray(At)){const Pt=xt.groups;for(let Ft=0,kt=Pt.length;Ft<kt;Ft++){const Lt=Pt[Ft],re=At[Lt.materialIndex];re&&re.visible&&v.push(w,xt,re,G,Ut.z,Lt)}}else At.visible&&v.push(w,xt,At,G,Ut.z,null)}}const rt=w.children;for(let xt=0,At=rt.length;xt<At;xt++)Sr(rt[xt],N,G,W)}function Lo(w,N,G,W){const z=w.opaque,rt=w.transmissive,xt=w.transparent;p.setupLightsView(G),Y===!0&&nt.setGlobalState(_.clippingPlanes,G),W&&ut.viewport(x.copy(W)),z.length>0&&ps(z,N,G),rt.length>0&&ps(rt,N,G),xt.length>0&&ps(xt,N,G),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Do(w,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ln(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?ds:Ei,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const rt=p.state.transmissionRenderTarget[W.id],xt=W.viewport||x;rt.setSize(xt.z,xt.w);const At=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(O),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&Bt.render(G);const Pt=_.toneMapping;_.toneMapping=Fi;const Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Y===!0&&nt.setGlobalState(_.clippingPlanes,W),ps(w,G,W),A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Lt=0,re=N.length;Lt<re;Lt++){const le=N[Lt],fe=le.object,We=le.geometry,ie=le.material,It=le.group;if(ie.side===Qe&&fe.layers.test(W.layers)){const Ce=ie.side;ie.side=ze,ie.needsUpdate=!0,Io(fe,G,W,We,ie,It),ie.side=Ce,ie.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt))}_.setRenderTarget(At),_.setClearColor(O,V),Ft!==void 0&&(W.viewport=Ft),_.toneMapping=Pt}function ps(w,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let z=0,rt=w.length;z<rt;z++){const xt=w[z],At=xt.object,Pt=xt.geometry,Ft=W===null?xt.material:W,kt=xt.group;At.layers.test(G.layers)&&Io(At,N,G,Pt,Ft,kt)}}function Io(w,N,G,W,z,rt){w.onBeforeRender(_,N,G,W,z,rt),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(_,N,G,W,w,rt),z.transparent===!0&&z.side===Qe&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,_.renderBufferDirect(G,N,W,z,w,rt),z.side=ki,z.needsUpdate=!0,_.renderBufferDirect(G,N,W,z,w,rt),z.side=Qe):_.renderBufferDirect(G,N,W,z,w,rt),w.onAfterRender(_,N,G,W,z,rt)}function ms(w,N,G){N.isScene!==!0&&(N=Wt);const W=_t.get(w),z=p.state.lights,rt=p.state.shadowsArray,xt=z.state.version,At=Rt.getParameters(w,z.state,rt,N,G),Pt=Rt.getProgramCacheKey(At);let Ft=W.programs;W.environment=w.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(w.isMeshStandardMaterial?B:S).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Qt),Ft=new Map,W.programs=Ft);let kt=Ft.get(Pt);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===xt)return Uo(w,At),kt}else At.uniforms=Rt.getUniforms(w),w.onBeforeCompile(At,_),kt=Rt.acquireProgram(At,Pt),Ft.set(Pt,kt),W.uniforms=At.uniforms;const Lt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),Uo(w,At),W.needsLights=jc(w),W.lightsStateVersion=xt,W.needsLights&&(Lt.ambientLightColor.value=z.state.ambient,Lt.lightProbe.value=z.state.probe,Lt.directionalLights.value=z.state.directional,Lt.directionalLightShadows.value=z.state.directionalShadow,Lt.spotLights.value=z.state.spot,Lt.spotLightShadows.value=z.state.spotShadow,Lt.rectAreaLights.value=z.state.rectArea,Lt.ltc_1.value=z.state.rectAreaLTC1,Lt.ltc_2.value=z.state.rectAreaLTC2,Lt.pointLights.value=z.state.point,Lt.pointLightShadows.value=z.state.pointShadow,Lt.hemisphereLights.value=z.state.hemi,Lt.directionalShadowMap.value=z.state.directionalShadowMap,Lt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Lt.spotShadowMap.value=z.state.spotShadowMap,Lt.spotLightMatrix.value=z.state.spotLightMatrix,Lt.spotLightMap.value=z.state.spotLightMap,Lt.pointShadowMap.value=z.state.pointShadowMap,Lt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=kt,W.uniformsList=null,kt}function No(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=nr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Uo(w,N){const G=_t.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Kc(w,N,G,W,z){N.isScene!==!0&&(N=Wt),A.resetTextureUnits();const rt=N.fog,xt=W.isMeshStandardMaterial?N.environment:null,At=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Bi,Pt=(W.isMeshStandardMaterial?B:S).get(W.envMap||xt),Ft=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!G.morphAttributes.position,re=!!G.morphAttributes.normal,le=!!G.morphAttributes.color;let fe=Fi;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(fe=_.toneMapping);const We=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ie=We!==void 0?We.length:0,It=_t.get(W),Ce=p.state.lights;if(Y===!0&&(it===!0||w!==U)){const je=w===U&&W.id===R;nt.setState(W,w,je)}let ne=!1;W.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Ce.state.version||It.outputColorSpace!==At||z.isBatchedMesh&&It.batching===!1||!z.isBatchedMesh&&It.batching===!0||z.isBatchedMesh&&It.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&It.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&It.instancing===!1||!z.isInstancedMesh&&It.instancing===!0||z.isSkinnedMesh&&It.skinning===!1||!z.isSkinnedMesh&&It.skinning===!0||z.isInstancedMesh&&It.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&It.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&It.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&It.instancingMorph===!1&&z.morphTexture!==null||It.envMap!==Pt||W.fog===!0&&It.fog!==rt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==Ft||It.vertexTangents!==kt||It.morphTargets!==Lt||It.morphNormals!==re||It.morphColors!==le||It.toneMapping!==fe||It.morphTargetsCount!==ie)&&(ne=!0):(ne=!0,It.__version=W.version);let ti=It.currentProgram;ne===!0&&(ti=ms(W,N,z));let gn=!1,Xe=!1,br=!1;const pe=ti.getUniforms(),Ti=It.uniforms;if(ut.useProgram(ti.program)&&(gn=!0,Xe=!0,br=!0),W.id!==R&&(R=W.id,Xe=!0),gn||U!==w){et.reverseDepthBuffer?(Et.copy(w.projectionMatrix),Bh(Et),Vh(Et),pe.setValue(C,"projectionMatrix",Et)):pe.setValue(C,"projectionMatrix",w.projectionMatrix),pe.setValue(C,"viewMatrix",w.matrixWorldInverse);const je=pe.map.cameraPosition;je!==void 0&&je.setValue(C,Ot.setFromMatrixPosition(w.matrixWorld)),et.logarithmicDepthBuffer&&pe.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pe.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),U!==w&&(U=w,Xe=!0,br=!0)}if(z.isSkinnedMesh){pe.setOptional(C,z,"bindMatrix"),pe.setOptional(C,z,"bindMatrixInverse");const je=z.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),pe.setValue(C,"boneTexture",je.boneTexture,A))}z.isBatchedMesh&&(pe.setOptional(C,z,"batchingTexture"),pe.setValue(C,"batchingTexture",z._matricesTexture,A),pe.setOptional(C,z,"batchingIdTexture"),pe.setValue(C,"batchingIdTexture",z._indirectTexture,A),pe.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&pe.setValue(C,"batchingColorTexture",z._colorsTexture,A));const wr=G.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&Vt.update(z,G,ti),(Xe||It.receiveShadow!==z.receiveShadow)&&(It.receiveShadow=z.receiveShadow,pe.setValue(C,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ti.envMap.value=Pt,Ti.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Ti.envMapIntensity.value=N.environmentIntensity),Xe&&(pe.setValue(C,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&$c(Ti,br),rt&&W.fog===!0&&dt.refreshFogUniforms(Ti,rt),dt.refreshMaterialUniforms(Ti,W,k,F,p.state.transmissionRenderTarget[w.id]),nr.upload(C,No(It),Ti,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(nr.upload(C,No(It),Ti,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pe.setValue(C,"center",z.center),pe.setValue(C,"modelViewMatrix",z.modelViewMatrix),pe.setValue(C,"normalMatrix",z.normalMatrix),pe.setValue(C,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const je=W.uniformsGroups;for(let Er=0,Zc=je.length;Er<Zc;Er++){const zo=je[Er];D.update(zo,ti),D.bind(zo,ti)}}return ti}function $c(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function jc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,N,G){_t.get(w.texture).__webglTexture=N,_t.get(w.depthTexture).__webglTexture=G;const W=_t.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const G=_t.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,G=0){T=w,L=N,E=G;let W=!0,z=null,rt=!1,xt=!1;if(w){const Pt=_t.get(w);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(C.FRAMEBUFFER,null),W=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Pt.__hasExternalTextures)A.rebindTextures(w,_t.get(w.texture).__webglTexture,_t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Lt=w.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&_t.has(Lt)&&(w.width!==Lt.image.width||w.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(xt=!0);const kt=_t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?z=kt[N][G]:z=kt[N],rt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?z=_t.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[G]:z=kt,x.copy(w.viewport),b.copy(w.scissor),I=w.scissorTest}else x.copy(ht).multiplyScalar(k).floor(),b.copy(mt).multiplyScalar(k).floor(),I=Ht;if(ut.bindFramebuffer(C.FRAMEBUFFER,z)&&W&&ut.drawBuffers(w,z),ut.viewport(x),ut.scissor(b),ut.setScissorTest(I),rt){const Pt=_t.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,G)}else if(xt){const Pt=_t.get(w.texture),Ft=N||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pt.__webglTexture,G||0,Ft)}R=-1},this.readRenderTargetPixels=function(w,N,G,W,z,rt,xt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){ut.bindFramebuffer(C.FRAMEBUFFER,At);try{const Pt=w.texture,Ft=Pt.format,kt=Pt.type;if(!et.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&G>=0&&G<=w.height-z&&C.readPixels(N,G,W,z,Xt.convert(Ft),Xt.convert(kt),rt)}finally{const Pt=T!==null?_t.get(T).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,W,z,rt,xt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){const Pt=w.texture,Ft=Pt.format,kt=Pt.type;if(!et.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-W&&G>=0&&G<=w.height-z){ut.bindFramebuffer(C.FRAMEBUFFER,At);const Lt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Lt),C.bufferData(C.PIXEL_PACK_BUFFER,rt.byteLength,C.STREAM_READ),C.readPixels(N,G,W,z,Xt.convert(Ft),Xt.convert(kt),0);const re=T!==null?_t.get(T).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,re);const le=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await kh(C,le,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Lt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,rt),C.deleteBuffer(Lt),C.deleteSync(le),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,G=0){w.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-G),z=Math.floor(w.image.width*W),rt=Math.floor(w.image.height*W),xt=N!==null?N.x:0,At=N!==null?N.y:0;A.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,xt,At,z,rt),ut.unbindTexture()},this.copyTextureToTexture=function(w,N,G=null,W=null,z=0){w.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],N=arguments[2],z=arguments[3]||0,G=null);let rt,xt,At,Pt,Ft,kt;G!==null?(rt=G.max.x-G.min.x,xt=G.max.y-G.min.y,At=G.min.x,Pt=G.min.y):(rt=w.image.width,xt=w.image.height,At=0,Pt=0),W!==null?(Ft=W.x,kt=W.y):(Ft=0,kt=0);const Lt=Xt.convert(N.format),re=Xt.convert(N.type);A.setTexture2D(N,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const le=C.getParameter(C.UNPACK_ROW_LENGTH),fe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),We=C.getParameter(C.UNPACK_SKIP_PIXELS),ie=C.getParameter(C.UNPACK_SKIP_ROWS),It=C.getParameter(C.UNPACK_SKIP_IMAGES),Ce=w.isCompressedTexture?w.mipmaps[z]:w.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Ce.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ce.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,At),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pt),w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,z,Ft,kt,rt,xt,Lt,re,Ce.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,z,Ft,kt,Ce.width,Ce.height,Lt,Ce.data):C.texSubImage2D(C.TEXTURE_2D,z,Ft,kt,rt,xt,Lt,re,Ce),C.pixelStorei(C.UNPACK_ROW_LENGTH,le),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,ie),C.pixelStorei(C.UNPACK_SKIP_IMAGES,It),z===0&&N.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(w,N,G=null,W=null,z=0){w.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,w=arguments[2],N=arguments[3],z=arguments[4]||0);let rt,xt,At,Pt,Ft,kt,Lt,re,le;const fe=w.isCompressedTexture?w.mipmaps[z]:w.image;G!==null?(rt=G.max.x-G.min.x,xt=G.max.y-G.min.y,At=G.max.z-G.min.z,Pt=G.min.x,Ft=G.min.y,kt=G.min.z):(rt=fe.width,xt=fe.height,At=fe.depth,Pt=0,Ft=0,kt=0),W!==null?(Lt=W.x,re=W.y,le=W.z):(Lt=0,re=0,le=0);const We=Xt.convert(N.format),ie=Xt.convert(N.type);let It;if(N.isData3DTexture)A.setTexture3D(N,0),It=C.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)A.setTexture2DArray(N,0),It=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const Ce=C.getParameter(C.UNPACK_ROW_LENGTH),ne=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ti=C.getParameter(C.UNPACK_SKIP_PIXELS),gn=C.getParameter(C.UNPACK_SKIP_ROWS),Xe=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,fe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ft),C.pixelStorei(C.UNPACK_SKIP_IMAGES,kt),w.isDataTexture||w.isData3DTexture?C.texSubImage3D(It,z,Lt,re,le,rt,xt,At,We,ie,fe.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(It,z,Lt,re,le,rt,xt,At,We,fe.data):C.texSubImage3D(It,z,Lt,re,le,rt,xt,At,We,ie,fe),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ce),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ne),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ti),C.pixelStorei(C.UNPACK_SKIP_ROWS,gn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xe),z===0&&N.generateMipmaps&&C.generateMipmap(It),ut.unbindTexture()},this.initRenderTarget=function(w){_t.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){L=0,E=0,T=null,ut.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===xo?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===mr?"display-p3":"srgb"}}class So{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new So(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dc extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qm extends Oe{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ge,h=Ge,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ns extends ye{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ln=new jt,Rl=new jt,Os=[],Pl=new fn,t0=new jt,Jn=new st,Qn=new pn;class Ne extends st{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,t0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ln),Pl.copy(t.boundingBox).applyMatrix4(Ln),this.boundingBox.union(Pl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ln),Qn.copy(t.boundingSphere).applyMatrix4(Ln),this.boundingSphere.union(Qn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Jn.geometry=this.geometry,Jn.material=this.material,Jn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qn.copy(this.boundingSphere),Qn.applyMatrix4(i),t.ray.intersectsSphere(Qn)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ln),Rl.multiplyMatrices(i,Ln),Jn.matrixWorld=Rl,Jn.raycast(t,Os);for(let a=0,o=Os.length;a<o;a++){const l=Os[a];l.instanceId=r,l.object=this,e.push(l)}Os.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qm(new Float32Array(n*this.count),n,this.count,po,di));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ic extends mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ur=new P,dr=new P,Ll=new jt,ts=new _o,Fs=new pn,na=new P,Dl=new P;class e0 extends he{constructor(t=new Ee,e=new Ic){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)ur.fromBufferAttribute(e,n-1),dr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ur.distanceTo(dr);t.setAttribute("lineDistance",new ue(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere),Fs.applyMatrix4(n),Fs.radius+=r,t.ray.intersectsSphere(Fs)===!1)return;Ll.copy(n).invert(),ts.copy(t.ray).applyMatrix4(Ll);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=c){const g=h.getX(v),M=h.getX(v+1),_=ks(this,t,ts,l,g,M);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(m-1),p=h.getX(f),g=ks(this,t,ts,l,v,p);g&&e.push(g)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=c){const g=ks(this,t,ts,l,v,v+1);g&&e.push(g)}if(this.isLineLoop){const v=ks(this,t,ts,l,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ks(s,t,e,i,n,r){const a=s.geometry.attributes.position;if(ur.fromBufferAttribute(a,n),dr.fromBufferAttribute(a,r),e.distanceSqToSegment(ur,dr,na,Dl)>i)return;na.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(na);if(!(l<t.near||l>t.far))return{distance:l,point:Dl.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}class Nc extends mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Il=new jt,to=new _o,Bs=new pn,Vs=new P;class Uc extends he{constructor(t=new Ee,e=new Nc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(n),Bs.radius+=r,t.ray.intersectsSphere(Bs)===!1)return;Il.copy(n).invert(),to.copy(t.ray).applyMatrix4(Il);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const p=c.getX(m);Vs.fromBufferAttribute(u,p),Nl(Vs,p,l,n,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Vs.fromBufferAttribute(u,m),Nl(Vs,m,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nl(s,t,e,i,n,r,a){const o=to.distanceSqToPoint(s);if(o<e){const l=new P;to.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class eo extends Oe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new at:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new P,n=[],r=[],a=[],o=new P,l=new jt;for(let f=0;f<=t;f++){const m=f/t;n[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Le(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Le(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class bo extends pi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class i0 extends bo{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wo(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const Hs=new P,sa=new wo,ra=new wo,aa=new wo;class n0 extends pi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Hs.subVectors(n[0],n[1]).add(n[0]),c=Hs);const u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Hs.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Hs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),sa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,p),ra.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,p),aa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(sa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ra.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),aa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(sa.calc(l),ra.calc(l),aa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ul(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function s0(s,t){const e=1-s;return e*e*t}function r0(s,t){return 2*(1-s)*s*t}function a0(s,t){return s*s*t}function ss(s,t,e,i){return s0(s,t)+r0(s,e)+a0(s,i)}function o0(s,t){const e=1-s;return e*e*e*t}function l0(s,t){const e=1-s;return 3*e*e*s*t}function c0(s,t){return 3*(1-s)*s*s*t}function h0(s,t){return s*s*s*t}function rs(s,t,e,i,n){return o0(s,t)+l0(s,e)+c0(s,i)+h0(s,n)}class zc extends pi{constructor(t=new at,e=new at,i=new at,n=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new at){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rs(t,n.x,r.x,a.x,o.x),rs(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class u0 extends pi{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rs(t,n.x,r.x,a.x,o.x),rs(t,n.y,r.y,a.y,o.y),rs(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Oc extends pi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class d0 extends pi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fc extends pi{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ss(t,n.x,r.x,a.x),ss(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class f0 extends pi{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ss(t,n.x,r.x,a.x),ss(t,n.y,r.y,a.y),ss(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kc extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Ul(o,l.x,c.x,h.x,u.x),Ul(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new at().fromArray(n))}return this}}var io=Object.freeze({__proto__:null,ArcCurve:i0,CatmullRomCurve3:n0,CubicBezierCurve:zc,CubicBezierCurve3:u0,EllipseCurve:bo,LineCurve:Oc,LineCurve3:d0,QuadraticBezierCurve:Fc,QuadraticBezierCurve3:f0,SplineCurve:kc});class p0 extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new io[n.type]().fromJSON(n))}return this}}class no extends p0{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Oc(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new Fc(this.currentPoint.clone(),new at(t,e),new at(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new zc(this.currentPoint.clone(),new at(t,e),new at(i,n),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new kc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new bo(t,e,i,n,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Eo extends Ee{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Le(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new at,f=new P,m=new P,v=new P;let p=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let M=0;M<=e;M++){const _=i+M*h*n,y=Math.sin(_),L=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*L,a.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),o.push(d.x,d.y);const T=l[3*E+0]*y,R=l[3*E+1],U=l[3*E+0]*L;c.push(T,R,U)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const y=_+M*t.length,L=y,E=y+t.length,T=y+t.length+1,R=y+1;r.push(L,E,R),r.push(T,R,E)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.points,t.segments,t.phiStart,t.phiLength)}}class vr extends Eo{constructor(t=1,e=1,i=4,n=8){const r=new no;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new vr(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ue extends Ee{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],p=i/2;let g=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function M(){const y=new P,L=new P;let E=0;const T=(e-t)/i;for(let R=0;R<=r;R++){const U=[],x=R/r,b=x*(e-t)+t;for(let I=0;I<=n;I++){const O=I/n,V=O*l+o,X=Math.sin(V),F=Math.cos(V);L.x=b*X,L.y=-x*i+p,L.z=b*F,u.push(L.x,L.y,L.z),y.set(X,T,F).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-x),U.push(m++)}v.push(U)}for(let R=0;R<n;R++)for(let U=0;U<r;U++){const x=v[U][R],b=v[U+1][R],I=v[U+1][R+1],O=v[U][R+1];t>0&&(h.push(x,b,O),E+=3),e>0&&(h.push(b,I,O),E+=3)}c.addGroup(g,E,0),g+=E}function _(y){const L=m,E=new at,T=new P;let R=0;const U=y===!0?t:e,x=y===!0?1:-1;for(let I=1;I<=n;I++)u.push(0,p*x,0),d.push(0,x,0),f.push(.5,.5),m++;const b=m;for(let I=0;I<=n;I++){const V=I/n*l+o,X=Math.cos(V),F=Math.sin(V);T.x=U*F,T.y=p*x,T.z=U*X,u.push(T.x,T.y,T.z),d.push(0,x,0),E.x=X*.5+.5,E.y=F*.5*x+.5,f.push(E.x,E.y),m++}for(let I=0;I<n;I++){const O=L+I,V=b+I;y===!0?h.push(V,V+1,O):h.push(V+1,V,O),R+=3}c.addGroup(g,R,y===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class In extends Ue{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new In(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xr extends Ee{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new P,y=new P,L=new P;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],y),f(e[E+2],L),l(_,y,L,M)}function l(M,_,y,L){const E=L+1,T=[];for(let R=0;R<=E;R++){T[R]=[];const U=M.clone().lerp(y,R/E),x=_.clone().lerp(y,R/E),b=E-R;for(let I=0;I<=b;I++)I===0&&R===E?T[R][I]=U:T[R][I]=U.clone().lerp(x,I/b)}for(let R=0;R<E;R++)for(let U=0;U<2*(E-R)-1;U++){const x=Math.floor(U/2);U%2===0?(d(T[R][x+1]),d(T[R+1][x]),d(T[R][x])):(d(T[R][x+1]),d(T[R+1][x+1]),d(T[R+1][x]))}}function c(M){const _=new P;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(M),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){const M=new P;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const y=p(M)/2/Math.PI+.5,L=g(M)/Math.PI+.5;a.push(y,1-L)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const _=a[M+0],y=a[M+2],L=a[M+4],E=Math.max(_,y,L),T=Math.min(_,y,L);E>.9&&T<.1&&(_<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),L<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){const y=M*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function m(){const M=new P,_=new P,y=new P,L=new P,E=new at,T=new at,R=new at;for(let U=0,x=0;U<r.length;U+=9,x+=6){M.set(r[U+0],r[U+1],r[U+2]),_.set(r[U+3],r[U+4],r[U+5]),y.set(r[U+6],r[U+7],r[U+8]),E.set(a[x+0],a[x+1]),T.set(a[x+2],a[x+3]),R.set(a[x+4],a[x+5]),L.copy(M).add(_).add(y).divideScalar(3);const b=p(L);v(E,x+0,M,b),v(T,x+2,_,b),v(R,x+4,y,b)}}function v(M,_,y,L){L<0&&M.x===1&&(a[_]=M.x-1),y.x===0&&y.z===0&&(a[_]=L/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.vertices,t.indices,t.radius,t.details)}}class Bc extends no{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new no().fromJSON(n))}return this}}const m0={triangulate:function(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let r=Vc(s,0,n,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=y0(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<n;m+=e)u=s[m],d=s[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return cs(r,a,e,o,l,f,0),a}};function Vc(s,t,e,i,n){let r,a;if(n===L0(s,t,e,i)>0)for(r=t;r<e;r+=i)a=zl(r,s[r],s[r+1],a);else for(r=e-i;r>=t;r-=i)a=zl(r,s[r],s[r+1],a);return a&&_r(a,a.next)&&(us(a),a=a.next),a}function hn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(_r(e,e.next)||de(e.prev,e,e.next)===0)){if(us(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function cs(s,t,e,i,n,r,a){if(!s)return;!a&&r&&E0(s,i,n,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?v0(s,i,n,r):g0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),us(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=x0(hn(s),t,e),cs(s,t,e,i,n,r,2)):a===2&&_0(s,t,e,i,n,r):cs(hn(s),t,e,i,n,r,1);break}}}function g0(s){const t=s.prev,e=s,i=s.next;if(de(t,e,i)>=0)return!1;const n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=n<r?n<a?n:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=n>r?n>a?n:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Nn(n,o,r,l,a,c,m.x,m.y)&&de(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function v0(s,t,e,i){const n=s.prev,r=s,a=s.next;if(de(n,r,a)>=0)return!1;const o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,g=so(f,m,t,e,i),M=so(v,p,t,e,i);let _=s.prevZ,y=s.nextZ;for(;_&&_.z>=g&&y&&y.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==n&&_!==a&&Nn(o,h,l,u,c,d,_.x,_.y)&&de(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==n&&y!==a&&Nn(o,h,l,u,c,d,y.x,y.y)&&de(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==n&&_!==a&&Nn(o,h,l,u,c,d,_.x,_.y)&&de(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==n&&y!==a&&Nn(o,h,l,u,c,d,y.x,y.y)&&de(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function x0(s,t,e){let i=s;do{const n=i.prev,r=i.next.next;!_r(n,r)&&Hc(n,i,i.next,r)&&hs(n,r)&&hs(r,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),us(i),us(i.next),i=s=r),i=i.next}while(i!==s);return hn(i)}function _0(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&C0(a,o)){let l=Gc(a,o);a=hn(a,a.next),l=hn(l,l.next),cs(a,t,e,i,n,r,0),cs(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function y0(s,t,e,i){const n=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Vc(s,o,l,i,!1),c===c.next&&(c.steiner=!0),n.push(A0(c));for(n.sort(M0),r=0;r<n.length;r++)e=S0(n[r],e);return e}function M0(s,t){return s.x-t.x}function S0(s,t){const e=b0(s,t);if(!e)return t;const i=Gc(e,s);return hn(i,i.next),hn(e,e.next)}function b0(s,t){let e=t,i=-1/0,n;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===r))return n}e=e.next}while(e!==t);if(!n)return null;const o=n,l=n.x,c=n.y;let h=1/0,u;e=n;do r>=e.x&&e.x>=l&&r!==e.x&&Nn(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),hs(e,s)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&w0(n,e)))&&(n=e,h=u)),e=e.next;while(e!==o);return n}function w0(s,t){return de(s.prev,s,t.prev)<0&&de(t.next,s,s.next)<0}function E0(s,t,e,i){let n=s;do n.z===0&&(n.z=so(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,T0(n)}function T0(s){let t,e,i,n,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;e=i}r.nextZ=null,c*=2}while(a>1);return s}function so(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function A0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Nn(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function C0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!R0(s,t)&&(hs(s,t)&&hs(t,s)&&P0(s,t)&&(de(s.prev,s,t.prev)||de(s,t.prev,t))||_r(s,t)&&de(s.prev,s,s.next)>0&&de(t.prev,t,t.next)>0)}function de(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function _r(s,t){return s.x===t.x&&s.y===t.y}function Hc(s,t,e,i){const n=Ws(de(s,t,e)),r=Ws(de(s,t,i)),a=Ws(de(e,i,s)),o=Ws(de(e,i,t));return!!(n!==r&&a!==o||n===0&&Gs(s,e,t)||r===0&&Gs(s,i,t)||a===0&&Gs(e,s,i)||o===0&&Gs(e,t,i))}function Gs(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ws(s){return s>0?1:s<0?-1:0}function R0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Hc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function hs(s,t){return de(s.prev,s,s.next)<0?de(s,t,s.next)>=0&&de(s,s.prev,t)>=0:de(s,t,s.prev)<0||de(s,s.next,t)<0}function P0(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Gc(s,t){const e=new ro(s.i,s.x,s.y),i=new ro(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zl(s,t,e,i){const n=new ro(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function us(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ro(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function L0(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}class as{static area(t){const e=t.length;let i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return as.area(t)<0}static triangulateShape(t,e){const i=[],n=[],r=[];Ol(t),Fl(i,t);let a=t.length;e.forEach(Ol);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Fl(i,e[l]);const o=m0.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ol(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Fl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class To extends Ee{constructor(t=new Bc([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ue(n,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:D0;let _,y=!1,L,E,T,R;g&&(_=g.getSpacedPoints(h),y=!0,d=!1,L=g.computeFrenetFrames(h,!1),E=new P,T=new P,R=new P),d||(p=0,f=0,m=0,v=0);const U=o.extractPoints(c);let x=U.shape;const b=U.holes;if(!as.isClockWise(x)){x=x.reverse();for(let j=0,C=b.length;j<C;j++){const ct=b[j];as.isClockWise(ct)&&(b[j]=ct.reverse())}}const O=as.triangulateShape(x,b),V=x;for(let j=0,C=b.length;j<C;j++){const ct=b[j];x=x.concat(ct)}function X(j,C,ct){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(C,ct)}const F=x.length,k=O.length;function H(j,C,ct){let ot,et,ut;const Dt=j.x-C.x,_t=j.y-C.y,A=ct.x-j.x,S=ct.y-j.y,B=Dt*Dt+_t*_t,K=Dt*S-_t*A;if(Math.abs(K)>Number.EPSILON){const Z=Math.sqrt(B),$=Math.sqrt(A*A+S*S),Rt=C.x-_t/Z,dt=C.y+Dt/Z,St=ct.x-S/$,Zt=ct.y+A/$,nt=((St-Rt)*S-(Zt-dt)*A)/(Dt*S-_t*A);ot=Rt+Dt*nt-j.x,et=dt+_t*nt-j.y;const bt=ot*ot+et*et;if(bt<=2)return new at(ot,et);ut=Math.sqrt(bt/2)}else{let Z=!1;Dt>Number.EPSILON?A>Number.EPSILON&&(Z=!0):Dt<-Number.EPSILON?A<-Number.EPSILON&&(Z=!0):Math.sign(_t)===Math.sign(S)&&(Z=!0),Z?(ot=-_t,et=Dt,ut=Math.sqrt(B)):(ot=Dt,et=_t,ut=Math.sqrt(B/2))}return new at(ot/ut,et/ut)}const lt=[];for(let j=0,C=V.length,ct=C-1,ot=j+1;j<C;j++,ct++,ot++)ct===C&&(ct=0),ot===C&&(ot=0),lt[j]=H(V[j],V[ct],V[ot]);const ht=[];let mt,Ht=lt.concat();for(let j=0,C=b.length;j<C;j++){const ct=b[j];mt=[];for(let ot=0,et=ct.length,ut=et-1,Dt=ot+1;ot<et;ot++,ut++,Dt++)ut===et&&(ut=0),Dt===et&&(Dt=0),mt[ot]=H(ct[ot],ct[ut],ct[Dt]);ht.push(mt),Ht=Ht.concat(mt)}for(let j=0;j<p;j++){const C=j/p,ct=f*Math.cos(C*Math.PI/2),ot=m*Math.sin(C*Math.PI/2)+v;for(let et=0,ut=V.length;et<ut;et++){const Dt=X(V[et],lt[et],ot);pt(Dt.x,Dt.y,-ct)}for(let et=0,ut=b.length;et<ut;et++){const Dt=b[et];mt=ht[et];for(let _t=0,A=Dt.length;_t<A;_t++){const S=X(Dt[_t],mt[_t],ot);pt(S.x,S.y,-ct)}}}const te=m+v;for(let j=0;j<F;j++){const C=d?X(x[j],Ht[j],te):x[j];y?(T.copy(L.normals[0]).multiplyScalar(C.x),E.copy(L.binormals[0]).multiplyScalar(C.y),R.copy(_[0]).add(T).add(E),pt(R.x,R.y,R.z)):pt(C.x,C.y,0)}for(let j=1;j<=h;j++)for(let C=0;C<F;C++){const ct=d?X(x[C],Ht[C],te):x[C];y?(T.copy(L.normals[j]).multiplyScalar(ct.x),E.copy(L.binormals[j]).multiplyScalar(ct.y),R.copy(_[j]).add(T).add(E),pt(R.x,R.y,R.z)):pt(ct.x,ct.y,u/h*j)}for(let j=p-1;j>=0;j--){const C=j/p,ct=f*Math.cos(C*Math.PI/2),ot=m*Math.sin(C*Math.PI/2)+v;for(let et=0,ut=V.length;et<ut;et++){const Dt=X(V[et],lt[et],ot);pt(Dt.x,Dt.y,u+ct)}for(let et=0,ut=b.length;et<ut;et++){const Dt=b[et];mt=ht[et];for(let _t=0,A=Dt.length;_t<A;_t++){const S=X(Dt[_t],mt[_t],ot);y?pt(S.x,S.y+_[h-1].y,_[h-1].x+ct):pt(S.x,S.y,u+ct)}}}Y(),it();function Y(){const j=n.length/3;if(d){let C=0,ct=F*C;for(let ot=0;ot<k;ot++){const et=O[ot];Ot(et[2]+ct,et[1]+ct,et[0]+ct)}C=h+p*2,ct=F*C;for(let ot=0;ot<k;ot++){const et=O[ot];Ot(et[0]+ct,et[1]+ct,et[2]+ct)}}else{for(let C=0;C<k;C++){const ct=O[C];Ot(ct[2],ct[1],ct[0])}for(let C=0;C<k;C++){const ct=O[C];Ot(ct[0]+F*h,ct[1]+F*h,ct[2]+F*h)}}i.addGroup(j,n.length/3-j,0)}function it(){const j=n.length/3;let C=0;Et(V,C),C+=V.length;for(let ct=0,ot=b.length;ct<ot;ct++){const et=b[ct];Et(et,C),C+=et.length}i.addGroup(j,n.length/3-j,1)}function Et(j,C){let ct=j.length;for(;--ct>=0;){const ot=ct;let et=ct-1;et<0&&(et=j.length-1);for(let ut=0,Dt=h+p*2;ut<Dt;ut++){const _t=F*ut,A=F*(ut+1),S=C+ot+_t,B=C+et+_t,K=C+et+A,Z=C+ot+A;Ut(S,B,K,Z)}}}function pt(j,C,ct){l.push(j),l.push(C),l.push(ct)}function Ot(j,C,ct){Wt(j),Wt(C),Wt(ct);const ot=n.length/3,et=M.generateTopUV(i,n,ot-3,ot-2,ot-1);Kt(et[0]),Kt(et[1]),Kt(et[2])}function Ut(j,C,ct,ot){Wt(j),Wt(C),Wt(ot),Wt(C),Wt(ct),Wt(ot);const et=n.length/3,ut=M.generateSideWallUV(i,n,et-6,et-3,et-2,et-1);Kt(ut[0]),Kt(ut[1]),Kt(ut[3]),Kt(ut[1]),Kt(ut[2]),Kt(ut[3])}function Wt(j){n.push(l[j*3+0]),n.push(l[j*3+1]),n.push(l[j*3+2])}function Kt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return I0(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new io[n.type]().fromJSON(n)),new To(i,t.options)}}const D0={generateTopUV:function(s,t,e,i,n){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],m=t[n*3+2],v=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(d,1-m),new at(v,1-g)]:[new at(o,1-l),new at(h,1-u),new at(f,1-m),new at(p,1-g)]}};function I0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ao extends xr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class yr extends xr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yr(t.radius,t.detail)}}class un extends Ee{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){const M=[],_=g/i;let y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const E=L/e;u.x=-t*Math.cos(n+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(n+E*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(E+y,1-_),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){const _=h[g][M+1],y=h[g][M],L=h[g+1][M],E=h[g+1][M+1];(g!==0||a>0)&&f.push(_,y,E),(g!==i-1||l<Math.PI)&&f.push(y,L,E)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mr extends Ee{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const v=m/n*r,p=f/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const v=(n+1)*f+m-1,p=(n+1)*(f-1)+m-1,g=(n+1)*(f-1)+m,M=(n+1)*f+m;a.push(v,p,M),a.push(p,g,M)}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nt extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fs extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class N0 extends fs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oa=new jt,kl=new P,Bl=new P;class Co{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(kl),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class U0 extends Co{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=cr*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Wc extends fs{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new U0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Vl=new jt,es=new P,la=new P;class z0 extends Co{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),es.setFromMatrixPosition(t.matrixWorld),i.position.copy(es),la.copy(i.position),la.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(la),i.updateMatrixWorld(),n.makeTranslation(-es.x,-es.y,-es.z),Vl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl)}}class O0 extends fs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new z0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class F0 extends Co{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hl extends fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new F0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class k0 extends fs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:co}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=co);const gt=(s,t,e)=>s<t?t:s>e?e:s,Pe=(s,t,e)=>s+(t-s)*e,Q=(s=0,t=1)=>s+Math.random()*(t-s),tn=(s,t)=>Math.floor(Q(s,t+1)),_e=s=>s[Math.floor(Math.random()*s.length)],zi=s=>Math.random()<s,ao=Math.PI*2;function dn(s){for(;s>Math.PI;)s-=ao;for(;s<-Math.PI;)s+=ao;return s}function B0(s,t,e){return s+dn(t-s)*gt(e,0,1)}function Ke(s,t,e,i){return Pe(s,t,1-Math.exp(-e*i))}function ca(s,t,e,i){return B0(s,t,1-Math.exp(-e*i))}function ge(s){const t=s<0,e=Math.abs(Math.round(s)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");return(t?"-$":"$")+e}function Gl(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const $t=13,Gt=84,Me=20,zt=Gt+Me,Se=$t*zt,tt=Se/2,ri=Se+260,si=ri/2,Wl={downtown:{name:"FINANCIAL DISTRICT",short:"DOWNTOWN"},commercial:{name:"MIDTOWN",short:"MIDTOWN"},residential:{name:"PALMER HEIGHTS",short:"PALMER HEIGHTS"},industrial:{name:"KESTREL YARDS",short:"KESTREL YARDS"},port:{name:"DOCKSIDE",short:"DOCKSIDE"},beach:{name:"CORAL STRAND",short:"CORAL STRAND"},park:{name:"VERDANT PARK",short:"VERDANT PARK"},outside:{name:"NOVARA BAY",short:"NOVARA BAY"}},Ii={downtown:["#5f7b8f","#6d8ba0","#4b6274","#7d94a4","#566f83","#8aa0ad","#3f5567","#71828c"],commercial:["#8a7c6b","#9c8f80","#6d6a64","#a3978a","#797f83","#8b8378","#5f6469"],residential:["#c6b294","#b39a7c","#a68e76","#d3c1a6","#9c8d7c","#baa88f","#e0d3bd","#8f8272"],industrial:["#77797a","#888a86","#656a6c","#92908a","#5c6163","#7c7f7a"],port:["#70767c","#626a70","#7b8085","#586066"],beach:["#d8ccba","#c6b7a3","#e3d9ca","#bdab97","#cfc2b0","#e8e0d3"]},V0={downtown:"#6c7075",commercial:"#6f716f",residential:"#46543d",industrial:"#4f5355",port:"#55595b",beach:"#c3b393",park:"#4a6340"},H0="#8d8f8c",G0=`
  attribute vec3 aDims;
  attribute vec3 aColor;
  attribute float aSeed;
  varying vec3 vLocal;
  varying vec3 vNrm;
  varying vec3 vWpos;
  varying vec3 vColor;
  varying vec3 vDims;
  varying float vSeed;
  void main() {
    vLocal = position * aDims;
    vColor = aColor;
    vDims = aDims;
    vSeed = aSeed;
    vNrm = normalize(mat3(instanceMatrix) * normal);
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWpos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,W0=`
  precision highp float;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uAmbient;
  uniform vec3 uSkyColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uNight;
  uniform float uWet;
  uniform float uTime;
  varying vec3 vLocal;
  varying vec3 vNrm;
  varying vec3 vWpos;
  varying vec3 vColor;
  varying vec3 vDims;
  varying float vSeed;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 n = normalize(vNrm);
    vec3 base = vColor;
    vec3 col;
    vec3 emissive = vec3(0.0);
    float roughness = 0.82;

    if (n.y > 0.55) {
      float g = hash21(floor(vWpos.xz * 0.35));
      base *= 0.55 + g * 0.28;
      col = base * (uAmbient * 1.05 + uSunColor * max(uSunDir.y, 0.0) * 0.7);
      // roof trim / vents
      float edge = smoothstep(0.42, 0.5, max(abs(vLocal.x) / max(vDims.x * 0.5, 0.001), abs(vLocal.z) / max(vDims.z * 0.5, 0.001)));
      col += base * edge * 0.18;
    } else {
      float isX = step(0.5, abs(n.x));
      float hcoord = mix(vLocal.x, vLocal.z, isX);
      float width = mix(vDims.x, vDims.z, isX);
      float u = hcoord + width * 0.5;
      float y = vLocal.y + vDims.y * 0.5;

      // per-face glass variation
      float faceSeed = hash21(floor(vec2(u * 0.5, vWpos.x + vWpos.z)));
      vec3 glass = mix(base, uSkyColor, 0.55) * 0.72;
      glass = mix(glass, vec3(0.05, 0.10, 0.14), 0.35);

      float cw = 3.1;
      float ch = 3.6;
      vec2 cell = floor(vec2(u / cw, y / ch));
      vec2 f = fract(vec2(u / cw, y / ch));
      float wx = smoothstep(0.11, 0.19, f.x) * (1.0 - smoothstep(0.81, 0.89, f.x));
      float wy = smoothstep(0.2, 0.28, f.y) * (1.0 - smoothstep(0.74, 0.82, f.y));
      float win = wx * wy;
      if (y < 3.4) win *= smoothstep(1.3, 2.4, y);
      if (y > vDims.y - 2.4) win = 0.0;

      float r = hash21(cell + vSeed * 31.7);
      float lit = step(0.52, r);
      float flick = 0.82 + 0.18 * sin(uTime * 1.7 + r * 47.0 + vSeed * 9.0);
      float warm = hash21(cell + 7.1 + vSeed);
      vec3 litCol = mix(vec3(1.0, 0.72, 0.40), vec3(0.72, 0.86, 1.0), step(0.7, warm));
      emissive += litCol * win * lit * uNight * (1.5 + warm * 0.9) * flick;

      base = mix(base, glass, win * 0.9);
      float diff = max(dot(n, uSunDir), 0.0);
      float ao = mix(0.55, 1.0, smoothstep(0.0, 14.0, y));
      col = base * (uAmbient * ao + uSunColor * diff * 0.9);

      // specular glints on glass
      vec3 viewDir = normalize(cameraPosition - vWpos);
      vec3 h = normalize(uSunDir + viewDir);
      float spec = pow(max(dot(n, h), 0.0), 48.0);
      col += uSunColor * spec * (0.12 + win * 1.1);
      // sky reflection on glass
      col += uSkyColor * win * 0.16;
      // wet streaks
      col *= 1.0 - uWet * 0.18 * smoothstep(0.3, 0.9, 1.0 - abs(n.y));
      roughness = mix(0.9, 0.12, win);
      col += uSunColor * pow(max(dot(n, normalize(vec3(-uSunDir.x, 0.28, -uSunDir.z))), 0.0), 6.0) * win * 0.05;
    }

    float depth = length(cameraPosition - vWpos);
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * depth * depth);
    col = mix(col, uFogColor, clamp(fog, 0.0, 0.94));
    gl_FragColor = vec4(col + emissive, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,X0=`
  uniform float uTime;
  varying vec3 vWpos;
  varying vec3 vNrm;
  void main() {
    vec3 p = position;
    float w1 = sin(p.x * 0.035 + uTime * 0.8) * 0.22;
    float w2 = sin(p.z * 0.052 - uTime * 0.65) * 0.18;
    float w3 = sin((p.x + p.z) * 0.09 + uTime * 1.25) * 0.08;
    p.y += w1 + w2 + w3;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWpos = wp.xyz;
    vNrm = normalize(mat3(modelMatrix) * vec3(
      -cos(p.x * 0.035 + uTime * 0.8) * 0.035 * 0.22 * 3.0,
      1.0,
      -cos(p.z * 0.052 - uTime * 0.65) * 0.052 * 0.18 * 3.0
    ));
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,q0=`
  precision highp float;
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uNight;
  varying vec3 vWpos;
  varying vec3 vNrm;

  void main() {
    vec3 n = normalize(vNrm);
    float ripple = sin(vWpos.x * 1.4 + uTime * 2.4) * 0.02 + sin(vWpos.z * 1.9 - uTime * 1.9) * 0.02;
    n = normalize(n + vec3(ripple, 0.0, ripple));
    vec3 view = normalize(cameraPosition - vWpos);
    float fres = pow(1.0 - max(dot(view, n), 0.0), 3.0);
    vec3 deep = mix(vec3(0.022, 0.075, 0.10), vec3(0.05, 0.16, 0.19), fres);
    deep = mix(deep, uSkyColor * 0.55, fres * 0.7);
    float spec = pow(max(dot(reflect(-uSunDir, n), view), 0.0), 240.0);
    vec3 col = deep + uSunColor * spec * 2.2;
    col += uSunColor * pow(max(dot(n, uSunDir), 0.0), 4.0) * 0.06;
    col *= (0.35 + (1.0 - uNight) * 0.75);
    float depth = length(cameraPosition - vWpos);
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * depth * depth);
    col = mix(col, uFogColor, clamp(fog, 0.0, 0.95));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class Y0{constructor(t,e={}){this.scene=t,this.maxAniso=e.maxAniso||8,this.rng=Gl(2034862),this.group=new Ae,this.group.name="city",t.add(this.group),this.colliders=[],this.cells=new Map,this.buildings=[],this.blocks=[],this.lampPositions=[],this.dockBoxes=[],this.waterMeshes=[],this.time=0,this.night=0,this.uniforms={uSunDir:{value:new P(.4,.75,.3).normalize()},uSunColor:{value:new wt(16773592)},uAmbient:{value:new wt(3820124)},uSkyColor:{value:new wt(9418452)},uFogColor:{value:new wt(10335172)},uFogDensity:{value:.0019},uNight:{value:0},uWet:{value:0},uTime:{value:0}},this._buildGround(),this._buildBuildings(),this._buildTrees(),this._buildStreetDetails(),this._buildContainers(),this._buildDocks(),this._buildBeach(),this._buildWater(),this._buildBackdrop(),this._buildMinimapCache()}_drawMap(t){const e=ri,i=t/e,n=h=>(h+e/2)*i,r=h=>h*i,a=document.createElement("canvas");a.width=t,a.height=t;const o=a.getContext("2d"),l=Gl(998877);o.fillStyle="#39412f",o.fillRect(0,0,t,t),o.fillStyle="#c9b994",o.fillRect(0,n(tt),t,t-n(tt)),o.fillStyle="#bfae89",o.fillRect(0,n(tt+78),t,t-n(tt+78)),o.fillStyle="#d3c4a1",o.fillRect(0,n(tt+6),t,r(64)),o.fillStyle="#4b4e50",o.fillRect(n(tt),0,t-n(tt),t),o.fillStyle="#3f4244";for(let h=0;h<40;h++){const u=n(-tt+l()*Se);o.fillRect(n(tt+4),u,r(116),r(2))}o.fillStyle="#3b3d3f",o.fillRect(n(-tt),n(-tt),r(Se),r(Se));for(const h of this.blocks){const u=h.x0,d=h.z0;o.fillStyle=H0,o.fillRect(n(u),n(d),r(Gt),r(Gt));const f=4;if(o.fillStyle=V0[h.district]||"#5e625c",o.fillRect(n(u+f),n(d+f),r(Gt-f*2),r(Gt-f*2)),h.district==="residential")for(let m=0;m<3;m++){const v=u+6+l()*(Gt-30),p=d+6+l()*(Gt-30);o.fillStyle="rgba(30,44,24,0.55)",o.fillRect(n(v),n(p),r(10+l()*10),r(8+l()*8))}else if(h.district==="park")o.fillStyle="#7a6b52",o.fillRect(n(u+4),n(d+Gt/2-2.5),r(Gt-8),r(5)),o.fillRect(n(u+Gt/2-2.5),n(d+4),r(5),r(Gt-8)),o.fillStyle="#83a065",o.beginPath(),o.arc(n(u+Gt*.7),n(d+Gt*.3),r(8),0,Math.PI*2),o.fill();else if(h.district==="beach")for(let m=0;m<4;m++)o.fillStyle="rgba(255,255,255,0.1)",o.fillRect(n(u+10+l()*50),n(d+10+l()*50),r(6),r(1));else if((h.district==="commercial"||h.district==="industrial"||h.district==="port")&&l()<.55){o.strokeStyle="rgba(230,230,220,0.28)",o.lineWidth=1;const m=u+8+l()*30,v=d+8+l()*30;for(let p=0;p<6;p++)o.beginPath(),o.moveTo(n(m+p*4),n(v)),o.lineTo(n(m+p*4),n(v+12)),o.stroke()}}const c=(h,u)=>{o.fillStyle="#313335",h?o.fillRect(n(u-Me/2),n(-tt),r(Me),r(Se)):o.fillRect(n(-tt),n(u-Me/2),r(Se),r(Me))};for(let h=0;h<=$t;h++)c(!0,-tt+h*zt),c(!1,-tt+h*zt);o.save(),o.beginPath(),o.rect(n(-tt),n(-tt),r(Se),r(Se)),o.clip();for(let h=0;h<520;h++){const u=n(-tt+l()*Se),d=n(-tt+l()*Se);o.fillStyle=`rgba(${20+l()*40},${20+l()*40},${20+l()*40},${.05+l()*.14})`,o.beginPath(),o.ellipse(u,d,r(2+l()*8),r(1+l()*5),l()*3.14,0,Math.PI*2),o.fill()}o.restore(),o.lineCap="butt";for(let h=0;h<=$t;h++){const u=-tt+h*zt;for(let d=0;d<$t;d++){const f=-tt+d*zt+Me,m=-tt+(d+1)*zt-Me;o.strokeStyle="rgba(232,214,140,0.85)",o.lineWidth=Math.max(1,r(.22)),o.setLineDash([r(3.6),r(4.4)]),o.beginPath(),o.moveTo(n(u),n(f)),o.lineTo(n(u),n(m)),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(220,224,226,0.42)",o.lineWidth=Math.max(1,r(.18)),o.beginPath(),o.moveTo(n(u-8.6),n(f)),o.lineTo(n(u-8.6),n(m)),o.moveTo(n(u+8.6),n(f)),o.lineTo(n(u+8.6),n(m)),o.stroke()}for(let d=0;d<$t;d++){const f=-tt+d*zt+Me,m=-tt+(d+1)*zt-Me;o.strokeStyle="rgba(232,214,140,0.85)",o.lineWidth=Math.max(1,r(.22)),o.setLineDash([r(3.6),r(4.4)]),o.beginPath(),o.moveTo(n(f),n(u)),o.lineTo(n(m),n(u)),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(220,224,226,0.42)",o.lineWidth=Math.max(1,r(.18)),o.beginPath(),o.moveTo(n(f),n(u-8.6)),o.lineTo(n(m),n(u-8.6)),o.moveTo(n(f),n(u+8.6)),o.lineTo(n(m),n(u+8.6)),o.stroke()}}o.setLineDash([]);for(let h=0;h<=$t;h++)for(let u=0;u<=$t;u++){const d=-tt+h*zt,f=-tt+u*zt;o.fillStyle="rgba(233,236,238,0.62)";for(let v=-4;v<=4;v++)o.fillRect(n(d+v*1.9),n(f-Me/2-3.4),r(.9),r(2.6)),o.fillRect(n(d+v*1.9),n(f+Me/2+.8),r(.9),r(2.6)),o.fillRect(n(d-Me/2-3.4),n(f+v*1.9),r(2.6),r(.9)),o.fillRect(n(d+Me/2+.8),n(f+v*1.9),r(2.6),r(.9));o.fillStyle="#a7a9a5";const m=Me/2+4;o.fillRect(n(d-m),n(f-m),r(2.2),r(2.2)),o.fillRect(n(d+m-2.2),n(f-m),r(2.2),r(2.2)),o.fillRect(n(d-m),n(f+m-2.2),r(2.2),r(2.2)),o.fillRect(n(d+m-2.2),n(f+m-2.2),r(2.2),r(2.2))}for(let h=0;h<120;h++){const u=l()<.5,d=Math.floor(l()*($t+1)),f=-tt+l()*Se,m=(l()-.5)*8,v=u?-tt+d*zt+m:f,p=u?f:-tt+d*zt+m;o.fillStyle="rgba(18,18,18,0.55)",o.beginPath(),o.arc(n(v),n(p),r(.7),0,6.28),o.fill()}return a}_buildGround(){for(let a=0;a<$t;a++)for(let o=0;o<$t;o++)this.blocks.push({i:a,j:o,x0:-tt+a*zt+Me/2,z0:-tt+o*zt+Me/2,district:K0(a,o)});const t=this._drawMap(4096);this.mapCanvas=t;const e=new eo(t);e.colorSpace=Je,e.anisotropy=this.maxAniso,e.needsUpdate=!0,this.mapTexture=e;const i=new rn(ri,ri);i.rotateX(-Math.PI/2);const n=new Nt({map:e,roughness:.94,metalness:.04,color:16777215}),r=new st(i,n);r.position.y=0,r.receiveShadow=!0,r.name="ground",this.group.add(r),this.ground=r}_buildBuildings(){const t=[],e=[],i=[],n=this.rng,r=(m,v,p,g,M,_,y,L=!1)=>{if(t.push({x:m,z:v,w:p,d:g,h:M,color:_,district:y,roof:L}),this.addCollider(m,v,p,g,M),L)e.push({x:m,z:v,w:p*1.42,d:g*1.42,h:Math.min(3.2,p*.28),y:M,color:_});else if(M>12){const E=1+Math.floor(n()*3);for(let T=0;T<E;T++){const R=2+n()*3.5,U=2+n()*3.5;i.push({x:m+(n()-.5)*(p-R-2),z:v+(n()-.5)*(g-U-2),w:R,d:U,h:1+n()*1.6,y:M})}}};for(const m of this.blocks){const v=m.district;if(v==="park")continue;const p=m.x0+Gt/2,g=m.z0+Gt/2,M=m.x0+5,_=m.x0+Gt-5,y=m.z0+5,L=m.z0+Gt-5,E=_-M,T=L-y;if(v==="downtown"){const R=Math.hypot(p,g),U=1-gt(R/(tt*.95),0,1),x=42+U*105+n()*30,b=42+n()*20,I=42+n()*20;if(r(p+(n()-.5)*6,g+(n()-.5)*6,b,I,x,_e(Ii.downtown),v),n()<.62){const O=20+n()*14,V=20+n()*14,X=n()<.5?-1:1,F=22+U*40+n()*18;r(p+X*(E/2-O/2-1),g-(T/2-V/2-1),O,V,F,_e(Ii.downtown),v)}}else if(v==="commercial")for(let R=0;R<2;R++)for(let U=0;U<2;U++){if(n()<.14)continue;const x=E/2-2,b=T/2-2,I=x*(.62+n()*.32),O=b*(.62+n()*.32),V=9+n()*26+(n()<.2?20:0),X=M+x*R+x/2+(n()-.5)*(x-I),F=y+b*U+b/2+(n()-.5)*(b-O);r(X,F,I,O,V,_e(Ii.commercial),v)}else if(v==="residential"){const U=E/3,x=T/3;for(let b=0;b<3;b++)for(let I=0;I<3;I++){if(n()<.22)continue;const O=U*(.55+n()*.24),V=x*(.55+n()*.24),X=5.2+n()*4.4,F=M+U*b+U/2+(n()-.5)*(U-O-3),k=y+x*I+x/2+(n()-.5)*(x-V-3);r(F,k,O,V,X,_e(Ii.residential),v,!0)}}else if(v==="industrial"){const R=56+n()*8,U=44+n()*10,x=9+n()*6;r(p-4,g-4,R,U,x,_e(Ii.industrial),v),n()<.7&&r(p+20,g+22,12,10,15+n()*8,"#7c7e7d",v)}else if(v==="port")n()<.55&&r(p,g,52+n()*10,34+n()*8,8+n()*5,_e(Ii.port),v),m.containerYard=n()<.8;else if(v==="beach")if(m.j===10){const R=40+n()*16,U=34+n()*12,x=22+n()*38;r(p+(n()-.5)*10,g-8,R,U,x,_e(Ii.beach),v)}else for(let R=0;R<2;R++){const U=18+n()*12,x=16+n()*10;r(M+14+n()*(E-30),y+14+n()*(T-30),U,x,5+n()*8,_e(Ii.beach),v)}}this.buildings=t;const a=new Ct(1,1,1),o=new Float32Array(t.length*3),l=new Float32Array(t.length*3),c=new Float32Array(t.length),h=new wt,u=new $e({uniforms:this.uniforms,vertexShader:G0,fragmentShader:W0});this.buildingMat=u;const d=new Ne(a,u,t.length);d.frustumCulled=!1;const f=new jt;if(t.forEach((m,v)=>{f.makeTranslation(m.x,m.h/2,m.z),d.setMatrixAt(v,f),o[v*3]=m.w,o[v*3+1]=m.h,o[v*3+2]=m.d,h.set(m.color),l[v*3]=h.r,l[v*3+1]=h.g,l[v*3+2]=h.b,c[v]=this.rng()*10}),a.setAttribute("aDims",new ns(o,3)),a.setAttribute("aColor",new ns(l,3)),a.setAttribute("aSeed",new ns(c,1)),this.group.add(d),this.buildingMesh=d,e.length){const m=new In(.5,1,4,1);m.rotateY(Math.PI/4);const v=new Nt({color:5917250,roughness:.92,metalness:0}),p=new Ne(m,v,e.length);p.frustumCulled=!1,p.castShadow=!0;const g=new wi,M=new P,_=new P;e.forEach((y,L)=>{_.set(y.x,y.y+y.h/2,y.z),M.set(y.w,y.h,y.d),f.compose(_,g,M),p.setMatrixAt(L,f)}),this.group.add(p)}if(i.length){const m=new Ct(1,1,1),v=new Nt({color:9278101,roughness:.8,metalness:.25}),p=new Ne(m,v,i.length);p.frustumCulled=!1,i.forEach((g,M)=>{f.makeScale(g.w,g.h,g.d),f.setPosition(g.x,g.y+g.h/2,g.z),p.setMatrixAt(M,f)}),this.group.add(p)}}_buildTrees(){const t=[],e=this.rng;for(const m of this.blocks)if(m.district==="park")for(let v=0;v<16;v++)t.push({x:m.x0+8+e()*(Gt-16),z:m.z0+8+e()*(Gt-16),s:.8+e()*.9,park:!0});else if(m.district==="residential")for(let v=0;v<4;v++)t.push({x:m.x0+8+e()*(Gt-16),z:m.z0+8+e()*(Gt-16),s:.75+e()*.7});else m.district==="beach"?t.push({x:m.x0+6+e()*(Gt-12),z:m.z0+Gt-9,s:1.1+e()*.5,palm:!0}):m.district==="commercial"&&e()<.35&&t.push({x:m.x0+7,z:m.z0+7,s:.7+e()*.5});for(let m=0;m<220;m++){const v=Math.floor(e()*4);let p,g;v===0?(p=-si+e()*80,g=-si+e()*ri):v===1?(p=-si+e()*ri,g=-si+e()*80):v===2?(p=si-e()*60,g=-si+e()*ri):(p=-si+e()*ri,g=si-e()*60),t.push({x:p,z:g,s:.9+e()*1.1,wild:!0})}for(let m=0;m<46;m++)t.push({x:-tt+e()*Se,z:tt+12+e()*90,s:1.2+e()*.7,palm:!0});this.trees=t;const i=new Ue(.22,.34,1,6),n=new Nt({color:5915699,roughness:.95}),r=new Ne(i,n,t.length);r.frustumCulled=!1;const a=new Ao(1,1),o=new Nt({color:16777215,roughness:.86,flatShading:!0}),l=new Ne(a,o,t.length);l.frustumCulled=!1;const c=new jt,h=new wi,u=new P,d=new P,f=new wt;t.forEach((m,v)=>{const p=(m.palm?6.5:3.6)*m.s;d.set(m.x,p/2,m.z),u.set(m.s*(m.palm?.7:1),p,m.s*(m.palm?.7:1)),c.compose(d,h,u),r.setMatrixAt(v,c);const g=m.palm?1.9:2.3;d.set(m.x,p+g*.35,m.z),u.set(m.s*g*(m.palm?.95:1),m.s*g*(m.palm?.55:1),m.s*g*(m.palm?.95:1)),c.compose(d,h,u),l.setMatrixAt(v,c),f.setHSL(m.palm?.24:.28+Math.random()*.05,m.palm?.45:.35+Math.random()*.15,m.palm?.34:.22+Math.random()*.1),l.setColorAt(v,f)}),r.castShadow=!0,l.castShadow=!0,this.group.add(r,l)}_buildStreetDetails(){const t=this.rng,e=[];for(let k=0;k<=$t;k++)for(let H=0;H<=$t;H++){const lt=-tt+k*zt,ht=-tt+H*zt,Ht=[[-1,-1],[1,-1],[-1,1],[1,1]][(k+H)%4];e.push({x:lt+Ht[0]*13.5,z:ht+Ht[1]*13.5})}for(let k=0;k<26;k++)e.push({x:-tt+k*(Se/25),z:tt+26});for(let k=0;k<16;k++)e.push({x:tt+20,z:-tt+k*(Se/15)});this.lampPositions=e;const i=new Ue(.09,.14,6.4,6),n=new Nt({color:3093560,roughness:.6,metalness:.7}),r=new Ne(i,n,e.length);r.frustumCulled=!1;const a=new Ct(.55,.16,1.1),o=new Nt({color:3093560,emissive:16764815,emissiveIntensity:0,roughness:.4});this.lampMat=o;const l=new Ne(a,o,e.length);l.frustumCulled=!1;const c=new jt,h=new wi,u=new P(1,1,1),d=new P;e.forEach((k,H)=>{d.set(k.x,3.2,k.z),c.compose(d,h,u),r.setMatrixAt(H,c),d.set(k.x+.7,6.35,k.z),c.compose(d,h,u),l.setMatrixAt(H,c)}),this.group.add(r,l);const f=document.createElement("canvas");f.width=f.height=128;const m=f.getContext("2d"),v=m.createRadialGradient(64,64,2,64,64,64);v.addColorStop(0,"rgba(255,205,140,0.9)"),v.addColorStop(.35,"rgba(255,190,120,0.35)"),v.addColorStop(1,"rgba(255,170,90,0)"),m.fillStyle=v,m.fillRect(0,0,128,128);const p=new eo(f),g=new rn(16,16);g.rotateX(-Math.PI/2);const M=new cn({map:p,transparent:!0,opacity:0,depthWrite:!1,blending:an,color:16766624}),_=new Ne(g,M,e.length);_.frustumCulled=!1,_.renderOrder=3,e.forEach((k,H)=>{d.set(k.x,.08,k.z),c.compose(d,h,u),_.setMatrixAt(H,c)}),this.group.add(_),this.poolMat=M;const y=[],L=[],E=[];for(const k of this.blocks)if(t()<.4&&y.push({x:k.x0+2.2,z:k.z0+2.2}),t()<.55&&L.push({x:k.x0+Gt-2.4,z:k.z0+2.4}),k.district==="park"||k.district==="beach")for(let H=0;H<3;H++)E.push({x:k.x0+10+t()*(Gt-20),z:k.z0+10+t()*(Gt-20),r:t()*3.14});const T=new Ue(.22,.26,.7,8),R=new Nt({color:11811375,roughness:.7,metalness:.4}),U=new Ne(T,R,y.length);U.frustumCulled=!1,y.forEach((k,H)=>{c.makeTranslation(k.x,.35,k.z),U.setMatrixAt(H,c)}),this.group.add(U);const x=new Ue(.32,.28,.9,8),b=new Nt({color:4016708,roughness:.85}),I=new Ne(x,b,L.length);I.frustumCulled=!1,L.forEach((k,H)=>{c.makeTranslation(k.x,.45,k.z),I.setMatrixAt(H,c)}),this.group.add(I);const O=new Ct(1.9,.12,.55),V=new Nt({color:8018490,roughness:.9}),X=new Ne(O,V,E.length);X.frustumCulled=!1;const F=new wi;E.forEach((k,H)=>{F.setFromAxisAngle(new P(0,1,0),k.r),d.set(k.x,.45,k.z),c.compose(d,F,u),X.setMatrixAt(H,c)}),this.group.add(X)}_buildContainers(){const t=this.rng,e=[];for(const l of this.blocks){if(!l.containerYard||t()<.35)continue;const c=3,h=4;for(let u=0;u<c;u++)for(let d=0;d<h;d++){if(t()<.2)continue;const f=l.x0+16+u*18+t()*2,m=l.z0+10+d*16+t()*2,v=1+Math.floor(t()*3);e.push({x:f,z:m,stack:v,color:_e(["#a63e32","#2f5f8a","#3f6b45","#b47a2e","#6b6f74","#7d3f5a","#3a7a7a"])}),this.addCollider(f,m,12.2,2.8,v*2.65)}}for(let l=0;l<26;l++){const c=tt+24+l%5*16+t()*2,h=-tt+40+Math.floor(l/5)*14,u=1+Math.floor(t()*3);e.push({x:c,z:h,stack:u,color:_e(["#a63e32","#2f5f8a","#3f6b45","#b47a2e","#6b6f74"])}),this.addCollider(c,h,12.2,2.8,u*2.65)}this.containers=e;const i=new Ct(12,2.6,2.6),n=new Nt({color:16777215,roughness:.72,metalness:.3}),r=new Ne(i,n,e.length),a=new jt,o=new wt;e.forEach((l,c)=>{a.makeTranslation(l.x,l.stack*2.62,l.z),r.setMatrixAt(c,a),o.set(l.color),r.setColorAt(c,o)}),r.frustumCulled=!1,r.castShadow=!0,this.group.add(r)}_buildDocks(){this.rng;const t=new Nt({color:6514795,roughness:.9}),e=new st(new Ct(120,.5,900),t);e.position.set(tt+58,.25,0),e.receiveShadow=!0,this.group.add(e),this.addCollider(tt+118,0,6,900,1);const i=new Ue(.4,.45,1,8),n=new Nt({color:2895922,roughness:.7,metalness:.6}),r=new Ne(i,n,30);r.frustumCulled=!1;const a=new jt;for(let l=0;l<30;l++)a.makeTranslation(tt+112,.5,-tt+24+l*44),r.setMatrixAt(l,a);this.group.add(r);const o=new Nt({color:12886831,roughness:.6,metalness:.5});for(let l=0;l<3;l++){const c=new Ae,h=new Ct(1.6,40,1.6),u=[[-5,-5],[5,-5],[-5,5],[5,5]];for(const[p,g]of u){const M=new st(h,o);M.position.set(p,20,g),M.castShadow=!0,c.add(M)}const d=new st(new Ct(70,2,2.4),o);d.position.set(6,41,0),d.castShadow=!0,c.add(d);const f=new st(new Ct(6,6,5),new Nt({color:2897986,roughness:.5,metalness:.6}));f.position.set(-2,36,0),c.add(f);const m=new st(new Ct(.14,22,.14),new Nt({color:2236962}));m.position.set(28,29,0),c.add(m);const v=new st(new Ct(3,1.2,3),new Nt({color:14502700,metalness:.5,roughness:.5}));v.position.set(28,17,0),c.add(v),c.position.set(tt+74,0,-tt+200+l*260),this.group.add(c),this.addCollider(tt+74,-tt+200+l*260,12,12,40)}for(let l=0;l<6;l++){const c=new st(new Ue(.14,.18,12,6),new Nt({color:3356731,metalness:.6,roughness:.5}));c.position.set(tt+106,6,-tt+60+l*180);const h=new st(new Ct(1.2,.4,3.2),new Nt({color:2764337,emissive:16767392,emissiveIntensity:1.4}));h.position.set(tt+104,12,-tt+60+l*180),this.group.add(c,h)}}_buildBeach(){const t=this.rng,e=new Nt({color:9137486,roughness:.9}),i=new st(new Ct(Se+160,.22,7),e);i.position.set(0,.11,tt+16),i.receiveShadow=!0,this.group.add(i);const n=new Ue(.08,.08,1.1,5),r=new Nt({color:7296834,roughness:.8}),a=new Ne(n,r,90);a.frustumCulled=!1;const o=new jt;for(let _=0;_<90;_++)o.makeTranslation(-tt-70+_*(Se+140)/89,.65,tt+19.4),a.setMatrixAt(_,o);this.group.add(a);const l=[];for(let _=0;_<34;_++)l.push({x:-tt+30+t()*(Se-60),z:tt+34+t()*56});const c=new Ue(.06,.06,2.8,5),h=new Nt({color:14209992,roughness:.6}),u=new Ne(c,h,l.length);u.frustumCulled=!1;const d=new In(2.1,1,8),f=new Nt({color:16777215,roughness:.8,side:Qe}),m=new Ne(d,f,l.length);m.frustumCulled=!1;const v=new wt;l.forEach((_,y)=>{o.makeTranslation(_.x,1.4,_.z),u.setMatrixAt(y,o),o.makeTranslation(_.x,3,_.z),m.setMatrixAt(y,o),v.setHSL(t(),.6,.6),m.setColorAt(y,v)}),this.group.add(u,m);const p=new Nt({color:7035717,roughness:.95}),g=new st(new Ct(14,.5,160),p);g.position.set(150,.4,tt+130),this.group.add(g);const M=new Nt({color:14273456,roughness:.85});for(let _=0;_<3;_++){const y=new Ae,L=new st(new Ct(5,3.2,5),M);L.position.y=1.6,y.add(L);const E=new st(new In(4.4,1.6,4),new Nt({color:11686718,roughness:.8}));E.position.y=4,E.rotation.y=Math.PI/4,y.add(E),y.position.set(-tt+180+_*380,0,tt+60),this.group.add(y)}}_buildWater(){const t=(i,n,r,a)=>{const o=new rn(i,n,48,48);o.rotateX(-Math.PI/2);const l=new $e({uniforms:this.uniforms,vertexShader:X0,fragmentShader:q0}),c=new st(o,l);c.position.set(r,.02,a),c.frustumCulled=!1,this.group.add(c),this.waterMeshes.push(c)},e=tt+124;t(7e3,4e3,0,e+2e3),t(4e3,7e3,e+2e3,0)}_buildBackdrop(){const t=this.rng,e=new Nt({color:6056810,roughness:1,flatShading:!0}),i=new Nt({color:4938846,roughness:1,flatShading:!0});for(let n=0;n<22;n++){const r=n/22*Math.PI*2+t()*.1,a=2200+t()*900,o=200+t()*380,l=new st(new In(400+t()*400,o,5),t()<.5?e:i);l.position.set(Math.cos(r)*a,o/2-20,Math.sin(r)*a),l.rotation.y=t()*3,this.group.add(l)}}_buildMinimapCache(){const t=e=>{const i=document.createElement("canvas");return i.width=i.height=e,i.getContext("2d").drawImage(this.mapCanvas,0,0,e,e),i};this.miniMapCanvas=t(768),this.bigMapCanvas=t(1600)}addCollider(t,e,i,n,r=10){const a={x:t,z:e,w:i,d:n,h:r,minX:t-i/2,maxX:t+i/2,minZ:e-n/2,maxZ:e+n/2};this.colliders.push(a);const o=32,l=Math.floor(a.minX/o),c=Math.floor(a.maxX/o),h=Math.floor(a.minZ/o),u=Math.floor(a.maxZ/o);for(let d=l;d<=c;d++)for(let f=h;f<=u;f++){const m=d+","+f;let v=this.cells.get(m);v||(v=[],this.cells.set(m,v)),v.push(a)}return a}nearbyBoxes(t,e,i,n=[]){n.length=0;const r=32,a=Math.floor((t-i)/r),o=Math.floor((t+i)/r),l=Math.floor((e-i)/r),c=Math.floor((e+i)/r);for(let h=a;h<=o;h++)for(let u=l;u<=c;u++){const d=this.cells.get(h+","+u);if(d)for(const f of d)n.includes(f)||n.push(f)}return n}resolveCircle(t,e){let i=!1,n=0,r=0,a=null;const o=this.nearbyBoxes(t.x,t.z,e+2,this._tmpBoxes||(this._tmpBoxes=[]));for(let l=0;l<2;l++)for(const c of o){const h=gt(t.x,c.minX,c.maxX),u=gt(t.z,c.minZ,c.maxZ);let d=t.x-h,f=t.z-u;const m=d*d+f*f;if(!(m>=e*e))if(i=!0,a=c,m<1e-6){const v=t.x-c.minX,p=c.maxX-t.x,g=t.z-c.minZ,M=c.maxZ-t.z,_=Math.min(v,p,g,M);_===v?t.x=c.minX-e:_===p?t.x=c.maxX+e:_===g?t.z=c.minZ-e:t.z=c.maxZ+e,n=_===v?-1:_===p?1:0,r=_===g?-1:_===M?1:0}else{const v=Math.sqrt(m),p=e-v;n=d/v,r=f/v,t.x+=n*p,t.z+=r*p}}return{hit:i,nx:n,nz:r,box:a}}blocked(t,e,i=.4){const n=this.nearbyBoxes(t,e,i+.2,this._tmpBoxes2||(this._tmpBoxes2=[]));for(const r of n){const a=gt(t,r.minX,r.maxX),o=gt(e,r.minZ,r.maxZ),l=t-a,c=e-o;if(l*l+c*c<i*i)return!0}return!1}lineBlocked(t,e,i,n){const r=i-t,a=n-e,o=Math.hypot(r,a),l=Math.min(90,Math.max(2,Math.ceil(o/2.5)));for(let c=1;c<l;c++){const h=c/l,u=t+r*h,d=e+a*h;if(this.isSolidPoint(u,d))return!0}return!1}isSolidPoint(t,e){const i=this.nearbyBoxes(t,e,.1,this._tmpBoxes3||(this._tmpBoxes3=[]));for(const n of i)if(t>n.minX&&t<n.maxX&&e>n.minZ&&e<n.maxZ)return!0;return!1}raycast(t,e){let i=null;const n=this.nearbyBoxes(t,e,.1,this._tmpBoxes4||(this._tmpBoxes4=[]));for(const r of n)t>r.minX&&t<r.maxX&&e>r.minZ&&e<r.maxZ&&(!i||r.h>i.h)&&(i=r);return i}districtAt(t,e){if(e>tt+6)return"beach";if(t>tt+6)return"port";if(Math.abs(t)>tt||Math.abs(e)>tt)return"outside";const i=gt(Math.floor((t+tt)/zt),0,$t-1),n=gt(Math.floor((e+tt)/zt),0,$t-1),r=this.blocks[i*$t+n];return r?r.district:"outside"}districtName(t,e){const i=this.districtAt(t,e);return(Wl[i]||Wl.outside).name}isOnRoad(t,e,i=0){const n=((t+tt)%zt+zt)%zt,r=((e+tt)%zt+zt)%zt,a=Math.min(n,zt-n)<Me/2+i,o=Math.min(r,zt-r)<Me/2+i;return a||o}randomRoadPoint(t=0,e=0,i=0,n=120){for(let a=0;a<40;a++){const o=Math.random()<.5,l=-tt+Math.floor(Math.random()*($t+1))*zt,c=-tt+Math.random()*Se,h=o?l:c,u=o?c:l;if(Math.hypot(h-t,u-e)<i||n&&Math.hypot(h-t,u-e)>n)continue;const d=Math.random()<.5?-4.5:4.5;return{x:o?h+d:h,z:o?u:u+d,vertical:o,line:l}}const r=-tt+Math.floor($t/2)*zt;return{x:r,z:0,vertical:!0,line:r}}sidewalkPoint(t=0,e=0){for(let i=0;i<30;i++){const n=_e(this.blocks);if(n.district==="park"&&Math.random()<.5)continue;const r=Math.floor(Math.random()*4);let a,o;if(r===0?(a=n.x0+Math.random()*Gt,o=n.z0+1.6):r===1?(a=n.x0+Math.random()*Gt,o=n.z0+Gt-1.6):r===2?(a=n.x0+1.6,o=n.z0+Math.random()*Gt):(a=n.x0+Gt-1.6,o=n.z0+Math.random()*Gt),!(Math.hypot(a-t,o-e)<40))return{x:a,z:o,block:n}}return{x:0,z:0,block:this.blocks[0]}}get bounds(){return{min:-tt-112,max:tt+112}}setVehicleEnv(t,e){this.night=t,this.lampMat.emissiveIntensity=.15+t*3.4,this.poolMat.opacity=Math.max(0,t)*.42}update(t,e){this.time=e,this.uniforms.uTime.value=e}}function K0(s,t){return t>=10?"beach":s>=10?"port":s>=4&&s<=6&&t>=2&&t<=3?"park":s>=4&&s<=9&&t>=4&&t<=9?"downtown":s<=3?"residential":t<=1?"industrial":"commercial"}const $0=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_Position.z = gl_Position.w;
  }
`,j0=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uGround;
  uniform float uNight;
  uniform float uClouds;
  uniform float uTime;
  uniform float uLightning;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                   mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                   mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, -1.0, 1.0);
    vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.52));
    col = mix(uGround, col, smoothstep(-0.12, 0.02, h));

    float sd = max(dot(d, uSunDir), 0.0);
    col += uSunColor * pow(sd, 1200.0) * 9.0;
    col += uSunColor * pow(sd, 10.0) * 0.22;

    // stars
    vec3 sp = floor(d * 260.0);
    float star = step(0.9976, hash(sp));
    float tw = 0.55 + 0.45 * sin(uTime * 1.7 + hash(sp + 3.0) * 40.0);
    col += vec3(0.85, 0.92, 1.0) * star * uNight * tw * smoothstep(0.02, 0.22, d.y) * 1.6;

    // moon
    vec3 moonDir = normalize(vec3(-uSunDir.x, abs(uSunDir.y) * 0.8 + 0.18, -uSunDir.z));
    float md = max(dot(d, moonDir), 0.0);
    col += vec3(0.75, 0.85, 1.0) * pow(md, 2400.0) * uNight * 2.4;
    col += vec3(0.4, 0.55, 0.8) * pow(md, 20.0) * uNight * 0.12;

    // clouds
    if (d.y > 0.0 && uClouds > 0.002) {
      vec2 cp = d.xz / (d.y + 0.28);
      vec3 np = vec3(cp * 1.3 + vec2(uTime * 0.006, uTime * 0.0035), uTime * 0.004);
      float cl = fbm(np);
      cl = smoothstep(0.52 - uClouds * 0.12, 0.82, cl);
      float detail = smoothstep(0.4, 0.9, fbm(np * 2.7 + 10.0));
      cl *= mix(0.65, 1.0, detail);
      vec3 cloudCol = mix(vec3(0.42, 0.46, 0.54), vec3(1.05, 1.02, 0.98), clamp(0.35 + uClouds * 0.6, 0.0, 1.0));
      cloudCol = mix(cloudCol, uHorizon * 0.9, 0.25);
      cloudCol *= (0.28 + (1.0 - uNight) * 0.9) + uLightning * 3.0;
      cloudCol += uSunColor * pow(max(dot(d, uSunDir), 0.0), 4.0) * 0.25;
      col = mix(col, cloudCol, clamp(cl * uClouds * 1.25, 0.0, 0.96));
    }

    col += vec3(0.55, 0.62, 0.78) * uLightning * 0.45;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,ci={clear:{label:"CLEAR",clouds:.14,fog:.00105,rain:0,wind:.15,weight:3},overcast:{label:"OVERCAST",clouds:.62,fog:.0015,rain:0,wind:.3,weight:2},rain:{label:"RAIN",clouds:.8,fog:.0026,rain:.7,wind:.5,weight:2},storm:{label:"THUNDERSTORM",clouds:1,fog:.0032,rain:1,wind:.9,weight:1},fog:{label:"FOG",clouds:.45,fog:.0058,rain:0,wind:.1,weight:1}};class Z0{constructor(t,e){this.scene=t,this.city=e,this.hour=17.2,this.dayLength=720,this.night=0,this.wetness=0,this.flash=0,this.lightningTimer=0,this.weather="clear",this.weatherIntensity=0,this.weatherTimer=55,this.rainIntensity=0,this.timeAlive=0,this.zenith=new wt(2839165),this.horizon=new wt(10469332),this.sunDir=new P(.6,.4,.3).normalize(),this.lightDir=new P(.6,.8,.3).normalize(),this.sunColor=new wt(16770752);const i={uZenith:{value:new wt(2839165)},uHorizon:{value:new wt(10469332)},uSunColor:{value:new wt(16767392)},uSunDir:{value:this.sunDir},uGround:{value:new wt(2764595)},uNight:{value:0},uClouds:{value:.15},uTime:{value:0},uLightning:{value:0}};this.skyUniforms=i;const n=new un(4200,40,24),r=new $e({uniforms:i,vertexShader:$0,fragmentShader:j0,side:ze,depthWrite:!1,fog:!1});this.sky=new st(n,r),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,t.add(this.sky),this.hemi=new N0(12113130,3159340,.85),t.add(this.hemi),this.ambient=new k0(2898508,.45),t.add(this.ambient),this.sun=new Hl(16770498,2.3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=320;const a=62;this.sun.shadow.camera.left=-a,this.sun.shadow.camera.right=a,this.sun.shadow.camera.top=a,this.sun.shadow.camera.bottom=-a,this.sun.shadow.bias=-7e-4,this.sun.shadow.normalBias=.035,this.sunTarget=new he,t.add(this.sunTarget),this.sun.target=this.sunTarget,t.add(this.sun),this.fill=new Hl(9418456,.22),this.fill.position.set(-80,60,-60),t.add(this.fill),this._makeRain(),this.applyWeather("clear",!0)}_makeRain(){const e=new Float32Array(7800);this.rainSpeed=new Float32Array(2600);for(let c=0;c<2600;c++)e[c*3]=Q(-42,42),e[c*3+1]=Q(0,48),e[c*3+2]=Q(-42,42),this.rainSpeed[c]=Q(38,62);const i=new Ee;i.setAttribute("position",new ye(e,3));const n=document.createElement("canvas");n.width=8,n.height=48;const r=n.getContext("2d"),a=r.createLinearGradient(0,0,0,48);a.addColorStop(0,"rgba(180,205,230,0)"),a.addColorStop(.5,"rgba(190,215,240,0.55)"),a.addColorStop(1,"rgba(210,230,250,0)"),r.fillStyle=a,r.fillRect(2,0,3,48);const o=new eo(n),l=new Nc({size:.55,map:o,transparent:!0,opacity:0,depthWrite:!1,color:12572398,sizeAttenuation:!0});this.rain=new Uc(i,l),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rainMat=l,this.scene.add(this.rain)}setWeather(t,e=!1){ci[t]||(t="clear"),this.weather=t,this.weatherTimer=Q(75,150),e&&(this.weatherIntensity=1)}_pickWeather(){const t=Object.keys(ci);let e=0;const i=t.map(r=>r===this.weather?.15:(e+=ci[r].weight,ci[r].weight));let n=Math.random()*e;for(let r=0;r<t.length;r++)if(n-=i[r],n<=0)return t[r];return"clear"}applyWeather(t,e=!1){this.weather=t;const i=ci[t]||ci.clear;this.weatherTarget=i,e&&(this.cloudiness=i.clouds,this.fogDensity=i.fog,this.rainIntensity=i.rain,this.rainTarget=i.rain,this.wind=i.wind)}update(t,e,i){this.timeAlive+=t,this.hour=(this.hour+t*24/this.dayLength)%24,this.weatherTimer-=t,this.weatherTimer<=0&&this.setWeather(this._pickWeather()),!this.cloudiness&&this.cloudiness!==0&&(this.cloudiness=.15),this.fogDensity===void 0&&(this.fogDensity=.0011),this.wind===void 0&&(this.wind=.2);const n=ci[this.weather]||ci.clear,r=1-Math.exp(-t*.25);this.cloudiness=Pe(this.cloudiness,n.clouds,r),this.fogDensity=Pe(this.fogDensity,n.fog,r),this.rainIntensity=Pe(this.rainIntensity,n.rain,r),this.wind=Pe(this.wind,n.wind,r),this.wetness=Pe(this.wetness,this.rainIntensity*.85,1-Math.exp(-t*.12));const a=(this.hour-6)/24*Math.PI*2,o=Math.sin(a);this.sunDir.set(Math.cos(a)*.82,o,Math.cos(a*.62)*.4+.16).normalize();const l=gt((o-.02)/.4,0,1),c=gt((.04-o)/.26,0,1),h=gt(1-Math.abs(o)/.26,0,1);this.night=c;const u=new wt(330006).lerp(new wt(4029364),l).lerp(new wt(2374243),h*.55),d=new wt(1187635).lerp(new wt(12179690),l).lerp(new wt(16751452),h*.8);u.lerp(new wt(3753552),this.cloudiness*.55),d.lerp(new wt(6121585),this.cloudiness*.4),this.zenith.copy(u),this.horizon.copy(d);const f=this.sunDir.y>.02?this.sunDir.clone():new P(-this.sunDir.x,.62,-this.sunDir.z).normalize();this.lightDir.copy(f),this.sun.color.set(16770238).lerp(new wt(16749904),h*.75),this.sun.intensity=(.1+l*2.5+h*.55)*(1-this.cloudiness*.45),this.hemi.intensity=.18+(1-c)*.72,this.hemi.color.copy(d).lerp(new wt(16777215),.25),this.hemi.groundColor.set(2830376),this.ambient.intensity=.22+c*.22,this.ambient.color.set(2832974);const m=i?i.x:e.position.x,v=i?i.z:e.position.z;this.sunTarget.position.set(m,0,v),this.sun.position.set(m+f.x*130,20+f.y*150,v+f.z*130),this.fill.color.copy(d).lerp(new wt(8955592),.5),this.fill.intensity=.08+(1-c)*.2,this.sky.position.copy(e.position);const p=this.skyUniforms;p.uZenith.value.copy(u),p.uHorizon.value.copy(d),p.uSunColor.value.copy(this.sun.color),p.uNight.value=c,p.uClouds.value=this.cloudiness,p.uTime.value=this.timeAlive,p.uGround.value.copy(d).multiplyScalar(.35).lerp(new wt(1711387),.5),this.weather==="storm"?(this.lightningTimer-=t,this.lightningTimer<=0&&(this.lightningTimer=Q(5,13),this.flash=1)):this.lightningTimer=Q(4,9),this.flash=Math.max(0,this.flash-t*3.2),p.uLightning.value=this.flash;const g=this.rainIntensity>.02;if(this.rain.visible=g,this.rainMat.opacity=this.rainIntensity*.8,g){this.rain.position.set(e.position.x,0,e.position.z);const _=this.rain.geometry.attributes.position,y=_.array,L=this.wind*9*t;for(let E=0;E<y.length/3;E++)y[E*3+1]-=this.rainSpeed[E]*t,y[E*3]+=L,y[E*3+1]<0&&(y[E*3+1]=48,y[E*3]=Q(-42,42),y[E*3+2]=Q(-42,42)),y[E*3]>42&&(y[E*3]=-42);_.needsUpdate=!0}const M=this.city.uniforms;M.uSunDir.value.copy(this.lightDir),M.uSunColor.value.copy(this.sun.color).multiplyScalar(gt(this.sun.intensity*.55,.02,1.6)),M.uAmbient.value.copy(d).multiplyScalar(.42+c*.1),M.uSkyColor.value.copy(d),M.uFogColor.value.copy(d).lerp(new wt(7042170),.25),M.uFogDensity.value=this.fogDensity,M.uNight.value=c,M.uWet.value=this.wetness,this.scene.fog=this.scene.fog||new So(10466500,.0012),this.scene.fog.color.copy(M.uFogColor.value),this.scene.fog.density=this.fogDensity,this.city.setVehicleEnv(c,this.wetness)}get clock(){const t=Math.floor(this.hour),e=Math.floor(this.hour%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}get weatherLabel(){return(ci[this.weather]||ci.clear).label}get weatherIcon(){return this.weather==="rain"?"RAIN":this.weather==="storm"?"STORM":this.weather==="fog"?"FOG":this.weather==="overcast"?"CLOUD":"CLEAR"}}const J0=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","KeyF","KeyC","KeyQ","KeyR","KeyM","KeyV","KeyH","KeyL","ShiftLeft","ShiftRight","Space","Tab","Escape","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Digit1","Digit2","Digit3","Digit4","Digit5","Enter","KeyP"]);class Q0{constructor(t){this.canvas=t,this.keys=new Set,this.pressedKeys=new Set,this.releasedKeys=new Set,this.mouse={dx:0,dy:0,left:!1,right:!1,leftPressed:!1,rightPressed:!1,wheel:0},this.pad={lx:0,ly:0,rx:0,ry:0,a:!1,b:!1,x:!1,y:!1,rt:0,lt:0,up:!1,down:!1,start:!1},this.padPressed=new Set,this.padPrev={},this.locked=!1,this.sensitivity=1,this.enabled=!0,this.usingPad=!1,this.fallback=!1,this.lockError=null,this._lastClient=null,this._bind()}_bind(){window.addEventListener("keydown",t=>{J0.has(t.code)&&t.preventDefault(),!t.repeat&&(this.keys.add(t.code),this.pressedKeys.add(t.code),this.usingPad=!1)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),this.releasedKeys.add(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouse.left=!1,this.mouse.right=!1}),window.addEventListener("mousemove",t=>{if(this.locked){this.mouse.dx+=t.movementX||0,this.mouse.dy+=t.movementY||0;return}if(this.fallback){if(this._lastClient){const e=gt(t.clientX-this._lastClient.x,-70,70),i=gt(t.clientY-this._lastClient.y,-70,70);this.mouse.dx+=e,this.mouse.dy+=i}this._lastClient={x:t.clientX,y:t.clientY}}}),window.addEventListener("mouseout",()=>{this._lastClient=null}),window.addEventListener("mousedown",t=>{!this.locked&&!this.fallback||(t.button===0&&(this.mouse.left=!0,this.mouse.leftPressed=!0),t.button===2&&(this.mouse.right=!0,this.mouse.rightPressed=!0))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.mouse.left=!1),t.button===2&&(this.mouse.right=!1)}),window.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.locked&&(this.fallback=!1),this.locked||(this.mouse.left=!1,this.mouse.right=!1,this._lastClient=null),window.dispatchEvent(new CustomEvent("pointerlock:change",{detail:this.locked}))}),document.addEventListener("pointerlockerror",()=>{this.fallback=!0,this.lockError="pointerlock-unavailable"}),document.addEventListener("wheel",t=>{this.locked&&(this.mouse.wheel+=Math.sign(t.deltaY))},{passive:!0})}requestLock(){var t,e;if(!this.locked)try{const i=(e=(t=this.canvas).requestPointerLock)==null?void 0:e.call(t,{unadjustedMovement:!0});i&&i.catch&&i.catch(()=>{try{const n=this.canvas.requestPointerLock();n&&n.catch&&n.catch(()=>{this.fallback=!0,this.lockError="pointerlock-unavailable"})}catch(n){this.fallback=!0,this.lockError=String(n)}})}catch(i){this.fallback=!0,this.lockError=String(i)}}releaseLock(){document.pointerLockElement&&document.exitPointerLock()}isDown(t){return this.keys.has(t)}wasPressed(t){return this.pressedKeys.has(t)}wasReleased(t){return this.releasedKeys.has(t)}get moveVec(){let t=0,e=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),Math.abs(this.pad.lx)>.18&&(t+=this.pad.lx),Math.abs(this.pad.ly)>.18&&(e+=-this.pad.ly);const i=Math.hypot(t,e);return i>1&&(t/=i,e/=i),{x:t,y:e}}get sprint(){return this.isDown("ShiftLeft")||this.isDown("ShiftRight")||this.pad.a}update(){var i,n,r,a,o,l,c,h,u;const t=navigator.getGamepads?navigator.getGamepads():[];let e=null;for(const d of t)if(d&&d.connected){e=d;break}if(this.padPressed.clear(),e){const d=m=>Math.abs(m)<.16?0:m;this.pad.lx=d(e.axes[0]||0),this.pad.ly=d(e.axes[1]||0),this.pad.rx=d(e.axes[2]||0),this.pad.ry=d(e.axes[3]||0),this.pad.a=!!((i=e.buttons[0])!=null&&i.pressed),this.pad.b=!!((n=e.buttons[1])!=null&&n.pressed),this.pad.x=!!((r=e.buttons[2])!=null&&r.pressed),this.pad.y=!!((a=e.buttons[3])!=null&&a.pressed),this.pad.lt=((o=e.buttons[6])==null?void 0:o.value)||0,this.pad.rt=((l=e.buttons[7])==null?void 0:l.value)||0,this.pad.up=!!((c=e.buttons[12])!=null&&c.pressed),this.pad.down=!!((h=e.buttons[13])!=null&&h.pressed),this.pad.start=!!((u=e.buttons[9])!=null&&u.pressed);const f={a:this.pad.a,b:this.pad.b,x:this.pad.x,y:this.pad.y,up:this.pad.up,down:this.pad.down,start:this.pad.start};for(const m of Object.keys(f))f[m]&&!this.padPrev[m]&&this.padPressed.add(m);this.padPrev=f,Math.abs(this.pad.lx)+Math.abs(this.pad.ly)+Math.abs(this.pad.rx)>.3&&(this.usingPad=!0)}if(this.enabled&&(this.locked||this.fallback)){const d=this.mouse.dx,f=this.mouse.dy;this.lookX=d*.0022*this.sensitivity+(Math.abs(this.pad.rx)>.2?this.pad.rx*2.2*.016:0),this.lookY=f*.0022*this.sensitivity+(Math.abs(this.pad.ry)>.2?this.pad.ry*1.8*.016:0)}else this.lookX=Math.abs(this.pad.rx)>.2?this.pad.rx*2.2*.016:0,this.lookY=Math.abs(this.pad.ry)>.2?this.pad.ry*1.8*.016:0}endFrame(){this.pressedKeys.clear(),this.releasedKeys.clear(),this.mouse.dx=0,this.mouse.dy=0,this.mouse.leftPressed=!1,this.mouse.rightPressed=!1,this.mouse.wheel=0,this.padPressed.clear()}flush(){this.pressedKeys.clear(),this.releasedKeys.clear(),this.padPressed.clear(),this.mouse.leftPressed=!1,this.mouse.rightPressed=!1,this.mouse.wheel=0,this.mouse.left=!1,this.mouse.right=!1}get fireHeld(){return this.mouse.left||this.pad.rt>.4}get aimHeld(){return this.mouse.right||this.pad.lt>.4}}function tg(s,t=2){const e=Math.floor(s.sampleRate*t),i=s.createBuffer(1,e,s.sampleRate),n=i.getChannelData(0);let r=0;for(let a=0;a<e;a++){const o=Math.random()*2-1;r=(r+.02*o)/1.02,n[a]=r*3.2}return i}class eg{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.volume=.75,this.lastStep=0,this.sirenOn=!1,this.engineOn=!1,this.rainTarget=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volume,this.master.connect(this.ctx.destination),this.noise=tg(this.ctx,2.5),this.amb=this.ctx.createBufferSource(),this.amb.buffer=this.noise,this.amb.loop=!0,this.ambFilter=this.ctx.createBiquadFilter(),this.ambFilter.type="lowpass",this.ambFilter.frequency.value=340,this.ambGain=this.ctx.createGain(),this.ambGain.gain.value=.055,this.amb.connect(this.ambFilter).connect(this.ambGain).connect(this.master),this.amb.start(),this.rainSrc=this.ctx.createBufferSource(),this.rainSrc.buffer=this.noise,this.rainSrc.loop=!0;const e=this.ctx.createBiquadFilter();e.type="highpass",e.frequency.value=1100,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,this.rainSrc.connect(e).connect(this.rainGain).connect(this.master),this.rainSrc.start(),this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=420,this.engineGain.connect(this.engineFilter).connect(this.master),this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc1.frequency.value=55,this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="square",this.engineOsc2.frequency.value=28;const i=this.ctx.createGain();i.gain.value=.5;const n=this.ctx.createGain();n.gain.value=.35,this.engineOsc1.connect(i).connect(this.engineGain),this.engineOsc2.connect(n).connect(this.engineGain),this.engineOsc1.start(),this.engineOsc2.start(),this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenGain.connect(this.master),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=780;const r=this.ctx.createOscillator();r.frequency.value=.45;const a=this.ctx.createGain();a.gain.value=240,r.connect(a).connect(this.sirenOsc.frequency),this.sirenOsc.connect(this.sirenGain),this.sirenOsc.start(),r.start(),this.ready=!0}catch(t){console.warn("audio unavailable",t)}}setVolume(t){this.volume=gt(t,0,1),this.master&&(this.master.gain.value=this.muted?0:this.volume)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:this.volume)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setEngine(t,e=0,i=0){if(!this.ready)return;this.engineOn=t;const n=this.ctx.currentTime;if(!t){this.engineGain.gain.setTargetAtTime(0,n,.08);return}const r=42+e*115+i*18;this.engineOsc1.frequency.setTargetAtTime(r,n,.09),this.engineOsc2.frequency.setTargetAtTime(r*.5,n,.09),this.engineFilter.frequency.setTargetAtTime(260+e*1100+i*500,n,.1),this.engineGain.gain.setTargetAtTime(.035+e*.05+i*.02,n,.1)}setSiren(t,e=1){this.ready&&(this.sirenOn===t&&this.sirenTarget===e||(this.sirenOn=t,this.sirenTarget=e,this.sirenGain.gain.setTargetAtTime(t?.028*gt(e,0,1):0,this.ctx.currentTime,.25)))}setRain(t){this.ready&&this.rainGain.gain.setTargetAtTime(.09*gt(t,0,1),this.ctx.currentTime,.8)}_burst({dur:t=.25,freq:e=1200,q:i=.8,gain:n=.4,type:r="lowpass",sweep:a=0,attack:o=.002}){if(!this.ready||this.muted)return;const l=this.ctx,c=l.currentTime,h=l.createBufferSource();h.buffer=this.noise,h.playbackRate.value=1+Math.random()*.2;const u=l.createBiquadFilter();u.type=r,u.frequency.value=e,u.Q.value=i,a&&u.frequency.exponentialRampToValueAtTime(Math.max(60,e+a),c+t);const d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(n,c+o),d.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u).connect(d).connect(this.master),h.start(c),h.stop(c+t+.05)}shot(t="pistol"){this.ready&&(t==="shotgun"?(this._burst({dur:.42,freq:900,gain:.55,sweep:-650,type:"lowpass"}),this._tone(90,.22,.25,"sine",45)):t==="smg"?this._burst({dur:.13,freq:2200,gain:.3,sweep:-1200,type:"highpass"}):t==="rifle"?(this._burst({dur:.3,freq:1700,gain:.45,sweep:-1200,type:"lowpass"}),this._tone(120,.18,.18,"triangle",60)):t==="melee"?this._burst({dur:.12,freq:500,gain:.22,sweep:-300,type:"lowpass"}):(this._burst({dur:.2,freq:1600,gain:.36,sweep:-1e3,type:"lowpass"}),this._tone(140,.12,.12,"triangle",70)))}explosion(){this.ready&&(this._burst({dur:1.5,freq:450,gain:.85,sweep:-380,type:"lowpass",attack:.005}),this._tone(70,.9,.5,"sine",30))}_tone(t,e,i,n="sine",r){if(!this.ready||this.muted)return;const a=this.ctx,o=a.currentTime,l=a.createOscillator();l.type=n,l.frequency.setValueAtTime(t,o),r&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+e);const c=a.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c).connect(this.master),l.start(o),l.stop(o+e+.05)}ui(t="click"){this.ready&&(t==="buy"?(this._tone(720,.1,.12,"sine"),setTimeout(()=>this._tone(1080,.16,.1,"sine"),90)):t==="error"?this._tone(160,.22,.16,"square"):t==="mission"?(this._tone(440,.25,.14,"triangle"),setTimeout(()=>this._tone(660,.32,.12,"triangle"),220)):this._tone(880,.05,.07,"sine"))}horn(){this.ready&&(this._tone(340,.42,.1,"sawtooth"),this._tone(428,.42,.07,"sawtooth"))}hitmark(){this.ready&&(this._tone(1500,.04,.08,"square"),this._tone(900,.06,.06,"square"))}reload(){this.ready&&(this._burst({dur:.08,freq:2400,gain:.15,type:"highpass"}),setTimeout(()=>this._burst({dur:.09,freq:1800,gain:.12,type:"highpass"}),260))}step(t=!1,e="concrete"){if(!this.ready)return;const i=this.ctx.currentTime;i-this.lastStep<(t?.28:.42)||(this.lastStep=i,this._burst({dur:.07,freq:e==="grass"?600:1400,gain:.06,type:"lowpass"}))}carHit(t=1){this.ready&&this._burst({dur:.3,freq:300,gain:.3*gt(t,.2,1.4),type:"lowpass",sweep:-160})}sirenBeep(){this.ready&&(this._tone(980,.18,.06,"triangle"),setTimeout(()=>this._tone(760,.18,.06,"triangle"),190))}phone(){this.ready&&(this._tone(620,.09,.08,"sine"),setTimeout(()=>this._tone(880,.09,.08,"sine"),110))}}const ig=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (300.0 / max(0.15, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`,ng=`
  precision highp float;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float a = smoothstep(0.5, 0.05, d) * vAlpha;
    if (a < 0.008) discard;
    gl_FragColor = vec4(vColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class Xl{constructor(t,e,i){this.max=e,this.items=[];const n=new Ee;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),n.setAttribute("position",new ye(this.pos,3)),n.setAttribute("aColor",new ye(this.col,3)),n.setAttribute("aSize",new ye(this.size,1)),n.setAttribute("aAlpha",new ye(this.alpha,1));const r=new $e({vertexShader:ig,fragmentShader:ng,transparent:!0,depthWrite:!1,blending:i?an:sn});this.points=new Uc(n,r),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geo=n,t.add(this.points),this.cursor=0}emit(t){let e;return this.items.length<this.max?(e=this.items.length,this.items.push(t)):(e=this.cursor,this.cursor=(this.cursor+1)%this.max,this.items[e]=t),this.pos[e*3]=t.x,this.pos[e*3+1]=t.y,this.pos[e*3+2]=t.z,this.col[e*3]=t.c.r,this.col[e*3+1]=t.c.g,this.col[e*3+2]=t.c.b,this.size[e]=t.size,this.alpha[e]=t.life/t.maxLife,e}update(t,e=0){for(let i=0;i<this.items.length;i++){const n=this.items[i];if(n){if(n.alpha<=0){this.alpha[i]=0;continue}if(n.life-=t,n.life<=0){this.alpha[i]=0,n.alpha=0;continue}n.vy-=(n.gravity??e)*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vx*=1-(n.drag??1.2)*t,n.vz*=1-(n.drag??1.2)*t,n.floor&&n.y<.05&&(n.y=.05,n.vy*=-.2,n.vx*=.6,n.vz*=.6),this.pos[i*3]=n.x,this.pos[i*3+1]=n.y,this.pos[i*3+2]=n.z,this.size[i]=n.size*(n.grow?1+(1-n.life/n.maxLife)*n.grow:1),this.alpha[i]=Math.max(0,n.life/n.maxLife)*(n.alphaMul??1)}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}}class sg{constructor(t,e){this.scene=t,this.game=e,this.glow=new Xl(t,900,!0),this.smoke=new Xl(t,700,!1),this.tracers=[],this.lights=[],this._makeTracers(),this._makeLights(),this.time=0}_makeTracers(){for(let t=0;t<14;t++){const e=new Ee;e.setAttribute("position",new ye(new Float32Array(6),3));const i=new Ic({color:16767392,transparent:!0,opacity:0,blending:an,depthWrite:!1}),n=new e0(e,i);n.frustumCulled=!1,n.visible=!1,n.renderOrder=4,this.scene.add(n),this.tracers.push({line:n,life:0})}this.tracerIdx=0}tracer(t,e,i=16767392){const n=this.tracers[this.tracerIdx++%this.tracers.length],r=n.line.geometry.attributes.position;r.setXYZ(0,t.x,t.y,t.z),r.setXYZ(1,e.x,e.y,e.z),r.needsUpdate=!0,n.line.material.color.setHex(i),n.line.material.opacity=.85,n.line.visible=!0,n.life=.09}_makeLights(){for(let t=0;t<4;t++){const e=new O0(16752720,0,40,2);e.visible=!1,this.scene.add(e),this.lights.push({light:e,life:0,max:1})}this.lightIdx=0}flashLight(t,e,i,n=30,r=.5){const a=this.lights[this.lightIdx++%this.lights.length];a.light.position.set(t.x,t.y+1.5,t.z),a.light.color.setHex(e),a.light.intensity=i,a.light.distance=n,a.light.visible=!0,a.life=r,a.max=r}emitPoints(t,e,i,n,r={}){t.emit({x:e,y:i,z:n,vx:r.vx??Q(-2,2),vy:r.vy??Q(.5,3),vz:r.vz??Q(-2,2),c:new wt(r.color??16777215),size:r.size??.25,life:r.life??.6,maxLife:r.life??.6,gravity:r.gravity,drag:r.drag,grow:r.grow,alphaMul:r.alpha??1,floor:r.floor})}muzzle(t,e){for(let i=0;i<5;i++)this.emitPoints(this.glow,t.x,t.y,t.z,{vx:e.x*Q(1,6)+Q(-.8,.8),vy:e.y*Q(1,6)+Q(-.5,1.2),vz:e.z*Q(1,6)+Q(-.8,.8),color:i<2?16774351:16757575,size:Q(.12,.32),life:Q(.04,.12),gravity:0,drag:4});this.flashLight(t,16756832,9,10,.09)}spark(t,e,i,n){for(let r=0;r<7;r++)this.emitPoints(this.glow,t,e,i,{vx:((n==null?void 0:n.x)??0)*3+Q(-4,4),vy:((n==null?void 0:n.y)??.4)*3+Q(.5,5),vz:((n==null?void 0:n.z)??0)*3+Q(-4,4),color:r%3===0?16773296:16751164,size:Q(.07,.18),life:Q(.2,.55),gravity:16,drag:.5,floor:!0})}blood(t,e,i,n){for(let r=0;r<9;r++)this.emitPoints(this.smoke,t,e,i,{vx:((n==null?void 0:n.x)??0)*2+Q(-2.5,2.5),vy:Q(.5,3.5),vz:((n==null?void 0:n.z)??0)*2+Q(-2.5,2.5),color:r%2?9376788:6163725,size:Q(.1,.26),life:Q(.35,.8),gravity:13,drag:1,floor:!0,alpha:.9})}impactDust(t,e,i){for(let n=0;n<4;n++)this.emitPoints(this.smoke,t,e,i,{vx:Q(-1.5,1.5),vy:Q(.2,1.4),vz:Q(-1.5,1.5),color:10196362,size:Q(.25,.6),life:Q(.4,.9),gravity:-.2,drag:2,grow:1.2,alpha:.5})}vehicleSmoke(t,e=!1){this.emitPoints(this.smoke,t.x+Q(-.6,.6),t.y+.9,t.z+Q(-.6,.6),{vx:Q(-.5,.5),vy:Q(.8,2.2),vz:Q(-.5,.5),color:e?2763306:6974058,size:Q(.5,1.1),life:Q(1,2.2),gravity:-.4,drag:.7,grow:2.4,alpha:.45}),e&&this.emitPoints(this.glow,t.x+Q(-.4,.4),t.y+.7,t.z+Q(-.4,.4),{vx:Q(-.3,.3),vy:Q(1,2.5),vz:Q(-.3,.3),color:16742942,size:Q(.35,.8),life:Q(.3,.7),gravity:-.5,grow:1.4})}explosion(t){for(let e=0;e<40;e++)this.emitPoints(this.glow,t.x,t.y+.8,t.z,{vx:Q(-9,9),vy:Q(1,12),vz:Q(-9,9),color:e%3===0?16773312:e%3===1?16751150:14172954,size:Q(.5,1.8),life:Q(.25,.8),gravity:2,drag:1.4,grow:1.5});for(let e=0;e<26;e++)this.emitPoints(this.smoke,t.x,t.y+1.2,t.z,{vx:Q(-4,4),vy:Q(1,6),vz:Q(-4,4),color:e%4?2367775:4866616,size:Q(1.5,3.6),life:Q(1.6,3.4),gravity:-1.2,drag:.8,grow:2.6,alpha:.55});this.flashLight(t,16746544,120,70,.7)}update(t){this.time+=t,this.glow.update(t),this.smoke.update(t,-.6);for(const e of this.tracers)e.life>0&&(e.life-=t,e.line.material.opacity=Math.max(0,e.life/.09)*.8,e.life<=0&&(e.line.visible=!1));for(const e of this.lights)e.life>0&&(e.life-=t,e.light.intensity*=Math.max(0,1-t*6),e.life<=0&&(e.light.visible=!1,e.light.intensity=0))}}function en(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ee;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ql(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const m=ql(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function ql(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ye(a,e,i);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const v=h.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const fr=["#f0c8a0","#d9a878","#b9825a","#8d5a3b","#6a422c","#ebd0b4","#a87450"],nn=["#2b313b","#6d2f33","#2f4a5a","#7b6a4c","#3e5a3a","#5a3b63","#b8b2a4","#1d2026","#8f4a2b","#40506b","#6e7d8a","#2f6b5e","#a33838","#d0b45a","#3a3d44","#e2e0d8"],oo=["#241a12","#3a281a","#513725","#151313","#6b5943","#a08a68","#8c3a2a"],ha=new Map,Re={box:new Ct(1,1,1),sphere:new un(1,12,10),capCyl:new Ue(1,1,1,10)};function Xs(s,t){const e=`${s}-${t}`;return ha.has(e)||ha.set(e,new vr(s,t,4,8)),ha.get(e)}const qs=new Nt({vertexColors:!0,roughness:.78,metalness:.04});function rg(s,t){const e=s.clone(),i=e.attributes.position.count,n=new wt(t),r=new Float32Array(i*3);for(let a=0;a<i;a++)r[a*3]=n.r,r[a*3+1]=n.g,r[a*3+2]=n.b;return e.setAttribute("color",new ye(r,3)),e}function me(s,t,e={}){const i=rg(s,t);if(e.scale){const n=e.scale;i.scale(n[0]??1,n[1]??1,n[2]??1)}return e.rot&&i.rotateX(e.rot[0]||0),e.rot&&i.rotateY(e.rot[1]||0),e.rot&&i.rotateZ(e.rot[2]||0),e.pos&&i.translate(e.pos[0]||0,e.pos[1]||0,e.pos[2]||0),i}class Xc{constructor(t={}){const e=t.skin||fr[Math.floor(Math.random()*fr.length)],i=t.shirt||nn[Math.floor(Math.random()*nn.length)],n=t.jacket||i,r=t.pants||nn[Math.floor(Math.random()*nn.length)],a=t.hair||oo[Math.floor(Math.random()*oo.length)],o=t.shoes||"#1a1c20",l=t.scale??Q(.93,1.06);this.opts=t,this.colors={skin:e,shirt:n,pants:r,hair:a,shoes:o};const c=new Ae;this.group=c;const h=new Ae;h.scale.setScalar(l),this.body=h,c.add(h);const u=new Ae;u.position.y=.9,h.add(u),this.hips=u;const d=[];d.push(me(Xs(.2,.34),n,{scale:[1.28,1,.86],pos:[0,.28,0]})),d.push(me(Re.box,t.coat||i,{scale:[.44,.1,.35],pos:[0,.55,0]})),t.belt!==!1&&d.push(me(Re.box,t.belt||"#191b1e",{scale:[.5,.075,.34],pos:[0,.02,0]})),d.push(me(Xs(.062,.06),e,{pos:[0,.64,0]})),d.push(me(Re.sphere,e,{scale:[.135,.155,.13],pos:[0,.8,0]})),d.push(me(Re.sphere,e,{scale:[.03,.05,.03],pos:[-.135,.8,0]})),d.push(me(Re.sphere,e,{scale:[.03,.05,.03],pos:[.135,.8,0]})),d.push(me(Re.box,"#16130f",{scale:[.032,.016,.01],pos:[-.05,.815,.128]})),d.push(me(Re.box,"#16130f",{scale:[.032,.016,.01],pos:[.05,.815,.128]})),d.push(me(Re.sphere,a,{scale:[.145,.12,.142],pos:[0,.845,0]})),t.longHair&&d.push(me(Re.sphere,a,{scale:[.13,.15,.08],pos:[0,.72,-.1]})),t.cap&&(d.push(me(Re.capCyl,t.cap,{scale:[.152,.04,.152],pos:[0,.9,0]})),d.push(me(Re.box,t.cap,{scale:[.2,.022,.16],pos:[0,.885,.15]}))),t.hood&&d.push(me(Re.sphere,t.hood,{scale:[.165,.15,.16],pos:[0,.84,-.01]})),t.bag&&d.push(me(Re.box,t.bag,{scale:[.3,.32,.15],pos:[0,.42,-.22]})),t.vest&&d.push(me(Re.box,t.vest,{scale:[.46,.36,.36],pos:[0,.34,0]})),t.badge&&d.push(me(Re.box,t.badge,{scale:[.09,.05,.01],pos:[.2,.44,.17]}));const f=new st(en(d),qs);f.castShadow=!0,f.receiveShadow=!1,u.add(f),this.staticMesh=f;const m=[me(Xs(.062,.34),n,{pos:[0,-.2,0]}),me(Re.sphere,e,{scale:[.065,.065,.065],pos:[0,-.43,0]})],v=en(m),p=y=>{const L=new Ae;L.position.set(y*.285,.52,0);const E=new st(v,qs);return E.castShadow=!0,L.add(E),u.add(L),L};this.armL=p(-1),this.armR=p(1);const g=[me(Xs(.086,.68),r,{pos:[0,-.36,0]}),me(Re.box,o,{scale:[.15,.09,.27],pos:[0,-.8,.04]})],M=en(g),_=y=>{const L=new Ae;L.position.set(y*.115,0,0);const E=new st(M,qs);return E.castShadow=!0,L.add(E),u.add(L),L};this.legL=_(-1),this.legR=_(1),this.phase=Math.random()*10,this.crouch=0,this.aim=0,this.dead=!1,this.deathT=0,this.hitT=0,this.time=Math.random()*5,this.speed=0,this.material=qs}setPosition(t,e,i=0){this.group.position.set(t,i,e)}setHeading(t){this.group.rotation.y=t}hit(){this.hitT=1}update(t,e={}){const i=e.speed??this.speed;if(this.speed=i,this.crouch=Ke(this.crouch,e.crouch?1:0,12,t),this.aim=Ke(this.aim,e.aim?1:0,10,t),this.time+=t,this.hitT>0&&(this.hitT=Math.max(0,this.hitT-t*3.5)),this.dead){this.deathT=Math.min(1,this.deathT+t*2.4);const h=this.deathT,u=1-Math.pow(1-h,3);this.body.rotation.x=u*(Math.PI/2-.08),this.body.position.y=-u*.1,this.armL.rotation.z=-.55*u,this.armR.rotation.z=.4*u,this.armL.rotation.x=-.5*u,this.armR.rotation.x=-.3*u,this.legL.rotation.x=-.15*u,this.legR.rotation.x=.28*u;return}const n=i>.25,r=gt(i/6.5,0,1.4);this.phase+=t*(n?4.2+i*1.15:1.2);const a=n?Math.sin(this.phase)*.68*r:0,o=n?Math.sin(this.phase+Math.PI)*.68*r:0,l=this.crouch,c=this.aim;if(this.legL.rotation.x=Pe(a,.55,l),this.legR.rotation.x=Pe(o,-.2,l),this.legL.rotation.z=.02,this.legR.rotation.z=-.02,this.armL.rotation.x=Pe(o*.85,-1.3,c),this.armR.rotation.x=Pe(a*.85,-1.45,c),this.armL.rotation.z=Pe(.05,.34,c),this.armR.rotation.z=Pe(-.05,-.2,c),this.hips.position.y=.9-l*.27+(n?Math.abs(Math.sin(this.phase))*.035:Math.sin(this.time*1.7)*.008),this.hips.rotation.y=c*.16,this.hips.rotation.x=Pe(.07*r*(n?1:0),.22,l),this.hitT>0){const h=this.hitT;this.hips.rotation.x+=Math.sin(h*30)*.1*h,this.hips.position.x=Math.sin(h*26)*.03*h}else this.hips.position.x=0}dispose(){this.group.removeFromParent()}}const sr={rex:{label:"Rex — Signature",shirt:"#2f3a33",jacket:"#33403a",pants:"#24282d",skin:"#c99a72",hair:"#2a1f18",shoes:"#17191c",belt:"#111316",coat:"#1f2724"},rex_dark:{label:"Nightshift",shirt:"#1c2126",jacket:"#20262c",pants:"#1a1d22",skin:"#c99a72",hair:"#221a14",shoes:"#101214",belt:"#0d0f11",coat:"#14181c"},rex_white:{label:"Harbor White",shirt:"#d9d5c9",jacket:"#e4e0d4",pants:"#3a4350",skin:"#c99a72",hair:"#2a1f18",shoes:"#25282d",belt:"#2a2c30",coat:"#c9c4b6"},rex_red:{label:"Redline",shirt:"#7a2626",jacket:"#8c2d2a",pants:"#22262c",skin:"#c99a72",hair:"#2a1f18",shoes:"#131517",belt:"#0e0f11",coat:"#5c1f1f"}};class ag{constructor(t){this.game=t,this.city=t.city,this.isPlayer=!0,this.pos=new P(-351,0,-39),this.vel=new at(0,0),this.vy=0,this.heading=Math.PI*.5,this.camYaw=Math.PI*.5,this.camPitch=.22,this.health=100,this.maxHealth=100,this.armor=0,this.stamina=100,this.dead=!1,this.crouched=!1,this.aiming=!1,this.inVehicle=null,this.onGround=!0,this.lastDamage=-99,this.footAccum=0,this.cameraShake=0,this.outfit="rex",this.radioLook=0,this.lookIdle=0,this.rig=null,this.buildRig(),this.syncRig()}buildRig(){this.rig&&this.rig.group.removeFromParent();const t=sr[this.outfit]||sr.rex;this.rig=new Xc({shirt:t.shirt,jacket:t.jacket,pants:t.pants,skin:t.skin,hair:t.hair,shoes:t.shoes,belt:t.belt,coat:t.coat,scale:1}),this.game.scene.add(this.rig.group),this.syncRig()}setOutfit(t){sr[t]&&(this.outfit=t,this.buildRig())}syncRig(){this.rig&&(this.rig.setPosition(this.pos.x,this.pos.z,this.pos.y),this.rig.setHeading(this.heading),this.rig.group.visible=!this.inVehicle&&!this.dead)}spawn(t,e,i=this.heading){this.pos.set(t,0,e),this.vel.set(0,0),this.vy=0,this.heading=i,this.camYaw=i,this.camPitch=.22,this.dead=!1,this.rig.dead=!1,this.rig.deathT=0,this.rig.group.rotation.set(0,0,0),this.rig.body.rotation.set(0,0,0),this.rig.body.position.set(0,0,0),this.health=this.maxHealth,this.crouched=!1,this.inVehicle=null,this.rig.group.visible=!0,this.syncRig()}get speed(){return this.vel.length()}update(t,e){if(this.inVehicle){this.rig.group.visible=!1,this.updateCamera(t,e);return}if(this.rig.group.visible=!this.dead,this.dead){this.rig.update(t,{speed:0,aim:!1}),this.updateCamera(t,e);return}const i=e.moveVec;this.aiming=e.aimHeld&&!e.sprint;const n=e.sprint&&i.y>.4&&!this.aiming&&this.stamina>1&&!this.crouched;e.wasPressed("KeyC")&&!this.game.cutscene&&(this.crouched=!this.crouched);const r=this.crouched?2.1:this.aiming?3.4:n?10.8:6.3,a=Math.sin(this.camYaw),o=Math.cos(this.camYaw),l=Math.cos(this.camYaw),c=-Math.sin(this.camYaw),h=(a*i.y+l*i.x)*r,u=(o*i.y+c*i.x)*r,d=this.onGround?14:4;this.vel.x=Ke(this.vel.x,h,d,t),this.vel.y=Ke(this.vel.y,u,d,t);const f=this.vel.length();f<.05&&this.vel.set(0,0),e.wasPressed("Space")&&this.onGround&&!this.game.cutscene&&(this.vy=5.6,this.onGround=!1,this.game.audio.step(!1,"concrete")),this.vy-=20*t,this.pos.y+=this.vy*t,this.pos.y<=0&&(!this.onGround&&this.vy<-4&&(this.game.cameraShake=Math.max(this.game.cameraShake,.12),this.game.audio.step(!1,"concrete")),this.pos.y=0,this.vy=0,this.onGround=!0),this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.y*t;const m=this.city.resolveCircle(this.pos,.42);if(m.hit&&m.nx&&m.nz){const g=this.vel.x*m.nx+this.vel.y*m.nz;g<0&&(this.vel.x-=m.nx*g,this.vel.y-=m.nz*g)}const v=this.city.bounds;if(this.pos.x=gt(this.pos.x,v.min,v.max),this.pos.z=gt(this.pos.z,v.min,v.max),n&&f>6?this.stamina=Math.max(0,this.stamina-t*17):this.stamina=Math.min(100,this.stamina+t*(this.crouched?22:13)),this.aiming)this.heading=ca(this.heading,this.camYaw,14,t);else if(f>.6){const g=Math.atan2(this.vel.x,this.vel.y);this.heading=ca(this.heading,g,10,t)}this.footAccum+=f*t;const p=f>7.5?2.1:1.45;if(this.footAccum>p&&this.onGround){this.footAccum=0;const g=this.city.districtAt(this.pos.x,this.pos.z);this.game.audio.step(f>7.5,g==="park"||g==="residential"?"grass":"concrete")}this.health<55&&this.game.time-this.lastDamage>9&&(this.health=Math.min(55,this.health+t*3.5)),this.rig.update(t,{speed:f,aim:this.aiming,crouch:this.crouched}),this.syncRig(),this.updateCamera(t,e)}updateCamera(t,e){var E;const i=this.game.camera;if(this.game.cutscene)return;const n=1;if(!this.inVehicle)this.camYaw+=(e.lookX||0)*n,this.camPitch=gt(this.camPitch+(e.lookY||0)*n,-.32,1.05);else{this.camYaw+=(e.lookX||0)*n*.9,this.camPitch=gt(this.camPitch+(e.lookY||0)*n,0,.62);const T=this.inVehicle;Math.abs(e.lookX||0)<1e-4&&Math.abs(e.lookY||0)<1e-4?this.lookIdle+=t:this.lookIdle=0,this.lookIdle>1.4&&T.signedSpeed>2&&(this.camYaw=ca(this.camYaw,T.heading,2.2,t))}let r,a,o,l=0;if(this.inVehicle){const T=this.inVehicle;r=new P(T.pos.x,T.pos.y+1.55,T.pos.z),a=8.2+Math.min(3,Math.abs(T.signedSpeed)*.09),o=gt(this.camPitch,.02,.6)}else r=new P(this.pos.x,this.pos.y+1.45,this.pos.z),a=this.aiming?3.1:5.7,o=this.camPitch,l=this.aiming?.72:0;const c=this.camYaw,h=Math.cos(c),u=Math.sin(c),d=Math.cos(o)*a,f=h,m=-u;let v=r.x-u*d+f*l,p=r.z-h*d+m*l,g=r.y+.35+Math.sin(o)*a,M=1;for(let T=1;T<=7;T++){const R=T/7,U=r.x+(v-r.x)*R,x=r.z+(p-r.z)*R;if(this.city.isSolidPoint(U,x)){M=Math.max(.25,(T-1)/7);break}}M<1&&(v=r.x+(v-r.x)*M,p=r.z+(p-r.z)*M,g=r.y+.3+(g-r.y)*Math.max(.4,M)),g=Math.max(.55,g);const _=Number.isFinite(this.game.cameraShake)?this.game.cameraShake:0,y=((E=this.game.settings)==null?void 0:E.shake)===!1?0:_;y>.001&&(v+=(Math.random()-.5)*y*.8,g+=(Math.random()-.5)*y*.8,p+=(Math.random()-.5)*y*.8),i.position.set(v,g,p);const L=new P(r.x+f*l,r.y+.15,r.z+m*l);i.lookAt(L),y>.001&&(i.rotation.z+=(Math.random()-.5)*y*.03),this.game.cameraShake=Math.max(0,y-t*2.4)}getAimRay(){const t=this.game.camera,e=new P;return t.getWorldDirection(e),{origin:t.position.clone().add(e.clone().multiplyScalar(.8)),dir:e}}get chest(){return new P(this.pos.x,this.pos.y+1.15,this.pos.z)}takeDamage(t,e){if(this.dead||this.game.godMode)return;let i=t;if(this.armor>0){const n=Math.min(this.armor,i*.72);this.armor-=n,i-=n}this.health-=i,this.lastDamage=this.game.time,this.game.cameraShake=Math.min(.5,this.game.cameraShake+.12+i*.003),this.game.hud.damageFlash(i),this.rig.hit(),this.game.audio.hitmark(),this.health<=0&&(this.health=0,this.die())}heal(t){this.health=gt(this.health+t,0,this.maxHealth)}addArmor(t){this.armor=gt(this.armor+t,0,100)}die(){this.dead=!0,this.rig.dead=!0,this.rig.group.visible=!0,this.vel.set(0,0),this.game.onPlayerDeath()}}const os={sedan:{label:"Sedan",maxSpeed:36,accel:12,brake:24,grip:7.6,steer:2.1,mass:1300,health:900,width:1.9,len:4.7,height:1.4,value:18e3,seats:4,cls:"Sedan"},sports:{label:"Sports",maxSpeed:51,accel:19,brake:29,grip:8.8,steer:2.45,mass:1150,health:700,width:1.95,len:4.5,height:1.22,value:96e3,seats:2,cls:"Sports"},muscle:{label:"Muscle",maxSpeed:43,accel:17,brake:24,grip:6.4,steer:2.3,mass:1450,health:950,width:2.02,len:4.85,height:1.35,value:54e3,seats:2,cls:"Muscle"},suv:{label:"SUV",maxSpeed:34,accel:11.5,brake:21,grip:6.2,steer:2,mass:1900,health:1250,width:2.06,len:4.95,height:1.82,value:46e3,seats:5,cls:"SUV"},van:{label:"Van",maxSpeed:29,accel:9,brake:18,grip:5.6,steer:1.9,mass:2100,health:1350,width:2.1,len:5.4,height:2.15,value:32e3,seats:2,cls:"Van"},truck:{label:"Truck",maxSpeed:27,accel:7.5,brake:16,grip:5.1,steer:1.7,mass:3400,health:1800,width:2.35,len:6.4,height:2.6,value:6e4,seats:2,cls:"Truck"},bus:{label:"Bus",maxSpeed:23,accel:5.5,brake:14,grip:5,steer:1.4,mass:5200,health:2400,width:2.5,len:11,height:3,value:12e4,seats:20,cls:"Bus"},police:{label:"Police Cruiser",maxSpeed:42,accel:15.5,brake:27,grip:8.6,steer:2.35,mass:1500,health:1100,width:1.95,len:4.8,height:1.45,value:0,seats:4,cls:"Emergency"},taxi:{label:"Taxi",maxSpeed:34,accel:12,brake:22,grip:7.2,steer:2.1,mass:1350,health:900,width:1.9,len:4.7,height:1.42,value:21e3,seats:4,cls:"Sedan"},bike:{label:"Motorcycle",maxSpeed:45,accel:21,brake:27,grip:9.2,steer:2.7,mass:260,health:420,width:.78,len:2.2,height:1.3,value:28e3,seats:1,cls:"Motorcycle"}},Yl={sedan:["#c8ccd2","#1c2530","#7d1f24","#2b4b6b","#e6e2d8","#495055","#5b6b5f","#8b6f3d","#3c2f4f"],sports:["#d6452f","#e6b33a","#1f2a36","#e8e8e6","#22508a","#57a05a","#b04a8a","#e0752c","#25c0c8"],muscle:["#a83a2c","#2c3b2a","#e0d9c4","#1a1c20","#5f3a7a","#c07c24","#38546e"],suv:["#2c343d","#d4d0c6","#3f5141","#6a4a35","#1f2226","#7c8791"],van:["#d8d5cc","#3a444c","#8a3e33","#2c4a5a","#6b6f5f"],truck:["#5e6b73","#8c3a2c","#b8b3a4","#2f4550"],bus:["#c9a23b","#3c6f8f","#b84a3a"],police:["#e8e9ea"],taxi:["#e3b62a"],bike:["#1b1d21","#b5342c","#2e5e8c","#d8d5cc"]},og=new Map,Ni=new Nt({color:791837,roughness:.08,metalness:.85}),hi=new Nt({color:1382170,roughness:.55,metalness:.35});new Nt({color:1316120,roughness:.93});const lg=new Nt({color:9147031,roughness:.28,metalness:.95}),Kl=new Nt({color:16052708,emissive:16774358,emissiveIntensity:.35,roughness:.2}),cg=()=>new Nt({color:9183007,emissive:16722460,emissiveIntensity:.25,roughness:.3});function Ys(s,t,e=.045){const i=new Bc;i.moveTo(s[0][0],s[0][1]);for(let r=1;r<s.length;r++)i.lineTo(s[r][0],s[r][1]);i.closePath();const n=new To(i,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,steps:1,curveSegments:2});return n.translate(0,0,-t/2),n.rotateY(Math.PI/2),n.computeVertexNormals(),n}const hg=[[-2.32,.34],[-2.35,.66],[-1.7,.74],[-1.02,.84],[1,.85],[1.86,.75],[2.3,.7],[2.33,.32]],ug=[[-.98,.8],[-.36,1.27],[.62,1.29],[1.14,.82]],dg=[[-2.25,.3],[-2.3,.55],[-1.5,.66],[-.85,.76],[.9,.77],[1.8,.68],[2.25,.6],[2.28,.28]],fg=[[-.85,.72],[-.25,1.12],[.55,1.14],[.92,.74]],pg=[[-2.4,.34],[-2.44,.7],[-1.5,.8],[-.9,.9],[1.1,.9],[2,.8],[2.4,.72],[2.43,.32]],mg=[[-1,.86],[-.3,1.32],[.75,1.33],[1.2,.88]],gg=[[-2.4,.38],[-2.44,.82],[-1.6,.9],[-1.2,.98],[1.2,.98],[1.9,.9],[2.42,.86],[2.44,.36]];function $l(s,t){const e=s.clone(),i=e.attributes.position.count,n=new Float32Array(i*3),r=new wt(t);for(let a=0;a<i;a++)n[a*3]=r.r,n[a*3+1]=r.g,n[a*3+2]=r.b;return e.setAttribute("color",new ye(n,3)),e}function vg(s,t,e){const i=new Ae,n=new Ae;i.add(n);const r=new Nt({color:t,roughness:s==="sports"?.24:.34,metalness:.72});new Nt({color:1645342,roughness:.45,metalness:.5});const a=E=>(E.castShadow=!0,n.add(E),E);let o,l;if(s==="suv"){o=Ys(gg,e.width*.96),l=Ys([[-1.22,.94],[-1.1,1.62],[1.02,1.64],[1.16,.96]],e.width*.88),a(new st(o,r)),a(new st(l,Ni)),a(new st(new Ct(e.width*.8,.1,2),r)).position.set(0,1.63,-.05);const T=a(new st(new Ct(e.width*.7,.08,.1),hi));T.position.set(0,1.7,-.9);const R=T.clone();R.position.z=.85,n.add(R)}else if(s==="van"){const E=a(new st(new Ct(e.width,1.45,e.len*.94),r));E.position.y=1.12;const T=a(new st(new Ct(e.width*1.01,.42,e.len*.95),hi));T.position.y=.5,a(new st(new Ct(e.width*.9,.52,.06),Ni)).position.set(0,1.48,e.len*.47-.04),a(new st(new Ct(e.width*.99,.45,1.3),Ni)).position.set(0,1.45,.9);const x=a(new st(new Ct(e.width*.96,.85,.08),Ni));x.position.set(0,1.2,e.len*.47-.02),x.rotation.x=.18}else if(s==="truck"){const E=a(new st(new Ct(e.width*.92,.28,e.len),hi));E.position.y=.52,a(new st(new Ct(e.width,1.9,2.3),r)).position.set(0,1.5,e.len/2-1.25),a(new st(new Ct(e.width*.92,.75,.08),Ni)).position.set(0,1.85,e.len/2-.12),a(new st(new Ct(e.width*1.02,2.3,e.len*.62),new Nt({color:12170924,roughness:.8,metalness:.15}))).position.set(0,1.72,-e.len*.17)}else if(s==="bus"){const E=a(new st(new Ct(e.width,e.height*.9,e.len),r));E.position.y=1.6;const T=a(new st(new Ct(e.width*1.01,.28,e.len),new Nt({color:15000022,roughness:.6})));T.position.y=2.98;const R=[],U=new Ct(.06,.62,1);for(let b=0;b<8;b++)for(const I of[-1,1]){const O=U.clone();O.translate(I*(e.width/2+.01),2.05,-3.6+b*1.02),R.push(O)}a(new st(en(R),Ni)),a(new st(new Ct(e.width*.9,1,.08),Ni)).position.set(0,2,e.len/2+.01)}else if(s==="bike"){const E=a(new st(new Ct(.26,.34,1.45),r));E.position.y=.72;const T=a(new st(new un(.26,10,8),r));T.scale.set(.9,.75,1.3),T.position.set(0,.94,.1),a(new st(new Ct(.34,.12,.72),hi)).position.set(0,.96,-.55),a(new st(new Ct(.62,.06,.06),hi)).position.set(0,1.16,.6);const x=a(new st(new Ct(.08,.62,.08),lg));x.position.set(0,.72,.78),x.rotation.x=.25;const b=new Nt({color:2369582,roughness:.8}),I=a(new st(new vr(.22,.38,4,8),b));I.position.set(0,1.32,-.25),I.rotation.x=.35,a(new st(new un(.16,10,8),new Nt({color:1119e3,roughness:.25,metalness:.5}))).position.set(0,1.72,-.08);const V=new Ct(.14,.6,.16);for(const X of[-1,1]){const F=a(new st(V,b));F.position.set(X*.28,.66,-.18),F.rotation.x=.4}}else{let E,T,R=.86,U=[1.45,-1.42],x=.37;s==="sports"?(E=dg,T=fg,U=[1.38,-1.36],x=.35):s==="muscle"?(E=pg,T=mg,U=[1.5,-1.5],x=.38):(E=hg,T=ug,U=[1.45,-1.42],x=.37),o=Ys(E,e.width*.98),l=Ys(T,e.width*R),a(new st(o,r)),a(new st(l,Ni)),a(new st(new Ct(e.width*.8,.075,1.02),r)).position.set(0,1.3,-.13);const I=a(new st(new Ct(e.width*.94,.2,.18),hi));I.position.set(0,.42,e.len/2-.02);const O=I.clone();O.position.z=-e.len/2+.02,n.add(O),a(new st(new Ct(e.width*.55,.16,.06),hi)).position.set(0,.62,e.len/2+.015);for(const X of[-1,1])a(new st(new Ct(.18,.08,.12),r)).position.set(X*(e.width/2+.07),.98,.72);if(s==="sports"){a(new st(new Ct(e.width*.82,.05,.34),hi)).position.set(0,1.06,-1.94);const F=a(new st(new Ct(.07,.26,.1),hi));F.position.set(-.6,.95,-1.94);const k=F.clone();k.position.x=.6,n.add(k)}if(s==="police"){const X=a(new st(new Ct(.03,.5,1.3),new Nt({color:1316636,roughness:.4,metalness:.5})));X.position.set(-e.width/2-.01,.62,.05);const F=X.clone();F.position.x=e.width/2+.01,n.add(F);const k=new Ae,H=new st(new Ct(e.width*.62,.08,.26),hi);k.add(H),this.sirenRed=new Nt({color:9048080,emissive:16718362,emissiveIntensity:0}),this.sirenBlue=new Nt({color:993930,emissive:2780159,emissiveIntensity:0});const lt=new st(new Ct(e.width*.26,.14,.24),this.sirenRed);lt.position.x=-e.width*.18;const ht=new st(new Ct(e.width*.26,.14,.24),this.sirenBlue);ht.position.x=e.width*.18,k.add(lt,ht),k.position.set(0,1.4,-.1),n.add(k),this.lightbar=k}s==="taxi"&&a(new st(new Ct(.6,.16,.24),new Nt({color:15921122,emissive:16767114,emissiveIntensity:.8}))).position.set(0,1.42,-.1),this._wheelSpec={z:U,r:x}}if(!this._wheelSpec){const E=s==="bike"?[.78,-.78]:s==="bus"?[3.6,-3]:s==="truck"?[2.1,-2]:[e.len/2-.85,-e.len/2+.9];this._wheelSpec={z:E,r:s==="bus"?.52:s==="truck"?.5:s==="bike"?.34:.37}}const c=this._wheelSpec.r,h=[],u=new Ue(c,c,s==="bike"?.16:.26,14);u.rotateZ(Math.PI/2);const d=new Ue(c*.55,c*.55,s==="bike"?.17:.27,8);d.rotateZ(Math.PI/2);for(const E of this._wheelSpec.z)for(const T of[-1,1]){const R=T*(e.width/2-(s==="bike"?0:.06)),U=u.clone();U.translate(R,c,E),h.push($l(U,"#141518"));const x=d.clone();x.translate(R,c,E),h.push($l(x,"#8b9297"))}const f=new st(en(h),new Nt({vertexColors:!0,roughness:.6,metalness:.35}));f.castShadow=!0,i.add(f),this.wheels=f;const m=new Ct(.36,.14,.05),v=[],p=[],g=s==="bus"?.9:s==="truck"?.8:.62,M=e.len/2-.01;for(const E of[-1,1]){const T=m.clone();T.translate(E*e.width*.32,g,M),v.push(T);const R=m.clone();R.scale(.9,.85,1),R.translate(E*e.width*.34,g+.03,-M),p.push(R)}const _=new st(en(v),Kl),y=cg(),L=new st(en(p),y);return i.add(_,L),this.headMat=Kl,this.tailMat=y,this.bodyGroup=n,this.paintMat=r,this.group=i,i}class xg{constructor(t,e={}){var r,a;this.game=t,this.city=t.city,this.type=e.type||"sedan",this.spec=os[this.type]||os.sedan,this.color=e.color||((a=Yl[this.type])==null?void 0:a[Math.floor(Math.random()*(((r=Yl[this.type])==null?void 0:r.length)||1))])||"#c8ccd2",this.isPolice=this.type==="police",this.isTaxi=this.type==="taxi",this.pos=new P(e.x||0,0,e.z||0),this.heading=e.heading||0,this.vx=0,this.vz=0,this.steerInput=0,this.throttle=0,this.brake=!1,this.handbrake=!1,this.health=this.spec.health,this.maxHealth=this.spec.health,this.destroyed=!1,this.driver=null,this.aiDriver=!!e.ai,this.isTraffic=!!e.traffic,this.copCar=!!e.cop,this.parked=e.parked??!1,this.occupied=!1,this.lastImpact=0,this.smokeTimer=0,this.sirenPhase=Math.random()*10,this.sirenOn=!1,this.lightsOn=!1,this.name=this.spec.label,this.kmh=0,this.target=null,this.aiState="drive",this.stuckT=0,this.reverseT=0,this.lane=e.lane||0,this.node=e.node||null,this.dir=e.dir||{x:0,z:1},this.lightHold=0;const i=vg.call(this,this.type,this.color,this.spec);this.mesh=i,this.mesh.position.copy(this.pos),this.mesh.rotation.y=this.heading;let n=2;this.mesh.traverse(o=>{o.isMesh&&(o.castShadow=n-- >0,o.receiveShadow=!1)}),t.scene&&t.scene.add(i),e.scale&&this.mesh.scale.setScalar(e.scale),this.radius=this.spec.width*.52}get forward(){return{x:Math.sin(this.heading),z:Math.cos(this.heading)}}get speed(){return Math.hypot(this.vx,this.vz)}get signedSpeed(){const t=this.forward;return this.vx*t.x+this.vz*t.z}place(t,e,i=this.heading){this.pos.set(t,0,e),this.heading=i,this.vx=0,this.vz=0,this.sync()}sync(){this.mesh.position.copy(this.pos),this.mesh.rotation.y=this.heading;const t=this.signedSpeed;if(this.kmh=Math.round(Math.abs(t)*3.6),!this.destroyed){const e=gt(-this.steerInput*Math.min(Math.abs(t)/this.spec.maxSpeed,1)*.07,-.09,.09),i=gt(-this.throttle*.015+(this.brake?.02:0),-.04,.04);this.bodyGroup.rotation.z=Pe(this.bodyGroup.rotation.z,e,.15),this.bodyGroup.rotation.x=Pe(this.bodyGroup.rotation.x,i,.15),this.type==="bike"&&(this.mesh.rotation.z=Pe(this.mesh.rotation.z,-this.steerInput*Math.min(Math.abs(t)/30,1)*.35,.12))}}toggleSiren(t=!this.sirenOn){this.sirenOn=t,t||(this.sirenRed&&(this.sirenRed.emissiveIntensity=0),this.sirenBlue&&(this.sirenBlue.emissiveIntensity=0))}setLights(t){this.lightsOn=t,this.headMat&&(this.headMat.emissiveIntensity=t?1.6:.1)}update(t,e={}){const i=this.spec;if(this.destroyed){this.vx*=.96,this.vz*=.96,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.sync();return}const n=gt(e.throttle??this.throttle,-1,1),r=gt(e.steer??0,-1,1),a=e.brake??this.brake,o=e.handbrake??this.handbrake;this.throttle=n,this.steerInput=Pe(this.steerInput,r,1-Math.exp(-12*t));const l=this.forward,c={x:Math.cos(this.heading),z:-Math.sin(this.heading)};let h=this.vx*l.x+this.vz*l.z,u=this.vx*c.x+this.vz*c.z;const d=i.maxSpeed*(1-this.damagePenalty());if(n>.01){const U=i.accel*n;h+=U*t*(1-gt(h/(d*1.05),0,1)*.72)}else n<-.01&&(h>.6?h+=i.brake*n*t:h+=i.accel*.55*n*t,h=Math.max(h,-11));a&&(h>.2?h-=i.brake*t:h>-11&&(h-=i.accel*.5*t));const f=.22+(o?1.1:0);h*=1-f*t,h-=Math.sign(h)*Math.min(Math.abs(h),(o?7:1.4)*t),Math.abs(h)<.035&&!n&&(h=0);const m=o?i.grip*.22:i.grip*(1-this.damagePenalty()*.6);u*=Math.exp(-m*t);const v=Math.abs(h),p=gt(v/6,0,1),g=this.steerInput*i.steer*p*(.35+.65*gt(6/Math.max(v,1),.4,1.2));this.heading=dn(this.heading+g*t*(h<-.6?-1:1)*1.35);const M=this.forward,_={x:Math.cos(this.heading),z:-Math.sin(this.heading)};let y=h,L=u;this.vx=M.x*y+_.x*L,this.vz=M.z*y+_.z*L,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t;let E=0;const T=i.len*.3;for(const U of[1,-1]){const x=T*U,b=this.pos.x+M.x*x,I=this.pos.z+M.z*x,O=b,V=I,X={x:b,z:I};if(this.city.resolveCircle(X,this.radius).hit){const k=X.x-O,H=X.z-V;this.pos.x+=k,this.pos.z+=H;const lt=Math.hypot(k,H);if(lt>1e-5){const ht=k/lt,mt=H/lt,Ht=this.vx*ht+this.vz*mt;Ht<0&&(E=Math.max(E,-Ht),this.vx-=ht*Ht*1.45,this.vz-=mt*Ht*1.45,this.vx*=.86,this.vz*=.86)}}}const R=this.city.bounds;if((this.pos.x<R.min||this.pos.x>R.max||this.pos.z<R.min||this.pos.z>R.max)&&(this.pos.x=gt(this.pos.x,R.min,R.max),this.pos.z=gt(this.pos.z,R.min,R.max),this.vx*=-.3,this.vz*=-.3,E=Math.max(E,4)),E>1.5){this.lastImpact=E;const U=E*(this.spec.mass/1300)*5.5;this.takeDamage(U,null,!0),this.driver&&this.driver.isPlayer&&(this.game.audio.carHit(E/10),this.game.cameraShake=Math.min(.7,(this.game.cameraShake||0)+E*.02))}if(this.sirenOn&&this.sirenRed){this.sirenPhase+=t*9;const U=Math.sin(this.sirenPhase);this.sirenRed.emissiveIntensity=U>0?4.2:0,this.sirenBlue.emissiveIntensity=U>0?0:4.2}this.tailMat&&(this.tailMat.emissiveIntensity=a||this.throttle<-.1?2.6:.25),this.sync()}damagePenalty(){return gt(1-this.health/this.maxHealth,0,1)*.28}takeDamage(t,e,i=!1){var n,r;this.destroyed||(this.health-=t,this.health<=0&&(this.health=0,this.destroyed=!0,(r=(n=this.game).onVehicleDestroyed)==null||r.call(n,this)))}repair(){this.health=this.maxHealth,this.destroyed=!1,this.mesh.visible=!0,this.bodyGroup&&(this.bodyGroup.rotation.set(0,0,0),this.bodyGroup.scale.setScalar(1))}destroyMesh(){this.mesh.removeFromParent(),this.mesh.traverse(t=>{var e,i;t.isMesh&&t.geometry&&!og.has(t.geometry)&&((i=(e=t.geometry).dispose)==null||i.call(e))})}exitPoint(){const t={x:Math.cos(this.heading),z:-Math.sin(this.heading)},e=this.forward;for(const[i,n]of[[1,.1],[-1,.1],[1,-.6],[-1,-.6]]){const r=this.pos.x+t.x*(this.spec.width/2+.85)*i-e.x*n,a=this.pos.z+t.z*(this.spec.width/2+.85)*i-e.z*n;if(!this.city.blocked(r,a,.45))return{x:r,z:a}}return{x:this.pos.x,z:this.pos.z+2}}}function _g(){const s=Math.random();return s<.46?"sedan":s<.58?"suv":s<.68?"taxi":s<.76?"muscle":s<.82?"van":s<.86?"truck":s<.9?"sports":s<.94?"bus":"sedan"}const Ks=4.7;class yg{constructor(t,e=24){this.game=t,this.cars=[],this.count=e,this.spawnTimer=0,this.time=0,this.nodePos=(i,n)=>({x:-tt+i*zt,z:-tt+n*zt});for(let i=0;i<e;i++)this.spawnCar(this.game.player.pos.x,this.game.player.pos.z,28,150,!0)}lightGreen(t,e,i){const n=Math.abs(i.z)>.5,r=(this.game.time*.62+t*1.73+e*2.31)%17;return n?r<7.4:r>8.6&&r<16.1}spawnCar(t=0,e=0,i=55,n=220,r=!1){const a=this.game.city;for(let o=0;o<40;o++){const l=tn(1,$t-2),c=tn(1,$t-2),h=[{x:1,z:0},{x:-1,z:0},{x:0,z:1},{x:0,z:-1}].filter(y=>{const L=l+y.x,E=c+y.z;return L>0&&L<$t&&E>0&&E<$t});if(!h.length)continue;const u=_e(h),d=Q(.2,.88),f={x:-u.z,z:u.x},m=-tt+l*zt+u.x*zt*d+f.x*Ks,v=-tt+c*zt+u.z*zt*d+f.z*Ks,p=Math.hypot(m-t,v-e);if(p>n||!r&&p<i||a.blocked(m,v,2.2))continue;let g=!1;for(const y of this.cars)if(Math.hypot(y.pos.x-m,y.pos.z-v)<11){g=!0;break}if(g)continue;const M=_g(),_=this.game.spawnVehicle({type:M,x:m,z:v,heading:Math.atan2(u.x,u.z),traffic:!0});return _.tNode={i:l+u.x,j:c+u.z},_.tDir=u,_.tDesired=12.5,_.tStuck=0,this.cars.push(_),_}return null}pickNextDir(t,e,i,n){const r=[{x:1,z:0},{x:-1,z:0},{x:0,z:1},{x:0,z:-1}].filter(o=>{if(o.x===-i.x&&o.z===-i.z)return!1;const l=t+o.x,c=e+o.z;return l>0&&l<$t&&c>0&&c<$t});if(!r.length)return{x:-i.x,z:-i.z};const a=r.find(o=>o.x===i.x&&o.z===i.z);return a&&Math.random()<.58||Math.random()<.5&&a?a:_e(r)}removeCar(t){const e=this.cars.indexOf(t);e>=0&&this.cars.splice(e,1),this.game.removeVehicle(t)}update(t){this.time+=t,this.spawnTimer-=t;const e=this.game.player,i=e.pos.x,n=e.pos.z;this.spawnTimer<=0&&(this.spawnTimer=this.cars.length<this.count*.7?.45:.8,this.cars.length<this.count&&(this.spawnCar(i,n,38,165),this.cars.length<this.count*.6&&this.spawnCar(i,n,38,165)));for(let r=this.cars.length-1;r>=0;r--){const a=this.cars[r];if(a.occupied){this.cars.splice(r,1);continue}if(a.destroyed){Math.hypot(a.pos.x-i,a.pos.z-n)>120&&(this.cars.splice(r,1),this.game.removeVehicle(a));continue}if(Math.hypot(a.pos.x-i,a.pos.z-n)>265){this.cars.splice(r,1),this.game.removeVehicle(a);continue}const l=this.nodePos(a.tNode.i,a.tNode.j),c=a.tDir,h={x:-c.z,z:c.x},u=l.x+h.x*Ks,d=l.z+h.z*Ks,f=Math.hypot(u-a.pos.x,d-a.pos.z),m=Math.hypot(l.x-a.pos.x,l.z-a.pos.z);if(f<5.5||m<4&&f<9){const x=a.tNode.i,b=a.tNode.j,I=this.pickNextDir(x,b,c,a);a.tDir=I,a.tNode={i:x+I.x,j:b+I.z}}const v={x:Math.sin(a.heading),z:Math.cos(a.heading)},p=dn(Math.atan2(u-a.pos.x,d-a.pos.z)-a.heading);let g=gt(p*1.7,-1,1);const M=a.signedSpeed;let _=12.5+Math.sin(r*2.1)*1.2;(a.spec.cls==="Bus"||a.spec.cls==="Truck")&&(_=9.5),m<34&&(_=Math.min(_,8.2)),Math.abs(p)>.5&&(_=Math.min(_,6)),m>Me*.45&&m<25&&!this.lightGreen(a.tNode.i,a.tNode.j,c)&&(_=0);let y=999,L=0;const E=this.cars;for(let x=0;x<E.length;x++){const b=E[x];if(b===a||b.destroyed)continue;const I=b.pos.x-a.pos.x,O=b.pos.z-a.pos.z,V=I*v.x+O*v.z,X=Math.abs(I*Math.cos(a.heading)-O*Math.sin(a.heading));V>0&&V<15&&X<2.6&&V<y&&(y=V,L=Math.max(0,b.signedSpeed))}const T=e.inVehicle;if(T&&T!==a){const x=T.pos.x-a.pos.x,b=T.pos.z-a.pos.z,I=x*v.x+b*v.z,O=Math.abs(x*Math.cos(a.heading)-b*Math.sin(a.heading));I>0&&I<15&&O<3.2&&I<y&&(y=I,L=Math.max(0,T.signedSpeed))}y<13&&(_=Math.min(_,Math.max(0,L-.8)),y<6.5&&(_=0)),this.game.peds&&(r+Math.floor(this.time*2))%3===0&&this.game.peds.pedAhead(a,v)&&(_=Math.min(_,0));let R=0,U=!1;_<.6?(R=0,U=M>.2,M<.2&&(a.vx=a.vz=0)):M<_-.5?R=.9:M>_+.6?(R=0,U=!0):R=.25,M<.6&&_>1?(a.tStuck=(a.tStuck||0)+t,a.tStuck>3.5&&(a.tStuck=0,a.tReverse=1.1)):a.tStuck=0,a.tReverse>0&&(a.tReverse-=t,R=-1,U=!1,g=-g),a.update(t,{throttle:R,steer:g,brake:U,handbrake:!1})}}}const Mg={shirt:"#24334f",jacket:"#1f2c45",pants:"#1b2233",shoes:"#101216",belt:"#0c0e12",cap:"#1b2740",vest:"#22314a",badge:"#d8b044"},Sg={jacket:"#2a2229",shirt:"#1a161b",pants:"#22242a",shoes:"#121316",hood:"#262029",belt:"#0d0e10"};class ua{constructor(t,e={}){this.system=t,this.game=t.game,this.city=t.game.city,this.faction=e.faction||"civ",this.pos=new P(e.x||0,0,e.z||0),this.heading=e.heading??Q(0,6.28),this.speed=0,this.state="wander",this.health=e.health??(this.faction==="cop"?120:100),this.maxHealth=this.health,this.dead=!1,this.deadTimer=0,this.armed=e.armed||(this.faction==="cop"?"pistol":null),this.damage=e.damage??(this.faction==="cop"?9:11),this.accuracy=e.accuracy??(this.faction==="cop"?.42:.34),this.fireRate=e.fireRate??Q(.7,1.25),this.fireTimer=Q(.2,1.2),this.reaction=Q(.1,.3),this.loot=e.loot??0,this.name=e.name||"Civilian",this.isBoss=!!e.boss,this.route=[],this.routeIdx=0,this.idleTimer=0,this.thinkTimer=Q(0,.4),this.hasLos=!1,this.losTimer=0,this.threat=null,this.fleeTimer=0,this.cowerTimer=0,this.strafeDir=zi(.5)?1:-1,this.strafeTimer=Q(1,3),this.lastKnown=null,this.attackTimer=0,this.home=new P(this.pos.x,0,this.pos.z),this.hitCooldown=0;let i;this.faction==="cop"?i={...Mg}:this.faction==="thug"?i={...Sg,skin:_e(fr),shirt:_e(["#2a2229","#3a2222","#20262c"])}:i={skin:_e(fr),shirt:_e(nn),pants:_e(nn),hair:_e(oo),cap:zi(.18)?_e(nn):null,bag:zi(.2)?"#2b2b2b":null,longHair:zi(.3),scale:Q(.94,1.05)},this.rig=new Xc(i),this.rig.setPosition(this.pos.x,this.pos.z),this.rig.setHeading(this.heading),this.game.scene.add(this.rig.group),this.pickRoute()}pickRoute(){const t=gt(Math.floor((this.pos.x+tt)/zt),0,$t-1),e=gt(Math.floor((this.pos.z+tt)/zt),0,$t-1),i=this.city.blocks[t*$t+e];if(!i)return;const n=3,r=[{x:i.x0+n,z:i.z0+n},{x:i.x0+Gt-n,z:i.z0+n},{x:i.x0+Gt-n,z:i.z0+Gt-n},{x:i.x0+n,z:i.z0+Gt-n}],a=tn(0,3);this.route=[];for(let o=0;o<4;o++){const l=r[(a+o)%4];this.city.blocked(l.x,l.z,.5)||this.route.push(l)}this.route.length||this.route.push({x:i.x0+Gt/2,z:i.z0+Gt/2}),this.routeIdx=0,this.state=this.state==="flee"?"flee":"wander"}moveToward(t,e,i,n){const r=t-this.pos.x,a=e-this.pos.z,o=Math.hypot(r,a);if(o<.15){this.speed=Ke(this.speed,0,8,n);return}const l=Math.atan2(r,a);this.heading=this.heading+dn(l-this.heading)*gt(n*7,0,1);const c=Math.min(i,o*4);this.speed=Ke(this.speed,c,6,n),this.pos.x+=Math.sin(this.heading)*this.speed*n,this.pos.z+=Math.cos(this.heading)*this.speed*n;const h=this.city.resolveCircle(this.pos,.34),u=this.city.bounds;this.pos.x=gt(this.pos.x,u.min,u.max),this.pos.z=gt(this.pos.z,u.min,u.max),h.hit&&(this.speed*=.4)}fleeFrom(t,e,i){const n=this.pos.x-t,r=this.pos.z-e,a=Math.hypot(n,r)||1;let o=this.pos.x+n/a*30+Q(-6,6),l=this.pos.z+r/a*30+Q(-6,6);const c=this.city.bounds;o=gt(o,c.min+4,c.max-4),l=gt(l,c.min+4,c.max-4),this.moveToward(o,l,5.6,i)}updateCiv(t){if(this.state==="flee"){this.fleeTimer-=t;const i=this.threat||{x:0,z:0};this.fleeFrom(i.x,i.z,t),this.fleeTimer<=0&&(this.state="wander",this.pickRoute());return}if(this.state==="cower"){this.cowerTimer-=t,this.speed=Ke(this.speed,0,10,t),this.cowerTimer<=0&&(this.state="wander");return}if(this.state==="idle"){this.speed=Ke(this.speed,0,10,t),this.idleTimer-=t,this.idleTimer<=0&&(this.state="wander",this.pickRoute());return}const e=this.route[this.routeIdx];if(!e){this.pickRoute();return}this.moveToward(e.x,e.z,1.35+(this.faction==="civ"?Q(-.2,.35):0),t),Math.hypot(this.pos.x-e.x,this.pos.z-e.z)<1.4&&(this.routeIdx++,this.routeIdx>=this.route.length&&(this.pickRoute(),zi(.45)&&(this.state="idle",this.idleTimer=Q(1.5,5.5))))}updateHostile(t){var u,d,f,m;const e=this.game.player;if(e.dead){this.speed=Ke(this.speed,0,8,t);return}const i=e.inVehicle?e.inVehicle.pos.x:e.pos.x,n=e.inVehicle?e.inVehicle.pos.z:e.pos.z,r=Math.hypot(this.pos.x-i,this.pos.z-n);if(this.fireTimer-=t,this.losTimer-=t,this.losTimer<=0&&(this.losTimer=.28+Math.random()*.12,this.hasLos=r<55&&!this.city.lineBlocked(this.pos.x,this.pos.z,i,n)),this.hasLos&&(this.lastKnown={x:i,z:n},this.faction==="cop"&&((d=(u=this.game.police).spotPlayer)==null||d.call(u))),this.faction==="cop"&&this.game.police.searching){const v=this.game.police.lastKnown,p=Math.hypot(this.pos.x-v.x,this.pos.z-v.z);this.aim=!1,p>12?this.moveToward(v.x,v.z,3.4,t):(this.speed=Ke(this.speed,0,8,t),this.heading+=t*.45);return}if(r>50&&!this.hasLos){this.speed=Ke(this.speed,0,8,t);return}const a=this.hasLos?i:((f=this.lastKnown)==null?void 0:f.x)??i,o=this.hasLos?n:((m=this.lastKnown)==null?void 0:m.z)??n;let l=Math.atan2(a-this.pos.x,o-this.pos.z);this.heading=this.heading+dn(l-this.heading)*gt(t*9,0,1);const c=!this.armed||this.armed==="fists";let h=0;if(c?r>1.8?h=3.6:this.fireTimer<=0&&(this.fireTimer=1.1,this.attackTimer=.3,this.game.player.takeDamage&&this.game.player.takeDamage(this.damage,this),this.game.audio.shot("melee"),this.rig.hit()):(this.strafeTimer-=t,this.strafeTimer<=0&&(this.strafeTimer=Q(1.2,3.2),this.strafeDir*=-1),r>22?h=3.3:r<9?h=-2.2:h=.6,this.hasLos&&this.fireTimer<=0&&r<45&&(this.fireTimer=this.fireRate*Q(.85,1.25),this.game.combat.npcShoot(this,{x:i,z:n,damage:this.damage,accuracy:this.accuracy,weapon:this.armed}))),h!==0){const v=this.strafeDir*Math.cos(this.heading)*(c?0:.7),p=this.pos.x+Math.sin(this.heading)*h*t+v*t,g=this.pos.z+Math.cos(this.heading)*h*t+-Math.sin(this.heading)*this.strafeDir*.6*t;this.pos.x+=p-this.pos.x,this.pos.z+=g-this.pos.z,this.city.resolveCircle(this.pos,.35).hit&&(this.strafeDir*=-1,this.pos.x+=Math.sin(this.heading)*.4,this.pos.z+=Math.cos(this.heading)*.4),this.speed=Ke(this.speed,Math.abs(h),8,t)}else this.speed=Ke(this.speed,0,10,t);this.aim=this.hasLos&&!c}takeDamage(t,e){this.dead||(this.health-=t,this.rig.hit(),this.game.effects.blood(this.pos.x,1.5,this.pos.z,null),this.faction==="civ"?(this.state="flee",this.threat=e!=null&&e.pos?{x:e.pos.x,z:e.pos.z}:{x:this.game.player.pos.x,z:this.game.player.pos.z},this.fleeTimer=Q(8,14)):this.faction==="cop"&&(this.hasLos=!0),this.health<=0&&this.die(e))}die(t){this.dead=!0,this.deathTimer=0,this.rig.dead=!0,this.rig.group.visible=!0,this.speed=0,this.game.effects.blood(this.pos.x,1.2,this.pos.z,null),this.game.audio.shot("melee"),this.loot>0&&this.game.addMoney(this.loot,`${this.name} dropped`),this.game.onPedKilled(this,t)}dispose(){this.rig.group.removeFromParent()}}class bg{constructor(t,e=36){this.game=t,this.city=t.city,this.peds=[],this.targetCivs=e,this.spawnTimer=0,this.hitTimer=0;for(let i=0;i<Math.min(24,e);i++)this.spawnCivilian(t.player.pos.x,t.player.pos.z,!0)}spawnCivilian(t,e,i=!1){for(let n=0;n<30;n++){const r=tn(0,$t-1),a=tn(0,$t-1),o=this.city.blocks[r*$t+a];if(!o)continue;const l=tn(0,3);let c,h;l===0?(c=o.x0+Q(4,Gt-4),h=o.z0+1.8):l===1?(c=o.x0+Q(4,Gt-4),h=o.z0+Gt-1.8):l===2?(c=o.x0+1.8,h=o.z0+Q(4,Gt-4)):(c=o.x0+Gt-1.8,h=o.z0+Q(4,Gt-4));const u=Math.hypot(c-t,h-e);if(i){if(u>145)continue}else if(u<45||u>160)continue;if(this.city.blocked(c,h,.5))continue;let d=!1;for(const m of this.peds)if(Math.hypot(m.pos.x-c,m.pos.z-h)<2.2){d=!0;break}if(d)continue;const f=new ua(this,{faction:"civ",x:c,z:h,heading:Q(0,6.28)});return this.peds.push(f),f}return null}spawnEnemy(t,e,i={}){const n=new ua(this,{faction:i.faction||"thug",x:t,z:e,health:i.health??100,armed:i.armed??"pistol",damage:i.damage??10,accuracy:i.accuracy??.32,fireRate:i.fireRate??Q(.75,1.3),loot:i.loot??tn(50,250),boss:i.boss,name:i.name||"Crew Member"});return i.boss&&(n.health=i.health??500,n.maxHealth=n.health,n.rig.group.scale.setScalar(1.08)),n.home.set(t,0,e),this.peds.push(n),n}spawnCop(t,e,i={}){const n=new ua(this,{faction:"cop",x:t,z:e,health:i.health??120,armed:"pistol",damage:i.damage??9,accuracy:i.accuracy??.42,loot:0,name:"N.B.P.D. Officer"});return this.peds.push(n),n}panic(t,e,i=30){for(const n of this.peds)n.dead||n.faction!=="civ"||Math.hypot(n.pos.x-t,n.pos.z-e)<i&&(n.threat={x:t,z:e},zi(.72)?(n.state="flee",n.fleeTimer=Q(7,14)):(n.state="cower",n.cowerTimer=Q(4,8)))}pedAhead(t,e){for(const i of this.peds){if(i.dead)continue;const n=i.pos.x-t.pos.x,r=i.pos.z-t.pos.z,a=n*e.x+r*e.z,o=Math.abs(n*Math.cos(t.heading)-r*Math.sin(t.heading));if(a>0&&a<8&&o<2.2)return i}return null}update(t){const e=this.game.player;this.spawnTimer-=t,this.hitTimer-=t;let i=0;for(const n of this.peds)!n.dead&&n.faction==="civ"&&i++;this.spawnTimer<=0&&(this.spawnTimer=.3,i<this.targetCivs&&this.spawnCivilian(e.pos.x,e.pos.z));for(let n=this.peds.length-1;n>=0;n--){const r=this.peds[n],a=Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z);if(r.dead){if(r.deathTimer+=t,r.rig.update(t,{speed:0}),r.deathTimer>28&&r.faction==="civ"){r.dispose(),this.peds.splice(n,1);continue}}else r.faction==="civ"?r.updateCiv(t):r.updateHostile(t),r.rig.setPosition(r.pos.x,r.pos.z,r.pos.y||0),r.rig.setHeading(r.heading),r.rig.update(t,{speed:r.speed,aim:!!r.aim});if(r.faction==="civ"&&a>230){r.dispose(),this.peds.splice(n,1);continue}r.faction==="cop"&&!r.dead&&a>170&&this.game.police.wanted===0&&(r.dispose(),this.peds.splice(n,1))}if(this.hitTimer<=0){this.hitTimer=.12;for(const n of this.game.vehicles){if(n.destroyed)continue;const r=n.signedSpeed;if(!(Math.abs(r)<5))for(const a of this.peds){if(a.dead)continue;const o=n.forward,l=a.pos.x-n.pos.x,c=a.pos.z-n.pos.z,h=l*o.x+c*o.z,u=Math.abs(l*Math.cos(n.heading)-c*Math.sin(n.heading));if(Math.abs(h)<n.spec.len/2+.3&&u<n.spec.width/2+.35){const d=n.driver&&n.driver.isPlayer;a.takeDamage(Math.abs(r)*16,d?this.game.player:null),a.rig.hit(),this.game.effects.spark(a.pos.x,1,a.pos.z,{x:o.x,y:.6,z:o.z}),this.game.audio.carHit(1.2),a.pos.x+=o.x*2.2,a.pos.z+=o.z*2.2,d&&!a.dead&&(this.game.police.reportCrime(1,e.pos.x,e.pos.z),this.game.toast("Hit and run witnessed","bad"));break}}}}}clearHostiles(){for(let t=this.peds.length-1;t>=0;t--){const e=this.peds[t];(e.faction==="thug"||e.faction==="cop")&&(e.dispose(),this.peds.splice(t,1))}}clearCops(){for(let t=this.peds.length-1;t>=0;t--){const e=this.peds[t];e.faction==="cop"&&(e.dispose(),this.peds.splice(t,1))}}}const Si={fists:{id:"fists",name:"Unarmed",type:"Melee",damage:18,rate:.42,range:2.4,spread:0,mag:0,auto:!1,sound:"melee",icon:"✊",short:"FISTS"},pistol:{id:"pistol",name:"9mm Sidearm",type:"Pistol",damage:26,rate:.26,range:70,spread:.012,mag:12,auto:!1,sound:"pistol",icon:"⌐",short:"PISTOL",reloadTime:1.1},smg:{id:"smg",name:"VX-9 SMG",type:"Submachine Gun",damage:15,rate:.075,range:60,spread:.035,mag:30,auto:!0,sound:"smg",icon:"⌐",short:"SMG",reloadTime:1.35},shotgun:{id:"shotgun",name:"Marlin 12",type:"Shotgun",damage:13,pellets:8,rate:.85,range:32,spread:.09,mag:8,auto:!1,sound:"shotgun",icon:"⌐",short:"SHOTGUN",reloadTime:1.9},rifle:{id:"rifle",name:"AR-7 Carbine",type:"Rifle",damage:33,rate:.15,range:150,spread:.008,mag:25,auto:!0,sound:"rifle",icon:"⌐",short:"RIFLE",reloadTime:1.7}},da=["fists","pistol","smg","shotgun","rifle"];function jl(s,t,e,i){const n=s.x-e.x,r=s.y-e.y,a=s.z-e.z,o=n*t.x+r*t.y+a*t.z,l=n*n+r*r+a*a-i*i,c=o*o-l;if(c<0)return null;const h=-o-Math.sqrt(c);return h>0?h:null}class wg{constructor(t){this.game=t,this.current="pistol",this.cooldown=0,this.reloadTimer=0,this.reloadTotal=0,this.meleeAnim=0,this.shotsFired=0,this.inventory={fists:{owned:!0,ammo:0,reserve:0},pistol:{owned:!0,ammo:12,reserve:48},smg:{owned:!1,ammo:0,reserve:0},shotgun:{owned:!1,ammo:0,reserve:0},rifle:{owned:!1,ammo:0,reserve:0}},this.lastShotAt=0,this.hitFlash=0}get weapon(){return Si[this.current]}get state(){return this.inventory[this.current]}get ammoText(){if(this.weapon.id==="fists")return{ammo:"—",reserve:"",reloading:!1};const e=this.state;return this.reloadTimer>0?{ammo:"···",reserve:e.reserve,reloading:!0}:{ammo:e.ammo,reserve:e.reserve,reloading:!1}}hasWeapon(t){var e;return(e=this.inventory[t])==null?void 0:e.owned}giveWeapon(t,e=0,i=0){const n=this.inventory[t];n&&(n.owned=!0,e&&(n.ammo=Math.min(Si[t].mag*3,n.ammo+e)),i&&(n.reserve+=i),this.equip(t))}equip(t){var e,i;return(e=this.inventory[t])!=null&&e.owned?(this.current=t,this.reloadTimer=0,this.cooldown=.15,(i=this.game.hud)==null||i.setWeapon(),this.game.audio.ui("click"),!0):!1}cycle(t=1){const e=da.filter(n=>this.inventory[n].owned);if(e.length<=1)return;let i=e.indexOf(this.current);i=(i+t+e.length)%e.length,this.equip(e[i])}startReload(){const t=this.weapon;if(t.id==="fists"||this.reloadTimer>0)return;const e=this.state;e.ammo>=t.mag||e.reserve<=0||(this.reloadTimer=t.reloadTime,this.reloadTotal=t.reloadTime,this.game.audio.reload())}update(t,e){var n;if(this.cooldown=Math.max(0,this.cooldown-t),this.hitFlash=Math.max(0,this.hitFlash-t*4),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0)){const r=this.weapon,a=this.state,o=r.mag-a.ammo,l=Math.min(o,a.reserve);a.ammo+=l,a.reserve-=l,(n=this.game.hud)==null||n.setWeapon()}if(this.game.cutscene||this.game.uiBlocking||this.game.player.dead)return;const i=["Digit1","Digit2","Digit3","Digit4","Digit5"];for(let r=0;r<i.length;r++)e.wasPressed(i[r])&&this.equip(da[r]);e.wasPressed("KeyQ")&&this.cycle(1),e.wasPressed("KeyR")&&this.startReload(),e.mouse.wheel&&!this.game.wheelOpen&&this.cycle(e.mouse.wheel>0?1:-1),!this.game.player.inVehicle&&this.cooldown<=0&&e.fireHeld&&(this.weapon.auto?this.fire():e.mouse.leftPressed&&this.fire())}fire(){var c;const t=this.weapon,e=this.game.player,i=this.state;if(t.id==="fists"){this.melee(),this.cooldown=t.rate;return}if(i.ammo<=0){this.game.audio.ui("error"),this.startReload(),this.cooldown=.3;return}i.ammo--,this.cooldown=t.rate,this.shotsFired++,this.game.audio.shot(t.sound);const n=e.getAimRay(),r=n.dir.clone(),a=t.spread*(e.aiming?.55:1.7)*(e.speed>5?1.35:1);r.x+=Q(-a,a),r.y+=Q(-a,a)*.7,r.z+=Q(-a,a),r.normalize();const o=new P(e.pos.x,1.4,e.pos.z).add(r.clone().multiplyScalar(.9));this.game.effects.muzzle(o,r),this.game.cameraShake=Math.max(this.game.cameraShake,.08),e.camPitch=gt(e.camPitch-.004,-.3,1.05);const l=t.pellets||1;for(let h=0;h<l;h++){const u=r.clone();l>1&&(u.x+=Q(-a,a),u.y+=Q(-a,a)*.6,u.z+=Q(-a,a),u.normalize());const d=this.castRay(n.origin,u,t.range,e);this.applyHit(d,u,t,o)}this.alertWitnesses(),(c=this.game.hud)==null||c.setWeapon()}melee(){var a;const t=this.game.player,e=t.pos,i=t.getAimRay().dir;let n=null,r=3.2;for(const o of this.game.peds.peds){if(o.dead)continue;const l=o.pos.x-e.x,c=o.pos.z-e.z,h=Math.hypot(l,c);h>r||l/h*i.x+c/h*i.z<.2||(n=o,r=h)}if(t.rig.armR.rotation.x=-2,this.game.audio.shot("melee"),this.game.cameraShake=Math.max(this.game.cameraShake,.1),n)if(n.takeDamage(Si.fists.damage,t),this.game.effects.blood(n.pos.x,1.4,n.pos.z,i),(a=this.game.hud)==null||a.hitmarker(),this.game.audio.hitmark(),this.game.peds.panic(n.pos.x,n.pos.z,18),n.faction==="civ"||n.faction==="cop")this.game.police.reportCrime(.8,e.x,e.z);else{let o=!1;for(const l of this.game.peds.peds)if(!l.dead&&l.faction==="civ"&&Math.hypot(l.pos.x-e.x,l.pos.z-e.z)<24){o=!0;break}o&&this.game.police.reportCrime(.4,e.x,e.z)}}castRay(t,e,i,n){let r=i,a=null;for(const l of this.game.peds.peds){if(l.dead)continue;const c={x:l.pos.x,y:1.05,z:l.pos.z},h=jl(t,e,c,l.isBoss?.8:.58);h!==null&&h<r&&(r=h,a={type:"ped",ped:l,t:h})}for(const l of this.game.vehicles){if(l===n.inVehicle)continue;const c=jl(t,e,{x:l.pos.x,y:.75,z:l.pos.z},Math.max(1.15,l.spec.width*.74));c!==null&&c<r&&(r=c,a={type:"vehicle",vehicle:l,t:c})}const o=Math.min(80,Math.ceil(r/1.4));for(let l=1;l<=o;l++){const c=l/o*r,h=t.x+e.x*c,u=t.z+e.z*c;if(this.game.city.isSolidPoint(h,u)){r=c,a={type:"wall",t:c};break}}return{...a||{type:"miss",t:r},point:t.clone().add(e.clone().multiplyScalar(r))}}applyHit(t,e,i,n){var r;t.type==="ped"?(t.ped.takeDamage(i.damage*Q(.9,1.12),this.game.player),this.game.effects.blood(t.point.x,t.point.y,t.point.z,e),(r=this.game.hud)==null||r.hitmarker(),this.game.audio.hitmark(),this.game.effects.tracer(n,t.point),t.ped.faction==="cop"&&!t.ped.dead&&this.game.police.reportCrime(1,this.game.player.pos.x,this.game.player.pos.z),t.ped.dead&&(t.ped.faction==="civ"||t.ped.faction==="cop")&&this.game.police.reportCrime(1.5,this.game.player.pos.x,this.game.player.pos.z)):t.type==="vehicle"?(t.vehicle.takeDamage(i.damage*1.4,this.game.player),this.game.effects.spark(t.point.x,t.point.y,t.point.z,{x:-e.x,y:.5,z:-e.z}),this.game.effects.tracer(n,t.point),this.game.audio.carHit(.5),t.vehicle.isPolice&&this.game.police.reportCrime(1.2,this.game.player.pos.x,this.game.player.pos.z)):t.type==="wall"?(this.game.effects.spark(t.point.x,t.point.y,t.point.z,{x:-e.x,y:.4,z:-e.z}),this.game.effects.tracer(n,t.point)):this.game.effects.tracer(n,t.point)}npcShoot(t,e){const i=this.game.player,n=new P(t.pos.x,1.42,t.pos.z),r=i.inVehicle?new P(i.inVehicle.pos.x,1,i.inVehicle.pos.z):new P(i.pos.x,1.15,i.pos.z),a=n.distanceTo(r);if(a>70)return;const o=r.clone().sub(n).normalize(),l=n.clone().add(o.clone().multiplyScalar(.5)),c=Si[e.weapon]||Si.pistol;if(this.game.city.lineBlocked(n.x,n.z,r.x,r.z))return;a<90&&this.game.audio.shot(c.sound),this.game.effects.muzzle(l,o);const h=e.accuracy*gt(1.25-a/80,.25,1),u=zi(h),d=r.clone();u||(d.x+=Q(-1.6,1.6),d.y+=Q(-.8,1.4),d.z+=Q(-1.6,1.6)),this.game.effects.tracer(l,d,16756848),u?i.inVehicle?(i.inVehicle.takeDamage(e.damage*1.6,null),this.game.effects.spark(r.x,1.3,r.z,{x:-o.x,y:.4,z:-o.z}),zi(.35)&&i.takeDamage(e.damage*.25,t)):(i.takeDamage(e.damage*Q(.85,1.25),t),this.game.effects.blood(r.x,1.2,r.z,o)):this.game.effects.spark(d.x,d.y,d.z,{x:-o.x,y:.4,z:-o.z}),this.game.peds.panic(t.pos.x,t.pos.z,22)}alertWitnesses(){let t=!1;for(const e of this.game.peds.peds){if(e.dead||e.faction!=="civ")continue;Math.hypot(e.pos.x-this.game.player.pos.x,e.pos.z-this.game.player.pos.z)<38&&(t=!0,e.state="flee",e.threat={x:this.game.player.pos.x,z:this.game.player.pos.z},e.fleeTimer=Q(7,12))}t&&this.game.police.reportCrime(.6,this.game.player.pos.x,this.game.player.pos.z)}addAmmoAll(){for(const t of da){const e=Si[t],i=this.inventory[t];!i.owned||t==="fists"||(i.reserve+=e.mag*3)}}reset(){this.current="pistol",this.reloadTimer=0,this.inventory={fists:{owned:!0,ammo:0,reserve:0},pistol:{owned:!0,ammo:12,reserve:48},smg:{owned:!1,ammo:0,reserve:0},shotgun:{owned:!1,ammo:0,reserve:0},rifle:{owned:!1,ammo:0,reserve:0}}}}class Eg{constructor(t){this.game=t,this.wanted=0,this.units=[],this.lastKnown={x:0,z:0},this.seenTimer=0,this.decayTimer=0,this.searching=!1,this.crimeCooldown=0,this.footSpawnTimer=2,this.carSpawnTimer=1,this.roadblockTimer=18,this.heli=null,this.sirenPoll=0,this.unitTimer=0,this.maxFoot=9}reportCrime(t,e,i){var r;if(this.game.godMode||this.crimeCooldown>0&&t<=.6)return;this.crimeCooldown=1.1;const n=this.wanted;this.wanted=gt(this.wanted+t,0,5),this.lastKnown={x:e,z:i},this.seenTimer=Math.max(this.seenTimer,4.5),this.searching=!1,this.decayTimer=0,this.wanted>n&&((r=this.game.hud)==null||r.wantedFlash(),this.game.audio.sirenBeep(),this.wanted>=3&&n<3&&this.game.toast("Units are setting up roadblocks","bad"),this.wanted>=4&&n<4&&this.game.toast("Air support inbound","bad"))}spotPlayer(){const t=this.game.player;this.lastKnown={x:t.pos.x,z:t.pos.z},this.seenTimer=Math.max(this.seenTimer,3.6),this.searching=!1,this.decayTimer=0}setWanted(t){this.wanted=gt(t,0,5),t===0?this.clear(!0):(this.seenTimer=4,this.searching=!1)}clear(t=!1){this.wanted=0,this.searching=!1,this.decayTimer=0,this.seenTimer=0;for(const e of this.units)e.car&&!e.car.occupied&&this.game.removeVehicle(e.car);this.units.length=0,this.game.peds.clearCops(),this.heli&&(this.heli.group.removeFromParent(),this.heli=null),this.game.audio.setSiren(!1,0),t||this.game.toast("You lost the police","good")}_spawnUnit(){const t=this.game.player,e=this.game.city.randomRoadPoint(t.pos.x,t.pos.z,80,210);if(!e||this.game.city.blocked(e.x,e.z,2)||this.units.some(u=>Math.hypot(u.car.pos.x-e.x,u.car.pos.z-e.z)<12))return;let i,n,r,a=e.x,o=e.z;if(e.vertical){i=Math.round((e.line+tt)/zt);const u=gt(Math.floor((e.z+tt)/zt),0,$t-1),d=t.pos.z>e.z?1:-1;r={x:0,z:d},n=gt(d>0?u+1:u,1,$t-1),a=e.line-d*4.7}else{n=Math.round((e.line+tt)/zt);const u=gt(Math.floor((e.x+tt)/zt),0,$t-1),d=t.pos.x>e.x?1:-1;r={x:d,z:0},i=gt(d>0?u+1:u,1,$t-1),o=e.line+d*4.7}const l=Math.atan2(r.x,r.z),c=this.game.spawnVehicle({type:"police",x:a,z:o,heading:l,cop:!0});c.sirenOn=!0,c.setLights(this.game.environment.night>.3),c.tDir=r,c.tNode={i,j:n};const h={car:c,deployed:!1,idle:0,stuck:0,reverse:0,navDone:!1};this.units.push(h)}_nextPursuitDir(t,e,i){const n=[{x:1,z:0},{x:-1,z:0},{x:0,z:1},{x:0,z:-1}].filter(c=>{const h=t.tNode.i+c.x,u=t.tNode.j+c.z;return!(h<1||h>$t-1||u<1||u>$t-1||c.x===-t.tDir.x&&c.z===-t.tDir.z)});if(!n.length)return{x:-t.tDir.x,z:-t.tDir.z};let r=n[0],a=1/0;const o=-tt+t.tNode.i*zt,l=-tt+t.tNode.j*zt;for(const c of n){const h=o+c.x*zt,u=l+c.z*zt;let d=Math.abs(h-e)+Math.abs(u-i);c.x===t.tDir.x&&c.z===t.tDir.z&&(d-=22),d<a&&(a=d,r=c)}return r}_deployUnit(t){if(t.deployed)return;t.deployed=!0;const e=t.car,i=e.exitPoint(),n=this.game.peds.spawnCop(i.x,i.z),r={x:Math.cos(e.heading),z:-Math.sin(e.heading)},a=this.game.peds.spawnCop(e.pos.x-r.x*2.2,e.pos.z-r.z*2.2);for(const o of[n,a])o&&(o.pos.x+=Q(-.5,.5),o.pos.z+=Q(-.5,.5),o.rig.setPosition(o.pos.x,o.pos.z))}_spawnFootCop(){const t=this.game.player;for(let e=0;e<34;e++){const i=Math.random()*ao,n=Q(50,120),r=t.pos.x+Math.cos(i)*n,a=t.pos.z+Math.sin(i)*n;if(!(Math.abs(r)>tt+60||Math.abs(a)>tt+60)&&!this.game.city.blocked(r,a,.6)){this.game.peds.spawnCop(r,a);return}}}_spawnRoadblock(){const t=this.game.player,e=this.game.city.randomRoadPoint(t.pos.x,t.pos.z,80,150);if(!e)return;const i=e.vertical?Math.PI/2:0;for(let n=0;n<2;n++){const r=e.x+(e.vertical?0:n*4-2),a=e.z+(e.vertical?n*4-2:0);if(this.game.city.blocked(r,a,2))continue;const o=this.game.spawnVehicle({type:"police",x:r,z:a,heading:i,cop:!0,parked:!0});o.sirenOn=!0,o.vx=0,o.vz=0,this.units.push({car:o,deployed:!0,parked:!0,idle:0,stuck:0,reverse:0});for(let l=0;l<2;l++){const c=this.game.peds.spawnCop(r+Q(-3,3),a+Q(-3,3));c&&(c.hasLos=!0)}}this.game.toast("Roadblock ahead","bad")}_makeHeli(){const t=new Ae,e=new Nt({color:1844784,roughness:.45,metalness:.6}),i=new Nt({color:856342,roughness:.5,metalness:.4}),n=new st(new Ct(2.2,1.7,4.6),e);t.add(n);const r=new st(new Ct(1.9,1,1.2),e);r.position.set(0,-.2,2.6),t.add(r);const a=new st(new Ct(1.9,.7,.9),new Nt({color:727586,roughness:.1,metalness:.9}));a.position.set(0,.3,2.5),t.add(a);const o=new st(new Ct(.45,.4,3.4),e);o.position.set(0,.3,-3.4),t.add(o);const l=new st(new Ct(.12,1.1,.8),i);l.position.set(0,1.1,-4.2),t.add(l);const c=new st(new Ct(9,.06,.5),i);c.position.set(0,1,0),t.add(c);const h=new st(new Ct(.5,.06,9),i);h.position.set(0,1,0),t.add(h);for(const f of[-1,1]){const m=new st(new Ct(.12,.12,2.6),i);m.position.set(f*1.1,-1,.2),t.add(m)}const u=new Wc(13625087,140,160,.16,.55,1.2);u.position.set(0,-.6,2);const d=new he;t.add(u,d),u.target=d,t.position.set(0,55,0),this.game.scene.add(t),this.heli={group:t,rotor:c,rotor2:h,light:u,target:d,angle:0}}update(t){var l;const e=this.game.player;if(this.crimeCooldown=Math.max(0,this.crimeCooldown-t),this.unitTimer+=t,this.wanted<=0){(this.units.length||this.heli)&&this.clear(!0);return}this.lastKnown={x:e.pos.x,z:e.pos.z};let i=!1;if(!e.dead){for(const c of this.game.peds.peds){if(c.dead||c.faction!=="cop")continue;if(Math.hypot(c.pos.x-e.pos.x,c.pos.z-e.pos.z)<65&&!this.game.city.lineBlocked(c.pos.x,c.pos.z,e.pos.x,e.pos.z)){i=!0;break}}if(!i)for(const c of this.units){if(c.car.destroyed)continue;if(Math.hypot(c.car.pos.x-e.pos.x,c.car.pos.z-e.pos.z)<45&&!this.game.city.lineBlocked(c.car.pos.x,c.car.pos.z,e.pos.x,e.pos.z)){i=!0;break}}}if(i)this.seenTimer=4,this.searching=!1,this.decayTimer=0;else if(this.seenTimer-=t,this.seenTimer<=0){this.searching=!0,this.decayTimer+=t;const c=9+this.wanted*2.5;if(this.decayTimer>c&&(this.wanted=Math.max(0,this.wanted-1),this.decayTimer=0,this.game.toast(this.wanted>0?"Wanted level reduced":"You lost the police","good"),this.wanted===0)){this.clear(!0);return}}const n=this.game.peds.peds.filter(c=>c.faction==="cop"&&!c.dead).length,r=Math.min(this.maxFoot,1+this.wanted*2);this.footSpawnTimer-=t,n<r&&this.footSpawnTimer<=0&&(this.footSpawnTimer=2.6,this._spawnFootCop());const a=this.units.filter(c=>!c.car.occupied);this.carSpawnTimer-=t;const o=Math.min(4,this.wanted+(this.wanted>=3?1:0));a.length<o&&this.carSpawnTimer<=0&&(this.carSpawnTimer=3.2,this._spawnUnit());for(let c=this.units.length-1;c>=0;c--){const h=this.units[c],u=h.car;if(u.occupied){this.units.splice(c,1);continue}if(u.destroyed){this.units.splice(c,1);continue}if(h.parked){u.update(t,{throttle:0,steer:0,brake:!0});continue}if(h.deployed){u.update(t,{throttle:0,steer:0,brake:!0});continue}const d=e.pos.x-u.pos.x,f=e.pos.z-u.pos.z,m=Math.hypot(d,f);if(m>340){this.units.splice(c,1),this.game.removeVehicle(u);continue}const v=this.searching?this.lastKnown.x:e.pos.x,p=this.searching?this.lastKnown.z:e.pos.z,g=Math.atan2(v-u.pos.x,p-u.pos.z),M=dn(g-u.heading);if(!h.deployed&&m<26&&this.game.city.lineBlocked(u.pos.x,u.pos.z,e.pos.x,e.pos.z)===!1){u.update(t,{throttle:0,steer:0,brake:!0}),Math.abs(u.signedSpeed)<3&&this._deployUnit(h);continue}let _,y=1,L=!1,E=v,T=p;const R=!this.game.city.lineBlocked(u.pos.x,u.pos.z,e.pos.x,e.pos.z);if(m>55||!R){u.tNode||(u.tNode={i:gt(Math.round((u.pos.x+tt)/zt),1,$t-1),j:gt(Math.round((u.pos.z+tt)/zt),1,$t-1)},u.tDir={x:1,z:0});const U=u.tDir,x={x:-U.z,z:U.x},b=-tt+u.tNode.i*zt,I=-tt+u.tNode.j*zt,O=b+x.x*4.7,V=I+x.z*4.7;if(Math.hypot(O-u.pos.x,V-u.pos.z)<7.5){const F=this._nextPursuitDir(u,v,p);u.tDir=F,u.tNode={i:u.tNode.i+F.x,j:u.tNode.j+F.z}}E=O,T=V;const X=dn(Math.atan2(E-u.pos.x,T-u.pos.z)-u.heading);_=gt(X*1.9,-1,1),Math.abs(X)>.9&&(y=.35)}else _=gt(M*1.9,-1,1);m<22?(y=0,L=!0):m<34&&R&&(y=Math.min(y,.4)),u.tStuck===void 0&&(u.tStuck=0),h.reverse>0?(h.reverse-=t,y=-1,L=!1,_=-_):Math.abs(u.signedSpeed)<1.2?(h.stuck+=t,h.stuck>1.8&&(h.stuck=0,h.reverse=1.2)):h.stuck=0,u.update(t,{throttle:y,steer:_,brake:L}),u.sirenOn=!0}if(this.wanted>=3&&(this.roadblockTimer-=t,this.roadblockTimer<=0&&(this.roadblockTimer=26,this._spawnRoadblock())),this.wanted>=4){this.heli||this._makeHeli();const c=this.heli;c.angle+=t*.32;const h=62,u=e.pos.x+Math.cos(c.angle)*h,d=e.pos.z+Math.sin(c.angle)*h;c.group.position.x+=(u-c.group.position.x)*Math.min(1,t*1.6),c.group.position.z+=(d-c.group.position.z)*Math.min(1,t*1.6),c.group.position.y+=(52-c.group.position.y)*Math.min(1,t*1.5),c.group.lookAt(e.pos.x,0,e.pos.z),c.rotor.rotation.y+=t*40,c.rotor2.rotation.y+=t*40,c.target.position.set(e.pos.x,0,e.pos.z)}else this.heli&&(this.heli.group.removeFromParent(),this.heli=null);if(this.sirenPoll-=t,this.sirenPoll<=0){this.sirenPoll=.5;let c=999;for(const h of this.units)c=Math.min(c,Math.hypot(h.car.pos.x-e.pos.x,h.car.pos.z-e.pos.z));for(const h of this.game.peds.peds)h.faction==="cop"&&!h.dead&&(c=Math.min(c,Math.hypot(h.pos.x-e.pos.x,h.pos.z-e.pos.z)));this.game.audio.setSiren(this.wanted>0&&!this.searching,gt(1-c/140,.05,1))}(l=this.game.hud)==null||l.setWanted(this.wanted,this.searching)}}const $s=75e3;class Tg{constructor(t){this.game=t,this.time=0,this.race=null,this.locations=[{id:"guns",kind:"guns",name:"LOCK & LOAD",sub:"Firearms & Armor",pos:{x:-39,z:39},color:7332863,radius:3.2},{id:"clothes",kind:"clothes",name:"THREADS",sub:"Clothing",pos:{x:65,z:-143},color:7332863,radius:3.2},{id:"paint",kind:"paint",name:"CHROME & CO.",sub:"Paint & Repair",pos:{x:377,z:-143},color:7332863,radius:3.2},{id:"food",kind:"food",name:"PIER 9 DINER",sub:"Hot food",pos:{x:65,z:377},color:7332863,radius:3.2},{id:"atm",kind:"atm",name:"NOVARA TRUST ATM",sub:"Deposit & withdraw",pos:{x:65,z:65},color:10407935,radius:2.8},{id:"garage",kind:"garage",name:"CALLOWAY GARAGE",sub:"Repair & respray",pos:{x:247,z:-559},color:7332863,radius:3.2},{id:"dealer",kind:"dealer",name:"VELOCE MOTORS",sub:"Premium vehicles",pos:{x:65,z:-39},color:7332863,radius:3.2},{id:"race",kind:"race",name:"STREET RACE",sub:"Novara circuit",pos:{x:-351,z:-455},color:16757575,radius:4},{id:"property",kind:"property",name:"CORAL STRAND CONDO",sub:"Waterfront property",pos:{x:500,z:700},color:7208880,radius:4}],this.markers=[],this.buildMarkers(),this.raceRoute=[{x:-364,z:-260},{x:-156,z:-260},{x:52,z:-52},{x:260,z:156},{x:52,z:260},{x:-156,z:52},{x:-52,z:260},{x:-364,z:364}]}buildMarkers(){for(const t of this.locations){const e=new Ae,i=new cn({color:t.color,transparent:!0,opacity:.14,blending:an,depthWrite:!1,side:Qe}),n=new st(new Ue(1,1.3,7,12,1,!0),i);n.position.y=3.5,e.add(n);const r=new Mr(1.7,.05,5,28);r.rotateX(-Math.PI/2);const a=new st(r,new cn({color:t.color,transparent:!0,opacity:.55}));a.position.y=.06,e.add(a);const o=new st(new yr(.34),new Nt({color:t.color,emissive:t.color,emissiveIntensity:1.2,roughness:.3}));o.position.y=2.4,e.add(o),e.position.set(t.pos.x,0,t.pos.z),this.game.scene.add(e),this.markers.push({group:e,beam:n,ring:a,gem:o,beamMat:i,loc:t})}}getBlips(){const t=[];for(const e of this.locations)e.kind==="property"&&this.game.flags.beachHouse||t.push({x:e.pos.x,z:e.pos.z,type:e.kind==="property"?"property":e.kind==="race"?"race":"shop",name:e.name});return t}nearest(t,e,i=3.6){let n=null,r=i;for(const a of this.locations){if(a.kind==="property"&&this.game.flags.beachHouse)continue;const o=Math.hypot(a.pos.x-t,a.pos.z-e);o<r&&(r=o,n=a)}return n}promptFor(t){return t?t.kind==="race"?{key:"E",text:"Start street race",sub:this.race?"Race in progress":"4 checkpoints · $3,500"}:t.kind==="property"?{key:"E",text:"View beachfront condo",sub:ge($s)}:t.kind==="food"?{key:"E",text:"Grab a meal",sub:"$25 · restores health"}:{key:"E",text:`Enter ${t.name}`,sub:t.sub}:null}interact(t){if(t)switch(t.kind){case"guns":this.game.hud.openShop(()=>this.shopData("guns"));break;case"clothes":this.game.hud.openShop(()=>this.shopData("clothes"));break;case"paint":this.game.hud.openShop(()=>this.shopData("paint"));break;case"dealer":this.game.hud.openShop(()=>this.shopData("dealer"));break;case"garage":this.game.hud.openShop(()=>this.shopData("garage"));break;case"atm":this.game.hud.openShop(()=>this.shopData("atm"));break;case"food":this.game.spendMoney(25)?(this.game.player.heal(60),this.game.audio.ui("buy"),this.game.toast("Hot meal · health restored","good"),this.game.hud.setHealth()):(this.game.audio.ui("error"),this.game.toast("Not enough cash","bad"));break;case"race":this.startRace(t);break;case"property":this.game.hud.openShop(()=>this.shopData("property"));break}}shopHeader(){return{wallet:this.game.money,bank:this.game.bank}}shopData(t){const e=this.game,i=this.locations.find(a=>a.kind===t),n={kicker:(i==null?void 0:i.sub)||"NOVARA BAY",title:(i==null?void 0:i.name)||"SHOP",wallet:e.money,bank:e.bank},r=e.combat.inventory;if(t==="guns"){const a=(o,l,c,h)=>{const d=r[o].owned;return{id:o,name:l,desc:c,price:d?350:h,priceLabel:d?"AMMO":ge(h),owned:d,actionLabel:d?"Buy ammo + armor":"Buy",onBuy:()=>e.spendMoney(d?350:h)?(e.combat.giveWeapon(o,30,60),d&&e.player.addArmor(50),e.audio.ui("buy"),e.toast(`${l} acquired`,"good"),e.hud.setHealth(),!0):(e.audio.ui("error"),!1)}};return{...n,categories:[{name:"FIREARMS",items:[a("pistol","9MM SIDEARM","Reliable. Quiet enough.",800),a("smg","VX-9 SMG","Fast, loud, inaccurate.",3500),a("shotgun","MARLIN 12","Room clearing, close range.",5e3),a("rifle","AR-7 CARBINE","Precision at distance.",9e3)]},{name:"PROTECTION",items:[{id:"armor",name:"BODY ARMOR",desc:"Absorbs 100 points of damage.",price:1200,priceLabel:ge(1200),onBuy:()=>e.spendMoney(1200)?(e.player.addArmor(100),e.audio.ui("buy"),e.toast("Body armor equipped","good"),e.hud.setHealth(),!0):(e.audio.ui("error"),!1)}]}]}}if(t==="clothes"){const a=Object.entries(e.playerOutfits||{}).map(([o,l])=>({id:o,name:l.label,desc:"Full outfit",price:o==="rex"?0:450,priceLabel:o==="rex"?"OWNED":ge(450),owned:e.ownedOutfits.includes(o),onBuy:()=>e.ownedOutfits.includes(o)?(e.player.setOutfit(o),e.toast("Outfit equipped","good"),!0):e.spendMoney(450)?(e.ownedOutfits.push(o),e.player.setOutfit(o),e.audio.ui("buy"),e.toast(`${l.label} acquired`,"good"),!0):(e.audio.ui("error"),!1)}));return{...n,categories:[{name:"OUTFITS",items:a}],footer:"Outfits change Rex's appearance instantly."}}if(t==="paint"){const a=["#b23a2e","#1f2a36","#e4e0d6","#2f5f8a","#4d7a4a","#c9a43b","#6b3a7a","#25b0bc","#24262a"],o=e.player.inVehicle,l=a.map((c,h)=>({id:"paint"+h,name:["CRIMSON","MIDNIGHT","PEARL","HARBOR BLUE","FOREST","BRASS","ROYAL","TEAL","GRAPHITE"][h],desc:"Full respray",price:500,priceLabel:ge(500),disabled:!o,onBuy:()=>{const u=e.player.inVehicle;return u?e.spendMoney(500)?(u.color=c,u.paintMat.color.set(c),u.repair(),e.audio.ui("buy"),e.toast("Vehicle resprayed and repaired","good"),!0):(e.audio.ui("error"),!1):(e.audio.ui("error"),e.toast("Bring a vehicle to respray","bad"),!1)}}));return{...n,categories:[{name:"RESPRAY — $500",items:l}],footer:o?`Current vehicle: ${o.name}`:"Bring a vehicle into the shop."}}if(t==="dealer"){const a=(o,l)=>({id:o,name:os[o].label.toUpperCase(),desc:os[o].cls,price:l,priceLabel:ge(l),onBuy:()=>{var d,f;if(!e.spendMoney(l))return e.audio.ui("error"),!1;const c=e.player.pos,h=e.city.randomRoadPoint(c.x,c.z,12,30),u=e.spawnVehicle({type:o,x:h.x,z:h.z,heading:Math.atan2(c.x-h.x,c.z-h.z)});return e.audio.ui("buy"),e.toast(`${os[o].label} delivered nearby`,"good"),(f=(d=e.hud).minimapPulse)==null||f.call(d,u.pos.x,u.pos.z),!0}});return{...n,categories:[{name:"VEHICLES",items:[a("sports",96e3),a("muscle",54e3),a("suv",46e3),a("van",32e3)]}],footer:"Purchased vehicles are delivered to the street outside."}}if(t==="garage"){const a=e.player.inVehicle;return{...n,categories:[{name:"SERVICE",items:[{id:"repair",name:"REPAIR CURRENT VEHICLE",desc:a?"Restore bodywork to full condition":"Bring a vehicle here",price:600,priceLabel:ge(600),disabled:!a,onBuy:()=>e.player.inVehicle?e.spendMoney(600)?(e.player.inVehicle.repair(),e.audio.ui("buy"),e.toast("Vehicle repaired","good"),!0):(e.audio.ui("error"),!1):!1},{id:"retrieve",name:"RETRIEVE PERSONAL CAR",desc:"Bring the Vulture to the garage",price:0,priceLabel:"FREE",onBuy:()=>{const o={x:247,z:-540};return e.spawnVehicle({type:"muscle",color:"#a3202a",x:o.x,z:o.z,heading:0}),e.toast("Vulture delivered outside","good"),e.audio.ui("buy"),!0}}]}]}}if(t==="atm")return{...n,categories:[{name:"NOVARA TRUST",items:[{id:"deposit",name:"DEPOSIT ALL CASH",desc:"Keep your money safe from street crime",price:0,priceLabel:"SAFE",disabled:e.money<=0,onBuy:()=>e.money<=0?!1:(e.bank+=e.money,e.money=0,e.audio.ui("buy"),e.toast("Cash deposited","good"),e.hud.setMoney(),!0)},{id:"withdraw",name:"WITHDRAW ALL",desc:"Cash in hand for purchases",price:0,priceLabel:"CASH",disabled:e.bank<=0,onBuy:()=>e.bank<=0?!1:(e.money+=e.bank,e.bank=0,e.audio.ui("buy"),e.toast("Cash withdrawn","good"),e.hud.setMoney(),!0)}]}],footer:`Cash on hand: ${ge(e.money)}  ·  Bank: ${ge(e.bank)}`};if(t==="property"){const a=e.flags.beachHouse;return{...n,categories:[{name:"CORAL STRAND CONDO",items:[{id:"condo",name:"BEACHFRONT CONDO",desc:"A safehouse with an ocean view. Respawn point and garage.",price:$s,priceLabel:a?"OWNED":ge($s),owned:a,onBuy:()=>a?!1:e.spendMoney($s)?(e.flags.beachHouse=!0,e.audio.ui("buy"),e.toast("Coral Strand condo purchased","good"),e.hud.banner("PROPERTY","CORAL STRAND","New safehouse",3e3),e.autosave(),!0):(e.audio.ui("error"),!1)}]}]}}return n}startRace(t){const e=this.game;if(!e.player.inVehicle){e.toast("Get in a vehicle to race","bad"),e.audio.ui("error");return}if(e.missions.active){e.toast("Finish your current job first","bad");return}this.race={step:0,time:130,finished:!1,startPos:{x:t.pos.x,z:t.pos.z}},e.hud.banner("STREET RACE","NOVARA CIRCUIT","Eight checkpoints · 130 seconds",3e3),e.audio.ui("mission"),this.updateRaceObjective()}updateRaceObjective(){if(!this.race)return;const t=this.raceRoute[this.race.step],e=this.game.player,i=Math.hypot(e.pos.x-t.x,e.pos.z-t.z);this.game.hud.setObjective({title:"STREET RACE",text:`Checkpoint ${this.race.step+1} / ${this.raceRoute.length}`,distance:i,progress:this.race.step/this.raceRoute.length})}updateRace(t){const e=this.game;if(!this.race)return;const i=this.race;if(!e.player.inVehicle){this.failRace("You left the vehicle");return}if(i.time-=t,i.time<=0){this.failRace("Out of time");return}const n=this.raceRoute[i.step];if(Math.hypot(e.player.pos.x-n.x,e.player.pos.z-n.z)<16){if(i.step++,e.audio.ui("click"),i.step>=this.raceRoute.length){this.race=null,e.addMoney(3500,"Street race won"),e.hud.banner("RACE WON","NOVARA CIRCUIT","+$3,500",3e3),e.hud.clearObjective(),e.hud.setRaceTimer(null),e.audio.ui("buy"),e.autosave();return}this.updateRaceObjective()}else this.updateRaceObjective();e.hud.setRaceTimer(Math.max(0,i.time),i.step+1,this.raceRoute.length)}failRace(t){this.race=null,this.game.hud.clearObjective(),this.game.hud.failBanner("RACE FAILED",t),this.game.hud.setRaceTimer(null),this.game.audio.ui("error")}update(t){this.time+=t;for(const e of this.markers)e.gem.rotation.y+=t*1.2,e.gem.position.y=2.4+Math.sin(this.time*2+e.loc.pos.x*.1)*.14,e.beamMat.opacity=.1+Math.sin(this.time*1.8+e.loc.pos.z*.1)*.035,e.ring.rotation.z+=t*.25,e.group.visible=!(e.loc.kind==="property"&&this.game.flags.beachHouse);this.race&&this.updateRace(t)}getRaceBlip(){if(!this.race)return null;const t=this.raceRoute[this.race.step];return{x:t.x,z:t.z,type:"race"}}}const Ag={SAFEHOUSE:{x:-351,z:-39},BAR:{x:-169,z:-143},GARAGE:{x:247,z:-559},CHOP:{x:247,z:-481},WAREHOUSE:{x:481,z:169},BANK:{x:39,z:65},PARK:{x:-247,z:-351},INDUSTRIAL:{x:377,z:-455},PIER:{x:160,z:742},CAR_LOT:{x:-359,z:52}};function js(s,t,e,i){return Math.hypot(s-e,t-i)}class Cg{constructor(t){this.game=t,this.storyIndex=0,this.active=null,this.step=null,this.stepIndex=-1,this.dialogPaused=!1,this.spawnedPeds=[],this.missionCar=null,this.stepTime=0,this.waitTime=0,this.killTargets=[],this.markerPos=null,this.marker=null,this.missions=this.buildMissions(),this.buildMarker(),this.updateStartMarker()}buildMarker(){const t=new Ae,e=new Ue(1.15,1.55,9,16,1,!0),i=new cn({color:16757575,transparent:!0,opacity:.15,blending:an,depthWrite:!1,side:Qe}),n=new st(e,i);n.position.y=4.5,t.add(n);const r=new Mr(2.1,.07,6,40);r.rotateX(-Math.PI/2);const a=new cn({color:16757575,transparent:!0,opacity:.75}),o=new st(r,a);o.position.y=.08,t.add(o);const l=new yr(.55),c=new Nt({color:16757575,emissive:16751150,emissiveIntensity:1.4,metalness:.4,roughness:.3}),h=new st(l,c);h.position.y=3.2,t.add(h),this.markerVisuals={group:t,beam:n,ring:o,diamond:h,beamMat:i,ringMat:a},t.visible=!1,this.game.scene.add(t),this.marker=t}setMarker(t,e){this.markerPos=t===null?null:{x:t,z:e},t===null?this.marker.visible=!1:(this.marker.visible=!0,this.marker.position.set(t,0,e))}get available(){return!this.active&&this.storyIndex<this.missions.length&&!this.game.cutscene}get startPos(){return this.available?this.missions[this.storyIndex].start:null}updateStartMarker(){var t,e;if(this.active){this.setMarker(((t=this.markerPos)==null?void 0:t.x)??null,((e=this.markerPos)==null?void 0:e.z)??null);return}this.available?this.setMarker(this.missions[this.storyIndex].start.x,this.missions[this.storyIndex].start.z):this.setMarker(null,null)}start(){if(!this.available)return!1;const t=this.missions[this.storyIndex];return this.active=t,this.spawnedPeds=[],this.missionCar=null,this.stepIndex=-1,this.step=null,this.dialogPaused=!1,this.game.audio.ui("mission"),this.game.hud.banner("MISSION",t.name,t.subtitle||"",3e3),t.setup&&t.setup(this.game,this),this.setMarker(null,null),t.intro&&t.intro.length?this.playDialogue(t.intro,()=>this.advance()):this.advance(),!0}playDialogue(t,e){this.dialogPaused=!0;const i=this.markerPos||{x:this.game.player.pos.x,z:this.game.player.pos.z};this.game.enterCutscene(i.x,i.z),this.game.hud.playDialogue(t,()=>{this.dialogPaused=!1,this.game.exitCutscene(),e()})}advance(){if(this.active){if(this.stepIndex++,this.stepIndex>=this.active.steps.length){this.complete();return}this.enterStep()}}enterStep(){const t=this.active.steps[this.stepIndex];if(this.step=t,this.stepTime=0,this.waitTime=t.seconds||0,this.killTargets=[],this.currentKills=0,this.setMarker(null,null),this.game.hud.setObjective({title:this.active.name,text:t.text||"",distance:null,progress:null}),t.enter&&t.enter(this.game,this),t.type==="dialog"){this.playDialogue(t.lines||[],()=>this.advance());return}if(t.type==="choice"){this.playChoice(t);return}t.marker&&t.pos&&this.setMarker(t.pos.x,t.pos.z),t.setWanted!==void 0&&this.game.police.setWanted(t.setWanted),t.type==="kill"&&this.spawnKillStep(t),t.onStart&&t.onStart(this.game,this),this.refreshObjective()}playChoice(t){this.dialogPaused=!0;const e=this.markerPos||{x:this.game.player.pos.x,z:this.game.player.pos.z};this.game.enterCutscene(e.x,e.z),this.game.hud.showChoice(t.prompt,t.options.map(i=>i.label),i=>{this.dialogPaused=!1,this.game.exitCutscene();const n=t.options[i];n.onPick&&n.onPick(this.game,this),this.advance()})}spawnEnemy(t,e,i={}){const n=this.game.peds.spawnEnemy(t,e,i);return this.spawnedPeds.push(n),n}spawnKillStep(t){const e=t.spawns||[];this.killTargets=[];for(const i of e){const n=this.spawnEnemy(i.x,i.z,t.enemy||{});this.killTargets.push(n)}if(t.extraGuards)for(let i=0;i<t.extraGuards;i++){const n=Math.random()*Math.PI*2,r=this.spawnEnemy(t.pos.x+Math.cos(n)*9,t.pos.z+Math.sin(n)*9,t.enemy||{});this.killTargets.push(r)}}refreshObjective(){if(!this.active||!this.step)return;const t=this.step;let e=null;this.markerPos&&(e=js(this.game.player.pos.x,this.game.player.pos.z,this.markerPos.x,this.markerPos.z));let i=null;if(t.type==="kill"){const n=this.killTargets.filter(r=>r&&!r.dead).length;i=1-n/Math.max(1,this.killTargets.length),this.game.hud.setObjective({title:this.active.name,text:`${t.text||"Eliminate the targets"}  ·  ${n} left`,distance:e,progress:i})}else t.type==="wait"?(i=1-this.waitTime/(t.seconds||1),this.game.hud.setObjective({title:this.active.name,text:`${t.text||"Hold position"}  ·  ${Math.ceil(this.waitTime)}s`,distance:e,progress:i})):t.type==="evade"?this.game.hud.setObjective({title:this.active.name,text:this.game.police.searching?"Stay out of sight — police are searching":"Lose the police",distance:null,progress:null}):this.game.hud.setObjective({title:this.active.name,text:t.text||"",distance:e,progress:i})}update(t){if(!this.active){this.updateStartMarker(),this.marker.visible&&this.animateMarker(t);return}if(this.animateMarker(t),this.dialogPaused)return;const e=this.step;if(e){if(this.stepTime+=t,this.missionCar&&this.missionCar.destroyed&&e.failOnCarDestroy){this.fail("The vehicle was destroyed");return}if(this.markerPos){const i=this.game.player;js(i.pos.x,i.pos.z,this.markerPos.x,this.markerPos.z)>12&&this.refreshObjective()}switch(e.type){case"goto":{const i=this.game.player,n=js(i.pos.x,i.pos.z,e.pos.x,e.pos.z);if(n<(e.radius||6)){if(e.requireVehicle&&!i.inVehicle){this.game.hud.setObjective({title:this.active.name,text:e.vehicleText||"Get in a vehicle first",distance:n,progress:null});break}e.onArrive&&e.onArrive(this.game,this),this.advance()}break}case"deliver":{const i=this.game.player,n=js(i.pos.x,i.pos.z,e.pos.x,e.pos.z);if(this.missionCar&&this.missionCar.destroyed){this.fail("You destroyed the merchandise");return}n<(e.radius||8)&&(i.inVehicle&&i.inVehicle===this.missionCar?(e.onArrive&&e.onArrive(this.game,this),this.advance()):this.game.hud.setObjective({title:this.active.name,text:"Deliver the vehicle — you must be driving it",distance:n,progress:null}));break}case"kill":{this.killTargets.filter(n=>n&&!n.dead).length===0&&(e.onClear&&e.onClear(this.game,this),this.advance());break}case"stealCar":{const i=this.missionCar;if(!i){this.advance();break}if(i.destroyed){this.fail("The car was destroyed");return}this.game.player.inVehicle===i&&(e.onSteal&&e.onSteal(this.game,this),i.isTraffic=!1,this.advance());break}case"wait":{if(this.waitTime-=t,this.refreshObjective(),e.spawnAt&&Math.floor(this.stepTime)!==Math.floor(this.stepTime-t)&&Math.floor(this.stepTime)%12===6&&e.spawnAt)for(let n=0;n<2;n++){const r=Math.random()*Math.PI*2;this.spawnEnemy(e.pos.x+Math.cos(r)*10,e.pos.z+Math.sin(r)*10,{armed:"pistol",health:90,faction:"thug"})}if(this.game.player.dead)return;this.waitTime<=0&&(e.onComplete&&e.onComplete(this.game,this),this.advance());break}case"evade":{this.game.police.wanted===0&&this.advance();break}}}}animateMarker(t){if(!this.marker.visible)return;const e=this.game.time;this.markerVisuals.diamond.rotation.y+=t*1.6,this.markerVisuals.diamond.position.y=3.2+Math.sin(e*2)*.18,this.markerVisuals.beamMat.opacity=.12+Math.sin(e*2)*.04,this.markerVisuals.ring.rotation.z+=t*.4}complete(){if(!this.active)return;this.dialogPaused=!1,this.game.hud.cancelChoice(),this.game.hud.hideDialogue(),this.game.exitCutscene();const t=this.active;this.game.addMoney(t.reward,"Mission complete"),this.game.completedMissions.push(t.id),this.game.hud.banner("MISSION COMPLETE",t.name,ge(t.reward),3800),this.game.audio.ui("buy"),this.setMarker(null,null),t.onComplete&&t.onComplete(this.game,this);for(const e of this.spawnedPeds)e&&!e.dead&&e.dispose();this.spawnedPeds=[],this.active=null,this.step=null,this.missionCar&&!this.missionCar.occupied&&this.game.removeVehicle(this.missionCar),this.missionCar=null,this.game.hud.clearObjective(),this.storyIndex++,this.game.autosave(),this.storyIndex>=this.missions.length?this.game.onStoryComplete():(this.updateStartMarker(),this.game.hud.toast(`New job available at ${this.missions[this.storyIndex].startName||"the bar"}`,"good"))}fail(t){if(this.active){this.active=null,this.step=null,this.dialogPaused=!1,this.game.hud.cancelChoice(),this.game.hud.hideDialogue(),this.game.exitCutscene(),this.game.hud.clearObjective(),this.game.hud.failBanner("MISSION FAILED",t);for(const e of this.spawnedPeds)e&&!e.dead&&e.dispose();this.spawnedPeds=[],this.missionCar&&!this.missionCar.occupied&&this.game.removeVehicle(this.missionCar),this.missionCar=null,this.game.police.clear(!0),this.game.hud.toast("Return to the marker to retry","bad"),this.updateStartMarker()}}buildMissions(){this.game;const t=Ag;return[{id:"homecoming",name:"HOMECOMING",subtitle:"Eight years is a long time",start:t.SAFEHOUSE,startName:"the safehouse",reward:500,intro:[{sp:"MARA",text:"Eight years. You look like hell, Rex."},{sp:"REX",text:"Missed you too."},{sp:"MARA",text:"The garage is still standing. Barely. I left the Vulture out front — take it, get your bearings."},{sp:"REX",text:"Who's paying the rent?"},{sp:"MARA",text:"Tav. Which means she owns you now. Don't keep her waiting."}],steps:[{type:"goto",pos:t.GARAGE,radius:8,text:"Drive to the garage in Kestrel Yards",marker:!0},{type:"dialog",lines:[{sp:"MARA",text:"The city ate itself while you were gone. Kade runs the docks now. Runs half the badges, too."},{sp:"REX",text:"Kade."},{sp:"MARA",text:"Don't. Not yet. Get settled. Tav's got work, and work pays."}]}],onComplete:e=>{e.flags.safehouseUnlocked=!0,e.hud.toast("Safehouse garage unlocked","good")}},{id:"collections",name:"COLLECTIONS",subtitle:"Words, not weapons",start:t.BAR,startName:"the Rusty Anchor",reward:1200,intro:[{sp:"TAV",text:"Rex Calloway. The prodigal driver, back from the dead."},{sp:"REX",text:"Tav."},{sp:"TAV",text:"Three men owe me money. They are in the alley off Mercer, feeling brave."},{sp:"REX",text:"And you want me to reason with them."},{sp:"TAV",text:"You were always good with words."}],steps:[{type:"goto",pos:{x:-156,z:-91},radius:7,text:"Go to the alley off Mercer",marker:!0},{type:"dialog",lines:[{sp:"TAV",text:"That's the alley. They're not listening to reason. Try something louder."}]},{type:"kill",text:"Take down the debtors",marker:!0,pos:{x:-156,z:-91},spawns:[{x:-152,z:-95},{x:-160,z:-88},{x:-148,z:-84}],enemy:{armed:"fists",health:80,damage:7,name:"Debtor"}},{type:"goto",pos:{x:-156,z:-91},radius:3,text:"Collect the debt money",marker:!0,onArrive:e=>{e.addMoney(800,"Debt collected"),e.toast("Collected $800","good")}},{type:"goto",pos:t.BAR,radius:7,text:"Return to the Rusty Anchor",marker:!0}]},{id:"hotwheels",name:"HOT WHEELS",subtitle:"A very particular collector",start:t.BAR,startName:"the Rusty Anchor",reward:2500,intro:[{sp:"TAV",text:"A collector wants a '71 Vulture. Black, red stripe, parked on Ninth."},{sp:"REX",text:"And the owner?"},{sp:"TAV",text:"Does not know yet. Bring it to the chop shop in one piece. The paint is worth more than you are."}],steps:[{type:"stealCar",text:"Steal the Vulture",marker:!0,pos:t.CAR_LOT,carConfig:{type:"muscle",color:"#a3202a",x:t.CAR_LOT.x,z:t.CAR_LOT.z,heading:Math.PI*.5},enter:(e,i)=>{i.missionCar=e.spawnVehicle(i.step.carConfig),i.missionCar.mission=!0,i.setMarker(i.missionCar.pos.x,i.missionCar.pos.z)},onSteal:e=>{e.police.setWanted(2),e.toast("The owner called it in — two stars","bad")}},{type:"deliver",text:"Deliver the Vulture to the chop shop",marker:!0,pos:t.CHOP,radius:9,failOnCarDestroy:!0,onArrive:e=>{e.toast("The collector is very happy","good")}},{type:"evade",text:"Lose the police"}]},{id:"badsignal",name:"BAD SIGNAL",subtitle:"Borrowing a shipping manifest",start:t.BAR,startName:"the Rusty Anchor",reward:4500,intro:[{sp:"TAV",text:"Kade keeps a shipping manifest in the Dockside warehouse. I want it."},{sp:"REX",text:"You want me to rob a man who owns half the port."},{sp:"TAV",text:"Borrow. The word is borrow. Try not to make a scene."}],steps:[{type:"goto",pos:t.WAREHOUSE,radius:8,text:"Drive to the Dockside warehouse",marker:!0},{type:"dialog",lines:[{sp:"TAV",text:"Those are Kade's guards. I count five. You have a gun. Do the math."}]},{type:"kill",text:"Clear the warehouse guards",marker:!0,pos:t.WAREHOUSE,spawns:[{x:470,z:158},{x:492,z:160},{x:466,z:182},{x:494,z:184},{x:481,z:198}],enemy:{armed:"pistol",health:100,faction:"thug",name:"Kade Guard"}},{type:"goto",pos:{x:481,z:169},radius:3,text:"Grab the shipping manifest",marker:!0,onArrive:e=>{e.toast("Manifest acquired — the alarm is live","bad"),e.police.setWanted(3),e.combat.giveWeapon("shotgun",8,16),e.hud.toast("Shotgun acquired","good")}},{type:"evade",text:"Lose the police"},{type:"goto",pos:t.BAR,radius:7,text:"Bring the manifest to Tav",marker:!0}]},{id:"longhaul",name:"THE LONG HAUL",subtitle:"Federal Trust, Kessler Avenue",start:t.BAR,startName:"the Rusty Anchor",reward:14e3,intro:[{sp:"TAV",text:"One job. Real money. The Federal Trust on Kessler."},{sp:"REX",text:"You're insane."},{sp:"TAV",text:"I'm rich. There's a difference. Pick up the crew first."}],steps:[{type:"goto",pos:t.PARK,radius:8,text:"Pick up the crew in Verdant Park",marker:!0},{type:"dialog",lines:[{sp:"CREW",text:"Calloway. Heard you used to drive for Kade."},{sp:"REX",text:"I used to do a lot of things."}]},{type:"goto",pos:t.INDUSTRIAL,radius:8,text:"Pick up the second crew in Kestrel Yards",marker:!0},{type:"dialog",lines:[{sp:"CREW",text:"Vault cracker's in. Says you owe him a drink."},{sp:"REX",text:"I'll buy him the bar."}]},{type:"goto",pos:t.BANK,radius:9,text:"Drive the crew to Federal Trust",marker:!0},{type:"wait",text:"Hold the bank while the crew cracks the vault",marker:!0,pos:t.BANK,seconds:45,setWanted:3,spawnAt:!0,enter:e=>{e.toast("Hold position — police are responding","bad"),e.hud.banner("ALARM","FEDERAL TRUST","Hold the line",2600)}},{type:"goto",pos:t.BANK,radius:3,text:"Grab the money",marker:!0,onArrive:e=>{e.addMoney(6e3,"Bank score"),e.police.setWanted(4),e.hud.toast("$6,000 secured","good")}},{type:"evade",text:"Lose the police with the money"},{type:"goto",pos:t.GARAGE,radius:8,text:"Bring the score to the garage",marker:!0}]},{id:"themole",name:"THE MOLE",subtitle:"A meeting at the pier",start:t.PIER,startName:"Coral Strand pier",reward:8e3,intro:[{sp:"VANCE",text:"Rex Calloway. Eight years for a fire you did not set."},{sp:"REX",text:"You wrote the file."},{sp:"VANCE",text:"Kade set you up. I can prove it — for a price. Give me the ledger and I'll bury him. And your record."},{sp:"REX",text:"And if I keep it?"},{sp:"VANCE",text:"Then you're just another dead man on the pier."}],steps:[{type:"choice",prompt:"Do you hand Detective Vance the ledger?",options:[{label:"Hand over the ledger",onPick:e=>{e.flags.vanceDeal=!0,e.addMoney(8e3,"Vance paid"),e.police.setWanted(3),e.toast("Vance wired $8,000 — something feels wrong","bad")}},{label:"Keep the ledger",onPick:e=>{e.flags.keptLedger=!0,e.police.setWanted(3),e.toast("Vance whistled. Kade's men are close.","bad")}}]},{type:"dialog",lines:[{sp:"VANCE",text:"You should have taken the money, Calloway."},{sp:"REX",text:"I never was good at listening."}]},{type:"kill",text:"Fight off Kade's men",marker:!1,pos:t.PIER,spawns:[{x:175,z:728},{x:148,z:720},{x:182,z:750},{x:140,z:748}],enemy:{armed:"smg",health:110,name:"Kade's Enforcer"}},{type:"evade",text:"Lose the police"}],onComplete:e=>{e.hud.toast("Vance is off the board. For now.","good")}},{id:"kingtide",name:"KING TIDE",subtitle:"The docks. The end.",start:t.BAR,startName:"the Rusty Anchor",reward:5e4,intro:[{sp:"TAV",text:"Kade's at the docks. He knows about the ledger."},{sp:"REX",text:"Good."},{sp:"TAV",text:"This isn't a job, Rex. This is the end of one."}],steps:[{type:"goto",pos:t.WAREHOUSE,radius:9,text:"Drive to the Dockside warehouse",marker:!0},{type:"kill",text:"Take down Kade's lieutenants",marker:!0,pos:t.WAREHOUSE,spawns:[{x:468,z:152},{x:496,z:170},{x:470,z:192}],enemy:{armed:"rifle",health:240,accuracy:.5,damage:12,name:"Kade's Lieutenant"}},{type:"dialog",lines:[{sp:"KADE",text:"Eight years and you came back for this? The city doesn't even remember your name."},{sp:"REX",text:"It will."},{sp:"KADE",text:"You should have stayed in that cell. It was safer."}],enter:(e,i)=>{e.police.setWanted(0),e.police.clear(!0)}},{type:"kill",text:"End it. Take down Dorian Kade",marker:!0,pos:{x:481,z:172},spawns:[{x:481,z:176}],enemy:{armed:"smg",health:450,boss:!0,damage:15,accuracy:.55,fireRate:.55,name:"DORIAN KADE",loot:0},onClear:e=>{e.flags.kadeDead=!0}},{type:"dialog",lines:[{sp:"REX",text:"It's over, Kade."},{sp:"KADE",text:"The city always collects, Calloway. One way or another."},{sp:"MARA",text:"Rex? The harbor's clear. Come home."}]}]}]}}const Rg=5;class Pg{constructor(t){this.game=t,this.root=document.getElementById("ui"),this.time=0,this.bannerTimer=0,this.dialogue=null,this.choice=null,this.shopProvider=null,this.shopScreenOpen=!1,this.mapOpen=!1,this.pauseOpen=!1,this.settingsOpen=!1,this.wheelOn=!1,this.moneyShown=t.money,this._lastDistrict="",this._lastClock="",this._lastMeta="",this._promptKey="",this._build(),this.ctx=this.el.minimap.getContext("2d"),this.bigCtx=this.el.bigmap.getContext("2d"),this.buildSegments(),this.setWanted(0,!1),this.setMoney(!0),this.setHealth(),this.setWeapon()}_build(){this.root.innerHTML=`
      <div class="hud" id="hud">
        <div class="vignette"></div>
        <div class="dmg" id="dmg"></div>
        <div class="objective" id="objective">
          <div class="kicker" id="objKicker">MISSION</div>
          <div class="obj-title" id="objTitle"></div>
          <div class="obj-text" id="objText"></div>
          <div class="bar"><i id="objBar"></i></div>
          <div class="obj-dist" id="objDist"></div>
        </div>
        <div class="topright">
          <div class="money" id="money">$0</div>
          <div class="wanted" id="wanted">${"<span>★</span>".repeat(Rg)}</div>
          <div class="meta"><span id="clock">17:00</span><i></i><span id="wantedState">CLEAR</span><i></i><span class="wx" id="weather">CLEAR</span></div>
        </div>
        <div class="minimap-wrap">
          <div class="minimap-ring">
            <canvas id="minimap" width="420" height="420"></canvas>
            <div class="map-north">N</div>
            <div class="minimap-meta"><span class="district" id="district">FINANCIAL DISTRICT</span><span class="coords" id="coords">0 · 0</span></div>
          </div>
          <div class="status">
            <div class="barhp" id="hp"></div>
            <div class="barhp" id="armorBar"></div>
            <div class="player-tag"><b>REX CALLOWAY</b><span id="pstate">ON FOOT</span></div>
          </div>
        </div>
        <div class="raceinfo" id="raceinfo"></div>
        <div class="speedo" id="speedo"><b id="speedVal">0</b><span>KM/H</span><span class="gear" id="gearVal">D</span><span class="veh" id="vehName"></span></div>
        <div class="weapon-card" id="weaponCard">
          <div class="w-name" id="wName">9MM SIDEARM</div>
          <div class="w-type" id="wType">PISTOL</div>
          <div class="w-ammo"><span id="wAmmo">12</span> <span id="wReserve">/ 48</span></div>
          <div class="w-sil" id="wReload"></div>
        </div>
        <div class="crosshair" id="crosshair"><i></i><i></i><i></i><i></i><b></b></div>
        <div class="prompt" id="prompt"></div>
        <div class="keyhint" id="keyhint"></div>
        <div class="subtitle" id="subtitle"><div class="spk" id="spk"></div><div class="line" id="line"></div><div class="next">SPACE</div></div>
        <div class="toasts" id="toasts"></div>
        <div class="banner" id="banner"><div class="b-kick" id="bKick"></div><div class="b-title" id="bTitle"></div><div class="b-sub" id="bSub"></div><div class="b-rule"></div></div>
        <div class="fail-banner" id="failBanner"><h3 id="failTitle">MISSION FAILED</h3><p id="failText"></p></div>
        <div class="letterbox" id="letterbox"><i></i><i></i></div>
        <div class="flash" id="flash"></div>
      </div>

      <div class="wheel-screen" id="wheelScreen">
        <div class="wheel">
          <div class="wheel-center"><div class="kicker">EQUIPPED</div><div class="wn" id="wheelName">PISTOL</div><div class="wa" id="wheelAmmo">12 / 48</div></div>
          <div id="wheelItems"></div>
        </div>
      </div>

      <div class="screen" id="shopScreen">
        <div class="screen-box shop-box panel">
          <div class="screen-head">
            <div><div class="kicker" id="shopKicker">NOVARA BAY</div><h2 id="shopTitle">SHOP</h2></div>
            <span class="screen-close">ESC <kbd>CLOSE</kbd></span>
          </div>
          <div class="shop-wallet"><span>CASH ON HAND</span><b id="shopWallet">$0</b></div>
          <div id="shopContent"></div>
          <div class="shop-cat" id="shopFooter"></div>
        </div>
      </div>

      <div class="map-screen" id="mapScreen">
        <div class="map-canvas-wrap"><canvas id="bigmap" width="1400" height="1400"></canvas></div>
        <div class="map-side">
          <div class="kicker">NOVARA BAY</div>
          <h2>THE CITY</h2>
          <div class="sub" id="mapDistrict">FINANCIAL DISTRICT</div>
          <div class="legend">
            <div><i class="you"></i> You</div>
            <div><i class="mission"></i> Objective</div>
            <div><i class="shop"></i> Shops & services</div>
            <div><i class="race"></i> Activities</div>
            <div><i class="property"></i> Property</div>
            <div><i class="police"></i> Police</div>
          </div>
          <div class="map-hint">
            <b>M</b> close map<br/>
            <b>ESC</b> pause menu<br/>
            Five districts, one long night.
          </div>
          <button class="btn ghost" id="mapClose" style="margin-top:18px;width:100%;justify-content:center">CLOSE MAP</button>
        </div>
      </div>

      <div class="screen" id="pauseScreen">
        <div class="screen-box panel">
          <div class="screen-head">
            <div><div class="kicker">NOVARA BAY</div><h2>PAUSED</h2></div>
            <span class="screen-close">ESC <kbd>RESUME</kbd></span>
          </div>
          <div class="pause-grid">
            <div class="pause-nav">
              <button class="btn primary" data-pause="resume">RESUME</button>
              <button class="btn" data-pause="map">CITY MAP</button>
              <button class="btn" data-pause="save">SAVE GAME</button>
              <button class="btn" data-pause="load">LOAD LAST SAVE</button>
              <button class="btn" data-pause="settings">SETTINGS</button>
              <button class="btn" data-pause="title">QUIT TO TITLE</button>
            </div>
            <div class="pause-info" id="pauseInfo"></div>
          </div>
        </div>
      </div>

      <div class="screen" id="settingsScreen" style="z-index:70">
        <div class="screen-box panel" style="max-width:700px">
          <div class="screen-head">
            <div><div class="kicker">SYSTEM</div><h2>SETTINGS</h2></div>
            <span class="screen-close">ESC <kbd>BACK</kbd></span>
          </div>
          <div class="settings-grid">
            <div class="setting"><span>Look sensitivity</span><input type="range" id="setSens" min="0.3" max="2.5" step="0.05"><span class="val" id="setSensV">1.00</span></div>
            <div class="setting"><span>Master volume</span><input type="range" id="setVol" min="0" max="1" step="0.02"><span class="val" id="setVolV">75%</span></div>
            <div class="setting"><span>Graphics quality</span><div class="seg-ctrl" id="setQuality"><button data-q="low">LOW</button><button data-q="medium">MEDIUM</button><button data-q="high">HIGH</button></div><span></span></div>
            <div class="setting"><span>Camera shake</span><div class="seg-ctrl" id="setShake"><button data-s="0">OFF</button><button data-s="1">ON</button></div><span></span></div>
            <div class="setting"><span>Hints</span><div class="seg-ctrl" id="setHints"><button data-h="0">OFF</button><button data-h="1">ON</button></div><span></span></div>
          </div>
          <div class="shop-cat">Controls — WASD move · Mouse look · Shift sprint · C crouch · Space jump · E interact · F vehicle · LMB fire · RMB aim · R reload · Q cycle · Tab weapon wheel · M map · Esc pause</div>
          <button class="btn ghost" id="settingsClose" style="margin-top:20px">BACK</button>
        </div>
      </div>

      <div class="screen" id="choiceScreen" style="z-index:65">
        <div class="screen-box panel" style="max-width:600px">
          <div class="kicker">DECISION</div>
          <h2 style="font-family:var(--cond);font-size:26px;letter-spacing:.06em;text-transform:uppercase;margin:8px 0 22px" id="choicePrompt"></h2>
          <div id="choiceOptions" style="display:flex;flex-direction:column;gap:8px"></div>
        </div>
      </div>

      <div class="wasted" id="wasted">
        <h1>WASTED</h1>
        <p id="wastedSub">The city always collects</p>
        <button class="btn primary" id="wastedBtn">CONTINUE</button>
      </div>

      <div class="wasted" id="ending" style="background:linear-gradient(180deg, rgba(4,6,10,0.96), rgba(8,9,12,0.99));">
        <div class="kicker" style="margin-bottom:12px">NOVARA BAY</div>
        <h1 id="endingTitle" style="font-size:clamp(40px,7vw,90px);letter-spacing:.1em;color:#f4f7fb">KING TIDE</h1>
        <p id="endingText" style="max-width:640px;text-align:center;line-height:1.9;letter-spacing:.05em;color:#a9b4c2;text-transform:none;font-size:13px"></p>
        <div class="pause-info" id="endingStats" style="margin-top:22px;text-align:left;min-width:320px"></div>
        <button class="btn primary" id="endingBtn" style="margin-top:24px">CONTINUE EXPLORING</button>
      </div>

      <div class="title-screen" id="title">
        <div class="title-brand"><span class="l1">NOVARA</span><span class="l2">BAY</span></div>
        <div class="title-rule"><i></i><span>AN OPEN WORLD CRIME SAGA</span></div>
        <div class="title-tagline">The city always collects.</div>
        <div class="title-menu">
          <button class="btn primary" id="btnNew">NEW GAME</button>
          <button class="btn" id="btnContinue">CONTINUE</button>
          <button class="btn" id="btnSettings">SETTINGS</button>
        </div>
        <div class="title-controls">
          <div class="ctrl-col"><b>WASD</b> MOVE<br/><b>MOUSE</b> LOOK<br/><b>SHIFT</b> SPRINT<br/><b>C</b> CROUCH</div>
          <div class="ctrl-col"><b>E</b> INTERACT / DRIVE<br/><b>LMB</b> FIRE<br/><b>RMB</b> AIM<br/><b>TAB</b> WEAPONS</div>
          <div class="ctrl-col"><b>M</b> MAP<br/><b>ESC</b> PAUSE<br/><b>H</b> HORN<br/><b>SPACE</b> JUMP</div>
        </div>
        <div class="title-foot"><span>© NOVARA BAY — ORIGINAL WORK</span><span id="titleBuild">VERTICAL SLICE BUILD 1.0</span></div>
      </div>
    `;const t=e=>this.root.querySelector("#"+e);this.el={hud:t("hud"),objective:t("objective"),objTitle:t("objTitle"),objText:t("objText"),objKicker:t("objKicker"),objBar:t("objBar"),objDist:t("objDist"),money:t("money"),wanted:t("wanted"),wantedState:t("wantedState"),clock:t("clock"),weather:t("weather"),minimap:t("minimap"),district:t("district"),coords:t("coords"),hp:t("hp"),armorBar:t("armorBar"),pstate:t("pstate"),speedo:t("speedo"),speedVal:t("speedVal"),gearVal:t("gearVal"),vehName:t("vehName"),weaponCard:t("weaponCard"),wName:t("wName"),wType:t("wType"),wAmmo:t("wAmmo"),wReserve:t("wReserve"),wReload:t("wReload"),crosshair:t("crosshair"),prompt:t("prompt"),keyhint:t("keyhint"),subtitle:t("subtitle"),spk:t("spk"),line:t("line"),toasts:t("toasts"),banner:t("banner"),bKick:t("bKick"),bTitle:t("bTitle"),bSub:t("bSub"),failBanner:t("failBanner"),failTitle:t("failTitle"),failText:t("failText"),letterbox:t("letterbox"),flash:t("flash"),dmg:t("dmg"),raceinfo:t("raceinfo"),wheelScreen:t("wheelScreen"),wheelItems:t("wheelItems"),wheelName:t("wheelName"),wheelAmmo:t("wheelAmmo"),shopScreen:t("shopScreen"),shopKicker:t("shopKicker"),shopTitle:t("shopTitle"),shopWallet:t("shopWallet"),shopContent:t("shopContent"),shopFooter:t("shopFooter"),mapScreen:t("mapScreen"),bigmap:t("bigmap"),mapDistrict:t("mapDistrict"),pauseScreen:t("pauseScreen"),pauseInfo:t("pauseInfo"),settingsScreen:t("settingsScreen"),setSens:t("setSens"),setSensV:t("setSensV"),setVol:t("setVol"),setVolV:t("setVolV"),choiceScreen:t("choiceScreen"),choicePrompt:t("choicePrompt"),choiceOptions:t("choiceOptions"),wasted:t("wasted"),wastedSub:t("wastedSub"),ending:t("ending"),endingTitle:t("endingTitle"),endingText:t("endingText"),endingStats:t("endingStats"),title:t("title"),btnContinue:t("btnContinue")},this.bind()}bind(){const t=this.game;this.root.querySelector("#btnNew").onclick=()=>this.startFromTitle(!1),this.root.querySelector("#btnContinue").onclick=()=>this.startFromTitle(!0),this.root.querySelector("#btnSettings").onclick=()=>this.openSettings(),this.root.querySelector("#settingsClose").onclick=()=>this.closeSettings(),this.root.querySelector("#mapClose").onclick=()=>this.closeMap(),this.root.querySelector("#wastedBtn").onclick=()=>{this.el.wasted.classList.remove("on"),t.respawn()},this.root.querySelector("#endingBtn").onclick=()=>{this.el.ending.classList.remove("on"),t.setUIBlocking(!1),t.input.requestLock(),this.el.hud.classList.add("on")},this.root.querySelectorAll("[data-pause]").forEach(e=>{e.onclick=()=>{const i=e.dataset.pause;i==="resume"?this.closePause():i==="map"?(this.closePause(!0),this.openMap()):i==="save"?t.saveToSlot():i==="load"?t.loadFromSlot():i==="settings"?this.openSettings():i==="title"&&(this.closePause(!0),t.quitToTitle())}}),this.el.setSens.oninput=()=>{const e=parseFloat(this.el.setSens.value);this.el.setSensV.textContent=e.toFixed(2),t.applySettings({sensitivity:e})},this.el.setVol.oninput=()=>{const e=parseFloat(this.el.setVol.value);this.el.setVolV.textContent=Math.round(e*100)+"%",t.applySettings({volume:e})},this.root.querySelectorAll("#setQuality button").forEach(e=>{e.onclick=()=>{t.applySettings({quality:e.dataset.q}),this.syncSettingsUI()}}),this.root.querySelectorAll("#setShake button").forEach(e=>{e.onclick=()=>{t.applySettings({shake:e.dataset.s==="1"}),this.syncSettingsUI()}}),this.root.querySelectorAll("#setHints button").forEach(e=>{e.onclick=()=>{t.applySettings({hints:e.dataset.h==="1"}),this.syncSettingsUI()}})}startFromTitle(t){this.el.title.classList.add("hidden"),this.el.hud.classList.add("on"),this.el.hud.classList.remove("cinema"),this.game.audio.init(),this.game.audio.resume(),t?this.game.continueGame():this.game.startNewGame(),this.game.input.requestLock()}showTitle(t){this.el.title.classList.remove("hidden"),this.el.hud.classList.remove("on"),this.el.btnContinue.style.opacity=t?"1":"0.35",this.el.btnContinue.disabled=!t}hideTitle(){this.el.title.classList.add("hidden"),this.el.hud.classList.add("on")}buildSegments(){for(let t=0;t<10;t++){const e=document.createElement("div");e.className="seg hp",e.innerHTML="<i></i>",this.el.hp.appendChild(e);const i=document.createElement("div");i.className="seg armor",i.innerHTML="<i></i>",this.el.armorBar.appendChild(i)}}setHealth(){const t=gt(this.game.player.health/this.game.player.maxHealth,0,1),e=gt(this.game.player.armor/100,0,1),i=this.el.hp.children,n=this.el.armorBar.children;for(let r=0;r<10;r++){const a=gt(t*10-r,0,1);i[r].firstElementChild.style.width=`${a*100}%`;const o=gt(e*10-r,0,1);n[r].firstElementChild.style.width=`${o*100}%`}}setMoney(t=!1){const e=this.game;this.el.money.textContent=ge(e.money),this.el.money.classList.toggle("neg",e.money<0),this.moneyShown=e.money,t||this.el.money.classList.remove("delta")}moneyDelta(t){if(!t)return;const e=document.createElement("span");e.className="delta",e.textContent=(t>0?"+":"")+ge(t),t<0&&(e.style.color="var(--danger)"),this.el.money.appendChild(e),setTimeout(()=>e.remove(),1500)}setWeapon(){const t=this.game.combat,e=Si[t.current],i=t.inventory[t.current];this.el.wName.textContent=e.name.toUpperCase(),this.el.wType.textContent=e.type,e.id==="fists"?(this.el.wAmmo.textContent="—",this.el.wReserve.textContent=""):(this.el.wAmmo.textContent=t.reloadTimer>0?"···":i.ammo,this.el.wReserve.textContent=`/ ${i.reserve}`),this.el.wReload.textContent=t.reloadTimer>0?"RELOADING":""}setWanted(t,e){const i=this.el.wanted.children;for(let n=0;n<i.length;n++)i[n].classList.toggle("on",n<t);this.el.wantedState.textContent=t===0?"CLEAR":e?"SEARCHING":"WANTED",this.el.wantedState.style.color=t===0?"":e?"var(--accent)":"var(--danger)"}wantedFlash(){this.el.wanted.classList.add("flash"),clearTimeout(this._wantedT),this._wantedT=setTimeout(()=>this.el.wanted.classList.remove("flash"),2400)}setObjective(t){if(!t)return this.clearObjective();if(this.el.objective.classList.add("on"),this.el.objTitle.textContent=t.title||"",this.el.objText.textContent=t.text||"",this.el.objKicker.textContent=t.kicker||"OBJECTIVE",t.progress!==null&&t.progress!==void 0?(this.el.objBar.style.width=`${gt(t.progress,0,1)*100}%`,this.el.objBar.parentElement.style.opacity="1"):this.el.objBar.parentElement.style.opacity="0",t.distance!==null&&t.distance!==void 0){const e=t.distance;this.el.objDist.style.display="flex",this.el.objDist.textContent=e>1e3?`${(e/1e3).toFixed(2)} km`:`${Math.round(e)} m`}else this.el.objDist.style.display="none"}clearObjective(){this.el.objective.classList.remove("on")}toast(t,e=""){const i=document.createElement("div");for(i.className="toast "+e,i.textContent=t,this.el.toasts.appendChild(i);this.el.toasts.children.length>4;)this.el.toasts.firstElementChild.remove();setTimeout(()=>{i.classList.add("out"),setTimeout(()=>i.remove(),420)},3400)}banner(t,e,i,n=3e3){this.el.bKick.textContent=t||"",this.el.bTitle.textContent=e||"",this.el.bSub.textContent=i||"",this.el.banner.classList.add("on"),clearTimeout(this._bannerT),this._bannerT=setTimeout(()=>this.el.banner.classList.remove("on"),n)}failBanner(t,e){this.el.failTitle.textContent=t||"FAILED",this.el.failText.textContent=e||"",this.el.failBanner.classList.add("on"),clearTimeout(this._failT),this._failT=setTimeout(()=>this.el.failBanner.classList.remove("on"),3600)}setPrompt(t){if(!t){this.el.prompt.classList.remove("on"),this._promptKey="";return}const e=t.key+t.text+(t.sub||"");e!==this._promptKey&&(this._promptKey=e,this.el.prompt.innerHTML=`<kbd>${t.key}</kbd> ${t.text}${t.sub?` <small>${t.sub}</small>`:""}`,this.el.prompt.classList.add("on"))}keyhint(t){if(!t){this.el.keyhint.classList.remove("on");return}this.el.keyhint.textContent=t,this.el.keyhint.classList.add("on")}damageFlash(t){this.el.dmg.style.opacity=String(gt(.2+t/60,.2,.85)),clearTimeout(this._dmgT),this._dmgT=setTimeout(()=>{this.el.dmg.style.opacity="0"},90)}hitmarker(){this.el.crosshair.classList.add("hit"),clearTimeout(this._hitT),this._hitT=setTimeout(()=>this.el.crosshair.classList.remove("hit"),110)}flashScreen(t=.6){this.el.flash.style.opacity=String(t),setTimeout(()=>{this.el.flash.style.opacity="0"},70)}setCutscene(t){this.el.letterbox.classList.toggle("on",t),this.el.hud.classList.toggle("cinema",t),t||this.hideDialogue()}playDialogue(t,e){this.dialogue={lines:t,idx:0,chars:0,typing:!0,onDone:e,timer:0},this.el.subtitle.classList.add("on"),this.el.letterbox.classList.add("on"),this.el.hud.classList.add("cinema"),this._renderDialogue(),this._dlgHandler||(this._dlgHandler=i=>{this.dialogue&&(i.code==="Space"||i.code==="Enter")&&(i.preventDefault(),this.advanceDialogue())},window.addEventListener("keydown",this._dlgHandler))}_renderDialogue(){const t=this.dialogue;if(!t)return;const e=t.lines[t.idx];if(!e)return;this.el.spk.textContent=e.sp||"";const i=e.text||"";this.el.line.textContent=i.slice(0,Math.floor(t.chars)),this.el.subtitle.classList.toggle("done",t.chars>=i.length)}advanceDialogue(){const t=this.dialogue;if(!t)return;const e=t.lines[t.idx],i=(e==null?void 0:e.text)||"";if(t.chars<i.length){t.chars=i.length,t.typing=!1,this._renderDialogue();return}if(t.idx++,t.idx>=t.lines.length){const n=t.onDone;this.dialogue=null,this.hideDialogue(),n&&n();return}t.chars=0,t.typing=!0,this.game.audio.ui("click"),this._renderDialogue()}hideDialogue(){this.dialogue=null,this.el.subtitle.classList.remove("on")}cancelChoice(){this.el.choiceScreen.classList.contains("on")&&(this.el.choiceScreen.classList.remove("on"),this.game.setUIBlocking(!1,"choice"))}showChoice(t,e,i){this.el.choicePrompt.textContent=t,this.el.choiceOptions.innerHTML="",e.forEach((n,r)=>{const a=document.createElement("button");a.className="btn",a.style.width="100%",a.textContent=n,a.onclick=()=>{this.el.choiceScreen.classList.remove("on"),this.game.setUIBlocking(!1,"choice"),this.game.input.requestLock(),i(r)},this.el.choiceOptions.appendChild(a)}),this.el.choiceScreen.classList.add("on"),this.game.setUIBlocking(!0,"choice"),this.game.input.releaseLock()}openShop(t){this.shopProvider=t,this.shopScreenOpen=!0,this.el.shopScreen.classList.add("on"),this.game.setUIBlocking(!0,"shop"),this.game.input.releaseLock(),this.renderShop(),this.game.audio.ui("click")}closeShop(){this.shopScreenOpen&&(this.shopScreenOpen=!1,this.el.shopScreen.classList.remove("on"),this.shopProvider=null,this.game.setUIBlocking(!1,"shop"),this.game.input.requestLock())}renderShop(){if(!this.shopProvider)return;const t=this.shopProvider();this.el.shopKicker.textContent=t.kicker||"NOVARA BAY",this.el.shopTitle.textContent=t.title||"SHOP",this.el.shopWallet.textContent=ge(this.game.money),this.el.shopContent.innerHTML="";for(const e of t.categories||[]){const i=document.createElement("div");i.className="shop-cat",i.textContent=e.name,this.el.shopContent.appendChild(i);const n=document.createElement("div");n.className="shop-list";for(const r of e.items){const a=document.createElement("div");a.className="shop-item"+(r.owned?" owned":"")+(r.disabled?" cant":""),a.innerHTML=`<div><div class="name">${r.name}</div><div class="desc">${r.desc||""}</div></div><div class="price">${r.priceLabel||ge(r.price||0)}</div>`,a.onclick=()=>{if(r.disabled){this.game.audio.ui("error"),this.game.toast("Not available right now","bad");return}(r.onBuy?r.onBuy():!1)&&this.game.audio.ui("buy"),this.game.hud.setMoney(),this.game.hud.setHealth(),this.game.hud.setWeapon(),this.renderShop()},n.appendChild(a)}this.el.shopContent.appendChild(n)}this.el.shopFooter.textContent=t.footer||"",this.el.shopFootnote=null}openMap(){this.mapOpen=!0,this.el.mapScreen.classList.add("on"),this.game.setUIBlocking(!0,"map"),this.game.input.releaseLock(),this.drawBigMap()}closeMap(){this.mapOpen&&(this.mapOpen=!1,this.el.mapScreen.classList.remove("on"),this.game.setUIBlocking(!1,"map"),this.game.input.requestLock())}drawBigMap(){const t=this.bigCtx,e=1400;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e,e),t.drawImage(this.game.city.bigMapCanvas,0,0,e,e);const i=o=>(o+si)/ri*e;t.save(),t.font="600 22px Inter, sans-serif",t.fillStyle="rgba(240,245,250,0.55)",t.textAlign="center",t.letterSpacing="2px";const n=[["FINANCIAL DISTRICT",0,0],["MIDTOWN",150,-250],["PALMER HEIGHTS",-430,40],["KESTREL YARDS",260,-560],["DOCKSIDE",560,0],["CORAL STRAND",0,780],["VERDANT PARK",-104,-364]];for(const[o,l,c]of n)t.fillText(o,i(l),i(c));t.restore();const r=this.game.player,a=this.collectBlips();for(const o of a){const l=i(o.x),c=i(o.z);this.drawBlip(t,l,c,o.type,12)}t.save(),t.translate(i(r.pos.x),i(r.pos.z)),t.rotate(Math.PI-r.heading),t.fillStyle="#ffffff",t.strokeStyle="rgba(0,0,0,0.7)",t.lineWidth=2,t.beginPath(),t.moveTo(0,-12),t.lineTo(8,9),t.lineTo(0,4),t.lineTo(-8,9),t.closePath(),t.fill(),t.stroke(),t.restore(),this.el.mapDistrict.textContent=this.game.city.districtName(r.pos.x,r.pos.z)}drawBlip(t,e,i,n,r){t.save(),t.translate(e,i),n==="mission"?(t.rotate(Math.PI/4),t.fillStyle="#ffb347",t.strokeStyle="rgba(0,0,0,0.6)",t.lineWidth=2,t.fillRect(-r/2,-r/2,r,r),t.strokeRect(-r/2,-r/2,r,r)):n==="shop"?(t.fillStyle="#6fe3ff",t.beginPath(),t.arc(0,0,r/2,0,Math.PI*2),t.fill()):n==="property"?(t.fillStyle="#6dffb0",t.fillRect(-r/2,-r/2,r,r)):n==="race"?(t.fillStyle="#ffb347",t.beginPath(),t.moveTo(0,-r/2),t.lineTo(r/2,0),t.lineTo(0,r/2),t.lineTo(-r/2,0),t.closePath(),t.fill()):n==="police"&&(t.fillStyle="#ff4d55",t.beginPath(),t.arc(0,0,r/2.4,0,Math.PI*2),t.fill()),t.restore()}collectBlips(){const t=this.game,e=[];if(t.missions.active&&t.missions.markerPos&&e.push({x:t.missions.markerPos.x,z:t.missions.markerPos.z,type:"mission"}),!t.missions.active&&t.missions.available){const i=t.missions.startPos;i&&e.push({x:i.x,z:i.z,type:"mission"})}if(t.economy){for(const n of t.economy.getBlips())e.push(n);const i=t.economy.getRaceBlip();i&&e.push(i)}if(t.police&&t.police.wanted>0){for(const i of t.police.units)i.car.destroyed||e.push({x:i.car.pos.x,z:i.car.pos.z,type:"police"});for(const i of t.peds.peds)i.faction==="cop"&&!i.dead&&e.push({x:i.pos.x,z:i.pos.z,type:"police"})}return e}openPause(){this.pauseOpen=!0,this._pauseAt=performance.now(),this.el.pauseScreen.classList.add("on"),this.game.setUIBlocking(!0,"pause"),this.game.input.releaseLock(),this.updatePauseInfo()}closePause(t=!1){this.pauseOpen&&(this.pauseOpen=!1,this.el.pauseScreen.classList.remove("on"),t||(this.game.setUIBlocking(!1,"pause"),this.game.input.requestLock()))}updatePauseInfo(){const t=this.game,e=t.missions.storyIndex,i=t.missions.missions.length;this.el.pauseInfo.innerHTML=`
      <h4>STATUS</h4>
      <div class="stat-row"><span>Cash</span><b>${ge(t.money)}</b></div>
      <div class="stat-row"><span>Bank</span><b>${ge(t.bank)}</b></div>
      <div class="stat-row"><span>Story</span><b>${Math.min(e,i)} / ${i}</b></div>
      <div class="stat-row"><span>Time</span><b>${t.environment.clock}</b></div>
      <div class="stat-row"><span>District</span><b>${t.city.districtName(t.player.pos.x,t.player.pos.z)}</b></div>
      <div class="stat-row"><span>Wanted</span><b>${t.police.wanted} / 5</b></div>
      <h4 style="margin-top:22px">NOVARA BAY</h4>
      <div style="line-height:1.8;color:var(--dim)">A city of five districts. Drive, steal, fight, and climb back to the top. Autosave happens after every mission.</div>
    `}openSettings(){this.settingsOpen=!0,this.el.settingsScreen.classList.add("on"),this.syncSettingsUI(),this.game.input.releaseLock()}closeSettings(){this.settingsOpen=!1,this.el.settingsScreen.classList.remove("on"),this.pauseOpen?this.game.setUIBlocking(!0,"pause"):this.game.mode!=="title"&&this.game.input.requestLock()}syncSettingsUI(){const t=this.game.settings;this.el.setSens.value=t.sensitivity,this.el.setSensV.textContent=Number(t.sensitivity).toFixed(2),this.el.setVol.value=t.volume,this.el.setVolV.textContent=Math.round(t.volume*100)+"%",this.root.querySelectorAll("#setQuality button").forEach(e=>e.classList.toggle("on",e.dataset.q===t.quality)),this.root.querySelectorAll("#setShake button").forEach(e=>e.classList.toggle("on",e.dataset.s==="1"==!!t.shake)),this.root.querySelectorAll("#setHints button").forEach(e=>e.classList.toggle("on",e.dataset.h==="1"==!!t.hints))}openWheel(){const t=this.game.combat;this.wheelOn=!0,this.el.wheelScreen.classList.add("on"),this.el.wheelItems.innerHTML="";const e=["fists","pistol","smg","shotgun","rifle"],i=e.length;e.forEach((n,r)=>{const a=Si[n],o=t.inventory[n],l=-Math.PI/2+r/i*Math.PI*2,c=165,h=document.createElement("div");h.className="wheel-item"+(t.current===n?" sel":"")+(o.owned?"":" locked"),h.style.left=`calc(50% + ${Math.cos(l)*c}px)`,h.style.top=`calc(50% + ${Math.sin(l)*c}px)`,h.innerHTML=`<div class="we">${a.icon}</div><div class="wl">${a.name}</div><div class="wc">${o.owned?n==="fists"?"EQUIPPED":`${o.ammo} / ${o.reserve}`:"LOCKED"}</div>`,this.el.wheelItems.appendChild(h)}),this.updateWheelCenter(),this.game.audio.ui("click")}updateWheelCenter(){const t=this.game.combat,e=Si[t.current];this.el.wheelName.textContent=e.name,this.el.wheelAmmo.textContent=t.current==="fists"?"MELEE":`${t.inventory[t.current].ammo} / ${t.inventory[t.current].reserve}`}closeWheel(){this.wheelOn=!1,this.el.wheelScreen.classList.remove("on")}showWasted(t="The city always collects"){this.el.wastedSub.textContent=t,this.el.wasted.classList.add("on"),this.game.input.releaseLock()}hideWasted(){this.el.wasted.classList.remove("on")}showEnding(t,e,i){this.el.endingTitle.textContent=t,this.el.endingText.textContent=e,this.el.endingStats.innerHTML=i,this.el.ending.classList.add("on"),this.el.hud.classList.remove("on"),this.game.setUIBlocking(!0,"ending"),this.game.input.releaseLock()}setRaceTimer(t,e,i){if(t===null){this.el.raceinfo.classList.remove("on");return}const n=Math.floor(t/60),r=Math.floor(t%60);this.el.raceinfo.textContent=`RACE  ${String(n).padStart(2,"0")}:${String(r).padStart(2,"0")}   ·   CP ${e}/${i}`,this.el.raceinfo.classList.add("on")}setSpeed(t,e,i){this.el.speedo.classList.toggle("on",t),t&&(this.el.speedVal.textContent=e,this.el.vehName.textContent=i||"",this.el.gearVal.textContent=e>0?"D":"N")}setCrosshair(t){this.el.crosshair.classList.toggle("on",t)}update(t){this.time+=t;const e=this.game;if(this.dialogue){const a=this.dialogue,o=a.lines[a.idx];if(o&&a.typing){a.timer+=t;const l=46;for(;a.timer>1/l&&a.chars<o.text.length;)a.timer-=1/l,a.chars++;this._renderDialogue(),a.chars>=o.text.length&&(a.typing=!1)}}if(!this.el.hud.classList.contains("on"))return;this.drawMinimap();const i=e.environment.clock;i!==this._lastClock&&(this.el.clock.textContent=i,this._lastClock=i);const n=e.environment.weatherIcon;n!==this._lastMeta&&(this.el.weather.textContent=n,this._lastMeta=n);const r=e.city.districtName(e.player.pos.x,e.player.pos.z);if(r!==this._lastDistrict&&(this.el.district.textContent=r,this._lastDistrict=r),this.el.coords.textContent=`${Math.round(e.player.pos.x)} · ${Math.round(e.player.pos.z)}`,this.setCrosshair(e.player.aiming&&!e.player.inVehicle&&!e.cutscene||e.player.inVehicle&&e.police.wanted>0&&!1),this.wheelOn&&this.updateWheelCenter(),e.player.inVehicle){const a=e.player.inVehicle;this.setSpeed(!0,a.kmh,a.name),this.el.pstate.textContent=a.name.toUpperCase()}else this.setSpeed(!1,0,""),this.el.pstate.textContent=e.player.crouched?"CROUCHED":"ON FOOT";this.setHealth(),e.weatherFlash>0&&(this.el.flash.style.opacity=String(gt(e.weatherFlash,0,1)*.5),e.weatherFlash=0),this.mapOpen&&Math.floor(this.time*2)%6===0&&this.drawBigMap()}drawMinimap(){const t=this.game,e=t.player,i=this.ctx,n=420,r=n/2,a=n/2;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,n),i.save(),i.beginPath(),i.arc(r,r,a-2,0,Math.PI*2),i.clip(),i.fillStyle="#0b0f14",i.fillRect(0,0,n,n);const o=2.45;i.translate(r,r),i.scale(o,o),i.translate(-e.pos.x,-e.pos.z),i.imageSmoothingEnabled=!0,i.drawImage(t.city.miniMapCanvas,-si,-si,ri,ri),i.restore(),i.save(),i.beginPath(),i.arc(r,r,a-4,0,Math.PI*2),i.clip(),i.translate(r,r),i.scale(o,o),i.translate(-e.pos.x,-e.pos.z);const l=[];if(t.missions.active&&t.missions.markerPos&&l.push({x:t.missions.markerPos.x,z:t.missions.markerPos.z,type:"mission"}),!t.missions.active&&t.missions.available){const u=t.missions.startPos;u&&l.push({x:u.x,z:u.z,type:"mission"})}for(const u of t.economy.getBlips())l.push(u);const c=t.economy.getRaceBlip();if(c&&l.push(c),t.police.wanted>0)for(const u of t.police.units)!u.car.destroyed&&Math.hypot(u.car.pos.x-e.pos.x,u.car.pos.z-e.pos.z)<110&&l.push({x:u.car.pos.x,z:u.car.pos.z,type:"police"});const h=a/o*.88;for(const u of l){const d=u.x-e.pos.x,f=u.z-e.pos.z,m=Math.hypot(d,f);let v=u.x,p=u.z;const g=u.type==="mission";if(m>h){if(!g)continue;v=e.pos.x+d/m*h,p=e.pos.z+f/m*h}this.drawMiniBlip(i,v,p,u.type,m>h)}i.restore(),i.save(),i.translate(r,r),i.rotate(Math.PI-e.heading),i.fillStyle="#ffffff",i.strokeStyle="rgba(0,0,0,0.65)",i.lineWidth=2.5,i.beginPath(),i.moveTo(0,-14),i.lineTo(9,11),i.lineTo(0,5),i.lineTo(-9,11),i.closePath(),i.fill(),i.stroke(),i.restore(),i.strokeStyle="rgba(255,255,255,0.1)",i.lineWidth=2,i.beginPath(),i.arc(r,r,a-8,0,Math.PI*2),i.stroke()}drawMiniBlip(t,e,i,n,r){t.save(),t.translate(e,i),n==="mission"?(t.rotate(Math.PI/4),t.fillStyle="#ffb347",t.strokeStyle="rgba(0,0,0,0.55)",t.lineWidth=1.4,r?t.strokeRect(-5.2*.7,-5.2*.7,5.2*1.4,5.2*1.4):(t.fillRect(-5.2,-5.2,5.2*2,5.2*2),t.strokeRect(-5.2,-5.2,5.2*2,5.2*2))):n==="shop"?(t.fillStyle="#6fe3ff",t.beginPath(),t.arc(0,0,5.2*.8,0,Math.PI*2),t.fill()):n==="property"?(t.fillStyle="#6dffb0",t.fillRect(-5.2,-5.2,5.2*2,5.2*2)):n==="race"?(t.fillStyle="#ffb347",t.beginPath(),t.moveTo(0,-5.2),t.lineTo(5.2,0),t.lineTo(0,5.2),t.lineTo(-5.2,0),t.closePath(),t.fill()):n==="police"&&(t.fillStyle="#ff4d55",t.beginPath(),t.arc(0,0,5.2*.72,0,Math.PI*2),t.fill()),t.restore()}}const qc="novara-bay-save-v1",Yc="novara-bay-settings-v1";function Lg(s){try{return s.savedAt=Date.now(),localStorage.setItem(qc,JSON.stringify(s)),!0}catch(t){return console.warn("Save failed",t),!1}}function lo(){try{const s=localStorage.getItem(qc);if(!s)return null;const t=JSON.parse(s);return!t||typeof t!="object"?null:t}catch{return null}}function Zl(){return!!lo()}function Dg(s){try{localStorage.setItem(Yc,JSON.stringify(s))}catch{}}function Ig(){try{const s=localStorage.getItem(Yc);return s?JSON.parse(s):null}catch{return null}}function Ng(s){const t=new Dc,e=new un(50,32,16),i=new $e({side:ze,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        vec3 sky = mix(vec3(0.30,0.25,0.20), vec3(0.20,0.38,0.62), smoothstep(-0.05, 0.75, d.y));
        vec3 ground = vec3(0.09,0.09,0.08);
        vec3 col = mix(ground, sky, smoothstep(-0.35, 0.02, d.y));
        col += vec3(1.0,0.72,0.42) * pow(max(dot(d, normalize(vec3(0.55,0.45,0.35))), 0.0), 28.0) * 1.4;
        gl_FragColor = vec4(col, 1.0);
      }`});t.add(new st(e,i));const n=new Ja(s),r=n.fromScene(t,.05);return n.dispose(),e.dispose(),i.dispose(),r.texture}class Ug{constructor(){this.canvas=document.getElementById("gl"),this.renderer=new Jm({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),this.renderer.outputColorSpace=Je,this.renderer.toneMapping=ic,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=tc,this.scene=new Dc,this.camera=new He(62,window.innerWidth/window.innerHeight,.1,6e3),this.camera.position.set(140,90,180),this.camera.lookAt(0,30,0),this.settings=Ig()||{sensitivity:1,volume:.75,quality:"high",shake:!0,hints:!0},this.input=new Q0(this.canvas),this.audio=new eg,this.audio.setVolume(this.settings.volume),this.city=new Y0(this.scene,{maxAniso:Math.min(8,this.renderer.capabilities.getMaxAnisotropy())}),this.environment=new Z0(this.scene,this.city),this.effects=new sg(this.scene,this),this.money=500,this.bank=0,this.flags={},this.completedMissions=[],this.ownedOutfits=["rex"],this.playerOutfits=sr,this.time=0,this.mode="title",this.uiBlocking=!1,this.uiScreen=null,this.wheelOpen=!1,this.cutscene=null,this.cameraShake=0,this.godMode=!1,this.weatherFlash=0,this.titleT=0,this.vehicles=[],this.interaction=null,this.playTime=0,this.worldEvent=null,this.worldEventTimer=85,this.hintTimer=0,this.kills=0,this.distanceDriven=0,this.deadTimer=0,this.audioSirenTimer=0,this.scene.environment=Ng(this.renderer),this.scene.environmentIntensity=.4,this.player=new ag(this),this.player.spawn(-351,-39,Math.PI*.5),this.traffic=new yg(this,24),this.peds=new bg(this,34),this.combat=new wg(this),this.police=new Eg(this),this.economy=new Tg(this),this.missions=new Cg(this),this.hud=new Pg(this),this.starterCar=this.spawnVehicle({type:"muscle",color:"#a3202a",x:-359,z:-52,heading:Math.PI*.5}),this.starterCar.name="Vulture",this.applySettings(this.settings),this.bindEvents(),this.hud.showTitle(Zl()),this.last=performance.now(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),window.game=this}spawnVehicle(t){const e=new xg(this,t);return this.vehicles.push(e),e}removeVehicle(t){const e=this.vehicles.indexOf(t);e>=0&&this.vehicles.splice(e,1),t.destroyMesh()}addMoney(t,e=""){var i,n,r;t&&(this.money+=t,(i=this.hud)==null||i.setMoney(),(n=this.hud)==null||n.moneyDelta(t),e&&((r=this.hud)==null||r.toast(`${t>0?"+":""}${ge(t)} · ${e}`,t>0?"good":"bad")))}spendMoney(t){var e,i;return this.money<t?!1:(this.money-=t,(e=this.hud)==null||e.setMoney(),(i=this.hud)==null||i.moneyDelta(-t),!0)}toast(t,e=""){var i;(i=this.hud)==null||i.toast(t,e)}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}),window.addEventListener("keydown",t=>this.onKey(t)),document.addEventListener("pointerlockchange",()=>{this.input.locked&&(this.everLocked=!0),!this.input.locked&&this.everLocked&&this.mode==="playing"&&!this.uiBlocking&&!this.cutscene&&!this.player.dead&&!this.wheelOpen&&this.hud.openPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="playing"&&!this.uiBlocking&&!this.cutscene&&!this.player.dead&&this.hud.openPause()}),this.canvas.addEventListener("click",()=>{this.mode==="playing"&&!this.uiBlocking&&!this.cutscene&&!this.wheelOpen&&!this.input.locked&&(this.audio.init(),this.input.requestLock())})}setUIBlocking(t,e=null){this.uiBlocking=t,this.uiScreen=e,t?(this.input.releaseLock(),this.input.flush()):(this.input.flush(),this.mode==="playing"&&this.input.requestLock())}onKey(t){const e=this.hud;if(t.code==="Escape"){if(e.settingsOpen)return e.closeSettings();if(e.shopScreenOpen)return e.closeShop();if(e.mapOpen)return e.closeMap();if(this.wheelOpen)return this.closeWheel();if(this.cutscene||this.player.dead)return;if(e.pauseOpen){if(performance.now()-(e._pauseAt||0)<260)return;e.closePause()}else this.mode==="playing"&&e.openPause();return}if(this.mode==="playing"&&!(this.uiBlocking||this.cutscene||this.player.dead)){if(t.code==="KeyM")e.mapOpen?e.closeMap():e.openMap();else if(t.code==="Tab")t.preventDefault(),this.wheelOpen?this.closeWheel():this.openWheel();else if(this.wheelOpen){const i=["Digit1","Digit2","Digit3","Digit4","Digit5"],n=["fists","pistol","smg","shotgun","rifle"],r=i.indexOf(t.code);r>=0&&(this.combat.equip(n[r]),this.closeWheel())}}}openWheel(){this.wheelOpen=!0,this.uiBlocking=!0,this.input.flush(),this.hud.openWheel()}closeWheel(){this.wheelOpen=!1,this.uiBlocking=!1,this.hud.closeWheel(),this.input.flush()}startNewGame(){this.mode="playing",this.money=500,this.bank=0,this.flags={},this.ownedOutfits=["rex"],this.completedMissions=[],this.player.setOutfit("rex"),this.player.spawn(-351,-39,Math.PI*.5),this.player.health=100,this.player.armor=0,this.combat.reset(),this.combat.equip("pistol"),this.police.clear(!0),this.peds.clearHostiles(),this.peds.clearCops(),this.missions.storyIndex=0,this.missions.active=null,this.missions.step=null,this.missions.setMarker(null,null),this.missions.updateStartMarker(),this.hud.clearObjective(),this.hud.setMoney(),this.hud.setHealth(),this.hud.setWeapon(),this.hud.setWanted(0,!1),this.environment.hour=17.25,this.environment.applyWeather("clear",!0),this.economy.race=null,this.hud.setRaceTimer(null),this.worldEvent=null,this.starterCar&&(this.starterCar.repair(),this.starterCar.place(-359,-52,Math.PI*.5),this.starterCar.mesh.visible=!0),this.cameraShake=0,this.player.deadHandled=!1,this.hud.hideWasted(),this.hud.el.hud.classList.add("on"),this.hud.banner("NOVARA BAY","WELCOME HOME","Follow the amber marker",4200),this.hintTimer=12,this.hud.keyhint("Press E at the marker to start HOMECOMING"),this.audio.ui("mission"),this.input.flush(),this.input.requestLock(),this.saveCheckpoint()}continueGame(){const t=lo();if(!t){this.startNewGame();return}this.mode="playing",this.player.deadHandled=!1,this.money=t.money??500,this.bank=t.bank??0,this.flags=t.flags||{},this.ownedOutfits=t.ownedOutfits||["rex"],this.completedMissions=t.completedMissions||[],this.kills=t.kills||0,this.distanceDriven=t.distanceDriven||0,this.player.setOutfit(t.outfit||"rex");const e=t.x??-351,i=t.z??-39,n=t.heading??Math.PI*.5;this.player.spawn(e,i,n),this.player.health=Math.max(25,Math.min(100,t.health??100)),this.player.armor=gt(t.armor??0,0,100),t.weapons&&(this.combat.inventory=t.weapons),this.combat.current=t.weapon||"pistol",this.combat.reloadTimer=0,this.environment.hour=t.hour??17.25,this.missions.storyIndex=Math.min(t.storyIndex??0,this.missions.missions.length),this.missions.active=null,this.missions.step=null,this.missions.setMarker(null,null),this.missions.updateStartMarker(),this.police.clear(!0),this.peds.clearHostiles(),this.peds.clearCops(),this.hud.clearObjective(),this.hud.setMoney(),this.hud.setHealth(),this.hud.setWeapon(),this.hud.setWanted(0,!1),this.starterCar&&this.starterCar.repair(),this.hud.el.hud.classList.add("on"),this.hud.hideWasted(),this.hud.banner("NOVARA BAY","WELCOME BACK",this.city.districtName(e,i),3200),this.input.flush(),this.input.requestLock(),this.toast("Save loaded","good")}quitToTitle(){this.mode="title",this.uiBlocking=!1,this.wheelOpen=!1,this.cutscene=null,this.hud.closeWheel(),this.hud.setCutscene(!1),this.police.clear(!0),this.hud.showTitle(Zl()),this.input.releaseLock()}saveCheckpoint(){const t=this.player;return Lg({version:1,money:this.money,bank:this.bank,x:t.pos.x,z:t.pos.z,heading:t.heading,health:t.health,armor:t.armor,outfit:t.outfit,ownedOutfits:this.ownedOutfits,weapons:this.combat.inventory,weapon:this.combat.current,hour:this.environment.hour,storyIndex:this.missions.storyIndex,completedMissions:this.completedMissions,flags:this.flags,kills:this.kills,distanceDriven:this.distanceDriven})}autosave(){this.saveCheckpoint()}saveToSlot(){this.saveCheckpoint(),this.toast("Game saved","good"),this.audio.ui("buy"),this.hud.updatePauseInfo()}loadFromSlot(){if(!lo()){this.toast("No save found","bad"),this.audio.ui("error");return}this.hud.closePause(),this.continueGame()}respawn(){const t=this.flags.beachHouse?{x:500,z:688}:{x:-351,z:-39};if(this.player.inVehicle){const e=this.player.inVehicle;e.driver=null,e.occupied=!1,this.player.inVehicle=null}this.player.dead=!1,this.player.deadHandled=!1,this.player.spawn(t.x,t.z,Math.PI*.4),this.player.health=100,this.player.armor=0,this.police.clear(!0),this.combat.startReload(),this.setUIBlocking(!1,"dead"),this.hud.hideWasted(),this.hud.el.hud.classList.add("on"),this.hud.setHealth(),this.hud.setMoney(),this.hud.setWanted(0,!1),this.camera.position.set(t.x,6,t.z+8),this.input.flush(),this.input.requestLock(),this.toast("Patched up. Back on the street.","")}onPlayerDeath(){if(this.player.deadHandled)return;this.player.deadHandled=!0,this.missions.active&&this.missions.fail("You died"),this.police.clear(!0);const t=Math.floor(this.money*.1);t>0&&(this.money-=t,this.hud.setMoney(),this.hud.toast(`Hospital bill: ${ge(t)}`,"bad")),this.hud.showWasted(this.flags.vanceDeal?"Vance sends his regards":"The city always collects"),this.setUIBlocking(!0,"dead")}onPedKilled(t,e){const i=!!(e&&e.isPlayer);i&&this.kills++,i&&t.faction==="civ"?(this.police.reportCrime(1.5,t.pos.x,t.pos.z),this.peds.panic(t.pos.x,t.pos.z,34)):i&&t.faction==="cop"&&this.police.reportCrime(2,t.pos.x,t.pos.z),i&&this.worldEvent&&this.worldEvent.thug===t&&(this.addMoney(this.worldEvent.reward,"Mugging stopped"),this.toast("Good work — the victim is safe","good"),this.worldEvent=null)}onVehicleDestroyed(t){if(this.effects.explosion(t.pos),this.audio.explosion(),t.destroyed=!0,t.sirenOn=!1,t.driver===this.player){const i=t.exitPoint();this.player.inVehicle=null,this.player.pos.set(i.x,0,i.z),this.player.syncRig(),this.player.rig.group.visible=!0,this.player.takeDamage(90,null),t.driver=null,t.occupied=!1}if(t.isPolice)for(const i of this.police.units)i.car===t&&(i.car.destroyed=!0);this.cameraShake=Math.max(this.cameraShake,.5),Math.hypot(t.pos.x-this.player.pos.x,t.pos.z-this.player.pos.z)<12&&!this.player.dead&&this.player.takeDamage(30,null),this.toast("Vehicle destroyed","bad")}onStoryComplete(){const t=!!this.flags.vanceDeal,e=t?"THE CITY KEEPS ITS SECRETS":"KING TIDE",i=t?"Vance buried Kade, and buried the truth with him. Rex got his record cleared and a seat at a table he never wanted. Novara Bay keeps its secrets — and Rex keeps driving. The city always collects.":"Kade is gone. The docks belong to Tav, the garage belongs to Mara, and for the first time in nine years Rex Calloway owns his own name. Somewhere below the skyline, the city is still awake. It always is.",n=`
      <div class="stat-row"><span>Missions completed</span><b>${this.completedMissions.length} / ${this.missions.missions.length}</b></div>
      <div class="stat-row"><span>Cash</span><b>${ge(this.money)}</b></div>
      <div class="stat-row"><span>Bank</span><b>${ge(this.bank)}</b></div>
      <div class="stat-row"><span>Kills</span><b>${this.kills}</b></div>
      <div class="stat-row"><span>Distance driven</span><b>${(this.distanceDriven/1e3).toFixed(1)} km</b></div>
    `;this.hud.showEnding(e,i,n),this.audio.ui("mission"),this.autosave()}applySettings(t){var e,i;if(Object.assign(this.settings,t),Dg(this.settings),this.input.sensitivity=this.settings.sensitivity,this.audio.setVolume(this.settings.volume),this.settings.quality){const n=this.settings.quality==="low"?.85:this.settings.quality==="medium"?1.2:Math.min(window.devicePixelRatio||1,1.6);this.renderer.setPixelRatio(n);const r=this.settings.quality==="low"?1024:this.settings.quality==="medium"?1536:2048;(e=this.environment)!=null&&e.sun&&this.environment.sun.shadow.mapSize.x!==r&&(this.environment.sun.shadow.mapSize.set(r,r),this.environment.sun.shadow.map&&(this.environment.sun.shadow.map.dispose(),this.environment.sun.shadow.map=null))}(i=this.hud)==null||i.syncSettingsUI()}enterVehicle(t){if(!(!t||t.destroyed||this.player.dead)){if(this.player.inVehicle=t,this.player.pos.copy(t.pos),this.player.vel.set(0,0),this.player.rig.group.visible=!1,this.player.camYaw=t.heading,this.player.camPitch=.16,this.player.lookIdle=0,t.occupied=!0,t.driver=this.player,t.aiDriver=!1,t.parked=!1,t.throttle=0,t.brake=!0,this.audio.ui("click"),this.audio.setEngine(!0,0,0),this.hud.keyhint(""),t.isPolice&&this.police.units.some(e=>e.car===t)&&this.police.reportCrime(1.5,t.pos.x,t.pos.z),!t.spotlights){const e=new Wc(16773330,0,70,.42,.45,1.2);e.position.set(-.6,.8,t.spec.len/2-.4);const i=new he;i.position.set(-.6,.1,t.spec.len/2+14);const n=e.clone();n.position.x=.6;const r=new he;r.position.set(.6,.1,t.spec.len/2+14),t.mesh.add(e,i,n,r),e.target=i,n.target=r,t.spotlights=[e,n]}this.updateVehicleLights(!0)}}exitVehicle(t=!1){const e=this.player.inVehicle;if(!e)return;if(!t&&e.speed>9){this.toast("Slow down to get out","bad");return}const i=e.exitPoint();this.player.inVehicle=null,this.player.pos.set(i.x,0,i.z),this.player.syncRig(),this.player.rig.group.visible=!this.player.dead,e.occupied=!1,e.driver=null,e.throttle=0,e.steerInput=0,e.brake=!0,this.audio.setEngine(!1),this.cameraShake=0,this.cutscene&&(this.cutscene=null)}updateVehicleLights(t=!1){const e=this.environment.night>.32;for(const i of this.vehicles)if(!(!i||i.destroyed)&&(i.setLights(e),i.spotlights))for(const n of i.spotlights)n.intensity=e?55:0}updateInteractions(){const t=this.player;this.interaction=null;let e=null;if(t.inVehicle){e={key:"F",text:"Exit vehicle",sub:t.inVehicle.name},this.hud.setPrompt(e),(this.input.wasPressed("KeyF")||this.input.wasPressed("KeyE"))&&this.exitVehicle();return}if(this.missions.available){const a=this.missions.startPos;if(Math.hypot(t.pos.x-a.x,t.pos.z-a.z)<4.2){const l=this.missions.missions[this.missions.storyIndex];this.interaction={type:"mission"},this.hud.setPrompt({key:"E",text:`Start: ${l.name}`,sub:l.subtitle}),this.input.wasPressed("KeyE")&&(this.missions.start(),this.input.flush());return}}const i=this.economy.nearest(t.pos.x,t.pos.z,3.4);if(i){this.interaction={type:"location",loc:i};const a=this.economy.promptFor(i);this.hud.setPrompt(a),this.input.wasPressed("KeyE")&&(this.economy.interact(i),this.input.flush());return}let n=null,r=3.6;for(const a of this.vehicles){if(a.destroyed||a===t.inVehicle)continue;const o=Math.hypot(a.pos.x-t.pos.x,a.pos.z-t.pos.z);o<r&&(r=o,n=a)}if(n){this.interaction={type:"vehicle",v:n},this.hud.setPrompt({key:"E",text:`Drive ${n.name}`,sub:n.kmh>5?"Moving":"Parked"}),(this.input.wasPressed("KeyE")||this.input.wasPressed("KeyF"))&&(Math.abs(n.signedSpeed)<5?this.enterVehicle(n):this.toast("The car is moving too fast","bad"));return}this.hud.setPrompt(null)}updatePlayer(t){const e=this.player,i=this.input;if(e.inVehicle){const n=e.inVehicle;let r=0,a=0;(i.isDown("KeyW")||i.pad.rt>.3)&&(r+=1),i.isDown("KeyS")&&(r-=1),i.isDown("KeyA")&&(a-=1),i.isDown("KeyD")&&(a+=1),a+=i.pad.lx*1.15,i.pad.a&&(r+=.2),r=gt(r,-1,1),a=gt(a,-1,1);const o=i.isDown("Space")||i.pad.b;n.update(t,{throttle:r,steer:a,brake:!1,handbrake:o}),e.pos.copy(n.pos),e.heading=n.heading,e.update(t,i),this.audio.setEngine(!0,gt(n.speed/n.spec.maxSpeed,0,1),Math.abs(r)),this.distanceDriven+=n.speed*t*1e3,i.wasPressed("KeyH")&&this.audio.horn(),this.environment.night>.32&&!(n.spotlights&&n.spotlights[0].intensity>0)&&this.updateVehicleLights()}else e.update(t,i),this.audio.setEngine(!1);this.settings.shake||(this.cameraShake=0)}collideVehicles(){const t=this.vehicles;for(let e=0;e<t.length;e++){const i=t[e];if(!i.destroyed)for(let n=e+1;n<t.length;n++){const r=t[n];if(r.destroyed)continue;const a=r.pos.x-i.pos.x,o=r.pos.z-i.pos.z,l=(i.spec.width+r.spec.width)*.5+.12,c=Math.hypot(a,o);if(c>l||c<1e-4)continue;const h=a/c,u=o/c,d=l-c;i.pos.x-=h*d*.5,i.pos.z-=u*d*.5,r.pos.x+=h*d*.5,r.pos.z+=u*d*.5;const f=r.vx-i.vx,m=r.vz-i.vz,v=f*h+m*u;if(v<0){const p=-v*.55;if(i.vx-=h*p,i.vz-=u*p,r.vx+=h*p,r.vz+=u*p,-v>7){const g=-v*4.5;i.takeDamage(g,null,!0),r.takeDamage(g,null,!0),this.effects.spark((i.pos.x+r.pos.x)/2,.9,(i.pos.z+r.pos.z)/2,{x:h,y:.6,z:u}),this.audio.carHit(Math.min(1.3,-v/12)),(i.driver===this.player||r.driver===this.player)&&(this.cameraShake=Math.max(this.cameraShake,Math.min(.5,-v*.03)))}}i.sync(),r.sync()}}}updateWorldEvents(t){if(this.missions.active||this.cutscene||this.player.dead)return;if(this.worldEvent){const o=this.worldEvent;(Math.hypot(o.x-this.player.pos.x,o.z-this.player.pos.z)>240||o.thug&&o.thug.dead)&&(o.thug&&o.thug.dead&&(this.addMoney(o.reward,"Mugging stopped"),this.toast("The victim is safe","good")),this.worldEvent=null);return}if(this.worldEventTimer-=t,this.worldEventTimer>0)return;this.worldEventTimer=Q(100,170);const e=this.player,i=this.city.sidewalkPoint(e.pos.x,e.pos.z),n=Math.hypot(i.x-e.pos.x,i.z-e.pos.z);if(n<35||n>160||this.city.blocked(i.x,i.z,1))return;const r=this.peds.spawnEnemy(i.x+1.4,i.z+.5,{armed:"fists",health:80,damage:8,faction:"thug",name:"Mugger",loot:120}),a=this.peds.spawnCivilian(i.x-2,i.z-1);a&&(a.state="cower",a.cowerTimer=20),this.worldEvent={type:"mugging",x:i.x,z:i.z,thug:r,reward:400,timer:60},this.toast("Mugging in progress nearby","bad")}simulate(t){this.time+=t,this.playTime+=t,this.environment.update(t,this.camera,this.player.pos),this.city.update(t,this.time),this.effects.update(t),this.cutscene?(this.updateCutsceneCamera(t),this.audio.setEngine(!1)):this.updatePlayer(t),this.traffic.update(t),this.peds.update(t),this.cutscene||this.police.update(t),this.combat.update(t,this.input),this.missions.update(t),this.economy.update(t),this.collideVehicles(),this.updateWorldEvents(t),!this.cutscene&&!this.player.dead?this.updateInteractions():this.hud.setPrompt(null);for(const e of this.vehicles)e.destroyed?(e.smokeTimer=(e.smokeTimer||0)-t,e.smokeTimer<=0&&(e.smokeTimer=.25,this.effects.vehicleSmoke(e.pos,!0))):e.health<e.maxHealth*.45&&(e.smokeTimer=(e.smokeTimer||0)-t,e.smokeTimer<=0&&(e.smokeTimer=.18+Math.random()*.25,this.effects.vehicleSmoke(e.pos,e.health<e.maxHealth*.2)));this.environment.flash>.55&&(this.weatherFlash=.55),this.audioSirenTimer-=t,this.audioSirenTimer<=0&&(this.audioSirenTimer=2,this.updateVehicleLights()),this.hud.update(t),this.hintTimer>0&&(this.hintTimer-=t,this.hintTimer<=0&&this.hud.keyhint("")),this.player.dead&&this.deadTimer===0&&(this.deadTimer=t)}updateCutsceneCamera(t){if(!this.cutscene)return;this.cutscene.t+=t;const e=this.cutscene.focus,i=this.cutscene.t*.28+1.1,n=11,r=e.x+Math.cos(i)*n,a=e.z+Math.sin(i)*n;this.camera.position.set(r,3.4+Math.sin(i*.7)*.5,a),this.camera.lookAt(e.x,1.5,e.z),this.city.resolveCircle({x:r,z:a},.6)}updateTitleCamera(t){this.titleT+=t;const e=this.titleT*.055+.7,i=265,n=Math.cos(e)*i,r=Math.sin(e)*i;this.camera.position.set(n,105+Math.sin(this.titleT*.12)*18,r),this.camera.lookAt(10,38,0)}enterCutscene(t,e){this.cutscene={focus:{x:t,z:e},t:0},this.hud.setCutscene(!0),this.input.flush(),this.hud.setPrompt(null)}exitCutscene(){this.cutscene=null,this.hud.setCutscene(!1),this.input.flush(),this.mode==="playing"&&!this.uiBlocking&&this.input.requestLock()}loop(t){const e=(t-this.last)/1e3;this.last=t;const i=gt(e,1e-4,.05);this.input.update(),this.mode==="title"?(this.time+=i,this.environment.update(i,this.camera,{x:0,z:0}),this.city.update(i,this.time),this.traffic.update(i),this.peds.update(i),this.effects.update(i),this.updateTitleCamera(i)):this.uiBlocking||this.simulate(i),this.renderer.render(this.scene,this.camera),this.input.endFrame(),requestAnimationFrame(this.loop)}}function Jl(){try{const s=new Ug;s.renderer.render(s.scene,s.camera)}catch(s){console.error("NOVARA BAY failed to boot",s);const t=document.createElement("div");t.style.cssText="position:fixed;inset:0;display:grid;place-items:center;background:#08090c;color:#e8edf4;font-family:Inter,sans-serif;text-align:center;padding:40px;z-index:9999",t.innerHTML=`<div><div style="font-size:11px;letter-spacing:.35em;color:#ffb347;margin-bottom:14px">NOVARA BAY</div>
      <h1 style="font:800 34px system-ui;letter-spacing:.08em;margin:0 0 12px">THE CITY FAILED TO LOAD</h1>
      <p style="color:#98a2b3;font-size:13px;max-width:520px;line-height:1.8">${String(s.message||s)}<br/>Your browser needs WebGL 2. Try a recent Chrome, Firefox or Edge.</p></div>`,document.body.appendChild(t)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Jl):Jl();
