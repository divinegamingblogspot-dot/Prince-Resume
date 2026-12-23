(()=>{var Xp=0,rf=1,jp=2;var Ed=1,zh=2,Zi=3,Ui=0,gn=1,nn=2,Ni=0,ws=1,ei=2,af=3,of=4,Yp=5,Ys=100,Kp=101,Jp=102,Zp=103,Qp=104,$p=200,em=201,tm=202,nm=203,xl=204,vl=205,im=206,sm=207,rm=208,am=209,om=210,cm=211,lm=212,hm=213,um=214,yl=0,_l=1,Ml=2,Lr=3,Sl=4,wl=5,El=6,Tl=7,Td=0,fm=1,dm=2,Es=0,Bh=1,Hh=2,Gh=3,za=4,pm=5,Vh=6,Wh=7,cf="attached",mm="detached",Ad=300,Nr=301,Ur=302,Al=303,Rl=304,lc=306,Js=1e3,$i=1001,Ra=1002,kn=1003,qh=1004;var Ar=1005;var Pn=1006,Ma=1007;var Li=1008;var ns=1009,Rd=1010,Cd=1011,Ca=1012,Xh=1013,Zs=1014,xi=1015,ii=1016,jh=1017,Yh=1018,Fr=1020,Id=35902,Pd=1021,kd=1022,oi=1023,Dd=1024,Ld=1025,Pr=1026,Or=1027,Kh=1028,Jh=1029,Nd=1030,Zh=1031;var Qh=1033,Io=33776,Po=33777,ko=33778,Do=33779,Cl=35840,Il=35841,Pl=35842,kl=35843,Dl=36196,Ll=37492,Nl=37496,Ul=37808,Fl=37809,Ol=37810,zl=37811,Bl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,ql=37817,Xl=37818,jl=37819,Yl=37820,Kl=37821,Lo=36492,Jl=36494,Zl=36495,Ud=36283,Ql=36284,$l=36285,eh=36286,gm=2200,bm=2201,xm=2202,zr=2300,Br=2301,Uc=2302,Rr=2400,Cr=2401,No=2402,$h=2500,vm=2501,Fd=0,hc=1,Ba=2,ym=3200,_m=3201;var eu=0,Mm=1,_s="",tn="srgb",Un="srgb-linear",uc="linear",Yt="srgb";var cr=7680;var lf=519,Sm=512,wm=513,Em=514,Od=515,Tm=516,Am=517,Rm=518,Cm=519,th=35044;var hf="300 es",es=2e3,Uo=2001,is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,Sa=Math.PI/180,Hr=180/Math.PI;function vi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function pn(s,e,t){return Math.max(e,Math.min(t,s))}function tu(s,e){return(s%e+e)%e}function Im(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pm(s,e,t){return s!==e?(t-s)/(e-s):0}function wa(s,e,t){return(1-t)*s+t*e}function km(s,e,t,n){return wa(s,e,1-Math.exp(-t*n))}function Dm(s,e=1){return e-Math.abs(tu(s,e*2)-e)}function Lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Um(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fm(s,e){return s+Math.random()*(e-s)}function Om(s){return s*(.5-Math.random())}function zm(s){s!==void 0&&(uf=s);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bm(s){return s*Sa}function Hm(s){return s*Hr}function Gm(s){return(s&s-1)===0&&s!==0}function Vm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*p,o*l);break;case"YZY":s.set(c*p,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*p,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*m,o*l);break;case"YXY":s.set(c*m,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var zd={DEG2RAD:Sa,RAD2DEG:Hr,generateUUID:vi,clamp:pn,euclideanModulo:tu,mapLinear:Im,inverseLerp:Pm,lerp:wa,damp:km,pingpong:Dm,smoothstep:Lm,smootherstep:Nm,randInt:Um,randFloat:Fm,randFloatSpread:Om,seededRandom:zm,degToRad:Bm,radToDeg:Hm,isPowerOfTwo:Gm,ceilPowerOfTwo:Vm,floorPowerOfTwo:Wm,setQuaternionFromProperEuler:qm,normalize:Jt,denormalize:bi},we=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],m=n[5],g=n[8],x=i[0],f=i[3],d=i[6],y=i[1],v=i[4],b=i[7],R=i[2],_=i[5],E=i[8];return r[0]=a*x+o*y+c*R,r[3]=a*f+o*v+c*_,r[6]=a*d+o*b+c*E,r[1]=l*x+h*y+u*R,r[4]=l*f+h*v+u*_,r[7]=l*d+h*b+u*E,r[2]=p*x+m*y+g*R,r[5]=p*f+m*v+g*_,r[8]=p*d+m*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,p=o*c-h*r,m=l*r-a*c,g=t*u+n*p+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=p*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new xt;function Bd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xm(){let s=Ia("canvas");return s.style.display="block",s}var ff={};function ya(s){s in ff||(ff[s]=!0,console.warn(s))}function jm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ym(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Km(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Rt={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Yt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Yt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?uc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function kr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var df=[.64,.33,.3,.6,.15,.06],pf=[.2126,.7152,.0722],mf=[.3127,.329],gf=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Rt.define({[Un]:{primaries:df,whitePoint:mf,transfer:uc,toXYZ:gf,fromXYZ:bf,luminanceCoefficients:pf,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:df,whitePoint:mf,transfer:Yt,toXYZ:gf,fromXYZ:bf,luminanceCoefficients:pf,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var lr,nh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lr===void 0&&(lr=Ia("canvas")),lr.width=e.width,lr.height=e.height;let n=lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jm=0,Fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Oc(i[a].image)):r.push(Oc(i[a]))}else r=Oc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zm=0,Mn=class s extends is{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=$i,i=$i,r=Pn,a=Li,o=oi,c=ns,l=s.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=vi(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Ad;Mn.DEFAULT_ANISOTROPY=1;var Wt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],m=c[5],g=c[9],x=c[2],f=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(m+1)/2,R=(d+1)/2,_=(h+p)/4,E=(u+x)/4,A=(g+f)/4;return v>b&&v>R?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=_/n,r=E/n):b>R?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=_/i,r=A/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=A/r),this.set(n,i,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-x)/y,this.z=(p-h)/y,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends is{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ih{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kn,this.minFilter=kn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sh=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kn,this.minFilter=kn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],p=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==p||l!==m||h!==g){let f=1-o,d=c*p+l*m+h*g+u*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let R=Math.sqrt(v),_=Math.atan2(R,d*y);f=Math.sin(f*_)/R,o=Math.sin(o*_)/R}let b=o*y;if(c=c*f+p*b,l=l*f+m*b,h=h*f+g*b,u=u*f+x*b,f===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*m-l*p,e[t+1]=c*g+h*p+l*u-o*m,e[t+2]=l*g+h*m+o*p-c*u,e[t+3]=h*g-o*u-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),p=c(n/2),m=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*m*g,this._y=l*m*u-p*h*g,this._z=l*h*g+p*m*u,this._w=l*h*u-p*m*g;break;case"YXZ":this._x=p*h*u+l*m*g,this._y=l*m*u-p*h*g,this._z=l*h*g-p*m*u,this._w=l*h*u+p*m*g;break;case"ZXY":this._x=p*h*u-l*m*g,this._y=l*m*u+p*h*g,this._z=l*h*g+p*m*u,this._w=l*h*u-p*m*g;break;case"ZYX":this._x=p*h*u-l*m*g,this._y=l*m*u+p*h*g,this._z=l*h*g-p*m*u,this._w=l*h*u+p*m*g;break;case"YZX":this._x=p*h*u+l*m*g,this._y=l*m*u+p*h*g,this._z=l*h*g-p*m*u,this._w=l*h*u-p*m*g;break;case"XZY":this._x=p*h*u-l*m*g,this._y=l*m*u-p*h*g,this._z=l*h*g+p*m*u,this._w=l*h*u+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-i)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new P,xf=new bn,Dn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),$a.subVectors(this.max,la),hr.subVectors(e.a,la),ur.subVectors(e.b,la),fr.subVectors(e.c,la),ms.subVectors(ur,hr),gs.subVectors(fr,ur),Hs.subVectors(hr,fr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Hs.z,Hs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Hs.z,0,-Hs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Hs.y,Hs.x,0];return!Bc(t,hr,ur,fr,$a)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,hr,ur,fr,$a))?!1:(eo.crossVectors(ms,gs),t=[eo.x,eo.y,eo.z],Bc(t,hr,ur,fr,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qi=[new P,new P,new P,new P,new P,new P,new P,new P],pi=new P,Qa=new Dn,hr=new P,ur=new P,fr=new P,ms=new P,gs=new P,Hs=new P,la=new P,$a=new P,eo=new P,Gs=new P;function Bc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Gs.fromArray(s,r);let o=i.x*Math.abs(Gs.x)+i.y*Math.abs(Gs.y)+i.z*Math.abs(Gs.z),c=e.dot(Gs),l=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qm=new Dn,ha=new P,Hc=new P,ti=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ha,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Hc)),this.expandByPoint(ha.copy(e.center).sub(Hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new P,Gc=new P,to=new P,bs=new P,Vc=new P,no=new P,Wc=new P,Gr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gc.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(to),o=bs.dot(this.direction),c=-bs.dot(to),l=bs.lengthSq(),h=Math.abs(1-a*a),u,p,m,g;if(h>0)if(u=a*c-o,p=a*o-c,g=r*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,m=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Gc).addScaledVector(to,p),m}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,i,r){Vc.subVectors(t,e),no.subVectors(n,e),Wc.crossVectors(Vc,no);let a=this.direction.dot(Wc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bs.subVectors(this.origin,e);let c=o*this.direction.dot(no.crossVectors(bs,no));if(c<0)return null;let l=o*this.direction.dot(Vc.cross(bs));if(l<0||c+l>a)return null;let h=-o*bs.dot(Wc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,p,m,g,x,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,p,m,g,x,f)}set(e,t,n,i,r,a,o,c,l,h,u,p,m,g,x,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=m,d[7]=g,d[11]=x,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=p-x*l,t[9]=-o*c,t[2]=x-p*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,m=c*u,g=l*h,x=l*u;t[0]=p+x*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=x+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,m=c*u,g=l*h,x=l*u;t[0]=p-x*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=x-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-m,t[8]=p*l+x,t[1]=c*u,t[5]=x*l+p,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-p*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+g,t[10]=p-x*u}else if(e.order==="XZY"){let p=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+x,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,eg)}lookAt(e,t,n){let i=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),xs.crossVectors(n,Qn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),xs.crossVectors(n,Qn)),xs.normalize(),io.crossVectors(Qn,xs),i[0]=xs.x,i[4]=io.x,i[8]=Qn.x,i[1]=xs.y,i[5]=io.y,i[9]=Qn.y,i[2]=xs.z,i[6]=io.z,i[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],m=n[13],g=n[2],x=n[6],f=n[10],d=n[14],y=n[3],v=n[7],b=n[11],R=n[15],_=i[0],E=i[4],A=i[8],M=i[12],S=i[1],I=i[5],V=i[9],F=i[13],L=i[2],ne=i[6],j=i[10],re=i[14],q=i[3],de=i[7],ue=i[11],ke=i[15];return r[0]=a*_+o*S+c*L+l*q,r[4]=a*E+o*I+c*ne+l*de,r[8]=a*A+o*V+c*j+l*ue,r[12]=a*M+o*F+c*re+l*ke,r[1]=h*_+u*S+p*L+m*q,r[5]=h*E+u*I+p*ne+m*de,r[9]=h*A+u*V+p*j+m*ue,r[13]=h*M+u*F+p*re+m*ke,r[2]=g*_+x*S+f*L+d*q,r[6]=g*E+x*I+f*ne+d*de,r[10]=g*A+x*V+f*j+d*ue,r[14]=g*M+x*F+f*re+d*ke,r[3]=y*_+v*S+b*L+R*q,r[7]=y*E+v*I+b*ne+R*de,r[11]=y*A+v*V+b*j+R*ue,r[15]=y*M+v*F+b*re+R*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],m=e[14],g=e[3],x=e[7],f=e[11],d=e[15];return g*(+r*c*u-i*l*u-r*o*p+n*l*p+i*o*m-n*c*m)+x*(+t*c*m-t*l*p+r*a*p-i*a*m+i*l*h-r*c*h)+f*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*h-n*l*h)+d*(-i*o*h-t*c*u+t*o*p+i*a*u-n*a*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],m=e[11],g=e[12],x=e[13],f=e[14],d=e[15],y=u*f*l-x*p*l+x*c*m-o*f*m-u*c*d+o*p*d,v=g*p*l-h*f*l-g*c*m+a*f*m+h*c*d-a*p*d,b=h*x*l-g*u*l+g*o*m-a*x*m-h*o*d+a*u*d,R=g*u*c-h*x*c-g*o*p+a*x*p+h*o*f-a*u*f,_=t*y+n*v+i*b+r*R;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=y*E,e[1]=(x*p*r-u*f*r-x*i*m+n*f*m+u*i*d-n*p*d)*E,e[2]=(o*f*r-x*c*r+x*i*l-n*f*l-o*i*d+n*c*d)*E,e[3]=(u*c*r-o*p*r-u*i*l+n*p*l+o*i*m-n*c*m)*E,e[4]=v*E,e[5]=(h*f*r-g*p*r+g*i*m-t*f*m-h*i*d+t*p*d)*E,e[6]=(g*c*r-a*f*r-g*i*l+t*f*l+a*i*d-t*c*d)*E,e[7]=(a*p*r-h*c*r+h*i*l-t*p*l-a*i*m+t*c*m)*E,e[8]=b*E,e[9]=(g*u*r-h*x*r-g*n*m+t*x*m+h*n*d-t*u*d)*E,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*d+t*o*d)*E,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*m-t*o*m)*E,e[12]=R*E,e[13]=(h*x*i-g*u*i+g*n*p-t*x*p-h*n*f+t*u*f)*E,e[14]=(g*o*i-a*x*i-g*n*c+t*x*c+a*n*f-t*o*f)*E,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*p+t*o*p)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,p=r*l,m=r*h,g=r*u,x=a*h,f=a*u,d=o*u,y=c*l,v=c*h,b=c*u,R=n.x,_=n.y,E=n.z;return i[0]=(1-(x+d))*R,i[1]=(m+b)*R,i[2]=(g-v)*R,i[3]=0,i[4]=(m-b)*_,i[5]=(1-(p+d))*_,i[6]=(f+y)*_,i[7]=0,i[8]=(g+v)*E,i[9]=(f-y)*E,i[10]=(1-(p+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=dr.set(i[0],i[1],i[2]).length(),a=dr.set(i[4],i[5],i[6]).length(),o=dr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],mi.copy(this);let l=1/r,h=1/a,u=1/o;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=es){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),m,g;if(o===es)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Uo)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=es){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),p=(t+e)*l,m=(n+i)*h,g,x;if(o===es)g=(a+r)*u,x=-2*u;else if(o===Uo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new P,mi=new gt,$m=new P(0,0,0),eg=new P(1,1,1),xs=new P,io=new P,Qn=new P,vf=new gt,yf=new bn,Fi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tg=0,_f=new P,pr=new bn,ji=new gt,so=new P,ua=new P,ng=new P,ig=new bn,Mf=new P(1,0,0),Sf=new P(0,1,0),wf=new P(0,0,1),Ef={type:"added"},sg={type:"removed"},mr={type:"childadded",child:null},qc={type:"childremoved",child:null},qt=class s extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Fi,n=new bn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new xt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(Sf,e)}rotateZ(e){return this.rotateOnAxis(wf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(Sf,e)}translateZ(e){return this.translateOnAxis(wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ua,so,this.up):ji.lookAt(so,ua,this.up),this.quaternion.setFromRotationMatrix(ji),i&&(ji.extractRotation(i.matrixWorld),pr.setFromRotationMatrix(ji),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ef),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sg),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ef),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};qt.DEFAULT_UP=new P(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new P,Yi=new P,Xc=new P,Ki=new P,gr=new P,br=new P,Tf=new P,jc=new P,Yc=new P,Kc=new P,Jc=new Wt,Zc=new Wt,Qc=new Wt,Ms=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gi.subVectors(i,t),Yi.subVectors(n,t),Xc.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Yi),c=gi.dot(Xc),l=Yi.dot(Yi),h=Yi.dot(Xc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(a,Ki.y),c.addScaledVector(o,Ki.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Jc.setScalar(0),Zc.setScalar(0),Qc.setScalar(0),Jc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector(Qc,r.z),a}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),Yi.subVectors(e,t),gi.cross(Yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;gr.subVectors(i,n),br.subVectors(r,n),jc.subVectors(e,n);let c=gr.dot(jc),l=br.dot(jc);if(c<=0&&l<=0)return t.copy(n);Yc.subVectors(e,i);let h=gr.dot(Yc),u=br.dot(Yc);if(h>=0&&u<=h)return t.copy(i);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(gr,a);Kc.subVectors(e,r);let m=gr.dot(Kc),g=br.dot(Kc);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(br,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Tf.subVectors(r,i),o=(u-h)/(u-h+(m-g)),t.copy(i).addScaledVector(Tf,o);let d=1/(f+x+p);return a=x*d,o=p*d,t.copy(n).addScaledVector(gr,a).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},ro={h:0,s:0,l:0};function $c(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Rt.workingColorSpace){if(e=tu(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$c(a,r,e+1/3),this.g=$c(a,r,e),this.b=$c(a,r,e-1/3)}return Rt.toWorkingColorSpace(this,i),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Rt.fromWorkingColorSpace(In.copy(this),e),Math.round(pn(In.r*255,0,255))*65536+Math.round(pn(In.g*255,0,255))*256+Math.round(pn(In.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(In.copy(this),t);let n=In.r,i=In.g,r=In.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=tn){Rt.fromWorkingColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(ro);let n=wa(vs.h,ro.h,t),i=wa(vs.s,ro.s,t),r=wa(vs.l,ro.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Pe;Pe.NAMES=Hd;var rg=0,Wn=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=vi(),this.name="",this.blending=ws,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==Ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kt=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dn=new P,ao=new we,Zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==th&&(e.usage=this.usage),e}};var Bo=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ho=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ag=0,ai=new gt,el=new qt,xr=new P,$n=new Dn,fa=new Dn,_n=new P,Ht=class s extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bd(e)?Ho:Bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors($n.min,fa.min),$n.expandByPoint(_n),_n.addVectors($n.max,fa.max),$n.expandByPoint(_n)):($n.expandByPoint(fa.min),$n.expandByPoint(fa.max))}$n.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)_n.fromBufferAttribute(o,l),c&&(xr.fromBufferAttribute(e,l),_n.add(xr)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new P,c[A]=new P;let l=new P,h=new P,u=new P,p=new we,m=new we,g=new we,x=new P,f=new P;function d(A,M,S){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),m.sub(p),g.sub(p);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(I),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(I),o[A].add(x),o[M].add(x),o[S].add(x),c[A].add(f),c[M].add(f),c[S].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,M=y.length;A<M;++A){let S=y[A],I=S.start,V=S.count;for(let F=I,L=I+V;F<L;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new P,b=new P,R=new P,_=new P;function E(A){R.fromBufferAttribute(i,A),_.copy(R);let M=o[A];v.copy(M),v.sub(R.multiplyScalar(R.dot(M))).normalize(),b.crossVectors(_,M);let I=b.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,M=y.length;A<M;++A){let S=y[A],I=S.start,V=S.count;for(let F=I,L=I+V;F<L;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),x=e.getX(p+1),f=e.getX(p+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),m=0,g=0;for(let x=0,f=c.length;x<f;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let d=0;d<h;d++)p[g++]=l[m++]}return new Zt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],m=e(p,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Af=new gt,Vs=new Gr,oo=new ti,Rf=new P,co=new P,lo=new P,ho=new P,tl=new P,uo=new P,Cf=new P,fo=new P,Ie=class extends qt{constructor(e=new Ht,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(tl.fromBufferAttribute(u,e),a?uo.addScaledVector(tl,h):uo.addScaledVector(tl.sub(t),h))}t.add(uo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(oo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(oo,Rf)===null||Vs.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Af.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],d=a[f.materialIndex],y=Math.max(f.start,m.start),v=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=y,R=v;b<R;b+=3){let _=o.getX(b),E=o.getX(b+1),A=o.getX(b+2);i=po(this,d,e,n,l,h,u,_,E,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=g,d=x;f<d;f+=3){let y=o.getX(f),v=o.getX(f+1),b=o.getX(f+2);i=po(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],d=a[f.materialIndex],y=Math.max(f.start,m.start),v=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let b=y,R=v;b<R;b+=3){let _=b,E=b+1,A=b+2;i=po(this,d,e,n,l,h,u,_,E,A),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let f=g,d=x;f<d;f+=3){let y=f,v=f+1,b=f+2;i=po(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function og(s,e,t,n,i,r,a,o){let c;if(e.side===gn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ui,o),c===null)return null;fo.copy(o),fo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(fo);return l<t.near||l>t.far?null:{distance:l,point:fo.clone(),object:s}}function po(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,co),s.getVertexPosition(c,lo),s.getVertexPosition(l,ho);let h=og(s,e,t,n,co,lo,ho,Cf);if(h){let u=new P;Ms.getBarycoord(Cf,co,lo,ho,u),i&&(h.uv=Ms.getInterpolatedAttribute(i,o,c,l,u,new we)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,o,c,l,u,new we)),a&&(h.normal=Ms.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new P,materialIndex:0};Ms.getNormal(co,lo,ho,p.normal),h.face=p,h.barycoord=u}return h}var An=class s extends Ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(x,f,d,y,v,b,R,_,E,A,M){let S=b/E,I=R/A,V=b/2,F=R/2,L=_/2,ne=E+1,j=A+1,re=0,q=0,de=new P;for(let ue=0;ue<j;ue++){let ke=ue*I-F;for(let et=0;et<ne;et++){let Ye=et*S-V;de[x]=Ye*y,de[f]=ke*v,de[d]=L,l.push(de.x,de.y,de.z),de[x]=0,de[f]=0,de[d]=_>0?1:-1,h.push(de.x,de.y,de.z),u.push(et/E),u.push(1-ue/A),re+=1}}for(let ue=0;ue<A;ue++)for(let ke=0;ke<E;ke++){let et=p+ke+ne*ue,Ye=p+ke+ne*(ue+1),N=p+(ke+1)+ne*(ue+1),te=p+(ke+1)+ne*ue;c.push(et,Ye,te),c.push(Ye,N,te),q+=6}o.addGroup(m,q,M),m+=q,p+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vn(s){let e={};for(let t=0;t<s.length;t++){let n=Vr(s[t]);for(let i in n)e[i]=n[i]}return e}function cg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Hi={clone:Vr,merge:Vn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Go=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=es}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new P,If=new we,Pf=new we,mn=class extends Go{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,If,Pf),t.subVectors(Pf,If)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,yr=1,rh=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(vr,yr,e,t);i.layers=this.layers,this.add(i);let r=new mn(vr,yr,e,t);r.layers=this.layers,this.add(r);let a=new mn(vr,yr,e,t);a.layers=this.layers,this.add(a);let o=new mn(vr,yr,e,t);o.layers=this.layers,this.add(o);let c=new mn(vr,yr,e,t);c.layers=this.layers,this.add(c);let l=new mn(vr,yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===es)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vo=class extends Mn{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Nr,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ah=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ni});r.uniforms.tEquirect.value=t;let a=new Ie(i,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=Pn),new rh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},nl=new P,ug=new P,fg=new xt,Qi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=nl.subVectors(n,t).cross(ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fg.getNormalMatrix(e),i=this.coplanarPoint(nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new ti,mo=new P,Pa=class{constructor(e=new Qi,t=new Qi,n=new Qi,i=new Qi,r=new Qi,a=new Qi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=es){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],p=i[7],m=i[8],g=i[9],x=i[10],f=i[11],d=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(c-r,p-l,f-m,b-d).normalize(),n[1].setComponents(c+r,p+l,f+m,b+d).normalize(),n[2].setComponents(c+a,p+h,f+g,b+y).normalize(),n[3].setComponents(c-a,p-h,f-g,b-y).normalize(),n[4].setComponents(c-o,p-u,f-x,b-v).normalize(),t===es)n[5].setComponents(c+o,p+u,f+x,b+v).normalize();else if(t===Uo)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){return Ws.center.set(0,0,0),Ws.radius=.7071067811865476,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(mo.x=i.normal.x>0?e.max.x:e.min.x,mo.y=i.normal.y>0?e.max.y:e.min.y,mo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dg(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<u.length;m++){let g=u[p],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Oi=class s extends Ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,p=t/c,m=[],g=[],x=[],f=[];for(let d=0;d<h;d++){let y=d*p-a;for(let v=0;v<l;v++){let b=v*u-r;g.push(b,-y,0),x.push(0,0,1),f.push(v/o),f.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){let v=y+l*d,b=y+l*(d+1),R=y+1+l*(d+1),_=y+1+l*d;m.push(v,b,_),m.push(b,R,_)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,Og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,f0=`struct PhysicalMaterial {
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pb=`uniform sampler2D t2D;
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,yb=`#if DEPTH_PACKING == 3200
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
}`,_b=`#define DISTANCE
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
}`,Mb=`#define DISTANCE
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`uniform float scale;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,Ib=`#define LAMBERT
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
}`,Pb=`#define MATCAP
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
}`,kb=`#define MATCAP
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
}`,Db=`#define NORMAL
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
}`,Lb=`#define NORMAL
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
}`,Nb=`#define PHONG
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
}`,Ub=`#define PHONG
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
}`,Fb=`#define STANDARD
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
}`,Ob=`#define STANDARD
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
}`,zb=`#define TOON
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
}`,Bb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Wb=`uniform vec3 color;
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
}`,qb=`uniform float rotation;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:bg,alphatest_fragment:xg,alphatest_pars_fragment:vg,aomap_fragment:yg,aomap_pars_fragment:_g,batching_pars_vertex:Mg,batching_vertex:Sg,begin_vertex:wg,beginnormal_vertex:Eg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:kg,color_fragment:Dg,color_pars_fragment:Lg,color_pars_vertex:Ng,color_vertex:Ug,common:Fg,cube_uv_reflection_fragment:Og,defaultnormal_vertex:zg,displacementmap_pars_vertex:Bg,displacementmap_vertex:Hg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:qg,envmap_fragment:Xg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Yg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:a0,envmap_vertex:Jg,fog_vertex:Zg,fog_pars_vertex:Qg,fog_fragment:$g,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:c0,lights_phong_fragment:l0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:_0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:E0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:I0,normal_fragment_begin:P0,normal_fragment_maps:k0,normal_pars_fragment:D0,normal_pars_vertex:L0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:B0,opaque_fragment:H0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:q0,dithering_pars_fragment:X0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:J0,shadowmap_vertex:Z0,shadowmask_pars_fragment:Q0,skinbase_vertex:$0,skinning_pars_vertex:eb,skinning_vertex:tb,skinnormal_vertex:nb,specularmap_fragment:ib,specularmap_pars_fragment:sb,tonemapping_fragment:rb,tonemapping_pars_fragment:ab,transmission_fragment:ob,transmission_pars_fragment:cb,uv_pars_fragment:lb,uv_pars_vertex:hb,uv_vertex:ub,worldpos_vertex:fb,background_vert:db,background_frag:pb,backgroundCube_vert:mb,backgroundCube_frag:gb,cube_vert:bb,cube_frag:xb,depth_vert:vb,depth_frag:yb,distanceRGBA_vert:_b,distanceRGBA_frag:Mb,equirect_vert:Sb,equirect_frag:wb,linedashed_vert:Eb,linedashed_frag:Tb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:Ib,meshmatcap_vert:Pb,meshmatcap_frag:kb,meshnormal_vert:Db,meshnormal_frag:Lb,meshphong_vert:Nb,meshphong_frag:Ub,meshphysical_vert:Fb,meshphysical_frag:Ob,meshtoon_vert:zb,meshtoon_frag:Bb,points_vert:Hb,points_frag:Gb,shadow_vert:Vb,shadow_frag:Wb,sprite_vert:qb,sprite_frag:Xb},Oe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Di={basic:{uniforms:Vn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Vn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Vn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Vn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Vn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Vn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Vn([Oe.points,Oe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Vn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Vn([Oe.common,Oe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Vn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Vn([Oe.sprite,Oe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Vn([Oe.common,Oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Vn([Oe.lights,Oe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Di.physical={uniforms:Vn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var go={r:0,b:0,g:0},qs=new Fi,jb=new gt;function Yb(s,e,t,n,i,r,a){let o=new Pe(0),c=r===!0?0:1,l,h,u=null,p=0,m=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=g(y);b===null?d(o,c):b&&b.isColor&&(d(b,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===lc)?(h===void 0&&(h=new Ie(new An(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Vr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qs.copy(v.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jb.makeRotationFromEuler(qs)),h.material.toneMapped=Rt.getTransfer(b.colorSpace)!==Yt,(u!==b||p!==b.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,p=b.version,m=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ie(new Oi(2,2),new cn({name:"BackgroundMaterial",uniforms:Vr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(b.colorSpace)!==Yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,p=b.version,m=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(go,Gd(s)),n.buffers.color.setClear(go.r,go.g,go.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(o,c)},render:x,addToRenderList:f}}function Kb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(S,I,V,F,L){let ne=!1,j=u(F,V,I);r!==j&&(r=j,l(r.object)),ne=m(S,F,V,L),ne&&g(S,F,V,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,b(S,I,V,F),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,I,V){let F=V.wireframe===!0,L=n[S.id];L===void 0&&(L={},n[S.id]=L);let ne=L[I.id];ne===void 0&&(ne={},L[I.id]=ne);let j=ne[F];return j===void 0&&(j=p(c()),ne[F]=j),j}function p(S){let I=[],V=[],F=[];for(let L=0;L<t;L++)I[L]=0,V[L]=0,F[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:F,object:S,attributes:{},index:null}}function m(S,I,V,F){let L=r.attributes,ne=I.attributes,j=0,re=V.getAttributes();for(let q in re)if(re[q].location>=0){let ue=L[q],ke=ne[q];if(ke===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ke=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ke=S.instanceColor)),ue===void 0||ue.attribute!==ke||ke&&ue.data!==ke.data)return!0;j++}return r.attributesNum!==j||r.index!==F}function g(S,I,V,F){let L={},ne=I.attributes,j=0,re=V.getAttributes();for(let q in re)if(re[q].location>=0){let ue=ne[q];ue===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));let ke={};ke.attribute=ue,ue&&ue.data&&(ke.data=ue.data),L[q]=ke,j++}r.attributes=L,r.attributesNum=j,r.index=F}function x(){let S=r.newAttributes;for(let I=0,V=S.length;I<V;I++)S[I]=0}function f(S){d(S,0)}function d(S,I){let V=r.newAttributes,F=r.enabledAttributes,L=r.attributeDivisors;V[S]=1,F[S]===0&&(s.enableVertexAttribArray(S),F[S]=1),L[S]!==I&&(s.vertexAttribDivisor(S,I),L[S]=I)}function y(){let S=r.newAttributes,I=r.enabledAttributes;for(let V=0,F=I.length;V<F;V++)I[V]!==S[V]&&(s.disableVertexAttribArray(V),I[V]=0)}function v(S,I,V,F,L,ne,j){j===!0?s.vertexAttribIPointer(S,I,V,L,ne):s.vertexAttribPointer(S,I,V,F,L,ne)}function b(S,I,V,F){x();let L=F.attributes,ne=V.getAttributes(),j=I.defaultAttributeValues;for(let re in ne){let q=ne[re];if(q.location>=0){let de=L[re];if(de===void 0&&(re==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),re==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),de!==void 0){let ue=de.normalized,ke=de.itemSize,et=e.get(de);if(et===void 0)continue;let Ye=et.buffer,N=et.type,te=et.bytesPerElement,$=N===s.INT||N===s.UNSIGNED_INT||de.gpuType===Xh;if(de.isInterleavedBufferAttribute){let pe=de.data,Ae=pe.stride,We=de.offset;if(pe.isInstancedInterleavedBuffer){for(let Ne=0;Ne<q.locationSize;Ne++)d(q.location+Ne,pe.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)f(q.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let Ne=0;Ne<q.locationSize;Ne++)v(q.location+Ne,ke/q.locationSize,N,ue,Ae*te,(We+ke/q.locationSize*Ne)*te,$)}else{if(de.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)d(q.location+pe,de.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let pe=0;pe<q.locationSize;pe++)f(q.location+pe);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let pe=0;pe<q.locationSize;pe++)v(q.location+pe,ke/q.locationSize,N,ue,ke*te,ke/q.locationSize*pe*te,$)}}else if(j!==void 0){let ue=j[re];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(q.location,ue);break;case 3:s.vertexAttrib3fv(q.location,ue);break;case 4:s.vertexAttrib4fv(q.location,ue);break;default:s.vertexAttrib1fv(q.location,ue)}}}}y()}function R(){A();for(let S in n){let I=n[S];for(let V in I){let F=I[V];for(let L in F)h(F[L].object),delete F[L];delete I[V]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let V in I){let F=I[V];for(let L in F)h(F[L].object),delete F[L];delete I[V]}delete n[S.id]}function E(S){for(let I in n){let V=n[I];if(V[S.id]===void 0)continue;let F=V[S.id];for(let L in F)h(F[L].object),delete F[L];delete V[S.id]}}function A(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function Jb(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function c(l,h,u,p){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Zb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==oi&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let A=E===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ns&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==xi&&!A)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:R,maxSamples:_}}function Qb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Qi,o=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||i;return i=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):l();else{let y=r?0:n,v=y*4,b=d.clippingState||null;c.value=b,b=h(g,p,v,m);for(let R=0;R!==v;++R)b[R]=t[R];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let d=m+x*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let v=0,b=m;v!==x;++v,b+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(f,b),f[b+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function $b(s){let e=new WeakMap;function t(a,o){return o===Al?a.mapping=Nr:o===Rl&&(a.mapping=Ur),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Al||o===Rl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ah(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ts=class extends Go{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ir=4,kf=[.125,.215,.35,.446,.526,.582],Ks=20,il=new Ts,Df=new Pe,sl=null,rl=0,al=0,ol=!1,js=(1+Math.sqrt(5))/2,_r=1/js,Lf=[new P(-js,_r,0),new P(js,_r,0),new P(-_r,0,js),new P(_r,0,js),new P(0,js,-_r),new P(0,js,_r),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Wr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sl,rl,al),this._renderer.xr.enabled=ol,e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:ii,format:oi,colorSpace:Un,depthBuffer:!1},i=Nf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ex(r)),this._blurMaterial=tx(r,e,t)}return i}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,il)}_sceneToCubeUV(e,t,n,i){let o=new mn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Df),h.toneMapping=Es,h.autoClear=!1;let m=new kt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Ie(new An,m),x=!1,f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,x=!0):(m.color.copy(Df),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):y===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let v=this._cubeSize;bo(i,y*v,d>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Nr||e.mapping===Ur;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;bo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,il)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lf[(i-r-1)%Lf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[i],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ks-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):Ks;f>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ks}`);let d=[],y=0;for(let E=0;E<Ks;++E){let A=E/x,M=Math.exp(-A*A/2);d.push(M),E===0?y+=M:E<f&&(y+=2*M)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let b=this._sizeLods[i],R=3*b*(i>v-Ir?i-v+Ir:0),_=4*(this._cubeSize-b);bo(t,R,_,3*b,2*b),c.setRenderTarget(t),c.render(u,il)}};function ex(s){let e=[],t=[],n=[],i=s,r=s-Ir+1+kf.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Ir?c=kf[a-s+Ir-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,f=2,d=1,y=new Float32Array(x*g*m),v=new Float32Array(f*g*m),b=new Float32Array(d*g*m);for(let _=0;_<m;_++){let E=_%3*2/3-1,A=_>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];y.set(M,x*g*_),v.set(p,f*g*_);let S=[_,_,_,_,_,_];b.set(S,d*g*_)}let R=new Ht;R.setAttribute("position",new Zt(y,x)),R.setAttribute("uv",new Zt(v,f)),R.setAttribute("faceIndex",new Zt(b,d)),e.push(R),i>Ir&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nf(s,e,t){let n=new Tn(s,e,t);return n.texture.mapping=lc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function tx(s,e,t){let n=new Float32Array(Ks),i=new P(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nu(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Uf(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Ff(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function nu(){return`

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
	`}function nx(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Al||c===Rl,h=c===Nr||c===Ur;if(l||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Wr(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new Wr(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ix(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ya("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function sx(s,e,t,n){let i={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let f=0,d=x.length;f<d;f++)e.remove(x[f])}p.removeEventListener("dispose",a),delete i[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let g in p)e.update(p[g],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let f=0,d=x.length;f<d;f++)e.update(x[f],s.ARRAY_BUFFER)}}function l(u){let p=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let v=0,b=y.length;v<b;v+=3){let R=y[v+0],_=y[v+1],E=y[v+2];p.push(R,_,_,E,E,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let R=v+0,_=v+1,E=v+2;p.push(R,_,_,E,E,R)}}else return;let f=new(Bd(p)?Ho:Bo)(p,1);f.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,f)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function rx(s,e,t){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){s.drawElements(n,m,r,p*a),t.update(m,n,1)}function l(p,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,p*a,g),t.update(m,n,g))}function h(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let f=0;for(let d=0;d<g;d++)f+=m[d];t.update(f,n,1)}function u(p,m,g,x){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<p.length;d++)l(p[d]/a,m[d],x[d]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*x[y];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ax(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ox(s,e,t){let n=new WeakMap,i=new Wt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*R*4*u),E=new Oo(_,b,R,u);E.type=xi,E.needsUpdate=!0;let A=v*4;for(let S=0;S<u;S++){let I=f[S],V=d[S],F=y[S],L=b*R*4*S;for(let ne=0;ne<I.count;ne++){let j=ne*A;m===!0&&(i.fromBufferAttribute(I,ne),_[L+j+0]=i.x,_[L+j+1]=i.y,_[L+j+2]=i.z,_[L+j+3]=0),g===!0&&(i.fromBufferAttribute(V,ne),_[L+j+4]=i.x,_[L+j+5]=i.y,_[L+j+6]=i.z,_[L+j+7]=0),x===!0&&(i.fromBufferAttribute(F,ne),_[L+j+8]=i.x,_[L+j+9]=i.y,_[L+j+10]=i.z,_[L+j+11]=F.itemSize===4?i.w:1)}}p={count:u,texture:E,size:new we(b,R)},n.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function cx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Wo=class extends Mn{constructor(e,t,n,i,r,a,o,c,l,h=Pr){if(h!==Pr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Pr&&(n=Zs),n===void 0&&h===Or&&(n=Fr),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kn,this.minFilter=c!==void 0?c:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wd=new Mn,Of=new Wo(1,1),qd=new Oo,Xd=new sh,jd=new Vo,zf=[],Bf=[],Hf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);function ta(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=zf[i];if(r===void 0&&(r=new Float32Array(i),zf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function xn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function fc(s,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function lx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function ux(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function dx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;Vf.set(n),s.uniformMatrix2fv(this.addr,!1,Vf),vn(t,n)}}function px(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;Gf.set(n),s.uniformMatrix3fv(this.addr,!1,Gf),vn(t,n)}}function mx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;Hf.set(n),s.uniformMatrix4fv(this.addr,!1,Hf),vn(t,n)}}function gx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function yx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function Mx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function Sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function wx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Of.compareFunction=Od,r=Of):r=Wd,t.setTexture2D(e||r,i)}function Ex(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xd,i)}function Tx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||jd,i)}function Ax(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qd,i)}function Rx(s){switch(s){case 5126:return lx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return bx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return _x;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}function Cx(s,e){s.uniform1fv(this.addr,e)}function Ix(s,e){let t=ta(e,this.size,2);s.uniform2fv(this.addr,t)}function Px(s,e){let t=ta(e,this.size,3);s.uniform3fv(this.addr,t)}function kx(s,e){let t=ta(e,this.size,4);s.uniform4fv(this.addr,t)}function Dx(s,e){let t=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Lx(s,e){let t=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Nx(s,e){let t=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ux(s,e){s.uniform1iv(this.addr,e)}function Fx(s,e){s.uniform2iv(this.addr,e)}function Ox(s,e){s.uniform3iv(this.addr,e)}function zx(s,e){s.uniform4iv(this.addr,e)}function Bx(s,e){s.uniform1uiv(this.addr,e)}function Hx(s,e){s.uniform2uiv(this.addr,e)}function Gx(s,e){s.uniform3uiv(this.addr,e)}function Vx(s,e){s.uniform4uiv(this.addr,e)}function Wx(s,e,t){let n=this.cache,i=e.length,r=fc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Wd,r[a])}function qx(s,e,t){let n=this.cache,i=e.length,r=fc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Xd,r[a])}function Xx(s,e,t){let n=this.cache,i=e.length,r=fc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||jd,r[a])}function jx(s,e,t){let n=this.cache,i=e.length,r=fc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qd,r[a])}function Yx(s){switch(s){case 5126:return Cx;case 35664:return Ix;case 35665:return Px;case 35666:return kx;case 35674:return Dx;case 35675:return Lx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return zx;case 5125:return Bx;case 36294:return Hx;case 36295:return Gx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return jx}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function Wf(s,e){s.seq.push(e),s.map[e.id]=e}function Kx(s,e,t){let n=s.name,i=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),a=cl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Wf(t,l===void 0?new oh(o,s,e):new ch(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new lh(o),Wf(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Kx(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function qf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Jx=37297,Zx=0;function Qx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xf=new xt;function $x(s){Rt._getMatrix(Xf,Rt.workingColorSpace,s);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(s)){case uc:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function jf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Qx(s.getShaderSource(e),a)}else return i}function ev(s,e){let t=$x(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tv(s,e){let t;switch(e){case Bh:t="Linear";break;case Hh:t="Reinhard";break;case Gh:t="Cineon";break;case za:t="ACESFilmic";break;case Vh:t="AgX";break;case Wh:t="Neutral";break;case pm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xo=new P;function nv(){Rt.getLuminanceCoefficients(xo);let s=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function sv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function _a(s){return s!==""}function Yf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(s){return s.replace(av,cv)}var ov=new Map;function cv(s,e){let t=St[e];if(t===void 0){let n=ov.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hh(t)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(s){return s.replace(lv,hv)}function hv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zf(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function uv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ed?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function fv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Nr:case Ur:e="ENVMAP_TYPE_CUBE";break;case lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ur&&(e="ENVMAP_MODE_REFRACTION"),e}function pv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Td:e="ENVMAP_BLENDING_MULTIPLY";break;case fm:e="ENVMAP_BLENDING_MIX";break;case dm:e="ENVMAP_BLENDING_ADD";break}return e}function mv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=uv(t),l=fv(t),h=dv(t),u=pv(t),p=mv(t),m=iv(t),g=sv(r),x=i.createProgram(),f,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_a).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_a).join(`
`),d.length>0&&(d+=`
`)):(f=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),d=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Es?"#define TONE_MAPPING":"",t.toneMapping!==Es?St.tonemapping_pars_fragment:"",t.toneMapping!==Es?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=hh(a),a=Yf(a,t),a=Kf(a,t),o=hh(o),o=Yf(o,t),o=Kf(o,t),a=Jf(a),o=Jf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+f+a,b=y+d+o,R=qf(i,i.VERTEX_SHADER,v),_=qf(i,i.FRAGMENT_SHADER,b);i.attachShader(x,R),i.attachShader(x,_),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(I){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(x).trim(),F=i.getShaderInfoLog(R).trim(),L=i.getShaderInfoLog(_).trim(),ne=!0,j=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(ne=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,_);else{let re=jf(i,R,"vertex"),q=jf(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+re+`
`+q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||L==="")&&(j=!1);j&&(I.diagnostics={runnable:ne,programLog:V,vertexShader:{log:F,prefix:f},fragmentShader:{log:L,prefix:d}})}i.deleteShader(R),i.deleteShader(_),A=new Dr(i,x),M=rv(i,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Jx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=_,this}var bv=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function xv(s,e,t,n,i,r,a){let o=new zo,c=new uh,l=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function f(M,S,I,V,F){let L=V.fog,ne=F.geometry,j=M.isMeshStandardMaterial?V.environment:null,re=(M.isMeshStandardMaterial?t:e).get(M.envMap||j),q=re&&re.mapping===lc?re.image.height:null,de=g[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ue=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ke=ue!==void 0?ue.length:0,et=0;ne.morphAttributes.position!==void 0&&(et=1),ne.morphAttributes.normal!==void 0&&(et=2),ne.morphAttributes.color!==void 0&&(et=3);let Ye,N,te,$;if(de){let Ct=Di[de];Ye=Ct.vertexShader,N=Ct.fragmentShader}else Ye=M.vertexShader,N=M.fragmentShader,c.update(M),te=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);let pe=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,Ne=F.isBatchedMesh===!0,qe=!!M.map,tt=!!M.matcap,Et=!!re,D=!!M.aoMap,ut=!!M.lightMap,H=!!M.bumpMap,J=!!M.normalMap,ae=!!M.displacementMap,_e=!!M.emissiveMap,Ee=!!M.metalnessMap,C=!!M.roughnessMap,w=M.anisotropy>0,G=M.clearcoat>0,ee=M.dispersion>0,Q=M.iridescence>0,ie=M.sheen>0,Ce=M.transmission>0,Se=w&&!!M.anisotropyMap,Re=G&&!!M.clearcoatMap,at=G&&!!M.clearcoatNormalMap,me=G&&!!M.clearcoatRoughnessMap,Le=Q&&!!M.iridescenceMap,X=Q&&!!M.iridescenceThicknessMap,W=ie&&!!M.sheenColorMap,ze=ie&&!!M.sheenRoughnessMap,mt=!!M.specularMap,je=!!M.specularColorMap,Tt=!!M.specularIntensityMap,z=Ce&&!!M.transmissionMap,De=Ce&&!!M.thicknessMap,se=!!M.gradientMap,he=!!M.alphaMap,ve=M.alphaTest>0,Ue=!!M.alphaHash,ft=!!M.extensions,bt=Es;M.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(bt=s.toneMapping);let Kt={shaderID:de,shaderType:M.type,shaderName:M.name,vertexShader:Ye,fragmentShader:N,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ne,batchingColor:Ne&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:pe===null?s.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Un,alphaToCoverage:!!M.alphaToCoverage,map:qe,matcap:tt,envMap:Et,envMapMode:Et&&re.mapping,envMapCubeUVHeight:q,aoMap:D,lightMap:ut,bumpMap:H,normalMap:J,displacementMap:p&&ae,emissiveMap:_e,normalMapObjectSpace:J&&M.normalMapType===Mm,normalMapTangentSpace:J&&M.normalMapType===eu,metalnessMap:Ee,roughnessMap:C,anisotropy:w,anisotropyMap:Se,clearcoat:G,clearcoatMap:Re,clearcoatNormalMap:at,clearcoatRoughnessMap:me,dispersion:ee,iridescence:Q,iridescenceMap:Le,iridescenceThicknessMap:X,sheen:ie,sheenColorMap:W,sheenRoughnessMap:ze,specularMap:mt,specularColorMap:je,specularIntensityMap:Tt,transmission:Ce,transmissionMap:z,thicknessMap:De,gradientMap:se,opaque:M.transparent===!1&&M.blending===ws&&M.alphaToCoverage===!1,alphaMap:he,alphaTest:ve,alphaHash:Ue,combine:M.combine,mapUv:qe&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:ut&&x(M.lightMap.channel),bumpMapUv:H&&x(M.bumpMap.channel),normalMapUv:J&&x(M.normalMap.channel),displacementMapUv:ae&&x(M.displacementMap.channel),emissiveMapUv:_e&&x(M.emissiveMap.channel),metalnessMapUv:Ee&&x(M.metalnessMap.channel),roughnessMapUv:C&&x(M.roughnessMap.channel),anisotropyMapUv:Se&&x(M.anisotropyMap.channel),clearcoatMapUv:Re&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:W&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(M.sheenRoughnessMap.channel),specularMapUv:mt&&x(M.specularMap.channel),specularColorMapUv:je&&x(M.specularColorMap.channel),specularIntensityMapUv:Tt&&x(M.specularIntensityMap.channel),transmissionMapUv:z&&x(M.transmissionMap.channel),thicknessMapUv:De&&x(M.thicknessMap.channel),alphaMapUv:he&&x(M.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(J||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!ne.attributes.uv&&(qe||he),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ae,skinning:F.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:qe&&M.map.isVideoTexture===!0&&Rt.getTransfer(M.map.colorSpace)===Yt,decodeVideoTextureEmissive:_e&&M.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(M.emissiveMap.colorSpace)===Yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ft&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&M.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function d(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let S=g[M.type],I;if(S){let V=Di[S];I=Hi.clone(V.uniforms)}else I=M.uniforms;return I}function R(M,S){let I;for(let V=0,F=h.length;V<F;V++){let L=h[V];if(L.cacheKey===S){I=L,++I.usedTimes;break}}return I===void 0&&(I=new gv(s,S,M,r),h.push(I)),I}function _(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function A(){c.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:b,acquireProgram:R,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:A}}function vv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $f(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,p,m,g,x,f){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},s[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=f),e++,d}function o(u,p,m,g,x,f){let d=a(u,p,m,g,x,f);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):t.push(d)}function c(u,p,m,g,x,f){let d=a(u,p,m,g,x,f);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):t.unshift(d)}function l(u,p){t.length>1&&t.sort(u||yv),n.length>1&&n.sort(p||Qf),i.length>1&&i.sort(p||Qf)}function h(){for(let u=e,p=s.length;u<p;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function _v(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new $f,s.set(n,[a])):i>=r.length?(a=new $f,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Mv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Pe};break;case"SpotLight":t={position:new P,direction:new P,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function Sv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var wv=0;function Ev(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tv(s){let e=new Mv,t=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new gt,a=new gt;function o(l){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,x=0,f=0,d=0,y=0,v=0,b=0,R=0,_=0,E=0;l.sort(Ev);for(let M=0,S=l.length;M<S;M++){let I=l[M],V=I.color,F=I.intensity,L=I.distance,ne=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*F,u+=V.g*F,p+=V.b*F;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],F);E++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,q=t.get(I);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=I.shadow.matrix,y++}n.directional[m]=j,m++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(V).multiplyScalar(F),j.distance=L,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[x]=j;let re=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,re.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[x]=re.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=ne,b++}x++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(V).multiplyScalar(F),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[f]=j,f++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let re=I.shadow,q=t.get(I);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,q.shadowCameraNear=re.camera.near,q.shadowCameraFar=re.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=ne,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=j,g++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(F),j.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[d]=j,d++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==f||A.hemiLength!==d||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==b||A.numSpotMaps!==R||A.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+R-_,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=f,A.hemiLength=d,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=b,A.numSpotMaps=R,A.numLightProbes=E,n.version=wv++)}function c(l,h){let u=0,p=0,m=0,g=0,x=0,f=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let v=l[d];if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),u++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),m++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(f),x++}}}return{setup:o,setupView:c,state:n}}function ed(s){let e=new Tv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Av(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new ed(s),e.set(i,[o])):r>=a.length?(o=new ed(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dh=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ph=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`;function Iv(s,e,t){let n=new Pa,i=new we,r=new we,a=new Wt,o=new dh({depthPacking:_m}),c=new ph,l={},h=t.maxTextureSize,u={[Ui]:gn,[gn]:Ui,[nn]:nn},p=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let d=this.type;this.render=function(_,E,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;let M=s.getRenderTarget(),S=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Ni),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=d!==Zi&&this.type===Zi,L=d===Zi&&this.type!==Zi;for(let ne=0,j=_.length;ne<j;ne++){let re=_[ne],q=re.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let de=q.getFrameExtents();if(i.multiply(de),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/de.x),i.x=r.x*de.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/de.y),i.y=r.y*de.y,q.mapSize.y=r.y)),q.map===null||F===!0||L===!0){let ke=this.type!==Zi?{minFilter:kn,magFilter:kn}:{};q.map!==null&&q.map.dispose(),q.map=new Tn(i.x,i.y,ke),q.map.texture.name=re.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let ue=q.getViewportCount();for(let ke=0;ke<ue;ke++){let et=q.getViewport(ke);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),V.viewport(a),q.updateMatrices(re,ke),n=q.getFrustum(),b(E,A,q.camera,re,this.type)}q.isPointLightShadow!==!0&&this.type===Zi&&y(q,A),q.needsUpdate=!1}d=this.type,f.needsUpdate=!1,s.setRenderTarget(M,S,I)};function y(_,E){let A=e.update(x);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Tn(i.x,i.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(E,null,A,p,x,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(E,null,A,m,x,null)}function v(_,E,A,M){let S=null,I=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)S=I;else if(S=A.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let V=S.uuid,F=E.uuid,L=l[V];L===void 0&&(L={},l[V]=L);let ne=L[F];ne===void 0&&(ne=S.clone(),L[F]=ne,E.addEventListener("dispose",R)),S=ne}if(S.visible=E.visible,S.wireframe=E.wireframe,M===Zi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=s.properties.get(S);V.light=A}return S}function b(_,E,A,M,S){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Zi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let F=e.update(_),L=_.material;if(Array.isArray(L)){let ne=F.groups;for(let j=0,re=ne.length;j<re;j++){let q=ne[j],de=L[q.materialIndex];if(de&&de.visible){let ue=v(_,de,M,S);_.onBeforeShadow(s,_,E,A,F,ue,q),s.renderBufferDirect(A,null,F,ue,_,q),_.onAfterShadow(s,_,E,A,F,ue,q)}}}else if(L.visible){let ne=v(_,L,M,S);_.onBeforeShadow(s,_,E,A,F,ne,null),s.renderBufferDirect(A,null,F,ne,_,null),_.onAfterShadow(s,_,E,A,F,ne,null)}}let V=_.children;for(let F=0,L=V.length;F<L;F++)b(V[F],E,A,M,S)}function R(_){_.target.removeEventListener("dispose",R);for(let A in l){let M=l[A],S=_.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Pv={[yl]:_l,[Ml]:El,[Sl]:Tl,[Lr]:wl,[_l]:yl,[El]:Ml,[Tl]:Sl,[wl]:Lr};function kv(s,e){function t(){let z=!1,De=new Wt,se=null,he=new Wt(0,0,0,0);return{setMask:function(ve){se!==ve&&!z&&(s.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){z=ve},setClear:function(ve,Ue,ft,bt,Kt){Kt===!0&&(ve*=bt,Ue*=bt,ft*=bt),De.set(ve,Ue,ft,bt),he.equals(De)===!1&&(s.clearColor(ve,Ue,ft,bt),he.copy(De))},reset:function(){z=!1,se=null,he.set(-1,0,0,0)}}}function n(){let z=!1,De=!1,se=null,he=null,ve=null;return{setReversed:function(Ue){if(De!==Ue){let ft=e.get("EXT_clip_control");De?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);let bt=ve;ve=null,this.setClear(bt)}De=Ue},getReversed:function(){return De},setTest:function(Ue){Ue?pe(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Ue){se!==Ue&&!z&&(s.depthMask(Ue),se=Ue)},setFunc:function(Ue){if(De&&(Ue=Pv[Ue]),he!==Ue){switch(Ue){case yl:s.depthFunc(s.NEVER);break;case _l:s.depthFunc(s.ALWAYS);break;case Ml:s.depthFunc(s.LESS);break;case Lr:s.depthFunc(s.LEQUAL);break;case Sl:s.depthFunc(s.EQUAL);break;case wl:s.depthFunc(s.GEQUAL);break;case El:s.depthFunc(s.GREATER);break;case Tl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=Ue}},setLocked:function(Ue){z=Ue},setClear:function(Ue){ve!==Ue&&(De&&(Ue=1-Ue),s.clearDepth(Ue),ve=Ue)},reset:function(){z=!1,se=null,he=null,ve=null,De=!1}}}function i(){let z=!1,De=null,se=null,he=null,ve=null,Ue=null,ft=null,bt=null,Kt=null;return{setTest:function(Ct){z||(Ct?pe(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(Ct){De!==Ct&&!z&&(s.stencilMask(Ct),De=Ct)},setFunc:function(Ct,on,$t){(se!==Ct||he!==on||ve!==$t)&&(s.stencilFunc(Ct,on,$t),se=Ct,he=on,ve=$t)},setOp:function(Ct,on,$t){(Ue!==Ct||ft!==on||bt!==$t)&&(s.stencilOp(Ct,on,$t),Ue=Ct,ft=on,bt=$t)},setLocked:function(Ct){z=Ct},setClear:function(Ct){Kt!==Ct&&(s.clearStencil(Ct),Kt=Ct)},reset:function(){z=!1,De=null,se=null,he=null,ve=null,Ue=null,ft=null,bt=null,Kt=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,m=[],g=null,x=!1,f=null,d=null,y=null,v=null,b=null,R=null,_=null,E=new Pe(0,0,0),A=0,M=!1,S=null,I=null,V=null,F=null,L=null,ne=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,re=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=re>=2);let de=null,ue={},ke=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),Ye=new Wt().fromArray(ke),N=new Wt().fromArray(et);function te(z,De,se,he){let ve=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(z,Ue),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ft=0;ft<se;ft++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(De,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(De+ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return Ue}let $={};$[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),a.setFunc(Lr),H(!1),J(rf),pe(s.CULL_FACE),D(Ni);function pe(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Ae(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function We(z,De){return u[z]!==De?(s.bindFramebuffer(z,De),u[z]=De,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=De),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=De),!0):!1}function Ne(z,De){let se=m,he=!1;if(z){se=p.get(De),se===void 0&&(se=[],p.set(De,se));let ve=z.textures;if(se.length!==ve.length||se[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,ft=ve.length;Ue<ft;Ue++)se[Ue]=s.COLOR_ATTACHMENT0+Ue;se.length=ve.length,he=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,he=!0);he&&s.drawBuffers(se)}function qe(z){return g!==z?(s.useProgram(z),g=z,!0):!1}let tt={[Ys]:s.FUNC_ADD,[Kp]:s.FUNC_SUBTRACT,[Jp]:s.FUNC_REVERSE_SUBTRACT};tt[Zp]=s.MIN,tt[Qp]=s.MAX;let Et={[$p]:s.ZERO,[em]:s.ONE,[tm]:s.SRC_COLOR,[xl]:s.SRC_ALPHA,[om]:s.SRC_ALPHA_SATURATE,[rm]:s.DST_COLOR,[im]:s.DST_ALPHA,[nm]:s.ONE_MINUS_SRC_COLOR,[vl]:s.ONE_MINUS_SRC_ALPHA,[am]:s.ONE_MINUS_DST_COLOR,[sm]:s.ONE_MINUS_DST_ALPHA,[cm]:s.CONSTANT_COLOR,[lm]:s.ONE_MINUS_CONSTANT_COLOR,[hm]:s.CONSTANT_ALPHA,[um]:s.ONE_MINUS_CONSTANT_ALPHA};function D(z,De,se,he,ve,Ue,ft,bt,Kt,Ct){if(z===Ni){x===!0&&(Ae(s.BLEND),x=!1);return}if(x===!1&&(pe(s.BLEND),x=!0),z!==Yp){if(z!==f||Ct!==M){if((d!==Ys||b!==Ys)&&(s.blendEquation(s.FUNC_ADD),d=Ys,b=Ys),Ct)switch(z){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ei:s.blendFunc(s.ONE,s.ONE);break;case af:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case of:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ei:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case af:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case of:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,R=null,_=null,E.set(0,0,0),A=0,f=z,M=Ct}return}ve=ve||De,Ue=Ue||se,ft=ft||he,(De!==d||ve!==b)&&(s.blendEquationSeparate(tt[De],tt[ve]),d=De,b=ve),(se!==y||he!==v||Ue!==R||ft!==_)&&(s.blendFuncSeparate(Et[se],Et[he],Et[Ue],Et[ft]),y=se,v=he,R=Ue,_=ft),(bt.equals(E)===!1||Kt!==A)&&(s.blendColor(bt.r,bt.g,bt.b,Kt),E.copy(bt),A=Kt),f=z,M=!1}function ut(z,De){z.side===nn?Ae(s.CULL_FACE):pe(s.CULL_FACE);let se=z.side===gn;De&&(se=!se),H(se),z.blending===ws&&z.transparent===!1?D(Ni):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let he=z.stencilWrite;o.setTest(he),he&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),_e(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function H(z){S!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),S=z)}function J(z){z!==Xp?(pe(s.CULL_FACE),z!==I&&(z===rf?s.cullFace(s.BACK):z===jp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),I=z}function ae(z){z!==V&&(j&&s.lineWidth(z),V=z)}function _e(z,De,se){z?(pe(s.POLYGON_OFFSET_FILL),(F!==De||L!==se)&&(s.polygonOffset(De,se),F=De,L=se)):Ae(s.POLYGON_OFFSET_FILL)}function Ee(z){z?pe(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function C(z){z===void 0&&(z=s.TEXTURE0+ne-1),de!==z&&(s.activeTexture(z),de=z)}function w(z,De,se){se===void 0&&(de===null?se=s.TEXTURE0+ne-1:se=de);let he=ue[se];he===void 0&&(he={type:void 0,texture:void 0},ue[se]=he),(he.type!==z||he.texture!==De)&&(de!==se&&(s.activeTexture(se),de=se),s.bindTexture(z,De||$[z]),he.type=z,he.texture=De)}function G(){let z=ue[de];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ee(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(z){Ye.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Ye.copy(z))}function ze(z){N.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),N.copy(z))}function mt(z,De){let se=l.get(De);se===void 0&&(se=new WeakMap,l.set(De,se));let he=se.get(z);he===void 0&&(he=s.getUniformBlockIndex(De,z.name),se.set(z,he))}function je(z,De){let he=l.get(De).get(z);c.get(De)!==he&&(s.uniformBlockBinding(De,he,z.__bindingPointIndex),c.set(De,he))}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},de=null,ue={},u={},p=new WeakMap,m=[],g=null,x=!1,f=null,d=null,y=null,v=null,b=null,R=null,_=null,E=new Pe(0,0,0),A=0,M=!1,S=null,I=null,V=null,F=null,L=null,Ye.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ae,bindFramebuffer:We,drawBuffers:Ne,useProgram:qe,setBlending:D,setMaterial:ut,setFlipSided:H,setCullFace:J,setLineWidth:ae,setPolygonOffset:_e,setScissorTest:Ee,activeTexture:C,bindTexture:w,unbindTexture:G,compressedTexImage2D:ee,compressedTexImage3D:Q,texImage2D:Le,texImage3D:X,updateUBOMapping:mt,uniformBlockBinding:je,texStorage2D:at,texStorage3D:me,texSubImage2D:ie,texSubImage3D:Ce,compressedTexSubImage2D:Se,compressedTexSubImage3D:Re,scissor:W,viewport:ze,reset:Tt}}function td(s,e,t,n){let i=Dv(n);switch(t){case Pd:return s*e;case Dd:return s*e;case Ld:return s*e*2;case Kh:return s*e/i.components*i.byteLength;case Jh:return s*e/i.components*i.byteLength;case Nd:return s*e*2/i.components*i.byteLength;case Zh:return s*e*2/i.components*i.byteLength;case kd:return s*e*3/i.components*i.byteLength;case oi:return s*e*4/i.components*i.byteLength;case Qh:return s*e*4/i.components*i.byteLength;case Io:case Po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ko:case Do:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Il:case kl:return Math.max(s,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(s,8)*Math.max(e,8)/2;case Dl:case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Lo:case Jl:case Zl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ud:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $l:case eh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dv(s){switch(s){case ns:case Rd:return{byteLength:1,components:1};case Ca:case Cd:case ii:return{byteLength:2,components:1};case jh:case Yh:return{byteLength:2,components:4};case Zs:case Xh:case xi:return{byteLength:4,components:1};case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Lv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Ia("canvas")}function x(C,w,G){let ee=1,Q=Ee(C);if((Q.width>G||Q.height>G)&&(ee=G/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ie=Math.floor(ee*Q.width),Ce=Math.floor(ee*Q.height);u===void 0&&(u=g(ie,Ce));let Se=w?g(ie,Ce):u;return Se.width=ie,Se.height=Ce,Se.getContext("2d").drawImage(C,0,0,ie,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ie+"x"+Ce+")."),Se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function f(C){return C.generateMipmaps}function d(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,w,G,ee,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie=w;if(w===s.RED&&(G===s.FLOAT&&(ie=s.R32F),G===s.HALF_FLOAT&&(ie=s.R16F),G===s.UNSIGNED_BYTE&&(ie=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.R8UI),G===s.UNSIGNED_SHORT&&(ie=s.R16UI),G===s.UNSIGNED_INT&&(ie=s.R32UI),G===s.BYTE&&(ie=s.R8I),G===s.SHORT&&(ie=s.R16I),G===s.INT&&(ie=s.R32I)),w===s.RG&&(G===s.FLOAT&&(ie=s.RG32F),G===s.HALF_FLOAT&&(ie=s.RG16F),G===s.UNSIGNED_BYTE&&(ie=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RG8UI),G===s.UNSIGNED_SHORT&&(ie=s.RG16UI),G===s.UNSIGNED_INT&&(ie=s.RG32UI),G===s.BYTE&&(ie=s.RG8I),G===s.SHORT&&(ie=s.RG16I),G===s.INT&&(ie=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),G===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),G===s.UNSIGNED_INT&&(ie=s.RGB32UI),G===s.BYTE&&(ie=s.RGB8I),G===s.SHORT&&(ie=s.RGB16I),G===s.INT&&(ie=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),G===s.UNSIGNED_INT&&(ie=s.RGBA32UI),G===s.BYTE&&(ie=s.RGBA8I),G===s.SHORT&&(ie=s.RGBA16I),G===s.INT&&(ie=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),w===s.RGBA){let Ce=Q?uc:Rt.getTransfer(ee);G===s.FLOAT&&(ie=s.RGBA32F),G===s.HALF_FLOAT&&(ie=s.RGBA16F),G===s.UNSIGNED_BYTE&&(ie=Ce===Yt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function b(C,w){let G;return C?w===null||w===Zs||w===Fr?G=s.DEPTH24_STENCIL8:w===xi?G=s.DEPTH32F_STENCIL8:w===Ca&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zs||w===Fr?G=s.DEPTH_COMPONENT24:w===xi?G=s.DEPTH_COMPONENT32F:w===Ca&&(G=s.DEPTH_COMPONENT16),G}function R(C,w){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==kn&&C.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function _(C){let w=C.target;w.removeEventListener("dispose",_),A(w),w.isVideoTexture&&h.delete(w)}function E(C){let w=C.target;w.removeEventListener("dispose",E),S(w)}function A(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,ee=p.get(G);if(ee){let Q=ee[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(C),Object.keys(ee).length===0&&p.delete(G)}n.remove(C)}function M(C){let w=n.get(C);s.deleteTexture(w.__webglTexture);let G=C.source,ee=p.get(G);delete ee[w.__cacheKey],a.memory.textures--}function S(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let Q=0;Q<w.__webglFramebuffer[ee].length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[ee][Q]);else s.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)s.deleteFramebuffer(w.__webglFramebuffer[ee]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=C.textures;for(let ee=0,Q=G.length;ee<Q;ee++){let ie=n.get(G[ee]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(G[ee])}n.remove(C)}let I=0;function V(){I=0}function F(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function L(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ne(C,w){let G=n.get(C);if(C.isVideoTexture&&ae(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let ee=C.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(G,C,w);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function j(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){N(G,C,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function re(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){N(G,C,w);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function q(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){te(G,C,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}let de={[Js]:s.REPEAT,[$i]:s.CLAMP_TO_EDGE,[Ra]:s.MIRRORED_REPEAT},ue={[kn]:s.NEAREST,[qh]:s.NEAREST_MIPMAP_NEAREST,[Ar]:s.NEAREST_MIPMAP_LINEAR,[Pn]:s.LINEAR,[Ma]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},ke={[Sm]:s.NEVER,[Cm]:s.ALWAYS,[wm]:s.LESS,[Od]:s.LEQUAL,[Em]:s.EQUAL,[Rm]:s.GEQUAL,[Tm]:s.GREATER,[Am]:s.NOTEQUAL};function et(C,w){if(w.type===xi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===Ma||w.magFilter===Ar||w.magFilter===Li||w.minFilter===Pn||w.minFilter===Ma||w.minFilter===Ar||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,de[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,de[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,de[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ue[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kn||w.minFilter!==Ar&&w.minFilter!==Li||w.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ye(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",_));let ee=w.source,Q=p.get(ee);Q===void 0&&(Q={},p.set(ee,Q));let ie=L(w);if(ie!==C.__cacheKey){Q[ie]===void 0&&(Q[ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ie].usedTimes++;let Ce=Q[C.__cacheKey];Ce!==void 0&&(Q[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(w)),C.__cacheKey=ie,C.__webglTexture=Q[ie].texture}return G}function N(C,w,G){let ee=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=s.TEXTURE_3D);let Q=Ye(C,w),ie=w.source;t.bindTexture(ee,C.__webglTexture,s.TEXTURE0+G);let Ce=n.get(ie);if(ie.version!==Ce.__version||Q===!0){t.activeTexture(s.TEXTURE0+G);let Se=Rt.getPrimaries(Rt.workingColorSpace),Re=w.colorSpace===_s?null:Rt.getPrimaries(w.colorSpace),at=w.colorSpace===_s||Se===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let me=x(w.image,!1,i.maxTextureSize);me=_e(w,me);let Le=r.convert(w.format,w.colorSpace),X=r.convert(w.type),W=v(w.internalFormat,Le,X,w.colorSpace,w.isVideoTexture);et(ee,w);let ze,mt=w.mipmaps,je=w.isVideoTexture!==!0,Tt=Ce.__version===void 0||Q===!0,z=ie.dataReady,De=R(w,me);if(w.isDepthTexture)W=b(w.format===Or,w.type),Tt&&(je?t.texStorage2D(s.TEXTURE_2D,1,W,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,W,me.width,me.height,0,Le,X,null));else if(w.isDataTexture)if(mt.length>0){je&&Tt&&t.texStorage2D(s.TEXTURE_2D,De,W,mt[0].width,mt[0].height);for(let se=0,he=mt.length;se<he;se++)ze=mt[se],je?z&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ze.width,ze.height,Le,X,ze.data):t.texImage2D(s.TEXTURE_2D,se,W,ze.width,ze.height,0,Le,X,ze.data);w.generateMipmaps=!1}else je?(Tt&&t.texStorage2D(s.TEXTURE_2D,De,W,me.width,me.height),z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me.width,me.height,Le,X,me.data)):t.texImage2D(s.TEXTURE_2D,0,W,me.width,me.height,0,Le,X,me.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){je&&Tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,W,mt[0].width,mt[0].height,me.depth);for(let se=0,he=mt.length;se<he;se++)if(ze=mt[se],w.format!==oi)if(Le!==null)if(je){if(z)if(w.layerUpdates.size>0){let ve=td(ze.width,ze.height,w.format,w.type);for(let Ue of w.layerUpdates){let ft=ze.data.subarray(Ue*ve/ze.data.BYTES_PER_ELEMENT,(Ue+1)*ve/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,Ue,ze.width,ze.height,1,Le,ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,ze.width,ze.height,me.depth,Le,ze.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,W,ze.width,ze.height,me.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?z&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,ze.width,ze.height,me.depth,Le,X,ze.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,W,ze.width,ze.height,me.depth,0,Le,X,ze.data)}else{je&&Tt&&t.texStorage2D(s.TEXTURE_2D,De,W,mt[0].width,mt[0].height);for(let se=0,he=mt.length;se<he;se++)ze=mt[se],w.format!==oi?Le!==null?je?z&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,ze.width,ze.height,Le,ze.data):t.compressedTexImage2D(s.TEXTURE_2D,se,W,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?z&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ze.width,ze.height,Le,X,ze.data):t.texImage2D(s.TEXTURE_2D,se,W,ze.width,ze.height,0,Le,X,ze.data)}else if(w.isDataArrayTexture)if(je){if(Tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,W,me.width,me.height,me.depth),z)if(w.layerUpdates.size>0){let se=td(me.width,me.height,w.format,w.type);for(let he of w.layerUpdates){let ve=me.data.subarray(he*se/me.data.BYTES_PER_ELEMENT,(he+1)*se/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,me.width,me.height,1,Le,X,ve)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Le,X,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,W,me.width,me.height,me.depth,0,Le,X,me.data);else if(w.isData3DTexture)je?(Tt&&t.texStorage3D(s.TEXTURE_3D,De,W,me.width,me.height,me.depth),z&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Le,X,me.data)):t.texImage3D(s.TEXTURE_3D,0,W,me.width,me.height,me.depth,0,Le,X,me.data);else if(w.isFramebufferTexture){if(Tt)if(je)t.texStorage2D(s.TEXTURE_2D,De,W,me.width,me.height);else{let se=me.width,he=me.height;for(let ve=0;ve<De;ve++)t.texImage2D(s.TEXTURE_2D,ve,W,se,he,0,Le,X,null),se>>=1,he>>=1}}else if(mt.length>0){if(je&&Tt){let se=Ee(mt[0]);t.texStorage2D(s.TEXTURE_2D,De,W,se.width,se.height)}for(let se=0,he=mt.length;se<he;se++)ze=mt[se],je?z&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Le,X,ze):t.texImage2D(s.TEXTURE_2D,se,W,Le,X,ze);w.generateMipmaps=!1}else if(je){if(Tt){let se=Ee(me);t.texStorage2D(s.TEXTURE_2D,De,W,se.width,se.height)}z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Le,X,me)}else t.texImage2D(s.TEXTURE_2D,0,W,Le,X,me);f(w)&&d(ee),Ce.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function te(C,w,G){if(w.image.length!==6)return;let ee=Ye(C,w),Q=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let ie=n.get(Q);if(Q.version!==ie.__version||ee===!0){t.activeTexture(s.TEXTURE0+G);let Ce=Rt.getPrimaries(Rt.workingColorSpace),Se=w.colorSpace===_s?null:Rt.getPrimaries(w.colorSpace),Re=w.colorSpace===_s||Ce===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,me=w.image[0]&&w.image[0].isDataTexture,Le=[];for(let he=0;he<6;he++)!at&&!me?Le[he]=x(w.image[he],!0,i.maxCubemapSize):Le[he]=me?w.image[he].image:w.image[he],Le[he]=_e(w,Le[he]);let X=Le[0],W=r.convert(w.format,w.colorSpace),ze=r.convert(w.type),mt=v(w.internalFormat,W,ze,w.colorSpace),je=w.isVideoTexture!==!0,Tt=ie.__version===void 0||ee===!0,z=Q.dataReady,De=R(w,X);et(s.TEXTURE_CUBE_MAP,w);let se;if(at){je&&Tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,mt,X.width,X.height);for(let he=0;he<6;he++){se=Le[he].mipmaps;for(let ve=0;ve<se.length;ve++){let Ue=se[ve];w.format!==oi?W!==null?je?z&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,0,0,Ue.width,Ue.height,W,Ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,mt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,0,0,Ue.width,Ue.height,W,ze,Ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,mt,Ue.width,Ue.height,0,W,ze,Ue.data)}}}else{if(se=w.mipmaps,je&&Tt){se.length>0&&De++;let he=Ee(Le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,mt,he.width,he.height)}for(let he=0;he<6;he++)if(me){je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le[he].width,Le[he].height,W,ze,Le[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,mt,Le[he].width,Le[he].height,0,W,ze,Le[he].data);for(let ve=0;ve<se.length;ve++){let ft=se[ve].image[he].image;je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,0,0,ft.width,ft.height,W,ze,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,mt,ft.width,ft.height,0,W,ze,ft.data)}}else{je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,W,ze,Le[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,mt,W,ze,Le[he]);for(let ve=0;ve<se.length;ve++){let Ue=se[ve];je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,0,0,W,ze,Ue.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,mt,W,ze,Ue.image[he])}}}f(w)&&d(s.TEXTURE_CUBE_MAP),ie.__version=Q.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function $(C,w,G,ee,Q,ie){let Ce=r.convert(G.format,G.colorSpace),Se=r.convert(G.type),Re=v(G.internalFormat,Ce,Se,G.colorSpace),at=n.get(w),me=n.get(G);if(me.__renderTarget=w,!at.__hasExternalTextures){let Le=Math.max(1,w.width>>ie),X=Math.max(1,w.height>>ie);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ie,Re,Le,X,w.depth,0,Ce,Se,null):t.texImage2D(Q,ie,Re,Le,X,0,Ce,Se,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),J(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Q,me.__webglTexture,0,H(w)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,Q,me.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let ee=w.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,ie=b(w.stencilBuffer,Q),Ce=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=H(w);J(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se,ie,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,ie,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ie,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,C)}else{let ee=w.textures;for(let Q=0;Q<ee.length;Q++){let ie=ee[Q],Ce=r.convert(ie.format,ie.colorSpace),Se=r.convert(ie.type),Re=v(ie.internalFormat,Ce,Se,ie.colorSpace),at=H(w);G&&J(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Re,w.width,w.height):J(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Re,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Re,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ne(w.depthTexture,0);let Q=ee.__webglTexture,ie=H(w);if(w.depthTexture.format===Pr)J(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Or)J(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function We(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=ee}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ae(w.__webglFramebuffer,C)}else if(G){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=s.createRenderbuffer(),pe(w.__webglDepthbuffer[ee],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pe(w.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(C,w,G){let ee=n.get(C);w!==void 0&&$(ee.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&We(C)}function qe(C){let w=C.texture,G=n.get(C),ee=n.get(w);C.addEventListener("dispose",E);let Q=C.textures,ie=C.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=w.version,a.memory.textures++),ie){G.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[Se]=[];for(let Re=0;Re<w.mipmaps.length;Re++)G.__webglFramebuffer[Se][Re]=s.createFramebuffer()}else G.__webglFramebuffer[Se]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)G.__webglFramebuffer[Se]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let Se=0,Re=Q.length;Se<Re;Se++){let at=n.get(Q[Se]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&J(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Se=0;Se<Q.length;Se++){let Re=Q[Se];G.__webglColorRenderbuffer[Se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Se]);let at=r.convert(Re.format,Re.colorSpace),me=r.convert(Re.type),Le=v(Re.internalFormat,at,me,Re.colorSpace,C.isXRRenderTarget===!0),X=H(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,Le,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,G.__webglColorRenderbuffer[Se])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),et(s.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)$(G.__webglFramebuffer[Se][Re],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Re);else $(G.__webglFramebuffer[Se],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);f(w)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Se=0,Re=Q.length;Se<Re;Se++){let at=Q[Se],me=n.get(at);t.bindTexture(s.TEXTURE_2D,me.__webglTexture),et(s.TEXTURE_2D,at),$(G.__webglFramebuffer,C,at,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,0),f(at)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let Se=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,ee.__webglTexture),et(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)$(G.__webglFramebuffer[Re],C,w,s.COLOR_ATTACHMENT0,Se,Re);else $(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,Se,0);f(w)&&d(Se),t.unbindTexture()}C.depthBuffer&&We(C)}function tt(C){let w=C.textures;for(let G=0,ee=w.length;G<ee;G++){let Q=w[G];if(f(Q)){let ie=y(C),Ce=n.get(Q).__webglTexture;t.bindTexture(ie,Ce),d(ie),t.unbindTexture()}}}let Et=[],D=[];function ut(C){if(C.samples>0){if(J(C)===!1){let w=C.textures,G=C.width,ee=C.height,Q=s.COLOR_BUFFER_BIT,ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(C),Se=w.length>1;if(Se)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let at=n.get(w[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,G,ee,0,0,G,ee,Q,s.NEAREST),c===!0&&(Et.length=0,D.length=0,Et.push(s.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Et.push(ie),D.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Se)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let at=n.get(w[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,at,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function H(C){return Math.min(i.maxSamples,C.samples)}function J(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ae(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function _e(C,w){let G=C.colorSpace,ee=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Un&&G!==_s&&(Rt.getTransfer(G)===Yt?(ee!==oi||Q!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=ne,this.setTexture2DArray=j,this.setTexture3D=re,this.setTextureCube=q,this.rebindTextures=Ne,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=$,this.useMultisampledRTT=J}function Nv(s,e){function t(n,i=_s){let r,a=Rt.getTransfer(i);if(n===ns)return s.UNSIGNED_BYTE;if(n===jh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Id)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rd)return s.BYTE;if(n===Cd)return s.SHORT;if(n===Ca)return s.UNSIGNED_SHORT;if(n===Xh)return s.INT;if(n===Zs)return s.UNSIGNED_INT;if(n===xi)return s.FLOAT;if(n===ii)return s.HALF_FLOAT;if(n===Pd)return s.ALPHA;if(n===kd)return s.RGB;if(n===oi)return s.RGBA;if(n===Dd)return s.LUMINANCE;if(n===Ld)return s.LUMINANCE_ALPHA;if(n===Pr)return s.DEPTH_COMPONENT;if(n===Or)return s.DEPTH_STENCIL;if(n===Kh)return s.RED;if(n===Jh)return s.RED_INTEGER;if(n===Nd)return s.RG;if(n===Zh)return s.RG_INTEGER;if(n===Qh)return s.RGBA_INTEGER;if(n===Io||n===Po||n===ko||n===Do)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Il||n===Pl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Ll||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Ll)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===jl||n===Yl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===Jl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ud||n===Ql||n===$l||n===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var mh=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uv={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),d=this._getHandJoint(l,x);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uv)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Mn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:Fv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends is{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,m=null,g=null,x=new gh,f=t.getContextAttributes(),d=null,y=null,v=[],b=[],R=new we,_=null,E=new mn;E.viewport=new Wt;let A=new mn;A.viewport=new Wt;let M=[E,A],S=new mh,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let te=v[N];return te===void 0&&(te=new Ea,v[N]=te),te.getTargetRaySpace()},this.getControllerGrip=function(N){let te=v[N];return te===void 0&&(te=new Ea,v[N]=te),te.getGripSpace()},this.getHand=function(N){let te=v[N];return te===void 0&&(te=new Ea,v[N]=te),te.getHandSpace()};function F(N){let te=b.indexOf(N.inputSource);if(te===-1)return;let $=v[te];$!==void 0&&($.update(N.inputSource,N.frame,l||a),$.dispatchEvent({type:N.type,data:N.inputSource}))}function L(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",ne);for(let N=0;N<v.length;N++){let te=b[N];te!==null&&(b[N]=null,v[N].disconnect(te))}I=null,V=null,x.reset(),e.setRenderTarget(d),m=null,p=null,u=null,i=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",L),i.addEventListener("inputsourceschange",ne),f.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){let te={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Tn(m.framebufferWidth,m.framebufferHeight,{format:oi,type:ns,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let te=null,$=null,pe=null;f.depth&&(pe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=f.stencil?Or:Pr,$=f.stencil?Fr:Zs);let Ae={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=new XRWebGLBinding(i,t),p=u.createProjectionLayer(Ae),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Tn(p.textureWidth,p.textureHeight,{format:oi,type:ns,depthTexture:new Wo(p.textureWidth,p.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(N){for(let te=0;te<N.removed.length;te++){let $=N.removed[te],pe=b.indexOf($);pe>=0&&(b[pe]=null,v[pe].disconnect($))}for(let te=0;te<N.added.length;te++){let $=N.added[te],pe=b.indexOf($);if(pe===-1){for(let We=0;We<v.length;We++)if(We>=b.length){b.push($),pe=We;break}else if(b[We]===null){b[We]=$,pe=We;break}if(pe===-1)break}let Ae=v[pe];Ae&&Ae.connect($)}}let j=new P,re=new P;function q(N,te,$){j.setFromMatrixPosition(te.matrixWorld),re.setFromMatrixPosition($.matrixWorld);let pe=j.distanceTo(re),Ae=te.projectionMatrix.elements,We=$.projectionMatrix.elements,Ne=Ae[14]/(Ae[10]-1),qe=Ae[14]/(Ae[10]+1),tt=(Ae[9]+1)/Ae[5],Et=(Ae[9]-1)/Ae[5],D=(Ae[8]-1)/Ae[0],ut=(We[8]+1)/We[0],H=Ne*D,J=Ne*ut,ae=pe/(-D+ut),_e=ae*-D;if(te.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(_e),N.translateZ(ae),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Ae[10]===-1)N.projectionMatrix.copy(te.projectionMatrix),N.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ee=Ne+ae,C=qe+ae,w=H-_e,G=J+(pe-_e),ee=tt*qe/C*Ee,Q=Et*qe/C*Ee;N.projectionMatrix.makePerspective(w,G,ee,Q,Ee,C),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function de(N,te){te===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(te.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let te=N.near,$=N.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&($=x.depthFar)),S.near=A.near=E.near=te,S.far=A.far=E.far=$,(I!==S.near||V!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,V=S.far),E.layers.mask=N.layers.mask|2,A.layers.mask=N.layers.mask|4,S.layers.mask=E.layers.mask|A.layers.mask;let pe=N.parent,Ae=S.cameras;de(S,pe);for(let We=0;We<Ae.length;We++)de(Ae[We],pe);Ae.length===2?q(S,E,A):S.projectionMatrix.copy(E.projectionMatrix),ue(N,S,pe)};function ue(N,te,$){$===null?N.matrix.copy(te.matrixWorld):(N.matrix.copy($.matrixWorld),N.matrix.invert(),N.matrix.multiply(te.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(te.projectionMatrix),N.projectionMatrixInverse.copy(te.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Hr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(N){c=N,p!==null&&(p.fixedFoveation=N),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let ke=null;function et(N,te){if(h=te.getViewerPose(l||a),g=te,h!==null){let $=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let pe=!1;$.length!==S.cameras.length&&(S.cameras.length=0,pe=!0);for(let We=0;We<$.length;We++){let Ne=$[We],qe=null;if(m!==null)qe=m.getViewport(Ne);else{let Et=u.getViewSubImage(p,Ne);qe=Et.viewport,We===0&&(e.setRenderTargetTextures(y,Et.colorTexture,p.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(y))}let tt=M[We];tt===void 0&&(tt=new mn,tt.layers.enable(We),tt.viewport=new Wt,M[We]=tt),tt.matrix.fromArray(Ne.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ne.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(qe.x,qe.y,qe.width,qe.height),We===0&&(S.matrix.copy(tt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),pe===!0&&S.cameras.push(tt)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let We=u.getDepthInformation($[0]);We&&We.isValid&&We.texture&&x.init(e,We,i.renderState)}}for(let $=0;$<v.length;$++){let pe=b[$],Ae=v[$];pe!==null&&Ae!==void 0&&Ae.update(pe,te,l||a)}ke&&ke(N,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ye=new Vd;Ye.setAnimationLoop(et),this.setAnimationLoop=function(N){ke=N},this.dispose=function(){}}},Xs=new Fi,zv=new gt;function Bv(s,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Gd(s)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function i(f,d,y,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),u(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d)):d.isMeshStandardMaterial?(r(f,d),p(f,d),d.isMeshPhysicalMaterial&&m(f,d,b)):d.isMeshMatcapMaterial?(r(f,d),g(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),x(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?c(f,d,y,v):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===gn&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===gn&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let y=e.get(d),v=y.envMap,b=y.envMapRotation;v&&(f.envMap.value=v,Xs.copy(b),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),f.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Xs)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function c(f,d,y,v){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=v*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,y){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function x(f,d){let y=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hv(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function l(y,v){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",f));let R=v.program;n.updateUBOMapping(y,R);let _=e.render.frame;r[y.id]!==_&&(p(y),r[y.id]=_)}function h(y){let v=u();y.__bindingPointIndex=v;let b=s.createBuffer(),R=y.__size,_=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,R,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let v=i[y.id],b=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let _=0,E=b.length;_<E;_++){let A=Array.isArray(b[_])?b[_]:[b[_]];for(let M=0,S=A.length;M<S;M++){let I=A[M];if(m(I,_,M,R)===!0){let V=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],L=0;for(let ne=0;ne<F.length;ne++){let j=F[ne],re=x(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,s.bufferSubData(s.UNIFORM_BUFFER,V+L,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,L),L+=re.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(y,v,b,R){let _=y.value,E=v+"_"+b;if(R[E]===void 0)return typeof _=="number"||typeof _=="boolean"?R[E]=_:R[E]=_.clone(),!0;{let A=R[E];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return R[E]=_,!0}else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function g(y){let v=y.uniforms,b=0,R=16;for(let E=0,A=v.length;E<A;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,I=M.length;S<I;S++){let V=M[S],F=Array.isArray(V.value)?V.value:[V.value];for(let L=0,ne=F.length;L<ne;L++){let j=F[L],re=x(j),q=b%R,de=q%re.boundary,ue=q+de;b+=de,ue!==0&&R-ue<re.storage&&(b+=R-ue),V.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=re.storage}}}let _=b%R;return _>0&&(b+=R-_),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function f(y){let v=y.target;v.removeEventListener("dispose",f);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function d(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:d}}var qo=class{constructor(e={}){let{canvas:t=Xm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),f=null,d=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Es,this.toneMappingExposure=1;let b=this,R=!1,_=0,E=0,A=null,M=-1,S=null,I=new Wt,V=new Wt,F=null,L=new Pe(0),ne=0,j=t.width,re=t.height,q=1,de=null,ue=null,ke=new Wt(0,0,j,re),et=new Wt(0,0,j,re),Ye=!1,N=new Pa,te=!1,$=!1,pe=new gt,Ae=new gt,We=new P,Ne=new Wt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Et(){return A===null?q:1}let D=n;function ut(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),D===null){let B="webgl2";if(D=ut(B,T),D===null)throw ut(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let H,J,ae,_e,Ee,C,w,G,ee,Q,ie,Ce,Se,Re,at,me,Le,X,W,ze,mt,je,Tt,z;function De(){H=new ix(D),H.init(),je=new Nv(D,H),J=new Zb(D,H,e,je),ae=new kv(D,H),J.reverseDepthBuffer&&p&&ae.buffers.depth.setReversed(!0),_e=new ax(D),Ee=new vv,C=new Lv(D,H,ae,Ee,J,je,_e),w=new $b(b),G=new nx(b),ee=new dg(D),Tt=new Kb(D,ee),Q=new sx(D,ee,_e,Tt),ie=new cx(D,Q,ee,_e),W=new ox(D,J,C),me=new Qb(Ee),Ce=new xv(b,w,G,H,J,Tt,me),Se=new Bv(b,Ee),Re=new _v,at=new Av(H),X=new Yb(b,w,G,ae,ie,m,c),Le=new Iv(b,ie,J),z=new Hv(D,_e,J,ae),ze=new Jb(D,H,_e),mt=new rx(D,H,_e),_e.programs=Ce.programs,b.capabilities=J,b.extensions=H,b.properties=Ee,b.renderLists=Re,b.shadowMap=Le,b.state=ae,b.info=_e}De();let se=new bh(b,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=H.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=H.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(j,re,!1))},this.getSize=function(T){return T.set(j,re)},this.setSize=function(T,B,Z=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,re=B,t.width=Math.floor(T*q),t.height=Math.floor(B*q),Z===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(j*q,re*q).floor()},this.setDrawingBufferSize=function(T,B,Z){j=T,re=B,q=Z,t.width=Math.floor(T*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,B,Z,Y){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,B,Z,Y),ae.viewport(I.copy(ke).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,B,Z,Y){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,B,Z,Y),ae.scissor(V.copy(et).multiplyScalar(q).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){ae.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor.apply(X,arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha.apply(X,arguments)},this.clear=function(T=!0,B=!0,Z=!0){let Y=0;if(T){let U=!1;if(A!==null){let Me=A.texture.format;U=Me===Qh||Me===Zh||Me===Jh}if(U){let Me=A.texture.type,ye=Me===ns||Me===Zs||Me===Ca||Me===Fr||Me===jh||Me===Yh,Xe=X.getClearColor(),He=X.getClearAlpha(),rt=Xe.r,lt=Xe.g,Ge=Xe.b;ye?(g[0]=rt,g[1]=lt,g[2]=Ge,g[3]=He,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=rt,x[1]=lt,x[2]=Ge,x[3]=He,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT),Z&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Re.dispose(),at.dispose(),Ee.dispose(),w.dispose(),G.dispose(),ie.dispose(),Tt.dispose(),z.dispose(),Ce.dispose(),se.dispose(),se.removeEventListener("sessionstart",Wi),se.removeEventListener("sessionend",Ii),Jn.stop()};function he(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=_e.autoReset,B=Le.enabled,Z=Le.autoUpdate,Y=Le.needsUpdate,U=Le.type;De(),_e.autoReset=T,Le.enabled=B,Le.autoUpdate=Z,Le.needsUpdate=Y,Le.type=U}function Ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ft(T){let B=T.target;B.removeEventListener("dispose",ft),bt(B)}function bt(T){Kt(T),Ee.remove(T)}function Kt(T){let B=Ee.get(T).programs;B!==void 0&&(B.forEach(function(Z){Ce.releaseProgram(Z)}),T.isShaderMaterial&&Ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Z,Y,U,Me){B===null&&(B=qe);let ye=U.isMesh&&U.matrixWorld.determinant()<0,Xe=st(T,B,Z,Y,U);ae.setMaterial(Y,ye);let He=Z.index,rt=1;if(Y.wireframe===!0){if(He=Q.getWireframeAttribute(Z),He===void 0)return;rt=2}let lt=Z.drawRange,Ge=Z.attributes.position,yt=lt.start*rt,Nt=(lt.start+lt.count)*rt;Me!==null&&(yt=Math.max(yt,Me.start*rt),Nt=Math.min(Nt,(Me.start+Me.count)*rt)),He!==null?(yt=Math.max(yt,0),Nt=Math.min(Nt,He.count)):Ge!=null&&(yt=Math.max(yt,0),Nt=Math.min(Nt,Ge.count));let Bt=Nt-yt;if(Bt<0||Bt===1/0)return;Tt.setup(U,Y,Xe,Z,He);let wn,Ut=ze;if(He!==null&&(wn=ee.get(He),Ut=mt,Ut.setIndex(wn)),U.isMesh)Y.wireframe===!0?(ae.setLineWidth(Y.wireframeLinewidth*Et()),Ut.setMode(D.LINES)):Ut.setMode(D.TRIANGLES);else if(U.isLine){let it=Y.linewidth;it===void 0&&(it=1),ae.setLineWidth(it*Et()),U.isLineSegments?Ut.setMode(D.LINES):U.isLineLoop?Ut.setMode(D.LINE_LOOP):Ut.setMode(D.LINE_STRIP)}else U.isPoints?Ut.setMode(D.POINTS):U.isSprite&&Ut.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ut.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))Ut.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let it=U._multiDrawStarts,Pi=U._multiDrawCounts,Ft=U._multiDrawCount,zn=He?ee.get(He).bytesPerElement:1,rn=Ee.get(Y).currentProgram.getUniforms();for(let En=0;En<Ft;En++)rn.setValue(D,"_gl_DrawID",En),Ut.render(it[En]/zn,Pi[En])}else if(U.isInstancedMesh)Ut.renderInstances(yt,Bt,U.count);else if(Z.isInstancedBufferGeometry){let it=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pi=Math.min(Z.instanceCount,it);Ut.renderInstances(yt,Bt,Pi)}else Ut.render(yt,Bt)};function Ct(T,B,Z){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,Je(T,B,Z),T.side=Ui,T.needsUpdate=!0,Je(T,B,Z),T.side=nn):Je(T,B,Z)}this.compile=function(T,B,Z=null){Z===null&&(Z=T),d=at.get(Z),d.init(B),v.push(d),Z.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),T!==Z&&T.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let Y=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let Me=U.material;if(Me)if(Array.isArray(Me))for(let ye=0;ye<Me.length;ye++){let Xe=Me[ye];Ct(Xe,Z,U),Y.add(Xe)}else Ct(Me,Z,U),Y.add(Me)}),v.pop(),d=null,Y},this.compileAsync=function(T,B,Z=null){let Y=this.compile(T,B,Z);return new Promise(U=>{function Me(){if(Y.forEach(function(ye){Ee.get(ye).currentProgram.isReady()&&Y.delete(ye)}),Y.size===0){U(T);return}setTimeout(Me,10)}H.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let on=null;function $t(T){on&&on(T)}function Wi(){Jn.stop()}function Ii(){Jn.start()}let Jn=new Vd;Jn.setAnimationLoop($t),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(T){on=T,se.setAnimationLoop(T),T===null?Jn.stop():Jn.start()},se.addEventListener("sessionstart",Wi),se.addEventListener("sessionend",Ii),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,B,A),d=at.get(T,v.length),d.init(B),v.push(d),Ae.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),N.setFromProjectionMatrix(Ae),$=this.localClippingEnabled,te=me.init(this.clippingPlanes,$),f=Re.get(T,y.length),f.init(),y.push(f),se.enabled===!0&&se.isPresenting===!0){let Me=b.xr.getDepthSensingMesh();Me!==null&&O(Me,B,-1/0,b.sortObjects)}O(T,B,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(de,ue),tt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,tt&&X.addToRenderList(f,T),this.info.render.frame++,te===!0&&me.beginShadows();let Z=d.state.shadowsArray;Le.render(Z,T,B),te===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=f.opaque,U=f.transmissive;if(d.setupLights(),B.isArrayCamera){let Me=B.cameras;if(U.length>0)for(let ye=0,Xe=Me.length;ye<Xe;ye++){let He=Me[ye];Fe(Y,U,T,He)}tt&&X.render(T);for(let ye=0,Xe=Me.length;ye<Xe;ye++){let He=Me[ye];ce(f,T,He,He.viewport)}}else U.length>0&&Fe(Y,U,T,B),tt&&X.render(T),ce(f,T,B);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(b,T,B),Tt.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],te===!0&&me.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function O(T,B,Z,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||N.intersectsSprite(T)){Y&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);let ye=ie.update(T),Xe=T.material;Xe.visible&&f.push(T,ye,Xe,Z,Ne.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||N.intersectsObject(T))){let ye=ie.update(T),Xe=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ne.copy(ye.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(Xe)){let He=ye.groups;for(let rt=0,lt=He.length;rt<lt;rt++){let Ge=He[rt],yt=Xe[Ge.materialIndex];yt&&yt.visible&&f.push(T,ye,yt,Z,Ne.z,Ge)}}else Xe.visible&&f.push(T,ye,Xe,Z,Ne.z,null)}}let Me=T.children;for(let ye=0,Xe=Me.length;ye<Xe;ye++)O(Me[ye],B,Z,Y)}function ce(T,B,Z,Y){let U=T.opaque,Me=T.transmissive,ye=T.transparent;d.setupLightsView(Z),te===!0&&me.setGlobalState(b.clippingPlanes,Z),Y&&ae.viewport(I.copy(Y)),U.length>0&&xe(U,B,Z),Me.length>0&&xe(Me,B,Z),ye.length>0&&xe(ye,B,Z),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Fe(T,B,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Tn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?ii:ns,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let Me=d.state.transmissionRenderTarget[Y.id],ye=Y.viewport||I;Me.setSize(ye.z,ye.w);let Xe=b.getRenderTarget();b.setRenderTarget(Me),b.getClearColor(L),ne=b.getClearAlpha(),ne<1&&b.setClearColor(16777215,.5),b.clear(),tt&&X.render(Z);let He=b.toneMapping;b.toneMapping=Es;let rt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),te===!0&&me.setGlobalState(b.clippingPlanes,Y),xe(T,Z,Y),C.updateMultisampleRenderTarget(Me),C.updateRenderTargetMipmap(Me),H.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ge=0,yt=B.length;Ge<yt;Ge++){let Nt=B[Ge],Bt=Nt.object,wn=Nt.geometry,Ut=Nt.material,it=Nt.group;if(Ut.side===nn&&Bt.layers.test(Y.layers)){let Pi=Ut.side;Ut.side=gn,Ut.needsUpdate=!0,Be(Bt,Z,Y,wn,Ut,it),Ut.side=Pi,Ut.needsUpdate=!0,lt=!0}}lt===!0&&(C.updateMultisampleRenderTarget(Me),C.updateRenderTargetMipmap(Me))}b.setRenderTarget(Xe),b.setClearColor(L,ne),rt!==void 0&&(Y.viewport=rt),b.toneMapping=He}function xe(T,B,Z){let Y=B.isScene===!0?B.overrideMaterial:null;for(let U=0,Me=T.length;U<Me;U++){let ye=T[U],Xe=ye.object,He=ye.geometry,rt=Y===null?ye.material:Y,lt=ye.group;Xe.layers.test(Z.layers)&&Be(Xe,B,Z,He,rt,lt)}}function Be(T,B,Z,Y,U,Me){T.onBeforeRender(b,B,Z,Y,U,Me),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(b,B,Z,Y,T,Me),U.transparent===!0&&U.side===nn&&U.forceSinglePass===!1?(U.side=gn,U.needsUpdate=!0,b.renderBufferDirect(Z,B,Y,U,T,Me),U.side=Ui,U.needsUpdate=!0,b.renderBufferDirect(Z,B,Y,U,T,Me),U.side=nn):b.renderBufferDirect(Z,B,Y,U,T,Me),T.onAfterRender(b,B,Z,Y,U,Me)}function Je(T,B,Z){B.isScene!==!0&&(B=qe);let Y=Ee.get(T),U=d.state.lights,Me=d.state.shadowsArray,ye=U.state.version,Xe=Ce.getParameters(T,U.state,Me,B,Z),He=Ce.getProgramCacheKey(Xe),rt=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?G:w).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,rt===void 0&&(T.addEventListener("dispose",ft),rt=new Map,Y.programs=rt);let lt=rt.get(He);if(lt!==void 0){if(Y.currentProgram===lt&&Y.lightsStateVersion===ye)return ct(T,Xe),lt}else Xe.uniforms=Ce.getUniforms(T),T.onBeforeCompile(Xe,b),lt=Ce.acquireProgram(Xe,He),rt.set(He,lt),Y.uniforms=Xe.uniforms;let Ge=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=me.uniform),ct(T,Xe),Y.needsLights=zt(T),Y.lightsStateVersion=ye,Y.needsLights&&(Ge.ambientLightColor.value=U.state.ambient,Ge.lightProbe.value=U.state.probe,Ge.directionalLights.value=U.state.directional,Ge.directionalLightShadows.value=U.state.directionalShadow,Ge.spotLights.value=U.state.spot,Ge.spotLightShadows.value=U.state.spotShadow,Ge.rectAreaLights.value=U.state.rectArea,Ge.ltc_1.value=U.state.rectAreaLTC1,Ge.ltc_2.value=U.state.rectAreaLTC2,Ge.pointLights.value=U.state.point,Ge.pointLightShadows.value=U.state.pointShadow,Ge.hemisphereLights.value=U.state.hemi,Ge.directionalShadowMap.value=U.state.directionalShadowMap,Ge.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ge.spotShadowMap.value=U.state.spotShadowMap,Ge.spotLightMatrix.value=U.state.spotLightMatrix,Ge.spotLightMap.value=U.state.spotLightMap,Ge.pointShadowMap.value=U.state.pointShadowMap,Ge.pointShadowMatrix.value=U.state.pointShadowMatrix),Y.currentProgram=lt,Y.uniformsList=null,lt}function nt(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ct(T,B){let Z=Ee.get(T);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function st(T,B,Z,Y,U){B.isScene!==!0&&(B=qe),C.resetTextureUnits();let Me=B.fog,ye=Y.isMeshStandardMaterial?B.environment:null,Xe=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Un,He=(Y.isMeshStandardMaterial?G:w).get(Y.envMap||ye),rt=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,lt=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!Z.morphAttributes.position,yt=!!Z.morphAttributes.normal,Nt=!!Z.morphAttributes.color,Bt=Es;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Bt=b.toneMapping);let wn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ut=wn!==void 0?wn.length:0,it=Ee.get(Y),Pi=d.state.lights;if(te===!0&&($===!0||T!==S)){let ln=T===S&&Y.id===M;me.setState(Y,T,ln)}let Ft=!1;Y.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Pi.state.version||it.outputColorSpace!==Xe||U.isBatchedMesh&&it.batching===!1||!U.isBatchedMesh&&it.batching===!0||U.isBatchedMesh&&it.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&it.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&it.instancing===!1||!U.isInstancedMesh&&it.instancing===!0||U.isSkinnedMesh&&it.skinning===!1||!U.isSkinnedMesh&&it.skinning===!0||U.isInstancedMesh&&it.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&it.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&it.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&it.instancingMorph===!1&&U.morphTexture!==null||it.envMap!==He||Y.fog===!0&&it.fog!==Me||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==me.numPlanes||it.numIntersection!==me.numIntersection)||it.vertexAlphas!==rt||it.vertexTangents!==lt||it.morphTargets!==Ge||it.morphNormals!==yt||it.morphColors!==Nt||it.toneMapping!==Bt||it.morphTargetsCount!==Ut)&&(Ft=!0):(Ft=!0,it.__version=Y.version);let zn=it.currentProgram;Ft===!0&&(zn=Je(Y,B,U));let rn=!1,En=!1,_t=!1,Gt=zn.getUniforms(),Vt=it.uniforms;if(ae.useProgram(zn.program)&&(rn=!0,En=!0,_t=!0),Y.id!==M&&(M=Y.id,En=!0),rn||S!==T){ae.buffers.depth.getReversed()?(pe.copy(T.projectionMatrix),Ym(pe),Km(pe),Gt.setValue(D,"projectionMatrix",pe)):Gt.setValue(D,"projectionMatrix",T.projectionMatrix),Gt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Zn=Gt.map.cameraPosition;Zn!==void 0&&Zn.setValue(D,We.setFromMatrixPosition(T.matrixWorld)),J.logarithmicDepthBuffer&&Gt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Gt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,En=!0,_t=!0)}if(U.isSkinnedMesh){Gt.setOptional(D,U,"bindMatrix"),Gt.setOptional(D,U,"bindMatrixInverse");let ln=U.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Gt.setValue(D,"boneTexture",ln.boneTexture,C))}U.isBatchedMesh&&(Gt.setOptional(D,U,"batchingTexture"),Gt.setValue(D,"batchingTexture",U._matricesTexture,C),Gt.setOptional(D,U,"batchingIdTexture"),Gt.setValue(D,"batchingIdTexture",U._indirectTexture,C),Gt.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&Gt.setValue(D,"batchingColorTexture",U._colorsTexture,C));let Bn=Z.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&W.update(U,Z,zn),(En||it.receiveShadow!==U.receiveShadow)&&(it.receiveShadow=U.receiveShadow,Gt.setValue(D,"receiveShadow",U.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Vt.envMap.value=He,Vt.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Vt.envMapIntensity.value=B.environmentIntensity),En&&(Gt.setValue(D,"toneMappingExposure",b.toneMappingExposure),it.needsLights&&pt(Vt,_t),Me&&Y.fog===!0&&Se.refreshFogUniforms(Vt,Me),Se.refreshMaterialUniforms(Vt,Y,q,re,d.state.transmissionRenderTarget[T.id]),Dr.upload(D,nt(it),Vt,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Dr.upload(D,nt(it),Vt,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Gt.setValue(D,"center",U.center),Gt.setValue(D,"modelViewMatrix",U.modelViewMatrix),Gt.setValue(D,"normalMatrix",U.normalMatrix),Gt.setValue(D,"modelMatrix",U.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let ln=Y.uniformsGroups;for(let Zn=0,ki=ln.length;Zn<ki;Zn++){let Za=ln[Zn];z.update(Za,zn),z.bind(Za,zn)}}return zn}function pt(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function zt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,B,Z){Ee.get(T.texture).__webglTexture=B,Ee.get(T.depthTexture).__webglTexture=Z;let Y=Ee.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=Z===void 0,Y.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let Z=Ee.get(T);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Z=0){A=T,_=B,E=Z;let Y=!0,U=null,Me=!1,ye=!1;if(T){let He=Ee.get(T);if(He.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(He.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(He.__hasExternalTextures)C.rebindTextures(T,Ee.get(T.texture).__webglTexture,Ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(He.__boundDepthTexture!==Ge){if(Ge!==null&&Ee.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let rt=T.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(ye=!0);let lt=Ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(lt[B])?U=lt[B][Z]:U=lt[B],Me=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?U=Ee.get(T).__webglMultisampledFramebuffer:Array.isArray(lt)?U=lt[Z]:U=lt,I.copy(T.viewport),V.copy(T.scissor),F=T.scissorTest}else I.copy(ke).multiplyScalar(q).floor(),V.copy(et).multiplyScalar(q).floor(),F=Ye;if(ae.bindFramebuffer(D.FRAMEBUFFER,U)&&Y&&ae.drawBuffers(T,U),ae.viewport(I),ae.scissor(V),ae.setScissorTest(F),Me){let He=Ee.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,He.__webglTexture,Z)}else if(ye){let He=Ee.get(T.texture),rt=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,Z||0,rt)}M=-1},this.readRenderTargetPixels=function(T,B,Z,Y,U,Me,ye){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Xe=Xe[ye]),Xe){ae.bindFramebuffer(D.FRAMEBUFFER,Xe);try{let He=T.texture,rt=He.format,lt=He.type;if(!J.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&Z>=0&&Z<=T.height-U&&D.readPixels(B,Z,Y,U,je.convert(rt),je.convert(lt),Me)}finally{let He=A!==null?Ee.get(A).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,B,Z,Y,U,Me,ye){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Xe=Xe[ye]),Xe){let He=T.texture,rt=He.format,lt=He.type;if(!J.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-Y&&Z>=0&&Z<=T.height-U){ae.bindFramebuffer(D.FRAMEBUFFER,Xe);let Ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.bufferData(D.PIXEL_PACK_BUFFER,Me.byteLength,D.STREAM_READ),D.readPixels(B,Z,Y,U,je.convert(rt),je.convert(lt),0);let yt=A!==null?Ee.get(A).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,yt);let Nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jm(D,Nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Me),D.deleteBuffer(Ge),D.deleteSync(Nt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,Z=0){T.isTexture!==!0&&(ya("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-Z),U=Math.floor(T.image.width*Y),Me=Math.floor(T.image.height*Y),ye=B!==null?B.x:0,Xe=B!==null?B.y:0;C.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,ye,Xe,U,Me),ae.unbindTexture()},this.copyTextureToTexture=function(T,B,Z=null,Y=null,U=0){T.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],B=arguments[2],U=arguments[3]||0,Z=null);let Me,ye,Xe,He,rt,lt,Ge,yt,Nt,Bt=T.isCompressedTexture?T.mipmaps[U]:T.image;Z!==null?(Me=Z.max.x-Z.min.x,ye=Z.max.y-Z.min.y,Xe=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,rt=Z.min.y,lt=Z.isBox3?Z.min.z:0):(Me=Bt.width,ye=Bt.height,Xe=Bt.depth||1,He=0,rt=0,lt=0),Y!==null?(Ge=Y.x,yt=Y.y,Nt=Y.z):(Ge=0,yt=0,Nt=0);let wn=je.convert(B.format),Ut=je.convert(B.type),it;B.isData3DTexture?(C.setTexture3D(B,0),it=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),it=D.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),it=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let Pi=D.getParameter(D.UNPACK_ROW_LENGTH),Ft=D.getParameter(D.UNPACK_IMAGE_HEIGHT),zn=D.getParameter(D.UNPACK_SKIP_PIXELS),rn=D.getParameter(D.UNPACK_SKIP_ROWS),En=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,rt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,lt);let _t=T.isDataArrayTexture||T.isData3DTexture,Gt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Vt=Ee.get(T),Bn=Ee.get(B),ln=Ee.get(Vt.__renderTarget),Zn=Ee.get(Bn.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let ki=0;ki<Xe;ki++)_t&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(T).__webglTexture,U,lt+ki),T.isDepthTexture?(Gt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,U,Nt+ki),D.blitFramebuffer(He,rt,Me,ye,Ge,yt,Me,ye,D.DEPTH_BUFFER_BIT,D.NEAREST)):Gt?D.copyTexSubImage3D(it,U,Ge,yt,Nt+ki,He,rt,Me,ye):D.copyTexSubImage2D(it,U,Ge,yt,Nt+ki,He,rt,Me,ye);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gt?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(it,U,Ge,yt,Nt,Me,ye,Xe,wn,Ut,Bt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(it,U,Ge,yt,Nt,Me,ye,Xe,wn,Bt.data):D.texSubImage3D(it,U,Ge,yt,Nt,Me,ye,Xe,wn,Ut,Bt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,U,Ge,yt,Me,ye,wn,Ut,Bt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,U,Ge,yt,Bt.width,Bt.height,wn,Bt.data):D.texSubImage2D(D.TEXTURE_2D,U,Ge,yt,Me,ye,wn,Ut,Bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ft),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zn),D.pixelStorei(D.UNPACK_SKIP_ROWS,rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,En),U===0&&B.generateMipmaps&&D.generateMipmap(it),ae.unbindTexture()},this.copyTextureToTexture3D=function(T,B,Z=null,Y=null,U=0){return T.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],B=arguments[3],U=arguments[4]||0),ya('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,Z,Y,U)},this.initRenderTarget=function(T){Ee.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),ae.unbindTexture()},this.resetState=function(){_=0,E=0,A=null,ae.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Xo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=th,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new P,Qs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ss=class extends Wn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,da=new P,Sr=new P,wr=new P,Er=new we,pa=new we,Yd=new gt,vo=new P,ma=new P,yo=new P,nd=new we,ll=new we,id=new we,As=class extends qt{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xr(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Qs(n,3,0,!1)),Mr.setAttribute("uv",new Qs(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new we(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Yd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-wr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;_o(vo.set(-.5,-.5,0),wr,a,Sr,i,r),_o(ma.set(.5,-.5,0),wr,a,Sr,i,r),_o(yo.set(.5,.5,0),wr,a,Sr,i,r),nd.set(0,0),ll.set(1,0),id.set(1,1);let o=e.ray.intersectTriangle(vo,ma,yo,!1,da);if(o===null&&(_o(ma.set(-.5,.5,0),wr,a,Sr,i,r),ll.set(0,1),o=e.ray.intersectTriangle(vo,yo,ma,!1,da),o===null))return;let c=e.ray.origin.distanceTo(da);c<e.near||c>e.far||t.push({distance:c,point:da.clone(),uv:Ms.getInterpolation(da,vo,ma,yo,nd,ll,id,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _o(s,e,t,n,i,r){Er.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(pa.x=r*Er.x-i*Er.y,pa.y=i*Er.x+r*Er.y):pa.copy(Er),s.copy(e),s.x+=pa.x,s.y+=pa.y,s.applyMatrix4(Yd)}var sd=new P,rd=new Wt,ad=new Wt,Gv=new P,od=new gt,Mo=new P,hl=new ti,cd=new gt,ul=new Gr,jr=class extends Ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(i),e.ray.intersectsSphere(hl)!==!1&&(cd.copy(i).invert(),ul.copy(e.ray).applyMatrix4(cd),!(this.boundingBox!==null&&ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ul)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;rd.fromBufferAttribute(i.attributes.skinIndex,e),ad.fromBufferAttribute(i.attributes.skinWeight,e),sd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ad.getComponent(r);if(a!==0){let o=rd.getComponent(r);od.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Gv.copy(sd).applyMatrix4(od),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ka=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yr=class extends Mn{constructor(e=null,t=1,n=1,i,r,a,o,c,l=kn,h=kn,u,p){super(null,a,o,c,l,h,i,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ld=new gt,Vv=new gt,jo=class s{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Vv;ld.multiplyMatrices(o,t[r]),ld.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yr(t,e,e,oi,xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ka),this.bones.push(a),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},$s=class extends Zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new gt,hd=new gt,So=[],ud=new Dn,Wv=new gt,ga=new Ie,ba=new ti,zi=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),ud.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),ba.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Tr),hd.multiplyMatrices(n,Tr),ga.matrixWorld=hd,ga.raycast(e,So);for(let a=0,o=So.length;a<o;a++){let c=So[a];c.instanceId=r,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(i*this.count),i,this.count,Kh,xi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Da=class extends Wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new P,Ko=new P,fd=new gt,xa=new Gr,wo=new ti,fl=new P,dd=new P,Kr=class extends qt{constructor(e=new Ht,t=new Da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yo.fromBufferAttribute(t,i-1),Ko.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yo.distanceTo(Ko);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;fd.copy(i).invert(),xa.copy(e.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=m,f=g-1;x<f;x+=l){let d=h.getX(x),y=h.getX(x+1),v=Eo(this,e,xa,c,d,y);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),f=h.getX(m),d=Eo(this,e,xa,c,x,f);d&&t.push(d)}}else{let m=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=m,f=g-1;x<f;x+=l){let d=Eo(this,e,xa,c,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=Eo(this,e,xa,c,g-1,m);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eo(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(Yo.fromBufferAttribute(a,i),Ko.fromBufferAttribute(a,r),t.distanceSqToSegment(Yo,Ko,fl,dd)>n)return;fl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fl);if(!(c<e.near||c>e.far))return{distance:c,point:dd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var pd=new P,md=new P,Jo=class extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)pd.fromBufferAttribute(t,i),md.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pd.distanceTo(md);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends Kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yi=class extends Wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new gt,xh=new Gr,To=new ti,Ao=new P,Bi=class extends qt{constructor(e=new Ht,t=new yi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;gd.copy(i).invert(),xh.copy(e.ray).applyMatrix4(gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=p,x=m;g<x;g++){let f=l.getX(g);Ao.fromBufferAttribute(u,f),bd(Ao,f,c,i,e,t,this)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=p,x=m;g<x;g++)Ao.fromBufferAttribute(u,g),bd(Ao,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bd(s,e,t,n,i,r,a){let o=xh.distanceSqToPoint(s);if(o<t){let c=new P;xh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rn=class extends Mn{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,m=(a-h)/p;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new we:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],a=[],o=new P,c=new gt;for(let m=0;m<=e;m++){let g=m/e;i[m]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(pn(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(pn(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},La=class extends ci{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new we){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*h-m*u+this.aX,l=p*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vh=class extends La{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,m*=h,i(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Ro=new P,dl=new iu,pl=new iu,ml=new iu,yh=class extends ci{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Ro.subVectors(i[0],i[1]).add(i[0]),l=Ro);let u=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ro.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),dl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,x,f),pl.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,x,f),ml.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),pl.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),ml.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(dl.calc(c),pl.calc(c),ml.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function qv(s,e){let t=1-s;return t*t*e}function Xv(s,e){return 2*(1-s)*s*e}function jv(s,e){return s*s*e}function Ta(s,e,t,n){return qv(s,e)+Xv(s,t)+jv(s,n)}function Yv(s,e){let t=1-s;return t*t*t*e}function Kv(s,e){let t=1-s;return 3*t*t*s*e}function Jv(s,e){return 3*(1-s)*s*s*e}function Zv(s,e){return s*s*s*e}function Aa(s,e,t,n,i){return Yv(s,e)+Kv(s,t)+Jv(s,n)+Zv(s,i)}var Qo=class extends ci{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Aa(e,i.x,r.x,a.x,o.x),Aa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_h=class extends ci{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Aa(e,i.x,r.x,a.x,o.x),Aa(e,i.y,r.y,a.y,o.y),Aa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends ci{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mh=class extends ci{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends ci{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ta(e,i.x,r.x,a.x),Ta(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends ci{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ta(e,i.x,r.x,a.x),Ta(e,i.y,r.y,a.y),Ta(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(xd(o,c.x,l.x,h.x,u.x),xd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new we().fromArray(i))}return this}},vd=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:yh,CubicBezierCurve:Qo,CubicBezierCurve3:_h,EllipseCurve:La,LineCurve:$o,LineCurve3:Mh,QuadraticBezierCurve:ec,QuadraticBezierCurve3:Sh,SplineCurve:tc}),wh=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new vd[i.type]().fromJSON(i))}return this}},Eh=class extends wh{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $o(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ec(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Qo(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new La(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Th=class s extends Ht{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=pn(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,p=new we,m=new P,g=new P,x=new P,f=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,m.x=d*1,m.y=-f,m.z=d*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:f=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,m.x=d*1,m.y=-f,m.z=d*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*h*i,b=Math.sin(v),R=Math.cos(v);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*b,u.y=e[_].y,u.z=e[_].x*R,a.push(u.x,u.y,u.z),p.x=y/t,p.y=_/(e.length-1),o.push(p.x,p.y);let E=c[3*_+0]*b,A=c[3*_+1],M=c[3*_+0]*R;l.push(E,A,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,R=b,_=b+e.length,E=b+e.length+1,A=b+1;r.push(R,_,A),r.push(E,A,_)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Rs=class s extends Th{constructor(e=1,t=1,n=4,i=8){let r=new Eh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},rs=class s extends Ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,h=new we;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let m=n+u/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ni=class s extends Ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],m=[],g=0,x=[],f=n/2,d=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(p,3)),this.setAttribute("uv",new vt(m,2));function y(){let b=new P,R=new P,_=0,E=(t-e)/n;for(let A=0;A<=r;A++){let M=[],S=A/r,I=S*(t-e)+e;for(let V=0;V<=i;V++){let F=V/i,L=F*c+o,ne=Math.sin(L),j=Math.cos(L);R.x=I*ne,R.y=-S*n+f,R.z=I*j,u.push(R.x,R.y,R.z),b.set(ne,E,j).normalize(),p.push(b.x,b.y,b.z),m.push(F,1-S),M.push(g++)}x.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){let S=x[M][A],I=x[M+1][A],V=x[M+1][A+1],F=x[M][A+1];(e>0||M!==0)&&(h.push(S,I,F),_+=3),(t>0||M!==r-1)&&(h.push(I,V,F),_+=3)}l.addGroup(d,_,0),d+=_}function v(b){let R=g,_=new we,E=new P,A=0,M=b===!0?e:t,S=b===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,f*S,0),p.push(0,S,0),m.push(.5,.5),g++;let I=g;for(let V=0;V<=i;V++){let L=V/i*c+o,ne=Math.cos(L),j=Math.sin(L);E.x=M*j,E.y=f*S,E.z=M*ne,u.push(E.x,E.y,E.z),p.push(0,S,0),_.x=ne*.5+.5,_.y=j*.5*S+.5,m.push(_.x,_.y),g++}for(let V=0;V<i;V++){let F=R+V,L=I+V;b===!0?h.push(L,L+1,F):h.push(L+1,L,F),A+=3}l.addGroup(d,A,b===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yn=class s extends ni{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=class s extends Ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new P,b=new P,R=new P;for(let _=0;_<t.length;_+=3)m(t[_+0],v),m(t[_+1],b),m(t[_+2],R),c(v,b,R,y)}function c(y,v,b,R){let _=R+1,E=[];for(let A=0;A<=_;A++){E[A]=[];let M=y.clone().lerp(b,A/_),S=v.clone().lerp(b,A/_),I=_-A;for(let V=0;V<=I;V++)V===0&&A===_?E[A][V]=M:E[A][V]=M.clone().lerp(S,V/I)}for(let A=0;A<_;A++)for(let M=0;M<2*(_-A)-1;M++){let S=Math.floor(M/2);M%2===0?(p(E[A][S+1]),p(E[A+1][S]),p(E[A][S])):(p(E[A][S+1]),p(E[A+1][S+1]),p(E[A+1][S]))}}function l(y){let v=new P;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=f(y)/2/Math.PI+.5,R=d(y)/Math.PI+.5;a.push(b,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],b=a[y+2],R=a[y+4],_=Math.max(v,b,R),E=Math.min(v,b,R);_>.9&&E<.1&&(v<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function m(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let y=new P,v=new P,b=new P,R=new P,_=new we,E=new we,A=new we;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),_.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),R.copy(y).add(v).add(b).divideScalar(3);let I=f(R);x(_,S+0,y,I),x(E,S+2,v,I),x(A,S+4,b,I)}}function x(y,v,b,R){R<0&&y.x===1&&(a[v]=y.x-1),b.x===0&&b.z===0&&(a[v]=R/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Jr=class s extends Na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Cs=class s extends Na{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},_i=class s extends Na{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Mi=class s extends Ht{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,p=(t-e)/i,m=new P,g=new we;for(let x=0;x<=i;x++){for(let f=0;f<=n;f++){let d=r+f/n*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=p}for(let x=0;x<i;x++){let f=x*(n+1);for(let d=0;d<n;d++){let y=d+f,v=y,b=y+n+1,R=y+n+2,_=y+1;o.push(v,b,_),o.push(b,R,_)}}this.setIndex(o),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ln=class s extends Ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,p=new P,m=[],g=[],x=[],f=[];for(let d=0;d<=n;d++){let y=[],v=d/n,b=0;d===0&&a===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let _=R/t;u.x=-e*Math.cos(i+_*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+_*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),f.push(_+b,1-v),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let v=h[d][y+1],b=h[d][y],R=h[d+1][y],_=h[d+1][y+1];(d!==0||a>0)&&m.push(v,b,_),(d!==n-1||c<Math.PI)&&m.push(b,R,_)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class s extends Ht{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new P,u=new P,p=new P;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let x=g/i*r,f=m/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,f=(i+1)*(m-1)+g-1,d=(i+1)*(m-1)+g,y=(i+1)*m+g;a.push(x,f,y),a.push(f,d,y)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var nc=class extends cn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Xt=class extends Wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends Xt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ua=class extends Wn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Co(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Qv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function $v(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Kd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Is=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ah=class extends Is{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rr,endingEnd:Rr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cr:r=e,o=2*t-n;break;case No:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cr:a=e,c=2*n-t;break;case No:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),x=g*g,f=x*g,d=-p*f+2*p*x-p*g,y=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*g+1,v=(-1-m)*f+(1.5+m)*x+.5*g,b=m*f-m*x;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+y*a[l+R]+v*a[c+R]+b*a[u+R];return r}},ic=class extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*h;return r}},Rh=class extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ah(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case Uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Qv(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,p=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[p+g]||x!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Br;var Ps=class extends li{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=zr;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends li{};sc.prototype.ValueTypeName="color";var as=class extends li{};as.prototype.ValueTypeName="number";var Ch=class extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},os=class extends li{InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends li{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=zr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends li{};cs.prototype.ValueTypeName="vector";var Zr=class{constructor(e="",t=-1,n=[],i=$h){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ty(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(li.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=$v(c);c=yd(c,1,h),l=yd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new as(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],p=i[u];p||(i[u]=p=[]),p.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,p,m,g,x){if(m.length!==0){let f=[],d=[];Kd(m,f,d,g),f.length!==0&&x.push(new u(p,f,d))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let p=l[u].keys;if(!(!p||p.length===0))if(p[0].morphTargets){let m={},g;for(g=0;g<p.length;g++)if(p[g].morphTargets)for(let x=0;x<p[g].morphTargets.length;x++)m[p[g].morphTargets[x]]=-1;for(let x in m){let f=[],d=[];for(let y=0;y!==p[g].morphTargets.length;++y){let v=p[g];f.push(v.time),d.push(v.morphTarget===x?1:0)}i.push(new as(".morphTargetInfluence["+x+"]",f,d))}c=m.length*a}else{let m=".bones["+t[u].name+"]";n(cs,m+".position",p,"pos",i),n(os,m+".quaternion",p,"rot",i),n(cs,m+".scale",p,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ey(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return cs;case"color":return sc;case"quaternion":return os;case"bool":case"boolean":return Ps;case"string":return ks}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ty(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ey(s.type);if(s.times===void 0){let t=[],n=[];Kd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ss={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ih=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},ny=new Ih,ls=class{constructor(e){this.manager=e!==void 0?e:ny,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},Ph=class extends Error{constructor(e,t){super(e),this.response=t}},Fa=class extends ls{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ss.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:n,onError:i});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ji[e],u=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=p?parseInt(p):0,g=m!==0,x=0,f=new ReadableStream({start(d){y();function y(){u.read().then(({done:v,value:b})=>{if(v)d.close();else{x+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let _=0,E=h.length;_<E;_++){let A=h[_];A.onProgress&&A.onProgress(R)}d.enqueue(b),y()}},v=>{d.error(v)})}}});return new Response(f)}else throw new Ph(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),p=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(p);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Ss.add(e,l);let h=Ji[e];delete Ji[e];for(let u=0,p=h.length;u<p;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=Ji[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ji[e];for(let u=0,p=h.length;u<p;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var kh=class extends ls{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ss.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ia("img");function c(){h(),Ss.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var rc=class extends ls{constructor(e){super(e)}load(e,t,n,i){let r=new Mn,a=new kh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Qr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ac=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gl=new gt,_d=new P,Md=new P,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dh=class extends Oa{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Hr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$r=class extends Qr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sd=new gt,va=new P,bl=new P,Lh=class extends Oa{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),va.setFromMatrixPosition(e.matrixWorld),n.position.copy(va),bl.copy(n.position),bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bl),n.updateMatrixWorld(),i.makeTranslation(-va.x,-va.y,-va.z),Sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd)}},Si=class extends Qr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Nh=class extends Oa{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ds=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var oc=class extends ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ss.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ss.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ss.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ss.add(e,c),r.manager.itemStart(e)}};var cc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=wd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function wd(){return performance.now()}var Uh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){bn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;bn.multiplyQuaternionsFlat(e,a,e,t,e,n),bn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},su="\\[\\]\\.:\\/",iy=new RegExp("["+su+"]","g"),ru="[^"+su+"]",sy="[^"+su.replace("\\.","")+"]",ry=/((?:WC+[\/:])*)/.source.replace("WC",ru),ay=/(WCOD+)?/.source.replace("WCOD",sy),oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),ly=new RegExp("^"+ry+ay+oy+cy+"$"),hy=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let i=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iy,"")}static parseTrackName(e){let t=ly.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);hy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Fh;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oh=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Rr,endingEnd:Rr};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=bm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case vm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case $h:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===xm;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===gm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Cr,i.endingEnd=Cr):(e?i.endingStart=this.zeroSlopeAtStart?Cr:Rr:i.endingStart=No,t?i.endingEnd=this.zeroSlopeAtEnd?Cr:Rr:i.endingEnd=No)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},uy=new Float32Array(1),ea=class extends is{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let p=i[u],m=p.name,g=h[m];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,m));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new Uh(en.create(n,m,x),p.ValueTypeName,p.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,m),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,p=(e._localRoot||this._root).uuid;delete u[p],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ic(new Float32Array(2),new Float32Array(2),1,uy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Zr.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=$h),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Oh(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Zr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function au(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Ht,l=0;for(let h=0;h<s.length;++h){let u=s[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let p=0;p<s.length;++p){let m=s[p].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=s[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Jd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let m=[];for(let x=0;x<a[h].length;++x)m.push(a[h][x][p]);let g=Jd(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Jd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Zt(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let p=0,m=h.count;p<m;p++)for(let g=0;g<t;g++){let x=h.getComponent(p,g);o.setComponent(p+u,g,x)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function ou(s,e){if(e===Fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ba||e===hc){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ba)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var dc=class extends ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ds.extractUrlBase(e);a=Ds.resolveURL(l,this.path)}else a=Ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Fa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tp){try{a[It.KHR_BINARY_GLTF]=new Cu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[It.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Uu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],p=r.extensionsRequired||[];switch(u){case It.KHR_MATERIALS_UNLIT:a[u]=new fu;break;case It.KHR_DRACO_MESH_COMPRESSION:a[u]=new Iu(r,this.dracoLoader);break;case It.KHR_TEXTURE_TRANSFORM:a[u]=new Pu;break;case It.KHR_MESH_QUANTIZATION:a[u]=new ku;break;default:p.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function fy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var It={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uu=class{constructor(e){this.parser=e,this.name=It.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Un);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new er(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Si(h),l.distance=u;break;case"spot":l=new $r(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},fu=class{constructor(){this.name=It.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let i=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Un),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,tn))}return Promise.all(i)}},du=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},pu=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(o,o)}return Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Un)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,tn)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(o[0],o[1],o[2],Un),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(o[0],o[1],o[2],Un),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,tn)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=It.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=It.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Eu=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Tu=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Au=class{constructor(e){this.name=It.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,p=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,p,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(m),h,u,p,i.mode,i.filter),m})})}else return null}},Ru=class{constructor(e){this.name=It.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==hi.TRIANGLES&&l.mode!==hi.TRIANGLE_STRIP&&l.mode!==hi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],p=l[0].count,m=[];for(let g of u){let x=new gt,f=new P,d=new bn,y=new P(1,1,1),v=new zi(g.geometry,g.material,p);for(let b=0;b<p;b++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(f,d,y));for(let b in c)if(b==="_COLOR_0"){let R=c[b];v.instanceColor=new $s(R.array,R.itemSize,R.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);qt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},tp="glTF",Ha=12,Zd={JSON:1313821514,BIN:5130562},Cu=class{constructor(e){this.name=It.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ha,r=new DataView(e,Ha),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Zd.JSON){let l=new Uint8Array(e,Ha+a,o);this.content=n.decode(l)}else if(c===Zd.BIN){let l=Ha+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=It.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Lu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Lu[h]||h.toLowerCase();if(a[h]!==void 0){let p=n.accessors[e.attributes[h]],m=na[p.componentType];l[u]=m.name,c[u]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,p){i.decodeDracoFile(h,function(m){for(let g in m.attributes){let x=m.attributes[g],f=c[g];f!==void 0&&(x.normalized=f)}u(m)},o,l,Un,p)})})}},Pu=class{constructor(){this.name=It.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ku=class{constructor(){this.name=It.KHR_MESH_QUANTIZATION}},pc=class extends Is{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,p=u*u,m=p*u,g=e*l,x=g-l,f=-2*m+3*p,d=m-p,y=1-f,v=d-p+u;for(let b=0;b!==o;b++){let R=a[x+b+o],_=a[x+b+c]*h,E=a[g+b+o],A=a[g+b]*h;r[b]=y*R+v*_+f*E+d*A}return r}},dy=new bn,Du=class extends pc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return dy.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qd={9728:kn,9729:Pn,9984:qh,9985:Ma,9986:Ar,9987:Li},$d={33071:$i,33648:Ra,10497:Js},cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},py={CUBICSPLINE:void 0,LINEAR:Br,STEP:zr},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function my(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),s.DefaultMaterial}function tr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let p=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(p)}if(i){let p=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(p)}if(r){let p=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(p)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],p=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=p),s.morphTargetsRelative=!0,s})}function by(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xy(s){let e,t=s.extensions&&s.extensions[It.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hu(t.attributes):e=s.indices+":"+hu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hu(s.targets[n]);return e}function hu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yy=new gt,Uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new rc(this.options.manager):this.textureLoader=new oc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return tr(r,o,i),us(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[It.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Ds.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=cu[i.type],o=na[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Zt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=cu[i.type],l=na[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,p=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,f;if(m&&m!==u){let d=Math.floor(p/m),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,v=t.cache.get(y);v||(x=new l(o,d*m,i.count*m/h),v=new Xr(x,m/h),t.cache.add(y,v)),f=new Qs(v,c,p%m/h,g)}else o===null?x=new l(i.count*c):x=new l(o,p,i.count*c),f=new Zt(x,c,g);if(i.sparse!==void 0){let d=cu.SCALAR,y=na[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,R=new y(a[1],v,i.sparse.count*d),_=new l(a[2],b,i.sparse.count*c);o!==null&&(f=new Zt(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let E=0,A=R.length;E<A;E++){let M=R[E];if(f.setX(M,_[E*c]),c>=2&&f.setY(M,_[E*c+1]),c>=3&&f.setZ(M,_[E*c+2]),c>=4&&f.setW(M,_[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let p=(r.samplers||{})[a.sampler]||{};return h.magFilter=Qd[p.magFilter]||Pn,h.minFilter=Qd[p.minFilter]||Li,h.wrapS=$d[p.wrapS]||Js,h.wrapT=$d[p.wrapT]||Js,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kn&&h.minFilter!==Pn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let p=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(p,m){let g=p;t.isImageBitmapLoader===!0&&(g=function(x){let f=new Mn(x);f.needsUpdate=!0,p(f)}),t.load(Ds.resolveURL(u,r.path),g,void 0,m)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),us(u,a),u.userData.mimeType=a.mimeType||vy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[It.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[It.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[It.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new yi,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Da,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[It.KHR_MATERIALS_UNLIT]){let u=i[It.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let p=u.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],Un),o.opacity=p[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,tn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=nn);let h=r.alphaMode||lu.OPAQUE;if(h===lu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===lu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==kt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kt){let u=r.emissiveFactor;o.emissive=new Pe().setRGB(u[0],u[1],u[2],Un)}return r.emissiveTexture!==void 0&&a!==kt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,tn)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),us(u,r),t.associations.set(u,{materials:e}),r.extensions&&tr(i,u,r),u})}createUniqueName(e){let t=en.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[It.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return ep(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=xy(l),u=i[h];if(u)a.push(u.promise);else{let p;l.extensions&&l.extensions[It.KHR_DRACO_MESH_COMPRESSION]?p=r(l):p=ep(new Ht,l,t),i[h]={primitive:l,promise:p},a.push(p)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?my(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let m=0,g=h.length;m<g;m++){let x=h[m],f=a[m],d,y=l[m];if(f.mode===hi.TRIANGLES||f.mode===hi.TRIANGLE_STRIP||f.mode===hi.TRIANGLE_FAN||f.mode===void 0)d=r.isSkinnedMesh===!0?new jr(x,y):new Ie(x,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),f.mode===hi.TRIANGLE_STRIP?d.geometry=ou(d.geometry,hc):f.mode===hi.TRIANGLE_FAN&&(d.geometry=ou(d.geometry,Ba));else if(f.mode===hi.LINES)d=new Jo(x,y);else if(f.mode===hi.LINE_STRIP)d=new Kr(x,y);else if(f.mode===hi.LINE_LOOP)d=new Zo(x,y);else if(f.mode===hi.POINTS)d=new Bi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(d.geometry.morphAttributes).length>0&&by(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),us(d,r),f.extensions&&tr(i,d,f),t.assignFinalMaterial(d),u.push(d)}for(let m=0,g=u.length;m<g;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&tr(i,u[0],r),u[0];let p=new wt;r.extensions&&tr(i,p,r),t.associations.set(p,{meshes:e});for(let m=0,g=u.length;m<g;m++)p.add(u[m]);return p})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mn(zd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ts(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let p=new gt;r!==null&&p.fromArray(r.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new jo(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,p=i.channels.length;u<p;u++){let m=i.channels[u],g=i.samplers[m.sampler],x=m.target,f=x.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let p=u[0],m=u[1],g=u[2],x=u[3],f=u[4],d=[];for(let y=0,v=p.length;y<v;y++){let b=p[y],R=m[y],_=g[y],E=x[y],A=f[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let M=n._createAnimationTracks(b,R,_,E,A);if(M)for(let S=0;S<M.length;S++)d.push(M[S])}return new Zr(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],p=l[2];p!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(p,yy)});for(let m=0,g=u.length;m<g;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ka:l.length>1?h=new wt:l.length===1?h=l[0]:h=new qt,h!==l[0])for(let u=0,p=l.length;u<p;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),us(h,r),r.extensions&&tr(n,h,r),r.matrix!==void 0){let u=new gt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new wt;n.name&&(r.name=i.createUniqueName(n.name)),us(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[p,m]of i.associations)(p instanceof Wn||p instanceof Mn)&&u.set(p,m);return h.traverse(p=>{let m=i.associations.get(p);m!=null&&u.set(p,m)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ls[r.path]===Ls.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(o);let l;switch(Ls[r.path]){case Ls.weights:l=as;break;case Ls.rotation:l=os;break;case Ls.position:case Ls.scale:l=cs;break;default:n.itemSize===1?l=as:l=cs;break}let h=i.interpolation!==void 0?py[i.interpolation]:Br,u=this._getArrayFromAccessor(n);for(let p=0,m=c.length;p<m;p++){let g=new l(c[p]+"."+Ls[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof os?Du:pc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _y(s,e,t){let n=e.attributes,i=new Dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=Nu(na[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let p=t.json.accessors[u.POSITION],m=p.min,g=p.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),p.normalized){let x=Nu(na[p.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new ti;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function ep(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=Lu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Rt.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),us(s,e),_y(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?gy(s,e.targets,t):s})}var np=(function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var y=new Uint8Array(d.length),v=0;v<d.length;++v){var b=d.charCodeAt(v);y[v]=b>96?b-97:b>64?b-39:b+4}for(var R=0,v=0;v<d.length;++v)y[R++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,R)}function c(d,y,v,b,R,_){var E=r.exports.sbrk,A=v+3&-4,M=E(A*b),S=E(R.length),I=new Uint8Array(r.exports.memory.buffer);I.set(R,S);var V=d(M,v,b,S,R.length);if(V==0&&_&&_(M,A,b),y.set(I.subarray(M,M+v*b)),E(M-E(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],p=0;function m(d){var y={object:new Worker(d),pending:0,requests:{}};return y.object.onmessage=function(v){var b=v.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function g(d){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+f.toString(),v=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(v),R=0;R<d;++R)u[R]=m(b);URL.revokeObjectURL(b)}function x(d,y,v,b,R){for(var _=u[0],E=1;E<u.length;++E)u[E].pending<_.pending&&(_=u[E]);return new Promise(function(A,M){var S=new Uint8Array(v),I=p++;_.pending+=d,_.requests[I]={resolve:A,reject:M},_.object.postMessage({id:I,count:d,size:y,source:S,mode:b,filter:R},[S.buffer])})}function f(d){a.then(function(){var y=d.data;try{var v=new Uint8Array(y.count*y.size);c(r.exports[y.mode],v,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,y,v,b,R){c(r.exports.meshopt_decodeVertexBuffer,d,y,v,b,r.exports[l[R]])},decodeIndexBuffer:function(d,y,v,b){c(r.exports.meshopt_decodeIndexBuffer,d,y,v,b)},decodeIndexSequence:function(d,y,v,b){c(r.exports.meshopt_decodeIndexSequence,d,y,v,b)},decodeGltfBuffer:function(d,y,v,b,R,_){c(r.exports[h[R]],d,y,v,b,r.exports[l[_]])},decodeGltfBufferAsync:function(d,y,v,b,R){return u.length>0?x(d,y,v,h[b],l[R]):a.then(function(){var _=new Uint8Array(d*y);return c(r.exports[h[b]],_,d,y,v,r.exports[l[R]]),_})}}})();function ip(s){let e=d=>s.getObjectByName(d),t=["hair_01","hair_02","hair_03"].map(e),n=["eye_l","eye_r"].map(e),i=e("spine_02"),r=[];s.traverse(d=>{let y=d.morphTargetDictionary;y&&"Blink"in y&&!d.userData.outline&&r.push([d.morphTargetInfluences,y.Blink])});let a=[],o=(d,y)=>{d&&a.push([d,y,d[y]])},c=t.map(()=>({x:0,z:0,vx:0,vz:0})),l=0,h=2,u=0,p=[0,0],m=1,g=null,x=0,f=0;return{restore(){for(let[d,y,v]of a)d[y]=v;a.length=0},apply(d,y){if(!d)return;if(l+=d,g){let b=Math.hypot(y.position.x-g.x,y.position.z-g.z)/d,R=Math.atan2(Math.sin(y.rotation.y-g.r),Math.cos(y.rotation.y-g.r))/d;x+=(Math.min(9,b)-x)*Math.min(1,d*6),f+=(Math.max(-8,Math.min(8,R))-f)*Math.min(1,d*8)}g={x:y.position.x,z:y.position.z,r:y.rotation.y};let v=Math.sin(l*1.7)*.035+Math.sin(l*3.1)*.015;if(c.forEach((b,R)=>{let _=t[R];if(!_)return;let E=R+1,A=x*.028*E+v*E+Math.sin(l*9-R)*x*.006,M=f*.024*E+v*.6;for(let S=0;S<2;S++){let I=Math.min(d,.05)/2;b.vx+=((A-b.x)*(70-R*14)-b.vx*8)*I,b.vz+=((M-b.z)*(70-R*14)-b.vz*8)*I,b.x+=b.vx*I,b.z+=b.vz*I}o(_.rotation,"x"),o(_.rotation,"z"),_.rotation.x+=b.x,_.rotation.z+=b.z}),i){o(i.scale,"x"),o(i.scale,"z");let b=1+Math.sin(l*1.9)*.006;i.scale.x*=b,i.scale.z*=b}m-=d,m<=0&&(m=.6+Math.random()*2,p=[(Math.random()-.5)*.12,(Math.random()-.5)*.07]);for(let b of n)b&&(o(b.rotation,"y"),o(b.rotation,"x"),b.rotation.y+=p[0],b.rotation.x+=p[1]);if(h-=d,h<=0&&(u=.18,h=2+Math.random()*3.5),u>0){u-=d;let b=Math.sin(Math.max(0,u)/.18*Math.PI);for(let[R,_]of r)o(R,_),R[_]=Math.max(R[_],b)}}}}function sp(s,e,t){s.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 nV = normalize(vViewPosition);
      float edge = pow(1. - clamp(dot(normal, nV), 0., 1.), 3.);
      float dark = 1. - smoothstep(.15, .55, dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .08) * .5);
      outgoingLight *= mix(vec3(1.), ${t?"vec3(1.06,.9,.92)":"vec3(.9,.86,1.08)"}, dark);
      outgoingLight += ${e?"vec3(1.,.55,.82)":"vec3(.72,.88,1.)"} * smoothstep(.35, .75, edge) * ${e?".55":".4"} * (.35 + .65 * clamp(normal.y * .6 + normal.x * .6 + .4, 0., 1.));
      ${e?`vec3 wn = inverseTransformDirection(normal, viewMatrix); float band = smoothstep(.09, .02, abs(wn.y - .42 + sin(wn.x * 38.) * .035 + sin(wn.z * 31.) * .03));
      outgoingLight += mix(diffuseColor.rgb, vec3(1.), .55) * band * .5 * clamp(dot(normal, nV), 0., 1.);`:""}
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"aiko"+e+t}var mc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},My=new Ts(-1,1,1,-1,0,1),Fu=class extends Ht{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},Sy=new Fu,Ns=class{constructor(e){this._mesh=new Ie(Sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,My)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nr=class extends si{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hi.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ns(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ga=class extends si{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},gc=class extends si{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var bc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new we);this._width=n.width,this._height=n.height,t=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nr(mc),this.copyPass.material.blending=Ni,this.clock=new cc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ga!==void 0&&(a instanceof Ga?n=!0:a instanceof gc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xc=class extends si{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var rp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ia=class s extends si{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(r,a,{type:ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Tn(r,a,{type:ii});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let m=new Tn(r,a,{type:ii});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=rp;this.highPassUniforms=Hi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new we(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=mc;this.copyUniforms=Hi.clone(h.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pe,this.oldClearAlpha=1,this.basic=new kt,this.fsQuad=new Ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new cn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ia.BlurDirectionX=new we(1,0);ia.BlurDirectionY=new we(0,1);var ap={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var vc=class extends si{constructor(){super();let e=ap;this.uniforms=Hi.clone(e.uniforms),this.material=new nc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var yc=(s,e)=>s+Math.random()*(e-s),Fn={value:0},op=s=>{let e=new Yr(new Uint8Array(s.flatMap(t=>[t,t,t,255])),s.length,1);return e.needsUpdate=!0,e.minFilter=e.magFilter=Pn,e},cp=op([110,120,185,215,245,255]),wy=op([175,180,195,240,255,255]);function Ey(s,e,t,n=3){return s.onBeforeCompile=i=>{i.uniforms.rimColor={value:new Pe(e)},i.fragmentShader=`uniform vec3 rimColor;
`+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += rimColor * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${n.toFixed(1)}) * ${t.toFixed(2)};
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"rim"+t+"_"+n,s}function Xn(s,e=!0,t=.22){let n=new Ua(Object.assign({gradientMap:cp},s));return n.flatShading=e,Ey(n,"#cfe4ff",t)}function zu(s=.0026){let e=new kt({color:"#2a1426",side:gn});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    #ifdef USE_SKINNING
      vec3 oN = normalize(normalMatrix * objectNormal);
    #else
      vec3 oN = normalize(normalMatrix * normal);
    #endif
    gl_Position.xy += normalize((projectionMatrix * vec4(oN, 0.0)).xy + 1e-5) * ${s.toFixed(5)} * min(gl_Position.w, 9.0);`)},e.customProgramCacheKey=()=>"outline"+s,e}function Bu(s){let e=new Map,t=zu(),n=[];s.traverse(i=>{i.isMesh&&n.push(i)});for(let i of n){let r=i.material,a=r.name||"";if(!e.has(r)){let o;if(/^Gold/.test(a))o=r,o.emissive=new Pe("#ffb338"),o.emissiveIntensity=.25;else{let c=/Skin|Blush|Teeth|Tongue/.test(a);o=new Ua({name:a,color:r.color.clone(),map:r.map,normalMap:r.normalMap,normalScale:r.normalScale,gradientMap:c?wy:cp,transparent:r.transparent,depthWrite:r.depthWrite,side:r.side,alphaTest:r.alphaTest,vertexColors:r.vertexColors}),o.map&&(o.map.anisotropy=8);let l=/Eyes/.test(a)?.5:c?.16:/Hair/.test(a)?.12:.1;o.emissive=new Pe(o.map?"#ffffff":r.color),o.emissiveMap=o.map,o.emissiveIntensity=l,/Blush|Eyes|Lashes|Teeth|Tongue/.test(a)||sp(o,/Hair/.test(a),/Skin/.test(a))}e.set(r,o)}if(i.material=e.get(r),/Skin|Hair|Outfit|Trim/.test(a)&&i.visible){let o=i.isSkinnedMesh?new jr(i.geometry,t):new Ie(i.geometry,t);i.isSkinnedMesh&&o.bind(i.skeleton,i.bindMatrix),i.morphTargetInfluences&&(o.morphTargetInfluences=i.morphTargetInfluences),o.position.copy(i.position),o.quaternion.copy(i.quaternion),o.scale.copy(i.scale),o.frustumCulled=!1,o.userData.outline=!0,i.parent.add(o)}}}function lp(s,e,t,n){let i={low:{value:s},high:{value:new Pe(e)},sunColor:{value:new Pe(t)},sunDir:{value:new P(-.35,.28,.9).normalize()},night:{value:n},time:Fn},r=new cn({side:gn,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 low, high, sunColor, sunDir; uniform float night, time; varying vec3 d;
    float hash(vec3 p){ return fract(sin(dot(p, vec3(12.99,78.23,37.71))) * 43758.55); }
    float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+1.), f.x), f.y); }
    float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 6; i++) { s += a * n2(p); p = p * 2.02 + 11.7; a *= .5; } return s; }
    void main(){
      vec3 n = normalize(d);
      vec3 c = mix(low, high, smoothstep(0., .55, n.y));
      float s = max(dot(n, sunDir), 0.);
      c += sunColor * (pow(s, 900.) * 6. + pow(s, 24.) * .35) * (1. - night * .65);
      vec3 cell = floor(n * 190.);
      float star = step(.9965, hash(cell)) * smoothstep(.02, .3, n.y);
      c += vec3(star * night * (1.2 + sin(time * 2. + hash(cell.zyx) * 30.)));
      if (n.y > 0.) {
        vec2 uv = n.xz / (n.y + .16) * 1.35 + vec2(time * .008, time * .003);
        float d = fbm(uv + fbm(uv * 1.7) * .7), cover = smoothstep(.5, .78, d) * smoothstep(.015, .16, n.y);
        float lit = clamp((d - fbm(uv + sunDir.xz * .12 + fbm(uv * 1.7) * .7)) * 3. + .6, 0., 1.);
        vec3 cloud = mix(mix(high, low, .55) * .85, vec3(1.08, 1.04, 1.) + sunColor * pow(s, 8.) * .8, lit);
        cloud = mix(cloud, high * 1.9 + .02, night);
        c = mix(c, cloud, cover * (.92 - night * .45));
      }
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});return new Ie(new Ln(300,32,20),r)}function Hu(s,e,t){let n=new cn({fog:!0,uniforms:Hi.merge([Oe.fog,{deep:{value:new Pe(e)},shallow:{value:new Pe(t)},glint:{value:1},shore:{value:78}}]),vertexShader:`varying vec3 w; uniform float time;
#include <fog_pars_vertex>
void main(){ vec4 wp = modelMatrix * vec4(position,1.); w = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
 }`,fragmentShader:`uniform vec3 deep, shallow; uniform float time, glint, shore; varying vec3 w;
    #include <fog_pars_fragment>
    vec2 slope(vec2 p, vec2 d, float f, float sp){ return d * cos(dot(p, d) * f + time * sp) * f; }
    void main(){
      vec2 p = w.xz; vec2 g = slope(p, vec2(1.,.3), .35, 1.2) * .25 + slope(p, vec2(-.4,1.), .6, 1.7) * .16 + slope(p, vec2(.7,-.8), 1.5, 2.6) * .07 + slope(p, vec2(-.9,-.5), 2.9, 3.4) * .035;
      vec3 n = normalize(vec3(-g.x, 1., -g.y)), v = normalize(cameraPosition - w), sunD = normalize(vec3(-.35, .28, .9));
      float fres = pow(1. - max(dot(n, v), 0.), 4.), dist = length(p);
      vec3 c = mix(shallow, deep, smoothstep(shore, shore + 45., dist));
      c = mix(c, vec3(.55, .75, 1.) * (.25 + .75 * glint), fres * .75);
      c += vec3(3.2, 2.7, 2.) * pow(max(dot(reflect(-v, n), sunD), 0.), 140.) * glint;
      float foam = smoothstep(2.6, 0., dist - shore + sin(atan(p.y, p.x) * 60. + time * 2.) * .5 + sin(time * 1.3) * .6);
      c = mix(c, vec3(1.), foam * .8);
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`});n.uniforms.time=Fn;let i=new Ie(new rs(s,96),n);return i.rotation.x=-Math.PI/2,i}var Ou;function Ty(){if(Ou)return Ou;let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),Ou=new Rn(s)}function hp({color:s,n:e,size:t,fall:n,sway:i,additive:r=!0,spread:a=26,high:o=11,bright:c=1}){let l=new Float32Array(e*3),h=new Float32Array(e);for(let g=0;g<e;g++)l.set([yc(-a,a),yc(0,o),yc(-a,a)],g*3),h[g]=yc(0,100);let u=new Ht;u.setAttribute("position",new Zt(l,3));let p=new yi({color:new Pe(s).multiplyScalar(c),size:t,map:Ty(),transparent:!0,depthWrite:!1,blending:r?ei:ws}),m=new Bi(u,p);return m.frustumCulled=!1,{points:m,material:p,step(g,x){for(let f=0;f<e;f++){let d=f*3,y=l[d],v=l[d+1]-n*g,b=l[d+2];y+=Math.sin(Fn.value*.9+h[f])*i*g,b+=Math.cos(Fn.value*.7+h[f])*i*g,v<0&&(v+=o),v>o&&(v-=o),y-x.x>a&&(y-=a*2),x.x-y>a&&(y+=a*2),b-x.z>a&&(b-=a*2),x.z-b>a&&(b+=a*2),l[d]=y,l[d+1]=v,l[d+2]=b}u.attributes.position.needsUpdate=!0}}}var up={uniforms:{tDiffuse:{value:null},sat:{value:1.2},contrast:{value:1.06},tint:{value:new Pe("#ffffff")},px:{value:new we(1,1)},sharp:{value:.22}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat, contrast; uniform vec3 tint; varying vec2 v;
  uniform vec2 px; uniform float sharp;
  void main(){ vec3 c = texture2D(tDiffuse, v).rgb;
    vec3 nb = texture2D(tDiffuse, v + vec2(px.x, 0.)).rgb + texture2D(tDiffuse, v - vec2(px.x, 0.)).rgb + texture2D(tDiffuse, v + vec2(0., px.y)).rgb + texture2D(tDiffuse, v - vec2(0., px.y)).rgb;
    c = clamp(c + clamp(c * 4. - nb, -.25, .25) * sharp, 0., 1.);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c = (c - .5) * contrast + .5;
    c *= mix(vec3(1.), tint, smoothstep(.3, 1., l));
    vec2 q = v - .5; c *= 1. - dot(q, q) * .42;
    gl_FragColor = vec4(c, 1.); }`},Ay={uniforms:{tDiffuse:{value:null},sun:{value:new we(.5,1.2)},power:{value:0}},vertexShader:up.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 sun; uniform float power; varying vec2 v;
  void main(){ vec3 c = texture2D(tDiffuse, v).rgb; vec2 p = v, step_ = (sun - v) / 36.; float w = 1.; vec3 acc = vec3(0.);
    for (int i = 0; i < 36; i++) { p += step_; vec3 s = texture2D(tDiffuse, p).rgb; acc += max(s - 1.05, 0.) * w; w *= .94; }
    gl_FragColor = vec4(c + min(acc / 12., vec3(.6)) * power, 1.); }`},ir=["ultra","high","lite"];function fp(s,e,t,n,i){let r=null,a=null,o=null,c="lite",l=360,h=480,u=new P,p=new P,m=()=>{r&&(r.passes.forEach(x=>x.dispose&&x.dispose()),r.dispose(),r=null)};function g(x){c=x,m();let f=c==="ultra"?Math.min(Math.max(window.devicePixelRatio||1,1.5),2.5):Math.min(window.devicePixelRatio||1,c==="high"?1.5:1);s.setPixelRatio(f),s.setSize(l,h,!1);let d=c!=="lite",y=c==="ultra"?4096:2048;if(n.castShadow=d,n.shadow.mapSize.x!==y&&(n.shadow.mapSize.set(y,y),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),e.traverse(R=>{R.userData.outline&&(R.visible=d)}),c==="lite")return;let v=new Tn(l*f,h*f,{type:ii,samples:c==="ultra"?4:0});r=new bc(s,v),r.setPixelRatio(f),r.setSize(l,h),r.addPass(new xc(e,t)),r.addPass(new ia(new we(l/2,h/2),i.bloom,.55,i.threshold)),a=null,i.shafts&&(a=new nr(Ay),r.addPass(a)),r.addPass(new vc);let b=new nr(up);b.uniforms.sat.value=i.sat,b.uniforms.tint.value.set(i.tint),r.addPass(b),o=b,o.uniforms.px.value.set(1/(l*f),1/(h*f))}return{set:g,get level(){return c},size(x,f){if(l=x,h=f,s.setSize(l,h,!1),r){r.setSize(l,h);let d=s.getPixelRatio();o.uniforms.px.value.set(1/(l*d),1/(h*d))}},render(){if(a){t.getWorldDirection(p),u.set(-.35,.28,.9).normalize();let x=Math.max(0,p.dot(u));u.multiplyScalar(200).add(t.position).project(t),a.uniforms.sun.value.set(u.x*.5+.5,u.y*.5+.5),a.uniforms.power.value=i.shafts*x,a.enabled=x>.05}r?r.render():s.render(e,t)},dispose:m}}var an=(s,e)=>s+Math.random()*(e-s),Ry=`
float mkH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float mkN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mkH(i), mkH(i + vec2(1, 0)), f.x), mix(mkH(i + vec2(0, 1)), mkH(i + 1.), f.x), f.y); }
float mkF(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * mkN(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`;function Wu(s,e,t,n){return s.onBeforeCompile=i=>{i.vertexShader=`varying vec3 mkW;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vec4 mkP = vec4(transformed, 1.);
 #ifdef USE_INSTANCING
 mkP = instanceMatrix * mkP;
 #endif
 mkW = (modelMatrix * mkP).xyz;`),i.fragmentShader=`varying vec3 mkW;
`+Ry+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t),n&&(i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+n))},s.customProgramCacheKey=()=>"mkw-"+e,s}var Cy={meadow:`vec2 p = mkW.xz;
    float big = mkF(p * .045), mid = mkF(p * .28 + 9.), fine = mkN(p * 9.) * .5 + mkN(p * 23.) * .5;
    diffuseColor.rgb *= mix(vec3(.72,.92,.72), vec3(1.16,1.08,.82), smoothstep(.3,.7,big));
    float path = smoothstep(.075, .0, abs(mkF(p * .035 + 3.) - .5));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42,.3,.16) * (.85 + fine * .35), path * .8);
    diffuseColor.rgb *= .86 + mid * .2 + (fine - .5) * .22;`,stone:`vec2 p = mkW.xz * .55; p.x += step(1., mod(p.y, 2.)) * .5;
    vec2 c = floor(p), f = fract(p); float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)) + (mkN(p * 7.) - .5) * .06;
    diffuseColor.rgb *= (.75 + mkH(c) * .45) * (.8 + mkF(p * 4.) * .42);
    diffuseColor.rgb *= mix(.35, 1., smoothstep(.015, .07, e)); diffuseColor.rgb *= 1. + smoothstep(.12, .03, e) * step(.03, e) * .35;
    diffuseColor.rgb *= 1. - smoothstep(.035, 0., abs(mkF(p * 1.7) - .5)) * .45;`,paving:`vec2 p = mkW.xz * .8; vec2 c = floor(p), f = fract(p); float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y));
    diffuseColor.rgb *= (.9 + mkH(c) * .16) * (.9 + mkF(p * 6.) * .2); diffuseColor.rgb *= mix(.68, 1., smoothstep(.01, .045, e));`,arena:`vec2 p = mkW.xz; float r = length(p);
    vec2 h = p * .7; vec2 q = vec2(h.x * 1.1547, h.y + h.x * .57735); vec2 f = abs(fract(q) - .5);
    float line = smoothstep(.46, .5, max(f.x, f.y));
    diffuseColor.rgb *= .78 + mkF(p * .8) * .4; diffuseColor.rgb += vec3(.12,.5,.75) * line * (.25 + .3 * pow(.5 + .5 * sin(r * .55 - mkT * 2.4), 6.));`,night:"diffuseColor.rgb *= .75 + mkF(mkW.xz * .5) * .5;"};function Mc(s,e){let n=e==="arena"||e==="night"?new Xt({color:s,roughness:e==="arena"?.32:.55,metalness:e==="arena"?.55:.2}):Xn({color:s},!1,.03);if(Wu(n,e,Cy[e],e==="night"?"roughnessFactor = mix(.16, .85, smoothstep(.34, .58, mkF(mkW.xz * .11)));":null),e==="arena"){let i=n.onBeforeCompile;n.onBeforeCompile=r=>{i(r),r.uniforms.mkT=Fn,r.fragmentShader=`uniform float mkT;
`+r.fragmentShader}}return n}function Iy(){let s=[],e=[],t=[];for(let a=0;a<=4;a++){let o=a/4,c=.065*(1-o*o)+.004,l=o*.5,h=o*o*.2;s.push(-c,l,h,c,l,h);let u=.5+o*.85;if(e.push(u*.85,u,u*.7,u*.85,u,u*.7),a<4){let p=a*2;t.push(p,p+1,p+2,p+1,p+3,p+2)}}let i=new Ht;i.setAttribute("position",new vt(s,3)),i.setAttribute("color",new vt(e,3)),i.setIndex(t),i.computeVertexNormals();let r=i.attributes.normal;for(let a=0;a<r.count;a++)r.setXYZ(a,0,1,0);return i}var qu={value:new P(999,0,999)};function dp(s,e,t=3){let n=Xn({color:"#8fd45a",vertexColors:!0,side:nn},!1,.04);n.onBeforeCompile=l=>{l.uniforms.time=Fn,l.uniforms.heroPos=qu,l.vertexShader=`uniform float time; uniform vec3 heroPos;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz; float h = position.y / .5, k = h * h;
      float gust = sin(time * 1.6 + root.x * .22 + root.z * .17) * .5 + sin(time * 3.3 + root.x * .9 + root.z * .7) * .18;
      transformed.x += gust * k * .28; transformed.z += cos(time * 1.2 + root.z * .3) * k * .1;
      vec2 away = root.xz - heroPos.xz; float d = length(away);
      float push = smoothstep(1.3, 0., d) * step(heroPos.y, .8);
      vec2 dir = away / max(d, .05);
      mat2 inv = mat2(instanceMatrix[0].x, instanceMatrix[2].x, instanceMatrix[0].z, instanceMatrix[2].z);
      vec2 loc = inv * dir; transformed.xz += normalize(loc + 1e-4) * push * k * .5; transformed.y -= push * k * .28;`)},n.customProgramCacheKey=()=>"mkgrass";let i=5,r=new zi(Iy(),n,e*i),a=new qt,o=new Pe,c=0;for(let l=0;l<e;l++){let h=an(0,6.283),u=Math.sqrt(an(t*t,s*s)),p=Math.cos(h)*u,m=Math.sin(h)*u,g=Math.sin(p*.13)*Math.cos(m*.11);for(let x=0;x<i;x++)a.position.set(p+an(-.22,.22),0,m+an(-.22,.22)),a.rotation.set(an(-.18,.18),an(0,6.28),an(-.18,.18)),a.scale.set(1,an(.45,1)+g*.3,1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),o.setHSL(.25+g*.05+an(-.015,.015),.1,.5+an(-.05,.08)),o.offsetHSL(0,0,.42),r.setColorAt(c++,o)}return r.receiveShadow=!0,r.frustumCulled=!1,r.userData.grass=!0,r}function Py(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d");for(let n=0;n<90;n++){let i=an(0,6.28),r=Math.sqrt(Math.random())*98,a=128+Math.cos(i)*r,o=128+Math.sin(i)*r,c=an(17,30),l=62+Math.round((128-o)*.22+an(-8,12));e.save(),e.translate(a,o),e.rotate(i+an(-.6,.6)),e.fillStyle=`hsl(0,0%,${Math.min(100,l+12)}%)`,e.beginPath(),e.moveTo(-c,0),e.quadraticCurveTo(0,-c*.62,c,0),e.quadraticCurveTo(0,c*.62,-c,0),e.fill(),e.strokeStyle="rgba(0,0,0,.14)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-c,0),e.lineTo(c*.8,0),e.stroke(),e.restore()}let t=new Rn(s);return t.colorSpace=tn,t.anisotropy=8,t}var _c;function ky(){if(_c)return _c;let s=Py(),e=a=>{let o=Xn({color:a,map:s,alphaTest:.45,side:nn,vertexColors:!0},!1,.3),c=o.onBeforeCompile;return o.onBeforeCompile=l=>{c(l),l.uniforms.time=Fn,l.vertexShader=`uniform float time;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float ph = modelMatrix[3].x + modelMatrix[3].z;
        transformed.x += sin(time * 1.4 + ph + position.y * 1.7) * .07 * position.y * .4 + sin(time * 4.1 + position.z * 5.) * .025;
        transformed.y += sin(time * 3.2 + position.x * 4.) * .02;`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize(vNormal);`)},o.customProgramCacheKey=()=>"mkleaf",o},t=()=>{let a=[],o=[[0,3.7,0,1.5],[1.05,3.05,.3,1],[-.95,3.15,-.35,1.05],[.1,3.05,-1,.9],[-.15,2.95,1.05,.9],[.15,4.75,.1,.95]],c=new P,l=new qt;for(let[h,u,p,m]of o)for(let g=0;g<Math.round(30*m);g++){let x=new Oi(.95,.95);c.randomDirection(),l.position.set(h+c.x*m*.82,u+c.y*m*.7,p+c.z*m*.82),l.rotation.set(an(-1,1),an(0,6.28),an(-1,1)),l.updateMatrix(),x.applyMatrix4(l.matrix);let f=x.attributes.position,d=x.attributes.normal,y=[],v=new P;for(let b=0;b<f.count;b++){v.set(f.getX(b)-h*.5,f.getY(b)-3.1,f.getZ(b)-p*.5).normalize(),d.setXYZ(b,v.x,v.y,v.z);let R=Math.min(1.15,Math.max(.5,.55+(f.getY(b)-2.2)*.24));y.push(R,R,R)}x.setAttribute("color",new vt(y,3)),a.push(x)}return au(a)},n=(a,o,c,l,h,u,p,m)=>{let g=new ni(o,a,c,9,4);return g.translate(0,c/2,0),g.rotateX(p),g.rotateZ(m),g.translate(l,h,u),g},i=au([n(.34,.17,3.2,0,0,0,0,0),n(.13,.05,1.5,0,1.8,0,.1,-.8),n(.12,.05,1.4,0,2.2,0,-.6,.7),n(.55,.2,.5,0,-.08,0,0,0)]),r=Wu(Xn({color:"#8a5f43"},!1,.12),"bark","diffuseColor.rgb *= .72 + mkF(vec2((mkW.x + mkW.z) * 11., mkW.y * 2.2)) * .6;");return _c={canopies:[t(),t(),t()],trunk:i,bark:r,green:["#5fae45","#3f9457","#7fbb42"].map(e),pink:["#ff9ec4","#ffb8d2"].map(e)},_c}function pp(s){let e=ky(),t=new wt,n=a=>a[Math.floor(Math.random()*a.length)],i=new Ie(e.trunk,e.bark),r=new Ie(n(e.canopies),n(s?e.pink:e.green));return i.castShadow=i.receiveShadow=r.castShadow=r.receiveShadow=!0,t.add(i,r),t}var Gu;function Va(s="#8f93a0",e=!0){Gu||(Gu=[0,1,2,3].map(()=>{let i=new Cs(.55,12),r=i.attributes.position,a=new P,o=[an(0,9),an(0,9),an(0,9)];for(let c=0;c<r.count;c++){a.fromBufferAttribute(r,c);let l=a.clone().normalize(),h=Math.sin(l.x*2.6+o[0])*Math.sin(l.y*3.1+o[1])*Math.sin(l.z*2.2+o[2])*.28+Math.sin(l.x*7+o[1])*Math.sin(l.z*8+o[0])*.05;a.multiplyScalar(1+h),a.y=Math.max(a.y,-.3),r.setXYZ(c,a.x,a.y,a.z)}return i.computeVertexNormals(),i}));let t=Wu(Xn({color:s},!0,.14),"rock"+(e?1:0),"diffuseColor.rgb *= .7 + mkF(mkW.xz * 2.6 + mkW.y * 3.) * .6;"+(e?" diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12,.3,.05), smoothstep(.55, .85, mkF(mkW.xz * 1.3) + mkW.y * .25) * .75);":"")),n=new Ie(Gu[Math.floor(Math.random()*4)],t);return n.castShadow=n.receiveShadow=!0,n}function mp(s){for(let[e,t,n,i]of[[150,26,"#4f6f8f",.72],[195,52,"#7d98bd",.55]]){let r=new ni(e,e,1,360,8,!0),a=r.attributes.position,o=[],c=new Pe(n),l=new Pe("#eef4ff"),h=new Pe,u=an(0,9);for(let p=0;p<a.count;p++){let m=Math.atan2(a.getZ(p),a.getX(p)),g=a.getY(p)+.5,x=.35+Math.abs(Math.sin(m*5+u))*.3+Math.abs(Math.sin(m*11+u*2))*.22+Math.abs(Math.sin(m*29+u))*.1+Math.abs(Math.sin(m*61))*.04,f=g*x*t-4,d=1+g*.09;a.setXYZ(p,a.getX(p)*d,f,a.getZ(p)*d),h.copy(c).offsetHSL(0,0,(g-.5)*.12+Math.sin(m*47+g*9)*.025),f>t*i&&h.lerp(l,Math.min(1,(f-t*i)/6)),o.push(h.r,h.g,h.b)}r.setAttribute("color",new vt(o,3)),s.add(new Ie(r,new kt({vertexColors:!0,side:nn,fog:!1,transparent:!1})))}}var Vu;function Xu(s){if(!Vu){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),i=n.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(0,0,0,.55)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,64,64),Vu=new Rn(t)}let e=new Ie(new Oi(s,s),new kt({map:Vu,transparent:!0,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.04,e}function gp(){let e=new Float32Array(108),t=new Float32Array(108),n=[],i=[];for(let h=0;h<17;h++){let u=h*2;n.push(u,u+1,u+2,u+1,u+3,u+2)}let r=new Ht;r.setAttribute("position",new Zt(e,3)),r.setAttribute("color",new Zt(t,3)),r.setIndex(n);let a=new Ie(r,new kt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ei,side:nn}));a.frustumCulled=!1;let o=new P,c=new P,l=new Pe;return{mesh:a,step(h,u,p,m){for(let g of i)g.life-=h*5.5;for(p&&(u.updateWorldMatrix(!0,!1),o.set(0,0,.25).applyMatrix4(u.matrixWorld),c.set(0,0,1.55).applyMatrix4(u.matrixWorld),i.unshift({a:o.clone(),b:c.clone(),life:1}));i.length&&(i.length>18||i[i.length-1].life<=0);)i.pop();a.visible=i.length>1,l.set(m);for(let g=0;g<18;g++){let x=i[Math.min(g,i.length-1)];if(!x)break;x.a.toArray(e,g*6),x.b.toArray(e,g*6+3);let f=Math.max(0,x.life)*2.2;t.set([l.r*f*.25,l.g*f*.25,l.b*f*.25,l.r*f,l.g*f,l.b*f],g*6)}r.attributes.position.needsUpdate=r.attributes.color.needsUpdate=!0}}}function bp(s){let e=[],t=new Map,n=(i,r)=>{let a=i+r;if(t.has(a))return t.get(a);let o=document.createElement("canvas");o.width=256,o.height=96;let c=o.getContext("2d");c.font="900 64px system-ui",c.textAlign="center",c.textBaseline="middle",c.lineWidth=10,c.strokeStyle="rgba(20,8,24,.85)",c.strokeText(i,128,48),c.fillStyle=r,c.fillText(i,128,48);let l=new Rn(o);if(l.colorSpace=tn,t.size>80){for(let h of t.values())h.dispose();t.clear()}return t.set(a,l),l};return{add(i,r,a,o,c){let l=new As(new ss({map:n(String(Math.round(o)),c),transparent:!0,depthTest:!1}));l.position.set(i+an(-.4,.4),r,a+an(-.4,.4)),s.add(l),e.push({s:l,t:0})},step(i){for(let r=e.length-1;r>=0;r--){let a=e[r];a.t+=i;let o=1+Math.max(0,.2-a.t)*3;a.s.scale.set(2*o,.75*o,1),a.s.position.y+=i*1.5,a.s.material.opacity=Math.min(1,(.85-a.t)*4),a.t>.85&&(s.remove(a.s),a.s.material.dispose(),e.splice(r,1))}}}}var xp="Elder Mira",wi="Aiko",ui="Radio",Ei="Narrator",Dy={quest:{title:"The Silent Island",open:[[Ei,"One night every signal on Marketerr Island went quiet."],[xp,"The Static did this. It feeds on anything that tries to be heard."],[wi,"Then we make some noise. Where do I start?"],[xp,"The slimes are what it leaves behind. Come and talk to me."]],chapters:[]},dungeon:{title:"Beneath the Tower",open:[[Ei,"Under the old tower, the Static is rebuilding itself floor by floor."],[wi,"It hid down here? Cosy. Let us ruin it."],[ui,"Aiko, every fifth floor holds a Heart. Break them."]],chapters:[["The Upper Halls","Reach floor 3",s=>s.floor>=3,[[ui,"Signal is fading. You are deeper than any of us have been."]]],["The First Heart","Break the boss on floor 5",s=>s.floor>=6,[[wi,"One Heart down. It screamed in dial-up."],[ui,"There is another one below."]]],["Into the Deep","Clear floor 10",s=>s.floor>=11,[[Ei,"The second Heart shattered and the tower above lit up for the first time in years."]]]],end:"The Hearts are broken. Go as deep as you dare."},survival:{title:"The Long Night",open:[[Ei,"Your boat broke on an island the maps forgot."],[wi,"No signal. No bed. Plenty of trees."],[ui,"...if anyone hears this... light the old beacon... survive three nights..."],[wi,"Three nights. Better start chopping."]],chapters:[["Gather","Collect 15 wood",s=>s.woodTotal>=15,[[wi,"Enough to build something. The sun will not wait."]]],["First Dawn","Survive the first night",s=>s.nights>=1,[[ui,"You are still there? Good. They hate the firelight."]]],["Rescue Flare","Survive three nights",s=>s.nights>=3,[[Ei,"The beacon caught. Far across the water, a ship turned toward you."]]]],end:"Rescue is coming. Keep surviving for score."},drive:{title:"The Last Courier",open:[[Ei,"The city network is down. Messages now travel by car."],[ui,"Courier, the hospital, the school and the radio tower are waiting on you."],[wi,"Then nobody waits long. Light up the drop."]],chapters:[["Urgent Parcel","Make 1 delivery",s=>s.drops>=1,[[ui,"Hospital says thank you. The next one is bigger."]]],["Night Shift","Make 5 deliveries",s=>s.drops>=5,[[ui,"Whole districts are coming back online behind you."]]],["City Reconnected","Make 10 deliveries",s=>s.drops>=10,[[Ei,"Window by window the city woke up, following a pink car through the rain."]]]],end:"The city is online. Drive on for the record."},arena:{title:"The Proving Ring",open:[[Ei,"The Static built copies of every fighter it ever saw."],[ui,"Welcome to the Ring! Tonight: one challenger, endless rivals!"],[wi,"Endless? Fine. I have all evening."]],chapters:[["Qualifier","Win 2 rounds",s=>s.round>=3,[[ui,"The crowd has a new favourite!"]]],["Elements","Win 4 rounds",s=>s.round>=5,[[wi,"Fire and ice together. They never learn."]]],["Champion","Win 7 rounds",s=>s.round>=8,[[Ei,"The copies stopped, bowed, and faded. The Ring had a champion."]]]],end:"Champion of the Ring."},city:{title:"Lights Back On",open:[[Ei,"marketerr City runs on stars: small signals that carry good work."],[wi,"The storm scattered twenty of them. I will bring them home."],[ui,"Each building does a different job. Drop by and have a look."]],chapters:[["Street Lamps","Collect 5 stars",s=>s.stars>=5,[[ui,"The avenue lamps are back."]]],["Half the Sky","Collect 12 stars",s=>s.stars>=12,[[wi,"The fountain is running. Listen to that."]]],["Festival","Collect all 20 stars",s=>s.stars>=20,[[Ei,"The whole town came out. Nothing was silent any more."]]]],end:"The city is shining."}},Yn=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!=null&&(n.textContent=t),n};function vp(s,e,t,n){let i=Dy[s],r=Yn("div","w3-bar-a"),a=Yn("div","w3-bar-b"),o=Yn("div","w3-talk"),c=Yn("b"),l=Yn("p"),h=Yn("button","w3-next","Next \u25B8"),u=Yn("button","w3-skip","Skip story"),p=Yn("div","w3-track"),m=Yn("div","w3-card");h.type=u.type="button",o.append(c,l,h),e.append(r,a,o,u,p,m);let g=Yn("div","w3-picks");o.insertBefore(g,h);let x=!0,f=i.open.slice(),d=0,y=[],v=[],b=0,R=0,_=-1,E=0,A=!1,M=null,S=!1;function I(q){x=q,e.classList.toggle("w3-cine",q)}function V(){g.replaceChildren(),S=!1;let q=f.shift();if(!q){o.style.display="none";let de=M;M=null,x&&(I(!1),de||ne("Story",i.title)),de&&de();return}c.textContent=q[0],o.dataset.who=q[0],y=q[1].split(" "),d=0,b=0,h.style.display="",o.style.display="",v=y.map(de=>Yn("span","",de+" ")),l.replaceChildren(...v)}function F(q,de={}){f=q.slice(),M=de.done||null,de.scene&&I(!0),V()}function L(q,de,ue){f=[],M=null,I(!0),S=!0,c.textContent="Your choice",o.dataset.who="choice",l.textContent=q,v=[],h.style.display="none",o.style.display="",g.replaceChildren(...de.map((ke,et)=>{let Ye=Yn("button","w3-pick",ke);return Ye.type="button",Ye.onclick=()=>{S=!1,g.replaceChildren(),o.style.display="none",I(!1),ue(et)},Ye}))}function ne(q,de){m.replaceChildren(Yn("small","",q),Yn("strong","",de)),m.classList.remove("on"),m.offsetWidth,m.classList.add("on"),R=3.2}function j(q){for(let de=0;de<v.length;de++)de<q&&v[de].classList.add("on")}function re(){S||(d<v.length?(d=v.length,j(d)):V())}return h.onclick=re,u.onclick=()=>{S||(f=[],V())},e.classList.add("w3-cine"),V(),{cine:()=>x,time:()=>E,advance:re,play:F,choose:L,banner:ne,objective:q=>{p.textContent!==q&&(p.textContent=q)},busy:()=>o.style.display!=="none",step(q){if(E+=q,o.style.display!=="none"&&!S&&(d<v.length?(d=Math.min(v.length,d+q*10),j(d)):(b+=q,b>(x?4.5:3.8)&&V())),R>0&&(R-=q,R<=0&&m.classList.remove("on")),x||A||!t)return;let de=t(),ue=0;for(;ue<i.chapters.length&&i.chapters[ue][2](de);)ue++;_===-1?(_=ue,ue<i.chapters.length&&ne("Chapter "+(ue+1),i.chapters[ue][0])):ue>_&&(f=i.chapters[ue-1][3].slice(),V(),_=ue,ue<i.chapters.length?ne("Chapter "+(ue+1),i.chapters[ue][0]):ne("The End",i.end),n&&n(ue)),ue>=i.chapters.length?(A=!0,p.textContent="\u2605 "+i.end):p.textContent="Chapter "+(ue+1)+" \xB7 "+i.chapters[ue][1]}}}var Ti=(s,e,t)=>new P(s,e,t),ju=Ti(0,1,0),Yu={rin:1.72,kael:1.86,vex:1.76,taro:1.84,nila:1.7,bram:1.95,sora:1.75,ashen:1.73,lumi:1.71,orin:1.9,zia:1.68,marisol:1.78,kazan:1.96,rhea:1.73,dorian:1.85,mei:1.66,suri:1.69};function sr(s,e,t,n){!Yu[e]||!t||s.asked||(s.asked=!0,t("/models/cast/"+e+".glb",(i,r)=>{let a=new Dn().setFromObject(i),o=a.max.y-a.min.y;o>.01&&(i.scale.multiplyScalar(Yu[e]/o),i.position.y=-a.min.y*Yu[e]/o),n&&i.traverse(u=>{u.isMesh&&u.material&&/npc|top|coat|trim|cloth|fabric/i.test(u.material.name)&&(u.material=u.material.clone(),u.material.color.set(n))}),s.body.visible=!1,s.g.scale.setScalar(1),s.g.add(i);let c=new ea(i),l={};for(let u of r)l[u.name]=c.clipAction(u);let h=l.Idle;h&&h.play(),s.m={model:i,step(u,p){let m=l[p]||l.Idle;m&&m!==h&&(m.reset().fadeIn(.2).play(),h&&h.fadeOut(.2),h=m),c.update(u)}}}))}function Sc(s,e,t,n){let i=Ti(0,0,0),r=Ti(0,0,0),a=new bn,o=new bn,c=new bn,l=Ti(0,0,0);s.updateWorldMatrix(!0,!0),s.getWorldPosition(l);let h=new bn;s.getWorldQuaternion(h);let u=Ti(0,0,1).applyQuaternion(h).setY(0).normalize(),p=Ti(u.z,0,-u.x),m=(g,x,f)=>{let d=s.getObjectByName(g),y=s.getObjectByName(x);!d||!y||(d.updateWorldMatrix(!0,!0),d.getWorldPosition(i),y.getWorldPosition(r),r.sub(i).normalize(),a.setFromUnitVectors(r,f.clone().normalize()),d.parent.getWorldQuaternion(o),d.getWorldQuaternion(c),c.premultiply(a),c.premultiply(o.invert()),d.quaternion.slerp(c,e))};for(let g of["l","r"]){let x=s.getObjectByName("upperarm_"+g);if(!x)return;x.getWorldPosition(i);let f=Math.sign(i.sub(l).dot(p))||1;m("upperarm_"+g,"lowerarm_"+g,u.clone().multiplyScalar(t?.55:.9).addScaledVector(p,f*.45).addScaledVector(ju,t?-.7:-.12)),m("lowerarm_"+g,"hand_"+g,u.clone().multiplyScalar(.6).addScaledVector(p,-f*.85).addScaledVector(ju,t?-.1:.05))}m("neck_01","head",ju.clone().addScaledVector(u,t?.34:.16).addScaledVector(p,t?.12:.3)),n&&s.traverse(g=>{let x=g.morphTargetDictionary;x&&(x.Blink!=null&&(g.morphTargetInfluences[x.Blink]=1),t&&x.Kiss!=null&&(g.morphTargetInfluences[x.Kiss]=1))})}function rr(s){let e=new wt,t={},n=g=>t[g]||(t[g]=Xn({color:g})),i=(g,x,f,d,y,v=e)=>{let b=new Ie(g,n(x));return b.position.set(f,d,y),b.castShadow=b.receiveShadow=!0,v.add(b),b},r=(g,x)=>new Rs(g,x,6,12),a=g=>new Ln(g,28,20),o=new wt;e.add(o);let c=[-1,1].map(g=>{let x=new wt;return x.position.set(g*.11,.9,0),o.add(x),i(r(.085,.62),s.legs,0,-.4,0,x),i(r(.09,.1),s.boots,0,-.83,.04,x).rotation.x=Math.PI/2,x});i(r(.19,.36),s.top,0,1.2,0,o).scale.set(s.wide||1,1,.72),i(new qn(.17,.035,8,24),s.trim,0,.98,0,o).rotation.x=Math.PI/2,s.skirt&&(i(new yn(.33,.5,24,1,!0),s.top,0,.86,0,o).material.side=nn),s.cape&&(i(new An(.42,.85,.04),s.cape,0,1,-.19,o).rotation.x=.14),i(r(.06,.06),s.skin,0,1.51,0,o);let h=new wt;h.position.set(0,1.68,0),o.add(h),i(a(.165),s.skin,0,0,0,h).scale.set(.94,1.04,.94);let u=[-1,1].map(g=>{let x=i(a(.025),s.eye||"#2a2440",g*.058,.005,.15,h);return x.scale.set(1,1.45,.6),i(a(.008),"#ffffff",.008,.012,.022,x),x});i(new qn(.028,.006,6,12,Math.PI),"#a94f5c",0,-.058,.152,h).rotation.z=Math.PI;let p=[-1,1].map(g=>{let x=i(a(.022),"#ff8fa3",g*.095,-.035,.13,h);return x.scale.set(1.3,.7,.4),x.visible=!1,x});i(new Ln(.182,28,20,0,Math.PI*2,0,Math.PI*.46),s.hair,0,.012,-.008,h).rotation.x=-.34;for(let g=-2;g<=2;g++)i(new yn(.045,.12,8),s.hair,g*.055,.105,.135-Math.abs(g)*.014,h).rotation.z=Math.PI+g*.2;s.long?i(r(.12,.42),s.hair,0,-.22,-.11,h).scale.set(1.25,1,.55):i(a(.15),s.hair,0,-.04,-.07,h).scale.set(1.08,.9,.8),s.pony&&(i(r(.055,.3),s.hair,0,-.12,-.22,h).rotation.x=.5);let m=[-1,1].map(g=>{let x=new wt;x.position.set(g*.245*(s.wide||1),1.4,0),o.add(x),i(r(.058,.22),s.top,0,-.15,0,x);let f=new wt;return f.position.y=-.3,x.add(f),i(r(.048,.22),s.skin,0,-.14,0,f),i(a(.055),s.skin,0,-.31,0,f),{sh:x,el:f,s:g}});return e.scale.setScalar(s.size||1),{g:e,body:o,head:h,arms:m,legs:c,eyes:u,cheek:p,name:s.name,pose:"idle"}}var Us={mira:{name:"Elder Mira",skin:"#e8bb9a",hair:"#d9d4e8",top:"#4a69bd",trim:"#ffd166",legs:"#32406e",boots:"#2b2440",skirt:!0,long:!0,cape:"#2f4a8c",size:.97},rin:{name:"Rin",skin:"#f1c7a5",hair:"#e2763a",top:"#2f9e8f",trim:"#ffd166",legs:"#33475b",boots:"#5b3a22",pony:!0,size:.98,eye:"#1f6f5c"},kael:{name:"Kael",skin:"#dca47e",hair:"#1d2338",top:"#2c3a63",trim:"#c9d4ff",legs:"#20263c",boots:"#3b2a1f",cape:"#8c2f45",wide:1.18,size:1.07,eye:"#27518f"},vex:{name:"Vex",skin:"#e9c1b0",hair:"#f4f0ff",top:"#2a1638",trim:"#ff3d9a",legs:"#160d22",boots:"#0d0814",cape:"#4b1d63",long:!0,size:1.02,eye:"#c0105f"}};function yp(s){let{scene:e,hero:t,foes:n,save:i,P:r,story:a}=s;i.love=i.love||0;let o={},c=[],l=0,h=0,u=null,p=0,m=!1,g=!1,x=null,f=0,d=!1,y=0;function v(H,J,ae,_e=0){return o[H]||(o[H]=rr(Us[H]),e.add(o[H].g),sr(o[H],H,s.load3d)),o[H].g.position.set(J,0,ae),o[H].g.rotation.y=_e,o[H].home=[J,ae,_e],o[H].g.visible=!0,o[H]}let b=H=>{o[H]&&(o[H].g.visible=!1)},R=H=>o[H]&&o[H].g.visible?o[H].g.position:null,_=H=>Math.hypot(t.position.x-H.x,t.position.z-H.z),E=(H,J=2.6)=>{let ae=R(H);return ae&&_(ae)<J};function A(H,J,ae="#ffffff",_e=1,Ee=1.6){let C=document.createElement("canvas");C.width=512,C.height=128;let w=C.getContext("2d");w.font="800 72px system-ui",w.textAlign="center",w.textBaseline="middle",w.lineWidth=12,w.strokeStyle="rgba(20,10,30,.75)",w.strokeText(H,256,68,500),w.fillStyle=ae,w.fillText(H,256,68,500);let G=new Rn(C);G.colorSpace=tn;let ee=new As(new ss({map:G,transparent:!0,depthWrite:!1,depthTest:!1}));ee.position.copy(J),e.add(ee),c.push({s:ee,t:0,life:Ee,size:_e,sway:Math.random()*6})}let M=(H,J,ae)=>{let _e=H==="aiko"?t.position:R(H);_e&&A(J,Ti(_e.x,_e.y+2.25,_e.z),ae,.9)},I=[[30,24],[-42,8],[12,-52],[48,-14],[-18,40]].map(([H,J],ae)=>{let _e=s.chest(H,J);return _e.id=ae,i.chests.includes(ae)&&(_e.g.visible=!1),_e}),V=[[28,-22],[41,-19],[25,-35]].map(([H,J])=>{let ae=new Ie(new Cs(.4,0),new Xt({color:"#bfe8ff",emissive:"#7fc8ff",emissiveIntensity:2}));return ae.position.set(H,.9,J),ae.visible=!1,e.add(ae),ae}),F=new Ie(new _i(.42,0),new kt({color:"#ffd166",depthTest:!1,transparent:!0,opacity:.92}));F.renderOrder=9,F.scale.y=1.5,e.add(F);let L=new wt;{let H=(J,ae,_e,Ee,C)=>{let w=new Ie(J,Xn({color:ae}));return w.position.set(_e,Ee,C),w.castShadow=!0,L.add(w),w};H(new Rs(.16,.3,6,12),"#ff9a4d",0,.32,0).rotation.x=Math.PI/2,H(new Ln(.17,20,14),"#ff9a4d",0,.5,.3),H(new yn(.06,.16,8),"#ff9a4d",-.09,.7,.28),H(new yn(.06,.16,8),"#ff9a4d",.09,.7,.28),H(new Ln(.02,8,8),"#231a18",-.06,.53,.45),H(new Ln(.02,8,8),"#231a18",.06,.53,.45),L.tail=H(new Rs(.09,.32,6,10),"#fff3e2",0,.46,-.42),L.tail.rotation.x=-.9}L.position.set(1,0,2),e.add(L);let ne=new P,j=(()=>{let H=document.createElement("canvas");H.width=H.height=32;let J=H.getContext("2d"),ae=J.createRadialGradient(16,16,0,16,16,16);return ae.addColorStop(0,"#fff"),ae.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=ae,J.fillRect(0,0,32,32),new Rn(H)})(),re=new Si("#ffb3a0",0,6);e.add(re);let q=(()=>{let J=new Float32Array(210);for(let Ee=0;Ee<70;Ee++){let C=.8+Math.random()*1.8,w=Math.random()*6.28;J[Ee*3]=Math.sin(w)*C,J[Ee*3+1]=.4+Math.random()*2.2,J[Ee*3+2]=Math.cos(w)*C}let ae=new Ht;ae.setAttribute("position",new Zt(J,3));let _e=new Bi(ae,new yi({map:j,color:"#ffd1dc",size:.07,transparent:!0,opacity:.8,depthWrite:!1}));return _e.visible=!1,e.add(_e),_e})();function de(H,J,ae,_e){let Ee=typeof J=="string"?o[J]:J,C=Ee.g.position,w=Ti(t.position.x-C.x,0,t.position.z-C.z);w.lengthSq()<.01&&w.set(0,0,1),w.normalize();let G=H==="kiss"?.36:.46,ee=(Ce,Se,Re,at)=>Math.min(9,...(s.solids||[]).map(me=>{let Le=Math.max(0,Math.min(2.8,(me.x-Ce)*Re+(me.z-Se)*at));return Math.hypot(me.x-Ce-Re*Le,me.z-Se-at*Le)-me.r-.9})),Q=Math.atan2(w.x,w.z),ie=null;for(let Ce=0;Ce<8&&(!ie||ie.open<.2);Ce++){let Se=Q+Math.ceil(Ce/2)*(Ce%2?1:-1)*Math.PI/4,Re=Math.sin(Se),at=Math.cos(Se),me=C.x+Re*G/2,Le=C.z+at*G/2;for(let X of[1,-1]){let W=ee(me,Le,-at*X,Re*X);(!ie||W>ie.open)&&(ie={open:W,dx:Re,dz:at,k:X})}}w.set(ie.dx,0,ie.dz),t.position.set(C.x+w.x*G,0,C.z+w.z*G),r.vx=r.vz=0,r.vy=0,t.rotation.y=r.face=Math.atan2(-w.x,-w.z),Ee.g.rotation.y=Math.atan2(w.x,w.z),Ee.pose=H,Ee.cheek.forEach(Ce=>{Ce.visible=!0}),h=0,u={kind:H,n:Ee,mid:Ti((C.x+t.position.x)/2,0,(C.z+t.position.z)/2),side:Ti(-w.z*ie.k,0,w.x*ie.k),k:ie.k},s.aura.visible=!1,L.visible=!1,s.framed&&s.framed(!0),re.position.set(u.mid.x+u.side.x*1.1,2.1,u.mid.z+u.side.z*1.1),re.intensity=H==="kiss"?3.2:2,q.position.set(u.mid.x,0,u.mid.z),q.visible=!0,a.play(ae,{scene:!0,done:()=>{let Ce=u;u=null,re.intensity=0,q.visible=!1,s.framed&&s.framed(!1),Ce.n.pose="idle",Ce.n.cheek.forEach(Se=>{Se.visible=!1}),s.aura.visible=!0,L.visible=!0,t.position.x+=w.x*.6,t.position.z+=w.z*.6,_e&&_e()}})}let ue=(H,J,ae)=>de("hug",H,J,ae),ke=(H,J,ae)=>de("kiss",H,J,ae),et=s.goal;function Ye(H){i.quest++,i.n=0,s.gain(150),s.addScore(500),m=g=!1,s.keep();let J=N[Math.min(N.length-1,i.quest)];a.banner(i.quest>=N.length-1?"Free roam":"Chapter "+(i.quest+1),J.title),H&&H()}let N=[{title:"First Spark",goal:()=>"Defeat Static slimes "+i.n+"/"+et,mark:()=>null},{title:"The Four Keys",goal:()=>"Open lost chests "+i.chests.length+"/4",mark:()=>I.filter(J=>J.g.visible).sort((J,ae)=>_(J)-_(ae))[0]},{title:"Titanfall",goal:()=>"Defeat the Violet Titan in the north",mark:()=>({x:0,z:-48})},{title:"A Missing Friend",goal:()=>"Meet Rin at the village",mark:()=>R("rin"),use:()=>E("rin")?(ue("rin",[["Rin","Aiko! You are alive! Come here, you reckless hero."],["Aiko","Missed you too. Why the worried face?"],["Rin","Kael went to the old ruins two nights ago. He never came back."],["Aiko","Then I am going to get him."]],()=>Ye()),!0):!1},{title:"The Ranger in the Ruins",goal:()=>"Free Kael at the western ruins "+(i.n?"("+i.n+"/5)":""),mark:()=>({x:-34,z:22}),update:()=>{if(!(m||_({x:-34,z:22})>15)){m=!0,M("kael","Behind you!","#9fd0ff"),a.play([["Kael","Aiko? Careful, the Static set a trap!"],["Aiko","Stay down. I have got this."]]);for(let H=i.n;H<5;H++){let J=H/5*6.28;s.foe(H%2?"wisp":"slime",-34+Math.cos(J)*7,22+Math.sin(J)*7,1.2).tag="guard"}}},kill:H=>{H.tag==="guard"&&(i.n++,s.keep(),!(i.n<5)&&a.play([["Kael","You came for me."],["Aiko","Of course I did."]],{scene:!0,done:()=>a.choose("Kael is hurt and smiling at you.",["Hug him tight","Tease him first"],J=>{i.love+=J?1:2,ue("kael",J?[["Aiko","So the great ranger needed rescuing?"],["Kael","Laugh all you like. Just stay a moment."]]:[["Aiko","I thought I had lost you."],["Kael","Not while you are still out there looking."]],()=>Ye())})}))}},{title:"Moon Blossoms",goal:()=>"Gather blossoms for Rin's charm "+i.n+"/3",mark:()=>V.filter(H=>H.visible).map(H=>H.position)[0],update:()=>{m||(m=!0,V.forEach((H,J)=>{H.visible=J>=i.n}));for(let H of V)H.visible&&_(H.position)<1.5&&(H.visible=!1,i.n++,s.burst(H.position.x,1,H.position.z,"#bfe8ff",18),M("aiko","Blossom "+i.n+"!","#bfe8ff"),s.keep(),i.n>=3&&Ye(()=>a.play([["Rin","The charm is ready. It will shield you from the Static."],["Rin","But someone at the tower has been asking for you. Vex."]])))}},{title:"The Rival",goal:()=>"Face Vex beside the old tower",mark:()=>({x:-18,z:-15}),update:()=>{g||(v("vex",-18,-15,.8),!(_({x:-18,z:-15})>8)&&(g=!0,a.play([["Vex","So this is the famous Aiko. The Queen promised me your Spark."],["Aiko","She promised you a leash. Come and see the difference."],["Vex","Show me, then!"]],{scene:!0,done:()=>{b("vex"),s.foe("rival",-18,-15,4).tag="vex"}})))},kill:H=>{H.tag==="vex"&&(v("vex",-18,-15,.8),a.play([["Vex","...Enough. You win."]],{scene:!0,done:()=>a.choose("Vex is on her knees.",["Offer your hand","Tell her to leave"],J=>{i.vex=J===0,s.keep(),a.play(J?[["Vex","You will regret sending me away."],["Aiko","Prove me wrong some day."]]:[["Vex","Why would you help me?"],["Aiko","Because nobody should fight alone."],["Vex","...Fine. I know the way to the Queen."]],{done:()=>Ye()})})}))}},{title:"The Static Queen",goal:()=>"Defeat the Static Queen at the north edge",mark:()=>x?x.g.position:{x:0,z:-48},update:H=>{if(!x&&_({x:0,z:-48})<22&&(x=s.foe("queen",0,-50,s.bossHp),x.tag="queen",d=!1,v("kael",-5,-40,Math.PI),i.vex&&v("vex",5,-40,Math.PI),a.play([["Static Queen","Little Spark. All those messages nobody answers. Why keep sending them?"],["Aiko","Because somebody is waiting for every one."],["Kael","We are with you!"]],{scene:!0})),!!x){if(f-=H,!d&&x.hp<s.queenHp*.5){d=!0,a.play([["Static Queen","Enough! Drown in noise!"]]);for(let J=0;J<4;J++){let ae=J*1.57;s.foe("wisp",x.g.position.x+Math.cos(ae)*5,x.g.position.z+Math.sin(ae)*5,1.3)}}if(f<=0){f=3.2;let J=i.vex&&Math.random()<.5?"vex":"kael";M(J,J==="vex"?"Take that!":"Covering you!",J==="vex"?"#ff7ac0":"#9fd0ff"),n.includes(x)&&s.hurt(x,14)}}},kill:H=>{H.tag==="queen"&&(x=null,a.play([["Static Queen","So many voices... it is almost beautiful."],["Kael","It is over. Meet me at the shrine gate, Aiko. There is something I want to say."]],{scene:!0,done:()=>Ye()}))}},{title:"Under the Shrine Gate",goal:()=>"Meet Kael at the shrine gate",mark:()=>R("kael"),use:()=>E("kael")?(a.play([["Kael","I rehearsed this in the ruins. Every word left me just now."],["Aiko","Take your time. I am not going anywhere."],["Kael","Stay with me. Not for a quest. Just because."]],{scene:!0,done:()=>a.choose("The lanterns are lit and Kael is waiting.",["Kiss him","Hold him close"],H=>{i.love+=3,(H?ue:ke)("kael",H?[["Aiko","Yes. Come here."],["Kael","Best answer I ever got."]]:[["Narrator","The island held its breath."],["Kael","I love you, Aiko."],["Aiko","I love you too."]],()=>Ye(()=>a.play([["Narrator","The Static is gone, and every message finds its way home."]])))})}),!0):!1},{title:"The Island Sings",goal:()=>"Free roam. Visit Kael, Rin, Mira and Miso",mark:()=>null}];function te(){let H=i.quest;if(o.mira||(v("mira",3,-5,-.4),s.solid(3,-5)),o.rin||v("rin",10.5,-8.5,-.8),H===4)o.kael||v("kael",-34,22,1.9);else if(H>=8){let J=o.kael;(!J||!J.atGate)&&(v("kael",2.2,-23.6,.1).atGate=!0)}else H===7&&x||(H>=5?(!o.kael||o.kael.atGate!==!1)&&(v("kael",11,-3.5,-.9).atGate=!1):b("kael"));H>=8&&i.vex?(!o.vex||o.vex.home[0]!==-6)&&v("vex",-6,-8,.9):H>=8&&b("vex")}te(),a.objective("Chapter "+Math.min(i.quest+1,N.length)+" \xB7 "+N[Math.min(i.quest,N.length-1)].title);let $=()=>N[Math.min(i.quest,N.length-1)],pe=["Got one!","Too easy!","Spark!","Next!","Hah!"];function Ae(H){if(l-=H,l<=0&&n.length<(i.quest<8?6:4)&&i.quest!==6&&i.quest!==7){let J=Math.random()*7,ae=14+Math.random()*12,_e=Math.max(-60,Math.min(60,t.position.x+Math.cos(J)*ae)),Ee=Math.max(-60,Math.min(60,t.position.z+Math.sin(J)*ae));Math.hypot(_e,Ee)>14&&s.foe(i.level<2?"slime":["slime","slime","wisp","brute"][Math.floor(Math.random()*4)],_e,Ee,1+i.level*.08),l=2.4}!x&&i.quest===2&&t.position.z<-26&&(x=s.foe("boss",0,-50,s.bossHp),x.tag="titan",a.play([["Violet Titan","NO... MORE... VOICES."],["Aiko","Too bad. I talk a lot."]])),$().update&&$().update(H)}function We(H){s.gain(H.kind==="boss"||H.kind==="queen"?400:18),y-=1,y<=0&&(y=4,M("aiko",pe[Math.floor(Math.random()*pe.length)],"#ffd166")),H.tag==="titan"?(x=null,i.quest===2&&Ye(()=>a.play([["Elder Mira","The Titan was only her herald. Something colder rules it: the Static Queen."],["Elder Mira","First find Rin at the village. She has news."]]))):i.quest===0&&++i.n>=et&&Ye(()=>a.play([["Elder Mira","The air is humming again. The old chests hold the lighthouse keys."]])),$().kill&&$().kill(H),s.keep()}function Ne(){if(a.busy())return a.advance();if(!($().use&&$().use())){for(let H of I)if(H.g.visible&&_(H)<2.4){H.g.visible=!1,i.chests.push(H.id),s.addScore(200),s.gain(60),s.burst(H.x,1,H.z,"#ffd166",18),M("aiko","Treasure!","#ffd166"),i.quest===1&&i.chests.length>=4&&Ye(()=>a.play([["Elder Mira","All four keys! But the north is shaking. The Violet Titan has woken."]])),s.keep();return}if(E("mira",3))return a.play([["Elder Mira",i.quest>=9?"You gave this island its voice. Rest a little, child of the Spark.":"Your task: "+$().goal()+". Follow the golden marker."]]);if(i.quest>=8&&E("kael"))return a.choose("Kael smiles. What do you do?",["Hug","Kiss","Talk"],H=>{H===0?ue("kael",[["Kael","There you are."],["Aiko","Five more minutes like this."]]):H===1?ke("kael",[["Kael","I will never get used to that."],["Aiko","Good."]]):a.play([["Kael","Patrol is quiet. I kept your seat by the fire."]])});if(i.quest>=4&&E("rin"))return a.choose("Rin waves you over.",["Hug","Talk"],H=>{H===0?ue("rin",[["Rin","Best friend hug. No escaping."],["Aiko","Wasn't planning to."]]):a.play([["Rin",i.quest>=8?"So... you and Kael. Tell me everything!":"Keep that charm close."]])});if(R("vex")&&E("vex"))return a.play([["Vex",i.quest>=8?"Do not look so pleased. ...Thank you.":"Well? Draw your sword."]]);if(E("kael"))return a.play([["Kael","I have your back."]]);_(L.position)<2&&(M("aiko","\u2665 Good fox","#ff8fa3"),s.burst(L.position.x,.6,L.position.z,"#ff8fa3",10))}}function qe(H,J){te(),h+=H,u&&(q.rotation.y+=H*.25,q.position.y=Math.sin(h*.8)*.08);for(let ee in o){let Q=o[ee];if(!Q.g.visible)continue;let[ie,Ce]=Q.arms,Se=Math.sin(J*2+Q.g.id)*.012;Q.body.position.y=Se;let Re=0,at=0,me=0,Le=0,X=Math.sin(J*.9+Q.g.id)*.04,W=-.15,ze=_(Q.g.position)<6,mt=a.busy()&&ze;if(Q.pose==="idle"){if(ze&&!u){let je=Math.atan2(t.position.x-Q.g.position.x,t.position.z-Q.g.position.z);Q.g.rotation.y+=Math.atan2(Math.sin(je-Q.g.rotation.y),Math.cos(je-Q.g.rotation.y))*Math.min(1,H*4)}Re=Math.sin(J*1.6+Q.g.id)*.06,at=-Re,mt&&(at=-.7-Math.sin(J*6)*.25,W=-1.1,Le=Math.sin(J*7)*.04),Q.arms.forEach(je=>{je.sh.rotation.set(je.s<0?Re:at,0,je.s*.1),je.el.rotation.set(je.s>0?W:-.15,0,0)}),Q.eyes.forEach(je=>{je.scale.y=(J*1.3+Q.g.id)%4<.12?.15:1.45})}else{let je=Math.min(1,h*1.6),Tt=Q.pose==="kiss"?-.75:-1.35;Q.arms.forEach(z=>{z.sh.rotation.set(Tt*je,0,z.s*(.28-.12*je)),z.el.rotation.set(-.3*je,0,-z.s*1.15*je)}),Le=Q.pose==="kiss"?.24*je:.1,X=Q.pose==="kiss"?.16*je:.22*je,me=.18,Q.eyes.forEach(z=>{z.scale.y=h>.9?me:1.45})}Q.head.rotation.set(Le,0,X),Q.m&&Q.m.step(H,mt&&Q.pose==="idle"?"Talk":"Idle")}u&&Math.floor(h*2.4)!==Math.floor((h-H)*2.4)&&h>1&&A("\u2665",Ti(u.mid.x+(Math.random()-.5),1.9+Math.random()*.4,u.mid.z+(Math.random()-.5)),u.kind==="kiss"?"#ff5d86":"#ffb3c6",.45,2);for(let ee=c.length-1;ee>=0;ee--){let Q=c[ee];Q.t+=H;let ie=Q.t/Q.life,Ce=Math.min(1,Q.t*7);Q.s.position.y+=H*.45,Q.s.position.x+=Math.sin(J*3+Q.sway)*H*.15;let Se=Q.size*Ce*(1+(1-Ce)*.4);Q.s.scale.set(Se*2.2,Se*.55,1),Q.s.material.opacity=Math.min(1,(1-ie)*3),ie>=1&&(e.remove(Q.s),Q.s.material.map.dispose(),Q.s.material.dispose(),c.splice(ee,1))}let ae=t.position.x-Math.sin(t.rotation.y)*1.2+Math.cos(t.rotation.y)*.9,_e=t.position.z-Math.cos(t.rotation.y)*1.2-Math.sin(t.rotation.y)*.9,Ee=ae-L.position.x,C=_e-L.position.z,w=Math.hypot(Ee,C);if(w>25)L.position.set(ae,0,_e);else if(w>.4){let ee=Math.min(w,H*Math.min(9,w*3));L.position.x+=Ee/w*ee,L.position.z+=C/w*ee,L.rotation.y=Math.atan2(Ee,C),L.position.y=Math.abs(Math.sin(J*12))*.16}else L.position.y=0;L.tail.rotation.z=Math.sin(J*5)*.35;for(let ee of V)ee.visible&&(ee.rotation.y+=H*2,ee.position.y=.9+Math.sin(J*2+ee.position.x)*.15);let G=!u&&!a.cine()&&$().mark();if(F.visible=!!G,G&&(F.position.set(G.x,3.4+Math.sin(J*3)*.25+(x?3:0),G.z),F.rotation.y+=H*2),s.paused&&s.paused()){F.visible=!1;return}p-=H,p<=0&&(p=.25,a.objective("Chapter "+Math.min(i.quest+1,N.length)+" \xB7 "+$().title))}function tt(H){if(!u)return!1;let J=u.kind==="kiss",ae=Math.min(1,h/3),_e=ae*ae*(3-2*ae),Ee=u.side,C=u.mid,w=-Ee.z,G=Ee.x,ee=1.62,Q=1.42,ie=2.8-Math.min(.6,h*.12),Ce=Math.sin(h*.25)*.5;if(J){let Se=u.n.g.getObjectByName("head"),Re=Se?(1.52+Se.getWorldPosition(ne).y+.07)/2:1.55;ie=2.3-1.35*_e,ee=1.62+(Re+.02-1.62)*_e,Q=1.42+(Re-.07-1.42)*_e,Ce=.6*u.k*_e+Math.sin(h*.18)*.12}return H.position.set(C.x+(Ee.x*Math.cos(Ce)+w*Math.sin(Ce))*ie,ee,C.z+(Ee.z*Math.cos(Ce)+G*Math.sin(Ce))*ie),H.lookAt(C.x,Q,C.z),!0}function Et(){if(!u)return;let H=Math.min(1,h*1.6),J=u.kind==="kiss";Sc(t,H,J,h>.9),u.n.m&&Sc(u.n.g,H,J,h>.9)}return{romance:(H,J,ae,_e)=>de(H,J,ae,_e),reset:()=>{x=null,m=g=!1},update:Ae,kill:We,use:Ne,tick:qe,camera:tt,pose:Et,title:()=>$().goal(),npc:o}}var Gi=(s,e,t,n,i)=>({name:s,kind:e,rare:t,atk:n,text:i}),wc={sword:{range:2.6,mult:1,cd:.38},claymore:{range:3.1,mult:1.9,cd:.72},spear:{range:3.8,mult:.9,cd:.32},bow:{range:14,mult:.85,cd:.5,shot:!0},catalyst:{range:11,mult:.95,cd:.55,shot:!0,elemental:!0}},fs={starter:Gi("Scout Blade","sword",3,0,"A plain, honest sword."),oakbow:Gi("Oak Bow","bow",3,.03,"Arrows that find the nearest foe."),pike:Gi("Harbor Pike","spear",4,.1,"Quick thrusts with a long reach."),cleaver:Gi("Stonebreaker","claymore",4,.12,"Slow, wide and very heavy."),codex:Gi("Tide Codex","catalyst",4,.1,"Every hit carries your element."),gale:Gi("Gale Bow","bow",4,.11,"A light draw and a long flight."),dawn:Gi("Dawnbreaker","sword",5,.25,"The first light, sharpened."),titan:Gi("Titan Fall","claymore",5,.3,"Forged from the Violet Titan."),comet:Gi("Comet Lance","spear",5,.24,"Strikes before you see it move."),chorus:Gi("Island Chorus","catalyst",5,.24,"Sings in your element.")};function Ec(s){let e=fs[s]||fs.starter,t=new wt,n={3:"#bfe4ff",4:"#c58bff",5:"#ffd166"}[e.rare],i=new Xt({color:n,emissive:n,emissiveIntensity:1.5,metalness:.6,roughness:.3}),r=new Xt({color:"#4a3526",roughness:.7}),a=(c,l,h,u,p)=>{let m=new Ie(c,l);return m.position.set(h,u,p),m.castShadow=!0,t.add(m),m},o=(c,l,h)=>new An(c,l,h);return e.kind==="sword"&&(a(o(.08,.04,1.1),i,0,0,.68),a(o(.3,.08,.08),i,0,0,.1),a(o(.06,.06,.22),r,0,0,-.04)),e.kind==="claymore"&&(a(o(.26,.07,1.5),i,0,0,.95),a(o(.5,.1,.1),r,0,0,.18),a(o(.09,.09,.4),r,0,0,-.06)),e.kind==="spear"&&(a(o(.05,.05,1.9),r,0,0,.6),a(new yn(.1,.45,4),i,0,0,1.75).rotation.x=Math.PI/2),e.kind==="bow"&&(a(new qn(.6,.035,8,32,Math.PI),i,0,0,.1).rotation.set(0,Math.PI/2,-Math.PI/2),a(o(.008,1.2,.008),r,0,0,.1)),e.kind==="catalyst"&&(a(o(.34,.06,.44),r,0,.1,.45),a(o(.3,.08,.4),i,0,.1,.45),a(new _i(.13),i,0,.45,.45)),t}var Ku={pity5:60,soft:45,rate5:.8,pity4:10,rate4:6,cost:160,featured:"",startDust:1600,dailyDust:160,chapterDust:320,resinMax:160,resinMinutes:8,resinCost:40,dropRate5:25,resetHour:4,bossDust:400,bossHp:1,enemyHp:1,rushReward:1600,maxLevel:90,offersOn:1,offerScale:1,offerCap:3,bosses:{},off:[],chars:[]},Qe=Object.assign({},Ku),Ly=(s,e,t,n)=>Number.isFinite(Number(s))&&s!==""&&s!==null?Math.min(t,Math.max(e,Number(s))):n,Ny={pity5:[1,200],soft:[1,200],rate5:[0,100],pity4:[1,50],rate4:[0,100],cost:[0,1e5],startDust:[0,1e7],dailyDust:[0,1e6],chapterDust:[0,1e6],resinMax:[10,2e3],resinMinutes:[.1,120],resinCost:[0,500],dropRate5:[0,100],resetHour:[0,23],bossDust:[0,1e6],bossHp:[.1,20],enemyHp:[.1,20],rushReward:[0,1e7],maxLevel:[20,90],offersOn:[0,1],offerScale:[.1,10],offerCap:[0,20]};function _p(s){let e=s&&typeof s=="object"?s:{};Object.assign(Qe,Ku);for(let[t,[n,i]]of Object.entries(Ny))Qe[t]=Ly(e[t],n,i,Ku[t]);return Qe.featured=typeof e.featured=="string"?e.featured:"",Qe.off=Array.isArray(e.off)?e.off.map(String):[],Qe.bosses=e.bosses&&typeof e.bosses=="object"?e.bosses:{},Qe.chars=Array.isArray(e.chars)?e.chars.slice(0,40):[],Qe}var Ju=["Flower","Plume","Sands","Goblet","Circlet"],Fs={star:{name:"Starfall Reverie",two:["+18% attack",{atk:.18}],four:["+35% burst damage",{burst:.35}]},tide:{name:"Tidebound Oath",two:["+20% max HP",{hp:.2}],four:["+30% skill damage",{skill:.3}]},ember:{name:"Ember Vanguard",two:["+15% elemental damage",{skill:.15}],four:["+20% crit chance",{crit:.2}]},moss:{name:"Mossheart Guard",two:["12% less damage taken",{guard:.12}],four:["skills recharge 20% faster",{cdr:.2}]}},ds={hp:["HP",.07,.04],atk:["Attack",.07,.04],guard:["Guard",.02,.012],crit:["Crit chance",.047,.027],critd:["Crit damage",.093,.054],skill:["Skill damage",.07,.04],burst:["Burst damage",.07,.04]},Uy=[["hp"],["atk"],["atk","hp","burst"],["skill","atk","hp"],["crit","critd","atk"]],Mp=(s,e)=>s[Math.floor(e()*s.length)];function Sp(s,e=Math.random){let t=Math.floor(e()*5),n=e()*100<Qe.dropRate5?5:4,i=Mp(Uy[t],e),r={},a=Object.keys(ds).filter(o=>o!==i);for(let o=0;o<(n===5?3:2);o++){let c=a.splice(Math.floor(e()*a.length),1)[0];r[c]=+(ds[c][2]*(.8+e()*.4)).toFixed(4)}return{id:Date.now().toString(36)+Math.floor(e()*1e6).toString(36),set:s,slot:t,rare:n,lv:0,main:i,subs:r}}var Tc=s=>ds[s.main][1]*(s.rare===5?1:.75)*(1+s.lv*.2),Ac=s=>20+s.lv*8;function wp(s,e,t=Math.random){let n=Ac(e);if(e.lv>=(e.rare===5?20:16)||s.essence<n)return!1;if(s.essence-=n,e.lv++,e.lv%4===0){let i=Mp(Object.keys(e.subs),t);e.subs[i]=+(e.subs[i]+ds[i][2]*(.8+t()*.4)).toFixed(4)}return!0}function Ep(s){s.lv=s.lv||{},s.talent=s.talent||{},s.arts=s.arts||[],s.equip=s.equip||{},s.books=s.books==null?20:s.books,s.sigils=s.sigils==null?10:s.sigils,s.essence=s.essence==null?100:s.essence,s.resin==null&&(s.resin=Qe.resinMax,s.resinAt=Date.now())}function Rc(s,e=Date.now()){let t=Qe.resinMinutes*6e4;if(s.resin>=Qe.resinMax)return s.resinAt=e,s.resin;let n=Math.floor((e-s.resinAt)/t);return n>0&&(s.resin=Math.min(Qe.resinMax,s.resin+n),s.resinAt+=n*t),s.resin}var Tp=(s,e)=>Rc(s)<e?!1:(s.resin-=e,!0),ar=(s,e)=>s.lv[e]||1,Cc=(s,e)=>1+Math.floor(ar(s,e)/10);function Zu(s,e){let t=Cc(s,e);return ar(s,e)>=Qe.maxLevel||s.books<t?!1:(s.books-=t,s.lv[e]=ar(s,e)+1,!0)}var Vi=(s,e,t)=>s.talent[e]&&s.talent[e][t]||1,Ic=(s,e,t)=>Vi(s,e,t)*2;function Ap(s,e,t){let n=Ic(s,e,t);return Vi(s,e,t)>=10||s.sigils<n?!1:(s.sigils-=n,(s.talent[e]=s.talent[e]||{})[t]=Vi(s,e,t)+1,!0)}function Rp(s,e){let t={atk:0,hp:0,guard:0,crit:.05,critd:.5,skill:0,burst:0,cdr:0},n={},i=s.equip[e]||{},r=a=>{for(let o in a)t[o]+=a[o]};for(let a of Object.values(i)){let o=s.arts.find(c=>c.id===a);o&&(t[o.main]+=Tc(o),r(o.subs),n[o.set]=(n[o.set]||0)+1)}t.sets=[];for(let[a,o]of Object.entries(n))Fs[a]&&(o>=2&&(r(Fs[a].two[1]),t.sets.push(Fs[a].name+" 2pc")),o>=4&&(r(Fs[a].four[1]),t.sets.push(Fs[a].name+" 4pc")));return t.atk+=(ar(s,e)-1)*.02,t.hp+=(ar(s,e)-1)*.012,t}function Cp(s,e){let t=new Set(Object.entries(s.equip).filter(([r])=>r!==e).flatMap(([,r])=>Object.values(r))),n={},i=r=>Tc(r)/ds[r.main][1]*3+Object.entries(r.subs).reduce((a,[o,c])=>a+c/ds[o][2],0);for(let r=0;r<5;r++){let a=s.arts.filter(o=>o.slot===r&&!t.has(o.id)).sort((o,c)=>i(c)-i(o))[0];a&&(n[r]=a.id)}s.equip[e]=n}var $e=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!=null&&(n.textContent=t),n},un=(s,e,t)=>{let n=$e("button",s,e);return n.type="button",n.onclick=t,n},Os=[{n:"Fire",i:"\u{1F525}",c:"#ff6b35"},{n:"Ice",i:"\u2744\uFE0F",c:"#6ecbff"},{n:"Volt",i:"\u26A1",c:"#c58bff"},{n:"Water",i:"\u{1F4A7}",c:"#3f8cff"},{n:"Wind",i:"\u{1F32A}\uFE0F",c:"#5ff0c0"},{n:"Stone",i:"\u{1FAA8}",c:"#e0b04a"}],Qu=["Sunfall Requiem","Winter Cathedral","Heaven Splitter","Tidal Sovereign","Tempest Waltz","Mountain Verdict"],Sn=(s,e,t,n,i,r,a)=>({name:s,rare:e,elem:t,role:n,cd:i,skill:r,look:a}),Kn=(s,e,t,n,i,r)=>Object.assign({skin:s,hair:e,top:t,trim:n,legs:i,boots:"#2b2440"},r),Dt={kael:Sn("Kael",4,1,"shield",14,"Frost Guard: a shield worth 35% of max HP",Us.kael),rin:Sn("Rin",4,0,"heal",12,"Warm Kit: restores 28% of max HP",Us.rin),vex:Sn("Vex",4,2,"hit",8,"Static Cut: heavy damage around you",Us.vex),mira:Sn("Elder Mira",4,3,"freeze",13,"Stillness: damages and slows every nearby enemy",Us.mira),taro:Sn("Taro",4,5,"turret",15,"Lantern Post: burns enemies for 8 seconds",Kn("#d9a37c","#2a1a10","#b5451f","#ffd166","#3d2b1f",{wide:1.1})),nila:Sn("Nila",4,3,"buff",16,"War Drum: +40% attack for 8 seconds",Kn("#c98d6b","#14101f","#6d3fb8","#ffd166","#2a1d4a",{pony:!0,skirt:!0})),bram:Sn("Bram",4,5,"shield",15,"Ember Wall: a shield worth 30% of max HP",Kn("#e0b08c","#7a3416","#5a4632","#ff9a4d","#33281c",{wide:1.3,size:1.1})),sora:Sn("Sora",5,1,"hit",9,"Comet Blade: enormous frost damage",Kn("#f3cdb5","#bfe8ff","#1f4f99","#e8f6ff","#16284d",{cape:"#3f86d6",long:!0})),ashen:Sn("Ashen",5,0,"hit",10,"Sunfall: enormous fire damage in a wide ring",Kn("#d59a74","#ff5a2e","#2b1a1a","#ffb347","#1c1212",{cape:"#a3231a",wide:1.15,size:1.05})),lumi:Sn("Lumi",5,4,"heal",14,"Aurora Hymn: restores 45% HP and +20% attack",Kn("#f6d5c2","#f8f0ff","#e9dcff","#ffd166","#8a6fd6",{long:!0,skirt:!0,cape:"#b39bff"})),orin:Sn("Orin",5,3,"shield",16,"Glacier Oath: a shield worth 60% of max HP",Kn("#b98160","#dfe8ef","#274b5e","#9fe0ff","#172e3a",{wide:1.25,size:1.12,cape:"#1d6b80"})),marisol:Sn("Captain Marisol",5,3,"hit",10,"Broadside: a cannon volley that drenches everything near",Kn("#d59a74","#7a2b1c","#8c2f2f","#ffd166","#241a14",{long:!0})),kazan:Sn("Kazan",5,5,"shield",15,"Unbroken: a stone shield and a crushing quake",Kn("#a9745a","#1c1414","#4a3a22","#e0b04a","#2a2014",{wide:1.3,size:1.12})),rhea:Sn("Rhea",5,4,"buff",16,"Sky Banner: +60% attack on the wind",Kn("#f1ceb6","#8ff0d0","#1d5f57","#eafff8","#123a36",{pony:!0})),dorian:Sn("Dorian",4,0,"hit",8,"Cinder Fang: a fast burning slash",Kn("#e0b08c","#d8b25a","#6b1f1f","#ffd166","#2a1414",{})),mei:Sn("Mei",4,4,"heal",13,"Breeze Tea: restores 28% of max HP",Kn("#f6d5c2","#2a1c2e","#7fd0b0","#fff0c2","#3a5a52",{skirt:!0})),suri:Sn("Suri",4,3,"freeze",13,"Tide Snare: soaks and slows nearby enemies",Kn("#c98d6b","#2f6ad0","#24508f","#9fe0ff","#182d55",{long:!0})),zia:Sn("Zia",5,2,"buff",16,"Overclock: +60% attack and resets ally skills",Kn("#e8bb9a","#ff4fa0","#10131f","#6ef3d6","#1d2440",{pony:!0}))},Xa=Object.keys(Dt).filter(s=>Dt[s].rare===5),Ip=Object.keys(Dt).filter(s=>Dt[s].rare===4),Pp=(s=Date.now())=>Xa.includes(Qe.featured)?Qe.featured:Xa[Math.floor(s/6048e5)%Xa.length],Wa={name:"Aiko",rare:5,elem:0,role:"hit",cd:3,skill:"Element Wave: hits everything around you with her current element"},qa={hit:["Sharp Edge","+8% crit chance",{crit:.08}],heal:["Kind Heart","+10% max HP",{hp:.1}],shield:["Bulwark","8% less damage taken",{guard:.08}],buff:["Rally","+10% attack",{atk:.1}],freeze:["Deep Calm","+15% skill damage",{skill:.15}],turret:["Tinkerer","+15% skill damage",{skill:.15}]},Oy={hit:"starter",heal:"codex",shield:"cleaver",buff:"pike",freeze:"codex",turret:"oakbow"};function kp(){for(let s of Qe.chars){if(!s||!/^[a-z0-9-]{2,24}$/.test(s.id||"")||Dt[s.id])continue;let e=Dt[s.body]?s.body:"sora",t=Number(s.rare)===5?5:4;Dt[s.id]={name:String(s.name||s.id).slice(0,24),rare:t,elem:Math.max(0,Math.min(5,Number(s.elem)||0)),role:qa[s.role]?s.role:"hit",cd:Math.max(3,Math.min(60,Number(s.cd)||12)),skill:String(s.skill||"A special technique").slice(0,90),power:Math.max(.2,Math.min(5,Number(s.power)||1)),look:Dt[e].look,body:e,tint:/^#[0-9a-f]{6}$/i.test(s.tint||"")?s.tint:null},(t===5?Xa:Ip).push(s.id)}}function zy(s,e=Math.random){s.pity5=(s.pity5||0)+1,s.pity4=(s.pity4||0)+1;let t=s.pity5>=Qe.pity5||e()<Qe.rate5/100+Math.max(0,s.pity5-Qe.soft+1)*.07,n=i=>{let r=i.filter(a=>!Qe.off.includes(a));return r.length?r:i};if(t){s.pity5=0;let i=Pp(),r=i;if(!s.guar&&e()<.5){let a=n(Xa.filter(o=>o!==i));r=a[Math.floor(e()*a.length)],s.guar=!0}else s.guar=!1;return{id:r,rare:5}}if(s.pity4>=Qe.pity4||e()<Qe.rate4/100){s.pity4=0;let i=n(Ip);return{id:i[Math.floor(e()*i.length)],rare:4}}return{id:null,rare:3}}function Dp(s){let{scene:e,hero:t,foes:n,foe:i,hurt:r,P:a,save:o,story:c,box:l,burst:h,say:u,gain:p,chest:m,keep:g,pause:x}=s,f=o.gacha||(o.gacha={});f.roster=f.roster||{},f.weapons=f.weapons||{starter:1,oakbow:1},f.wield=f.wield||{aiko:"starter"},f.team=f.team||[],Ep(f),f.team=f.team.filter(O=>Dt[O]),f.relic=f.relic||{atk:0,hp:0,guard:0},f.dust==null&&(f.dust=Qe.startDust+(o.quest||0)*Qe.chapterDust,f.quest=o.quest||0);let d=new Date().toDateString();f.day!==d&&(f.day&&(f.dust+=Qe.dailyDust),f.day=d);let y=O=>{f.roster[O]||(f.roster[O]=1,f.team.length<3&&f.team.push(O),u(Dt[O].name+" joined your team!",3))},v=()=>{o.quest>=4&&y("rin"),o.quest>=5&&y("kael"),o.quest>=7&&o.vex&&y("vex")};y("mira"),v();let b=()=>100+((o.level||1)-1)*12,R=null,_={atk:0,cd:0},E=0,A=0,M=null,S=!1,I={};function V(){let O=f.team.map(xe=>Dt[xe]),ce=xe=>O.filter(Be=>Be.elem===xe).length,Fe=[];return ce(0)>=2&&Fe.push({name:"Blaze Pact",text:"+20% attack",atk:.2}),ce(1)>=2&&Fe.push({name:"Frost Pact",text:"15% less damage taken",guard:.15}),ce(2)>=2&&Fe.push({name:"Storm Pact",text:"skills recharge 20% faster",cd:.2}),ce(3)>=2&&Fe.push({name:"Tide Pact",text:"+10% max HP, +8% attack",hp:.1,atk:.08}),ce(5)>=2&&Fe.push({name:"Stone Pact",text:"12% less damage taken",guard:.12}),O.length===3&&new Set(O.map(xe=>xe.elem)).size===3&&Fe.push({name:"Trinity",text:"+12% attack, burst charges faster",atk:.12,charge:.5}),O.some(xe=>xe.role==="heal")&&O.some(xe=>xe.role==="shield")&&Fe.push({name:"Guardians",text:"+15% max HP",hp:.15}),Fe}let F=O=>V().reduce((ce,Fe)=>ce+(Fe[O]||0),0),L="aiko",ne=0,j=0,re=0,q=()=>L==="aiko"?Wa:Dt[L],de=(O=L)=>f.wield[O]||(O==="aiko"?"starter":Oy[Dt[O].role]),ue=(O=L)=>{let ce=Rp(f,O);if(O!=="aiko")for(let Fe in qa[Dt[O].role][2])ce[Fe]+=qa[Dt[O].role][2][Fe];return ce},ke=ue();function et(){ke=ue();let O=de(),ce=f.weapons[O]||1,Fe=Math.round(b()*(1+F("hp")+f.relic.hp*.05+ke.hp)),xe=a.hp>=a.max,Be=a.hp/a.max;a.max=Fe,a.hp=xe?Fe:Math.min(Fe,Fe*Be),a.mul=(1+F("atk")+f.relic.atk*.05+_.atk+A+ke.atk)*(1+fs[O].atk+(ce-1)*.03),a.guard=Math.min(.7,F("guard")+f.relic.guard*.03+ke.guard),a.crit=Math.min(1,ke.crit),a.critd=ke.critd}let Ye={},N={},te={},$={},pe=(O,ce)=>{let Fe=de(O);if($[O]&&$[O].w===Fe)return;$[O]&&ce.g.remove($[O].m);let xe=Ec(Fe);xe.position.set(.36,.92,.08),xe.rotation.x=.85,xe.scale.setScalar(.66),ce.g.add(xe),$[O]={w:Fe,m:xe}},Ae=O=>Ye[O]||(Ye[O]=(()=>{let ce=Dt[O],Fe=rr(ce.look);return Fe.g.position.copy(t.position),e.add(Fe.g),sr(Fe,ce.body||O,s.load3d,ce.tint),Fe})()),We=O=>n.filter(ce=>Math.hypot(ce.g.position.x-t.position.x,ce.g.position.z-t.position.z)<O),Ne=(O,ce)=>{for(let Fe=0;Fe<18;Fe++){let xe=Fe/18*6.28;h(t.position.x+Math.sin(xe)*ce,.5,t.position.z+Math.cos(xe)*ce,O,1)}},qe=O=>{a.hp=Math.min(a.max,a.hp+a.max*O),Ne("#7dffa8",1.4)},tt=()=>["aiko",...f.team];function Et(O){let ce=tt()[O];if(!ce||ce===L||ne>0||x()||S)return;let Fe=ce==="aiko"?Wa:Dt[ce];L=ce,ne=1,re=.35,et(),Ne(Os[Fe.elem].c,1.2),h(t.position.x,1,t.position.z,Os[Fe.elem].c,16),u(Fe.name,1.2)}let D=O=>{let ce=O==="aiko"?Wa:Dt[O];return a.atk*(1+((f.roster[O]||1)-1)*.12)*(ce.power||1)};function ut(){if(L==="aiko")return!1;if((N[L]||0)>0||x()||S)return!0;let O=Dt[L],ce=1+(Vi(f,L,"skill")-1)*.09,Fe=D(L)*ce*(1+ke.skill),xe=Os[O.elem].c;if(N[L]=O.cd*(1-Math.min(.6,F("cd")+_.cd+ke.cdr)),re=.9,I[L]=Math.min(100,(I[L]||0)+25*(1+F("charge"))),u(O.name+" \xB7 "+O.skill.split(":")[0],1.4),O.role==="hit"){let Be=O.rare===5?8:6;Ne(xe,Be*.8),Ne(xe,Be*.4);for(let Je of We(Be))r(Je,Fe*(O.rare===5?4:2.6),O.elem)}if(O.role==="heal"&&(qe(Math.min(.8,(O.rare===5?.45:.28)*ce)),O.rare===5&&(A=.2,E=8)),O.role==="shield"){a.shield=a.max*Math.min(.9,({orin:.6,kael:.35}[L]||.3)*ce),Ne(xe,1.6);for(let Be of We(4))r(Be,Fe*1.4,O.elem)}if(O.role==="buff"&&(A=(O.rare===5?.6:.4)*ce,E=8,Ne(xe,2),L==="zia"&&f.team.forEach(Be=>{Be!==L&&(N[Be]=0)})),O.role==="freeze"){Ne(xe,6);for(let Be of We(10))r(Be,Fe*1.5,O.elem),Be.slow=6*ce}return O.role==="turret"&&(M||(M={m:new Ie(new _i(.45),new Xt({color:xe,emissive:xe,emissiveIntensity:1.6}))},e.add(M.m)),M.m.visible=!0,M.m.position.set(t.position.x,1.6,t.position.z),M.t=8,M.cd=0,M.dmg=Fe*.9),et(),!0}function H(){if((I[L]||0)<100||x()||S)return;I[L]=0,re=1.6;let O=q(),ce=L==="aiko"?a.el:O.elem,Fe=1+(Vi(f,L,"burst")-1)*.09,xe=D(L)*Fe*(1+ke.burst)*(O.rare===5?6:4.2);u(O.name+" \xB7 "+Qu[ce],2.2),s.cinema&&s.cinema([Os[ce].c,"#ffffff",Os[ce].c],ce,O.name,Qu[ce]),s.note&&s.note("burst");for(let Be of We(14))r(Be,xe,ce);if(O.role==="heal"&&qe(.5),O.role==="shield"&&(a.shield=a.max*.5),O.role==="buff"&&(A=.5,E=10),O.role==="freeze")for(let Be of We(14))Be.slow=8;et()}function J(){j=.3;let O=fs[de()],ce=wc[O.kind];return{kind:ce,mult:ce.mult*(1+(Vi(f,L,"attack")-1)*.09),elem:L==="aiko"?null:ce.elemental?q().elem:null,weapon:de()}}let ae=()=>{let O=Math.random()*6.28,ce=14+Math.random()*40;return[Math.sin(O)*ce,Math.cos(O)*ce]},_e=[0,1,2,3,4].map(()=>{let O=m(...ae());O.g.scale.setScalar(.85);let ce=new Ie(new _i(.22),new kt({color:"#8ff0ff"}));return ce.position.y=1.5,O.g.add(ce),O.gem=ce,O.wait=0,O});function Ee(O){O.g.visible=!1,O.wait=90,s.note&&s.note("chests"),h(O.x,1,O.z,"#8ff0ff",20),p(30);let ce=["atk","hp","guard"][Math.floor(Math.random()*3)],Fe={atk:"Blade Relic (+5% attack)",hp:"Heart Relic (+5% HP)",guard:"Ward Relic (+3% guard)"}[ce],xe=60+10*Math.floor(Math.random()*7);c.choose("A loot chest! Take one.",["\u2726 "+xe+" Stardust",f.relic[ce]<10?Fe:"\u2726 100 Stardust","Full heal + XP"],Be=>{Be===0?f.dust+=xe:Be===1?f.relic[ce]<10?f.relic[ce]++:f.dust+=100:(a.hp=a.max,p(120)),et(),g()})}function C(){if(R)return!0;let O=_e.find(ce=>ce.g.visible&&Math.hypot(ce.x-t.position.x,ce.z-t.position.z)<2.4);return!O||c.busy()?!1:(Ee(O),!0)}let w=new Ie(new ni(17,17,1.6,64,1,!0),new kt({color:"#ff5dd1",transparent:!0,opacity:.25,side:nn,depthWrite:!1}));w.visible=!1,w.position.set(0,.8,30),e.add(w);let G=e.background.clone(),ee=e.fog.color.clone(),Q={raid:{name:"Tower Raid",need:3,color:"#1c1233",text:"Clear floors, pick a blessing after each, boss every 5th. Stardust per floor."},arena:{name:"Arena Battle",need:2,color:"#3a1538",text:"Endless waves against the clock. New best rounds pay extra."},rush:{name:"Abyss Boss Rush",need:8,color:"#2a0710",text:"Endgame: Titan, Queen, then both. A big Stardust reward once a week."},...Object.fromEntries(Object.entries(Fs).map(([O,ce])=>["set_"+O,{name:"Domain: "+ce.name,need:2,set:O,color:"#102033",text:"Two waves, then claim artifacts with resin. 2pc "+ce.two[0]+", 4pc "+ce.four[0]+"."}])),books:{name:"Domain: Library of Deeds",need:2,color:"#16261a",text:"Claim level-up books with resin."},sigils:{name:"Domain: Hall of Talents",need:2,color:"#2a1f10",text:"Claim talent sigils with resin."}},ie=O=>Q[O].set||O==="books"||O==="sigils";function Ce(O){R.claimed=!0,c.choose("Domain clear! Spend "+Qe.resinCost+" resin to claim? (You have "+Rc(f)+")",["Claim reward","Leave"],ce=>{if(ce!==0||!Tp(f,Qe.resinCost))return at(ce===0?"Not enough resin yet.":"You left the domain.");let Fe;if(Q[O].set){let xe=1+(Math.random()<.5?1:0),Be=Array.from({length:xe},()=>Sp(Q[O].set));for(f.arts.push(...Be);f.arts.length>80;){let Je=new Set(Object.values(f.equip).flatMap(Object.values)),nt=f.arts.findIndex(ct=>!Je.has(ct.id));f.arts.splice(nt,1),f.essence+=20}f.essence+=60,Fe=Be.map(Je=>"\u2605"+Je.rare+" "+Ju[Je.slot]).join(", ")+" \xB7 +60 essence"}else O==="books"?(f.books+=24,Fe="+24 books"):(f.sigils+=12,Fe="+12 sigils");at(Fe)})}let Se=()=>{for(let O of n)e.remove(O.g);n.length=0};function Re(O){(o.quest||0)<Q[O].need||c.busy()||(s.realm&&s.realm().zone()!=="home"&&s.realm().home(),Ue(),Se(),s.reset&&s.reset(),R={id:O,wave:0,wait:2,time:0},_={atk:0,cd:0},w.visible=!0,a.hp=a.max,t.position.set(0,0,36),je.style.display="",e.background.set(Q[O].color),e.fog.color.set(Q[O].color),c.banner("Endgame",Q[O].name))}function at(O){R&&(R=null,Se(),_={atk:0,cd:0},w.visible=!1,je.style.display="none",e.background.copy(G),e.fog.color.copy(ee),t.position.set(0,0,0),a.hp=a.max,et(),g(),O&&u(O,4))}let me=O=>{f.dust+=O,u("+"+O+" Stardust",2),g()},Le=(O,ce)=>{let Fe=Math.random()*6.28;return i(O,Math.sin(Fe)*13,30+Math.cos(Fe)*13,ce)};function X(O){let ce=R,Fe=t.position.x,xe=t.position.z-30,Be=Math.hypot(Fe,xe);if(Be>16.5&&(t.position.x=Fe*16.5/Be,t.position.z=30+xe*16.5/Be),ce.id==="arena"&&n.length&&(ce.time-=O,ce.time<=0))return at("Time up at round "+ce.wave+".");if(n.length||c.busy()||(ce.wait-=O,ce.wait>0))return;if(ce.wait=1.5,ce.wave){if(ie(ce.id)&&ce.wave>=2){ce.claimed||Ce(ce.id);return}if(ce.id==="raid"&&(me(40+ce.wave*10),f.floor=Math.max(f.floor||0,ce.wave),!ce.blessed))return ce.blessed=!0,c.choose("Floor "+ce.wave+" clear. Choose a blessing.",["+15% attack","Heal 50%","Faster skills"],nt=>{nt===0?_.atk+=.15:nt===1?qe(.5):_.cd=Math.min(.4,_.cd+.1),et()});if(ce.id==="arena"&&(ce.wave>(f.arena||0)?(f.arena=ce.wave,me(80)):me(20)),ce.id==="rush"&&ce.wave>=3){let nt=Math.floor(Date.now()/6048e5);return f.week!==nt?(f.week=nt,me(Qe.rushReward),at("Abyss cleared! Weekly reward claimed.")):at("Abyss cleared! Weekly reward already claimed.")}}ce.wave++,ce.blessed=!1;let Je=1+ce.wave*.16;if(ce.id==="rush")ce.wave!==2&&Le("boss",1.2),ce.wave>=2&&Le("queen",1.1);else if(ce.id==="raid"&&ce.wave%5===0){Le(ce.wave%10===0?"queen":"boss",Je*.7);for(let nt=0;nt<3;nt++)Le("wisp",Je)}else for(let nt=0;nt<Math.min(9,2+ce.wave);nt++)Le(["slime","wisp","brute","rival"][Math.floor(Math.random()*Math.min(4,1+ce.wave/(ce.id==="arena"?1:2)))],Je);ce.time=45,c.banner(Q[ce.id].name,(ce.id==="raid"?"Floor ":"Round ")+ce.wave)}function W(O){I[L]=Math.min(100,(I[L]||0)+9*(1+F("charge"))),f.books+=O.kind==="boss"||O.kind==="queen"?6:Math.random()<.25?1:0,f.essence+=2,f.dust+=O.kind==="boss"||O.kind==="queen"?120:3}let ze=$e("div","w3-team"),mt=un("w3-menu","\u2630 Party & Wishes",()=>S?Ue():bt("team")),je=un("w3-leave","Leave arena",()=>at("You left.")),Tt=$e("div","w3-panel"),z=[0,1,2,3].map(O=>un("w3-ally","",()=>Et(O))),De=un("w3-ally w3-skill","Skill",()=>{ut()||s.press("skill")}),se=un("w3-ally w3-ult","Burst",H);ze.append(...z,De,se),Tt.style.display=je.style.display="none",l.append(ze,mt,je,Tt);let he="team",ve="aiko",Ue=()=>{S=!1,Tt.style.display="none",g()},ft=(O,ce)=>{let Fe=Dt[O],xe=$e("div","w3-unit r"+Fe.rare);return xe.style.setProperty("--el",Os[Fe.elem].c),xe.append($e("strong","",Os[Fe.elem].i+" "+Fe.name),$e("small","","\u2605".repeat(Fe.rare)+" \xB7 "+Fe.role+(f.roster[O]>1?" \xB7 rank "+f.roster[O]:"")),$e("span","",Fe.skill)),ce&&xe.append(ce),xe};function bt(O,ce){if(c.busy()||c.cine())return;he=O,S=!0,Tt.style.display="";let Fe=$e("div","w3-tabs");Fe.append(...[["team","Team"],["grow","Characters"],["wish","Wish"],["arms","Weapons"],["map","Map"],["end","Endgame"],["bag","Bag"]].map(([Be,Je])=>un(Be===he?"on":"",Je,()=>bt(Be))),$e("b","","\u2726 "+f.dust),un("x","\u2715",Ue));let xe=$e("div","w3-body");if(he==="team"){let Be=V();xe.append($e("p","","Pick up to 3 allies, then switch with keys 1 to 4. "+(Be.length?"Active: "+Be.map(nt=>nt.name+" ("+nt.text+")").join(", "):"Match elements or pair a healer with a shield for bonuses.")));let Je=$e("div","w3-roster");for(let nt of Object.keys(f.roster)){let ct=f.team.includes(nt);Je.append(ft(nt,un(ct?"on":"",ct?"In team":"Add",()=>{ct?f.team=f.team.filter(st=>st!==nt):(f.team.length>=3&&f.team.shift(),f.team.push(nt)),et(),bt("team")})))}xe.append(Je)}if(he==="grow"){let Be=["aiko",...Object.keys(f.roster).filter(U=>Dt[U])];Be.includes(ve)||(ve="aiko");let Je=ve==="aiko"?Wa:Dt[ve],nt=ue(ve),ct=U=>"+"+Math.round(U*100)+"%",st=()=>{et(),g(),bt("grow")},pt=$e("div","w3-row w3-chips");pt.append(...Be.map(U=>un(U===ve?"on":"",U==="aiko"?"Aiko":Dt[U].name,()=>{ve=U,bt("grow")}))),xe.append(pt,$e("h4","",Je.name+" "+"\u2605".repeat(Je.rare)+" \xB7 Level "+ar(f,ve)+" / "+Qe.maxLevel),$e("p","fine","Books "+f.books+" \xB7 Sigils "+f.sigils+" \xB7 Essence "+f.essence+" \xB7 Resin "+Rc(f)+"/"+Qe.resinMax));let zt=$e("div","w3-row"),T=un("pull","Level up \xB7 "+Cc(f,ve)+" books",()=>{Zu(f,ve),st()});T.disabled=f.books<Cc(f,ve),zt.append(T,un("","Level \xD710",()=>{for(let U=0;U<10&&Zu(f,ve);U++);st()})),xe.append(zt);let B=$e("div","w3-roster");for(let[U,Me]of[["attack","Normal attack"],["skill",Je.skill.split(":")[0]],["burst",ve==="aiko"?"Burst":Qu[Je.elem]]]){let ye=$e("div","w3-unit"),Xe=un("",Vi(f,ve,U)>=10?"Max":"Train \xB7 "+Ic(f,ve,U)+" sigils",()=>{Ap(f,ve,U),st()});Xe.disabled=Vi(f,ve,U)>=10||f.sigils<Ic(f,ve,U),ye.append($e("strong","",Me),$e("small","","Talent "+Vi(f,ve,U)+"/10"),$e("span","","+9% per level"),Xe),B.append(ye)}xe.append(B),ve!=="aiko"&&xe.append($e("p","","Passive \xB7 "+qa[Je.role][0]+": "+qa[Je.role][1])),xe.append($e("p","","Attack "+ct(nt.atk)+" \xB7 HP "+ct(nt.hp)+" \xB7 Crit "+Math.round(nt.crit*100)+"% / "+ct(nt.critd)+" \xB7 Skill "+ct(nt.skill)+" \xB7 Burst "+ct(nt.burst)+(nt.sets.length?" \xB7 "+nt.sets.join(", "):"")));let Z=f.equip[ve]||{};xe.append(un("","Equip best artifacts",()=>{Cp(f,ve),st()}));let Y=$e("div","w3-roster");Ju.forEach((U,Me)=>{let ye=f.arts.find(He=>He.id===Z[Me]),Xe=$e("div","w3-unit"+(ye?" r"+ye.rare:""));if(!ye)Xe.append($e("strong","",U),$e("span","","Empty. Domains drop artifacts."));else{let He=un("","Upgrade \xB7 "+Ac(ye)+" essence",()=>{wp(f,ye),st()});He.disabled=f.essence<Ac(ye)||ye.lv>=(ye.rare===5?20:16),Xe.append($e("strong","",Fs[ye.set].name+" "+U),$e("small","","\u2605".repeat(ye.rare)+" +"+ye.lv),$e("span","",ds[ye.main][0]+" "+ct(Tc(ye))),$e("span","fine",Object.entries(ye.subs).map(([rt,lt])=>ds[rt][0]+" "+ct(lt)).join(", ")),He,un("","Change \u25B8",()=>{let rt=f.arts.filter(Ge=>Ge.slot===Me),lt=rt[(rt.indexOf(ye)+1)%rt.length];for(let Ge in f.equip)f.equip[Ge][Me]===lt.id&&delete f.equip[Ge][Me];(f.equip[ve]=f.equip[ve]||{})[Me]=lt.id,st()}))}Y.append(Xe)}),xe.append(Y)}if(he==="wish"){let Be=Pp();xe.append($e("p","","Featured this week: "+Dt[Be].name+" \u26055. Guaranteed \u26055 within "+Math.max(1,Qe.pity5-(f.pity5||0))+" wishes, \u26054 or better within "+Math.max(1,Qe.pity4-(f.pity4||0))+". "+(f.guar?"Your next \u26055 is the featured one.":"A \u26055 has a 50% chance to be featured.")),$e("p","fine","Stardust comes only from playing. Nothing here costs real money. Base odds: \u26055 "+Qe.rate5+"%, rising from wish "+Qe.soft+"; \u26054 "+Qe.rate4+"%."));let Je=pt=>un("pull","Wish \xD7"+pt+" \xB7 \u2726"+pt*Qe.cost,()=>{if(f.dust<pt*Qe.cost)return;f.dust-=pt*Qe.cost;let zt=[];for(let T=0;T<pt;T++){let B=zy(f);B.id?f.roster[B.id]?f.roster[B.id]<6?f.roster[B.id]++:f.dust+=B.rare===5?320:80:(f.roster[B.id]=1,f.team.length<3&&f.team.push(B.id),B.fresh=!0):f.dust+=20,zt.push(B)}et(),g(),bt("wish",zt)}),nt=$e("div","w3-row"),ct=Je(1),st=Je(10);if(ct.disabled=f.dust<Qe.cost,st.disabled=f.dust<Qe.cost*10,nt.append(ct,st),xe.append(nt),ce){let pt=$e("div","w3-roster w3-got");ce.forEach((zt,T)=>{let B=zt.id?ft(zt.id,zt.fresh?$e("em","","NEW"):null):$e("div","w3-unit r3");zt.id||B.append($e("strong","","Shard"),$e("small","","\u2605\u2605\u2605"),$e("span","","+20 Stardust")),B.style.animationDelay=T*.09+"s",pt.append(B)}),xe.append(pt)}}if(he==="arms"){xe.append($e("p","","Weapon wish \u2726"+Qe.cost+". A \u26055 weapon is guaranteed within 50 ("+(50-(f.wpity||0))+" left). Base odds: \u26055 1%, \u26054 10%."));let Be=un("pull","Weapon wish \xB7 \u2726"+Qe.cost,()=>{if(f.dust<Qe.cost)return;f.dust-=Qe.cost,f.wpity=(f.wpity||0)+1;let ct=Math.random(),st=f.wpity>=50||ct<.01?5:ct<.11?4:3;st===5&&(f.wpity=0);let pt=Object.keys(fs).filter(T=>fs[T].rare===st&&T!=="starter"),zt=pt[Math.floor(Math.random()*pt.length)];f.weapons[zt]=Math.min(5,(f.weapons[zt]||0)+1),u(fs[zt].name+" "+"\u2605".repeat(st),2),g(),bt("arms")});Be.disabled=f.dust<Qe.cost,xe.append(Be);let Je=$e("div","w3-roster"),nt=["aiko",...Object.keys(f.roster)];for(let ct of Object.keys(f.weapons)){let st=fs[ct],pt=$e("div","w3-unit r"+st.rare),zt=nt.find(T=>f.wield[T]===ct);pt.append($e("strong","",st.name),$e("small","","\u2605".repeat(st.rare)+" \xB7 "+st.kind+" \xB7 rank "+f.weapons[ct]),$e("span","",st.text+" +"+Math.round(st.atk*100)+"% attack"),un(f.wield.aiko===ct?"on":"",f.wield.aiko===ct?"Aiko has it":"Give to Aiko",()=>{for(let T in f.wield)f.wield[T]===ct&&delete f.wield[T];f.wield.aiko=ct,et(),g(),bt("arms")}),un("",zt&&zt!=="aiko"?"With "+Dt[zt].name+" \u25B8":"Give to ally \u25B8",()=>{if(f.wield.aiko===ct)return;let T=nt.slice(1),B=T.indexOf(zt);zt&&delete f.wield[zt];let Z=T[B+1];Z&&(f.wield[Z]=ct),g(),bt("arms")})),Je.append(pt)}xe.append(Je)}if(he==="map"&&s.realm){let Be=s.realm(),Je=Be.status();xe.append($e("p","","Daily reset in "+Je.reset+". World bosses and commissions return then; the Abyss reward returns weekly."));let nt=$e("div","w3-roster");for(let[ct,st]of Object.entries(s.zones)){let pt=$e("div","w3-unit");pt.append($e("strong","","\u{1F4CD} "+st.name),$e("span","",st.text),$e("small","",st.boss?Je.beat[ct]?"Boss defeated today":"Boss is waiting":"Safe haven"),un(Be.zone()===ct?"on":"",Be.zone()===ct?"You are here":"Teleport",()=>{R||(Ue(),Be.travel(ct))})),nt.append(pt)}xe.append(nt),xe.append($e("p","","Daily commissions (+100 \u2726 each, +200 for all three)"),...Je.tasks.map(([ct,st,pt,zt])=>$e("p","fine",(zt?"\u2705 ":"\u25AB\uFE0F ")+ct+" \xB7 "+st+"/"+pt)))}if(he==="end")for(let[Be,Je]of Object.entries(Q)){let nt=(o.quest||0)>=Je.need,ct=$e("div","w3-unit"),st=un("",nt?"Enter":"Unlocks at chapter "+(Je.need+1),()=>Re(Be));st.disabled=!nt,ct.append($e("strong","",Je.name),$e("span","",Je.text),$e("small","",Be==="raid"?"Best floor "+(f.floor||0):Be==="arena"?"Best round "+(f.arena||0):""),st),xe.append(ct)}he==="bag"&&xe.append($e("p","","Stardust: "+f.dust),$e("p","","Blade relics "+f.relic.atk+"/10 \xB7 +"+f.relic.atk*5+"% attack"),$e("p","","Heart relics "+f.relic.hp+"/10 \xB7 +"+f.relic.hp*5+"% max HP"),$e("p","","Ward relics "+f.relic.guard+"/10 \xB7 "+f.relic.guard*3+"% less damage"),$e("p","fine","Earn Stardust from chapters (320), loot chests, enemies, bosses, endgame modes and a daily visit (160).")),Tt.replaceChildren(Fe,xe)}let Kt=O=>{/^Digit[1-4]$/.test(O)?Et(Number(O[5])-1):O==="KeyK"?ut():O==="KeyR"?H():O==="KeyP"?mt.click():O==="Escape"&&S&&Ue()},Ct=5,on=0,$t=t.position.x,Wi=t.position.z;function Ii(O,ce,Fe){if((o.quest||0)>(f.quest||0)&&(me(Qe.chapterDust*(o.quest-f.quest)),f.quest=o.quest,v()),on-=O,on<=0){on=.2,v(),et(),z.forEach((Be,Je)=>{let nt=tt()[Je];if(Be.style.display=nt?"":"none",!nt)return;let ct=nt==="aiko"?Wa:Dt[nt];Be.textContent=Je+1+" "+(nt==="aiko"?"\u{1F338}":Os[ct.elem].i)+" "+ct.name+((I[nt]||0)>=100?" \u2726":""),Be.classList.toggle("on",nt===L)});let xe=Math.ceil(N[L]||0);De.textContent="K Skill"+(L!=="aiko"&&xe>0?" "+xe+"s":""),De.disabled=L!=="aiko"&&xe>0,se.textContent="R Burst "+Math.floor(I[L]||0)+"%",se.disabled=(I[L]||0)<100}if(!Fe&&!S){ne-=O,j-=O,re-=O;for(let xe in N)N[xe]>0&&(N[xe]-=O);if(E>0&&(E-=O,E<=0&&(A=0,et())),M&&M.t>0){if(M.t-=O,M.cd-=O,M.m.rotation.y+=O*3,M.cd<=0){M.cd=.9;let xe=n.find(Be=>Be.g.position.distanceTo(M.m.position)<11);xe&&r(xe,M.dmg,0)}M.t<=0&&(M.m.visible=!1)}for(let xe of _e)if(!xe.g.visible&&(xe.wait-=O,xe.wait<=0)){let[Be,Je]=ae();xe.x=Be,xe.z=Je,xe.g.position.set(Be,0,Je),xe.g.visible=!0}R&&X(O),Ct-=O,Ct<=0&&(Ct=5,g())}for(let xe of _e)xe.gem.rotation.y=ce*2,xe.gem.position.y=1.5+Math.sin(ce*3+xe.x)*.15;L!=="aiko"&&!f.team.includes(L)&&(L="aiko",et())}function Jn(O,ce){let Fe=Math.hypot(t.position.x-$t,t.position.z-Wi);$t=t.position.x,Wi=t.position.z;let xe=c.cine(),Be=xe?"aiko":L;s.showAiko&&s.showAiko(Be==="aiko");for(let pt in Ye)Ye[pt].g.visible=pt===Be;if(Be==="aiko")return;let Je=Ae(Be);pe(Be,Je),Je.g.visible=!0,Je.g.position.copy(t.position),Je.g.rotation.y=t.rotation.y;let nt=Fe>O*.8,ct=nt?Math.sin(ce*10)*.6:0,st=re>0?Math.sin(Math.min(1,re)*Math.PI):0;if(Je.g.position.y+=st*.35,Je.legs.forEach((pt,zt)=>{pt.rotation.x=zt?ct:-ct}),Je.m){if(Je.m.step(O,nt?"Walk":re>0?"Wave_Hello":"Idle"),j>0){let pt=1-j/.3,zt=Je.g.getObjectByName("upperarm_r");zt&&(zt.rotation.x-=Math.sin(pt*Math.PI)*1.5),Je.g.rotation.y+=Math.sin(pt*Math.PI)*.5}re>.6&&Sc(Je.g,Math.min(1,(re-.6)*2),!1,!1)}else Je.arms.forEach(pt=>{pt.sh.rotation.set(j>0||re>0?-2:pt.s<0?ct:-ct,0,pt.s*.12),pt.el.rotation.set(-.2,0,0)})}return et(),{data:f,gift:y,tick:Ii,pose:Jn,skill:ut,attack:J,weapon:()=>de(),field:()=>L,stats:ue,claim:Ce,kill:W,interact:C,onKey:Kt,exit:at,refresh:et,enter:Re,open:()=>S,active:()=>!!R,title:()=>Q[R.id].name+" \xB7 "+(R.id==="raid"?"Floor ":"Round ")+R.wave+(R.id==="arena"?" \xB7 "+Math.max(0,Math.ceil(R.time))+"s":"")}}var ja={dance:{need:10,base:60,name:"a slow dance",pose:"hug"},hug:{need:20,base:50,name:"a long hug",pose:"hug"},date:{need:35,base:120,name:"an evening walk together",pose:"hug"},kiss:{need:50,base:90,name:"a kiss",pose:"kiss"}},$u={kael:[1,"Trail pay came in. I would spend it all on {kind} with you."],rin:[.9,"I saved my clinic tips. Is that silly? I was hoping for {kind}."],vex:[1.3,"This is not a request. Fine, it is. {kind}. Name nothing to anyone."],taro:[.8,"The lantern money was good this week. Might I ask for {kind}?"],nila:[.8,"I played three weddings! Spend the takings with me: {kind}?"],bram:[.9,"I, uh. Built a fence. Got paid. Would you do me {kind}?"],sora:[1.2,"The frost can wait. I would trade this for {kind}."],ashen:[1.4,"Won a bet. Winner buys. I want {kind}."],lumi:[1.1,"A patron paid for a poem. I would rather pay for a memory: {kind}."],orin:[1.2,"The harbour guard pays fairly. May I request {kind}?"],marisol:[1.8,"A captain pays in full. My price for the evening air: {kind}."],kazan:[1.3,"I have more stones than uses for them. Grant me {kind}?"],rhea:[1.1,"Catch! It is yours if you can spare {kind}."],dorian:[1.7,"Money I have. Courage, less. Would you consider {kind}?"],mei:[1,"The tea house did well. Join me for {kind}, and take this."],suri:[.9,"I found pearls. Sold two. Could I have {kind}?"],zia:[1.5,"Invention sold! Allocating funds to: {kind}."]},By=[["Narrator","Someone starts to play. You sway together under the lanterns."],["Aiko","You are better at this than you said."]],Hy={dance:s=>By.concat([[s,"Only because you are leading."]]),hug:s=>[[s,"Just like this. A little longer."],["Aiko","Take your time."]],date:s=>[["Narrator","You walk the shore until the lamps come on, trading small stories."],[s,"I had a list of things to say. I only needed you here."],["Aiko","Then say them next time too."]],kiss:s=>[[s,"Are you sure?"],["Aiko","I am."],["Narrator","The village noise fades for a moment."],[s,"Worth every bit."]]};function Lp(s){let{save:e,story:t,say:n,saga:i,party:r,keep:a,add:o}=s,c=e.offers||(e.offers={day:"",done:[],total:0,log:[]}),l=()=>{let b=new Date(Date.now()-Qe.resetHour*36e5);return b.getFullYear()+"-"+(b.getMonth()+1)+"-"+b.getDate()},h=null,u=6,p=()=>{c.day!==l()&&(c.day=l(),c.done=[])},m=()=>Qe.offersOn&&c.done.length<Qe.offerCap;function g(b){let R=e.lovers[b]||0,_=Object.keys(ja).filter(A=>R>=ja[A].need);if(!_.length)return null;let E=_[(new Date().getDate()+b.length+c.total)%_.length];return{id:b,kind:E,price:Math.round(ja[E].base*$u[b][0]*(1+R/200)*Qe.offerScale/5)*5}}function x(b,R){if(u-=b,!(u>0||t.busy())&&(u=4,p(),!(!m()||h&&R(h.id)))){h=null;for(let _ in $u){if(!Dt[_]||c.done.includes(_)||!R(_))continue;let E=g(_);if(E){h=E,n(Dt[_].name+" has something to ask you. Press E / Use beside them.",3.5);return}}}}function f(b){r.data.dust+=b.price,c.done.push(b.id),c.total++,c.log.unshift({at:Date.now(),id:b.id,kind:b.kind,dust:b.price}),c.log.length=Math.min(c.log.length,30),o(b.id,4),c.total===3?(r.data.dust+=300,n("Special invitation complete: \u2726300 bonus.",3)):n("+\u2726"+b.price+" Stardust",2.5),a()}function d(b,R){i.romance(ja[b.kind].pose,R,Hy[b.kind](Dt[b.id].name),()=>f(b))}function y(b,R,_,E){let A=Dt[b.id].name,M=ja[b.kind],S=[["Accept \u2726"+b.price,()=>d(b,R)]];E||S.push(["Ask for \u2726"+Math.round(b.price*1.3),()=>{let I=(e.lovers[b.id]||0)>=M.need+15||Math.random()<.4;I&&(b.price=Math.round(b.price*1.3)),t.play([[A,I?"Deal. You are worth it.":"That is more than I have. The first offer stands, if you like."]],{done:()=>y(b,R,_,!0)})}]),S.push(["Decline",()=>{c.done.push(b.id),a(),t.play([[A,"No harm in asking. Another day, maybe."]])}],["Just talk",_]),t.choose(A+': "'+$u[b.id][1].replace("{kind}",M.name)+'"  (\u2726'+b.price+" for "+M.name+")",S.map(I=>I[0]),I=>S[I][1]())}function v(b,R,_){if(!h||h.id!==b)return!1;let E=h;return h=null,y(E,R,_,!1),!0}return{tick:x,take:v}}var ef={kael:[["I mapped a new trail this morning. Come see it sometime.","You look like you have been fighting. Sit, rest."],"So, ranger, do you track everyone this closely?","Only the ones I would hate to lose.","Come here. I have been patient all day.","That was worth every ruin I slept in."],rin:[["I patched three scouts before breakfast. Your turn?","The bakery saved you a bun. I saved it from me."],"You always patch me up so gently.","Keep getting hurt and I will run out of excuses to hold your hand.","Stop talking, hero.","Right. I have forgotten what I was doing."],vex:[["Do not stare. I am guarding, not sulking.","Your left side was open yesterday. Fix it."],"Admit it. You like having me around.","Tolerate. ...Fine. Very much tolerate.","If you tell anyone about this, we duel.","...You may tell one person."],taro:[["I lit every lantern on the east road.","Long day. The tea is still warm."],"Do you keep a lantern lit just for me?","Two, actually. In case one goes out.","May I?","I will be smiling at lanterns all night."],nila:[["New rhythm! Clap on three.","My drum says you need a break."],"Play me something slow.","Careful. Slow songs make me honest.","This one has no drum in it.","My heart is keeping terrible time."],bram:[["Fixed your gate. It was not yours. It is now.","Eat something. You are all elbows."],"Those arms could hold up a whole wall.","They would rather hold something that laughs back.","Gently, then.","Huh. I forgot to be tough."],sora:[["The sea froze for a moment when you walked by.","I sharpen the blade so I do not have to use it."],"Is it cold up there on your comet?","Not lately.","Hold still. Some things should not be rushed.","Even the frost is blushing."],ashen:[["I burned dinner. Gloriously.","Spar with me. Loser cooks."],"You run hot, do you know that?","Come closer and check.","No more teasing.","Now that is a fire I will not put out."],lumi:[["I wrote four lines about the dawn. Three are good.","The lights in the sky asked about you."],"Sing something about me.","I already have. I was too shy to perform it.","This is the last verse.","I shall need a longer song."],orin:[["The harbour is calm. So am I, mostly.","Stand behind me if the wind picks up."],"Do you ever let your guard down?","I am doing it right now.","Only if you are certain.","I have kept many oaths. This one is new."],marisol:[["The tide is kind tonight. So am I.","A captain never admits she was waiting. I was not waiting."],"Is there room on your ship for one more?","There is room by the wheel. Right beside me.","Come here, sailor. That is an order.","Best treasure I ever brought aboard."],kazan:[["I moved a boulder for you. You did not ask. Still.","Sit. The stone is warm from the sun."],"Are you always this solid?","Around you, less than I pretend.","Tell me if I am too rough.","Hm. The mountain moved."],rhea:[["The wind told me you were coming. It gossips.","Race you to the ridge?"],"Would you fly off with me?","Only if you hold on tight.","Before the wind changes.","Now I cannot keep my feet on the ground."],dorian:[["I practised a speech. I forgot it.","That coat again? It suits you. The coat I mean. And you."],"Say something dashing.","You make dashing very difficult.","May I? Properly this time.","I remember the speech now. It was about you."],mei:[["Tea first, troubles after.","I saved you the good cup."],"What blend is my favourite?","The one you drink slowly, so you stay.","You have a little something... there.","That was not tea."],suri:[["Shh. Listen to the water with me.","I found a shell shaped like a heart. Here."],"Do you ever miss the sea when you are here?","Less when you are.","Close your eyes.","I will keep that one in the shell."],zia:[["I overclocked the kettle. Do not ask.","Beep. That means hello."],"What would you do if I short-circuited your heart?","Already happened. Running on backup.","Running a very important test.","Test passed. Repeat for accuracy?"]},Np=[[-7,3],[-11,-2],[13,1],[15,-12],[-6,-13],[6,13],[-14,9],[16,9],[-3,16],[10,-17],[-17,-8],[4,19],[-20,2],[20,-2],[-9,19],[11,19],[-19,15]],Up=s=>s[Math.floor(Math.random()*s.length)];function Fp(s){let{scene:e,hero:t,save:n,story:i,say:r,keep:a,saga:o,party:c}=s,l=n.lovers||(n.lovers={});l.kael==null&&n.quest>=9&&(l.kael=60);let h={},u={},p=_=>!!c.data.roster[_],m=(_,E)=>{l[_]=Math.max(0,Math.min(100,(l[_]||0)+E)),a(),r("\u2665 "+Dt[_].name+" "+l[_]+"/100"+(E>0?" (+"+E+")":""),2.2)},g=_=>{let E=o.npc[_];return E&&E.g.visible?E:null},x=_=>g(_)||(h[_]&&h[_].g.visible?h[_]:null),f=Lp({save:n,story:i,say:r,saga:o,party:c,keep:a,add:m}),d=_=>{let E=p(_)&&x(_);return!!E&&E.g.position.distanceTo(t.position)<6};function y(_,E){c.active()||f.tick(_,d),Object.keys(ef).forEach((A,M)=>{if(!p(A)||g(A)){h[A]&&(h[A].g.visible=!1);return}let S=h[A];if(S||(S=h[A]=rr(Dt[A].look||Us[A]),S.g.position.set(Np[M][0],0,Np[M][1]),e.add(S.g),sr(S,A,s.load3d)),S.g.visible=!c.active(),!S.g.visible||S.pose!=="idle"){S.m&&S.m.step(_,"Idle");return}let I=S.g.position.distanceTo(t.position);if(I<7){let V=Math.atan2(t.position.x-S.g.position.x,t.position.z-S.g.position.z);S.g.rotation.y+=Math.atan2(Math.sin(V-S.g.rotation.y),Math.cos(V-S.g.rotation.y))*Math.min(1,_*4)}S.m&&S.m.step(_,I<3.5&&Math.sin(E*.7+M)>.6?"Wave_Hello":"Idle")})}function v(_,E,A,M){o.romance(A,E,M,()=>{m(_,A==="kiss"?6:4)})}function b(_,E){let[A,M,S,I,V]=ef[_],F=Dt[_].name,L=l[_]||0,ne="\u2665".repeat(Math.round(L/20))+"\u2661".repeat(5-Math.round(L/20)),j=[["Talk",()=>{i.play([[F,Up(A)],["Aiko",Up(["I like hearing that.","Tell me more later.","You always make me smile."])]]),(!u[_]||Date.now()-u[_]>2e4)&&(u[_]=Date.now(),m(_,4))}],["Flirt",()=>i.choose("How do you flirt with "+F+"?",["Bold","Sweet","Playful"],re=>{let q=[M,"I was hoping I would find you here.","Bet you cannot go a whole minute without smiling at me."][re];i.play([["Aiko",q],[F,re===0?S:re===1?"Then I am glad I stayed.":"Unfair. You know I will lose."]]),(!u["f"+_]||Date.now()-u["f"+_]>2e4)&&(u["f"+_]=Date.now(),m(_,8))})],["Gift \u272650",()=>{if(c.data.dust<50)return r("You need 50 Stardust for a gift.",2);c.data.dust-=50,m(_,12),i.play([[F,"For me? I will keep it close."]])}],[L>=20?"Hug":"Hug \u{1F512}20",()=>{if(L<20)return r("Grow closer first. Hugs open at 20 affection.",2.5);v(_,E,"hug",[[F,"There you are. Stay a moment."],["Aiko","As long as you like."]])}],[L>=50?"Kiss":"Kiss \u{1F512}50",()=>{if(L<50)return r("Not yet. A kiss opens at 50 affection.",2.5);v(_,E,"kiss",[[F,I],["Narrator","For a moment the whole island stood still."],[F,V]])}]];L>=90&&j.push(["Forehead kiss",()=>v(_,E,"kiss",[["Aiko","Close your eyes."],[F,"Now I am never opening them."]])]),i.choose(F+"  "+ne+"  "+L+"/100",j.map(re=>re[0]),re=>j[re][1]())}function R(){if(i.busy()||c.active())return!1;for(let _ in ef){let E=p(_)&&x(_);if(!(!E||E.g.position.distanceTo(t.position)>2.6))return n.quest===3&&_==="rin"||n.quest===8&&_==="kael"||n.quest<3?!1:(f.take(_,E,()=>b(_,E))||b(_,E),!0)}return!1}return{tick:y,interact:R,love:l}}var Gy=(s=new Date)=>new Date(s-Qe.resetHour*36e5).toDateString();function Vy(s=new Date){let e=new Date(s);e.setHours(Qe.resetHour,0,0,0),e<=s&&e.setDate(e.getDate()+1);let t=Math.ceil((e-s)/6e4);return Math.floor(t/60)+"h "+t%60+"m"}var fi={home:{name:"Marketerr Village",x:0,z:0,text:"Friends, quests and the lighthouse."},sand:{name:"Sandhaven City",x:600,z:0,ground:"#e2bc74",sky:"#f3b46a",boss:["Dune Colossus","#b9772f",1400],text:"A walled desert city. World boss: Dune Colossus."},frost:{name:"Frostpeak Town",x:-600,z:0,ground:"#dfeaf4",sky:"#9fc4e8",boss:["Rime Wyrm","#59a9e0",1800],text:"Snow roofs and ice spires. World boss: Rime Wyrm."},neon:{name:"Neon Harbor",x:0,z:600,ground:"#2a2f4a",sky:"#171033",boss:["Signal Eater","#ff3d9a",2200],text:"A night city of glowing towers. World boss: Signal Eater."},cove:{name:"Pirate Cove",x:600,z:600,ground:"#e8d29a",sky:"#5fb8e8",boss:["Drowned Admiral","#2f8f8a",2400],text:"A beach, a tall ship and Captain Marisol. World boss: Drowned Admiral."},ember:{name:"Ember Caldera",x:0,z:-600,ground:"#3a2320",sky:"#57170f",boss:["Cinder Tyrant","#ff5a1f",2800],text:"Lava fields. The hardest world boss: Cinder Tyrant."}},Pc=[["kills","Defeat 12 enemies",12],["chests","Open 2 loot chests",2],["boss","Beat a world boss",1],["burst","Use a burst 2 times",2],["love","Spend time with a companion",1]];function Op(s){let{scene:e,hero:t,foes:n,foe:i,P:r,save:a,story:o,say:c,keep:l,party:h,damage:u,burst:p,solids:m}=s,g=a.realm||(a.realm={});for(let[N,te]of Object.entries(Qe.bosses)){let $=fi[N];if(!$||!$.boss||!te)continue;let[pe,Ae,We]=$.base||($.base=$.boss.slice());$.boss=[String(te.name||pe).slice(0,30),/^#[0-9a-f]{6}$/i.test(te.color||"")?te.color:Ae,Math.max(100,Math.min(1e6,Number(te.hp)||We))],$.text=$.text.replace(pe,$.boss[0])}let x=()=>{let N=Gy();if(g.day!==N){let te=new Date(Date.now()-Qe.resetHour*36e5).getDate();g.day=N,g.tasks=[0,1,2].map($=>Pc[(te+$)%Pc.length][0]),g.count={},g.paid={},g.beat={},l()}};x();let f="home",d=null,y=0,v=null,b=0,R={},_=e.background.clone(),E=e.fog.color.clone(),A=(N,te)=>te?new Xt({color:N,emissive:N,emissiveIntensity:te}):Xn({color:N}),M=new An(1,1,1),S=new yn(.5,1,6),I=new Ln(.5,20,14),V=new Jr(.5),F=(N,te,$,pe,Ae,We,Ne,qe,tt,Et=0)=>{let D=new Ie(te,$);return D.scale.set(pe,Ae,We),D.position.set(Ne,qe,tt),D.rotation.y=Et,D.castShadow=D.receiveShadow=!0,N.add(D),D};function L(N){if(R[N])return;let te=fi[N],$=R[N]=new wt;$.position.set(te.x,0,te.z),e.add($);let pe=N.length*977,Ae=()=>(pe=pe*16807%2147483647)/2147483647,We=new Ie(new rs(52,64),A(te.ground));We.rotation.x=-Math.PI/2,We.position.y=.01,We.receiveShadow=!0,$.add(We);let Ne=(D,ut,H)=>m.push({x:te.x+D,z:te.z+ut,r:H,h:8});for(let D=0;D<26;D++){let ut=D%2?1:-1,H=ut*(9+(D%4>1?9:0)+Ae()*2),J=30-Math.floor(D/4)*8+Ae()*2,ae=4+Ae()*2,_e=3+Ae()*(N==="neon"?12:4);if(N==="cove"){let C=ut*(12+Ae()*14);F($,S,A("#8a5a32"),.5,7,.5,C,3.5,J);for(let w=0;w<6;w++){let G=w*1.047;F($,M,A("#3f9e4c"),3.2,.12,.7,C+Math.cos(G)*1.4,6.8,J-Math.sin(G)*1.4,G).rotation.z=-.25}D%3===0&&F($,M,A("#a5713f"),1.2,1,1.2,ut*8,.5,J,Ae()),Ne(C,J,.6);continue}let Ee={sand:["#d9a15b","#c98b4a","#eccb8e"],frost:["#7a5a44","#8d6a4f","#5f7894"],neon:["#1b2140","#232a52","#151a33"],ember:["#2a1a18","#40231d","#1d1210"]}[N][D%3];if(F($,M,A(Ee),ae,_e,ae,H,_e/2,J),N==="sand"&&F($,I,A(D%3?"#2f9e8f":"#ffd166"),ae*.7,ae*.6,ae*.7,H,_e,J),N==="frost"&&F($,S,A("#f4faff"),ae*1.7,2.4,ae*1.7,H,_e+1.2,J,Math.PI/6),N==="neon")for(let C=1;C<_e;C+=1.6)F($,M,A(["#ff3d9a","#4ff0ff","#ffd166"][(D+(C|0))%3],1.8),ae+.08,.18,ae+.08,H,C,J);N==="ember"&&F($,S,A("#ff5a1f",1.4),1,2+Ae()*2,1,H,_e+1,J),Ne(H,J,ae*.62)}for(let D=0;D<40;D++){let ut=Ae()*6.28,H=40+Ae()*10,J=Math.sin(ut)*H,ae=Math.cos(ut)*H,_e=1+Ae()*2.5;N==="frost"||N==="ember"?F($,S,A(N==="frost"?"#bfe6ff":"#1c1010"),_e,_e*3,_e,J,_e*1.5,ae):N==="sand"?F($,V,A("#b98a4c"),_e*1.6,_e,_e*1.6,J,_e*.3,ae):F($,M,A("#4ff0ff",1.2),.25,_e*2.5,.25,J,_e*1.25,ae)}if(N==="cove"){let D=new Ie(new Mi(50,140,72),new Xt({color:"#1f86b8",roughness:.2,metalness:.5}));D.rotation.x=-Math.PI/2,D.position.y=.02,$.add(D);let ut=A("#6b4428"),H=A("#f4ead2");for(let ae=0;ae<9;ae++)F($,M,ut,3,.18,1.5,-26,.15,8-ae*1.7);let J=new wt;J.position.set(-34,0,-12),$.add(J),F(J,M,ut,6,3,18,0,1.2,0),F(J,S,ut,6,5,3,0,1.2,11.5).rotation.x=Math.PI/2,F(J,M,ut,6.4,2,5,0,3.6,-6.5);for(let[ae,_e]of[[4,13],[-3,16]])F(J,M,ut,.4,_e,.4,0,_e/2+2,ae),F(J,M,H,7,_e*.42,.15,0,_e*.68+2,ae+.3),F(J,M,A("#1a1420"),1.6,.9,.1,.8,_e+2.2,ae);for(let ae=0;ae<14;ae++)F($,V,A("#8a8278"),2+Ae()*3,1+Ae()*2,2+Ae()*3,Math.sin(ae*.45)*47,.4,Math.cos(ae*.45)*47)}for(let D=0;D<6;D++)for(let ut of[-1,1]){let H=26-D*8;F($,M,A("#3a3140"),.14,3,.14,ut*6,1.5,H),F($,I,A(N==="neon"?"#4ff0ff":"#ffd98a",1.8),.42,.42,.42,ut*6,3.1,H)}for(let[D,ut,H]of[[-7,12,"#e4572e"],[7,2,"#2f9e8f"],[-7,-8,"#7c6cff"]]){F($,M,A("#8a5a32"),2.2,.9,1.2,D,.45,ut),F($,M,A(H),2.6,.15,1.7,D,2.2,ut);for(let J of[-1,1])F($,M,A("#5a3d22"),.1,2.2,.1,D+J,1.1,ut);for(let J=0;J<4;J++)F($,I,A(["#ff6b6b","#ffd166","#8ce99a","#ffa94d"][J]),.3,.3,.3,D-.7+J*.45,1.05,ut)}let qe=220,tt=new Float32Array(qe*3);for(let D=0;D<qe;D++)tt[D*3]=(Ae()-.5)*70,tt[D*3+1]=Ae()*12,tt[D*3+2]=(Ae()-.5)*70;let Et=new Ht;if(Et.setAttribute("position",new Zt(tt,3)),$.userData.motes=new Bi(Et,new yi({color:{sand:"#ffe2a8",frost:"#ffffff",neon:"#7ff6ff",ember:"#ff8a3c",cove:"#eaffff"}[N],size:N==="frost"?.16:.11,transparent:!0,opacity:.85,depthWrite:!1})),$.add($.userData.motes),N==="ember")for(let D=0;D<12;D++){let ut=F($,I,A("#ff6a1f",2),3+Ae()*4,.1,2+Ae()*3,(Ae()-.5)*60,.03,-34+Ae()*14);ut.castShadow=!1}for(let D of[-1,1])F($,M,A("#ffd166",.7),.5,5,.5,D*4,2.5,-14);F($,M,A("#ffd166",.7),9,.5,.6,0,5,-14),F($,V,A("#6ef3d6",2),1.2,2,1.2,7,2.2,33)}function ne(N){if(o.busy()||h.active()||!fi[N])return!1;re(),f=N;let te=fi[N];if(N!=="home"){L(N);for(let $ of n)e.remove($.g);n.length=0,s.reset&&s.reset()}return s.arrive&&s.arrive(N),t.position.set(te.x,0,te.z+(N==="home"?0:34)),s.snap&&s.snap(),r.zone=N==="home"?null:{x:te.x,z:te.z,r:48},e.background.copy(N==="home"?_:new Pe(te.sky)),e.fog.color.copy(N==="home"?E:new Pe(te.sky)),o.banner("Waypoint",te.name),!0}let j=()=>{re(),s.arrive&&s.arrive("home"),f="home",r.zone=null,t.position.set(0,0,0),s.snap&&s.snap(),e.background.copy(_),e.fog.color.copy(E),r.hp=r.max};function re(){if(d){let N=n.indexOf(d);N>=0&&n.splice(N,1),e.remove(d.g),d=null}for(let N of n.slice())N.zone&&(e.remove(N.g),n.splice(n.indexOf(N),1));v&&(v.visible=!1),b=0}function q(N,te,$){N.clear();let pe=A($),Ae=A("#fff6a8",2),We=A("#2a2030"),Ne=(qe,tt,Et,D,ut,H,J,ae)=>F(N,qe,tt,Et,D,ut,H,J,ae);if(te==="sand"){Ne(V,pe,3.6,4,2.8,0,3,0),Ne(V,pe,1.8,1.8,1.8,0,5.6,.2);for(let qe of[-1,1])Ne(V,pe,1.7,3,1.7,qe*2.6,2.4,.3),Ne(V,We,1.3,1.4,1.8,qe*.9,.7,0)}else if(te==="frost"){for(let qe=0;qe<7;qe++){let tt=2.6-qe*.28;Ne(I,pe,tt,tt,tt,Math.sin(qe*.8)*1.4,3.6-qe*.42,-qe*1.1),Ne(S,A("#dff6ff",.5),tt*.25,tt*.8,tt*.25,Math.sin(qe*.8)*1.4,3.6-qe*.42+tt*.6,-qe*1.1)}for(let qe of[-1,1])Ne(S,pe,3.4,.2,1.8,qe*2.6,3.6,-.8)}else if(te==="neon"){Ne(V,A("#1b1030"),3,3,3,0,3.6,0);for(let qe=0;qe<10;qe++){let tt=qe/10*6.28;Ne(M,A(qe%2?"#ff3d9a":"#4ff0ff",2),.35,1.6,.35,Math.sin(tt)*2.6,3.6+Math.cos(tt)*2.6,0)}}else if(te==="cove"){Ne(M,pe,2.6,3.2,1.6,0,3,0),Ne(I,A("#b9e6d8"),1.6,1.6,1.6,0,5.3,.2),Ne(M,We,3,.3,2,0,6.1,.2),Ne(M,We,1.6,.9,1.2,0,6.6,.2);for(let qe of[-1,1])Ne(M,pe,.8,2.6,.8,qe*2,3,0),Ne(M,We,.9,1.6,1,qe*.7,.8,0);Ne(M,A("#8ff0e0",1.5),.25,4,.5,2.6,3.4,1)}else{Ne(M,pe,2.6,3,1.8,0,3,0),Ne(I,pe,1.8,1.7,1.7,0,5.3,.2);for(let qe of[-1,1])Ne(S,We,.6,2,.6,qe*.9,6.4,0),Ne(M,pe,.9,3,.9,qe*2,2.8,0),Ne(M,We,1,1.6,1.1,qe*.8,.8,0),Ne(S,A("#ff8a1f",1.6),1.2,2.6,1.2,qe*1.6,4.9,-.6)}for(let qe of[-1,1])Ne(I,Ae,.34,.34,.2,qe*.42,te==="sand"?5.8:te==="neon"?3.8:te==="frost"?3.9:5.5,te==="neon"?1.45:te==="frost"?1.2:1.1)}function de(){let N=fi[f],[te,$,pe]=N.boss;d=i("boss",N.x,N.z-26,pe*Qe.bossHp/420),d.zone=f,d.r=2.6,d.v=1.6,q(d.g,f,$),y=3.5,o.banner("World Boss",te)}function ue(N,te=1){x(),g.count[N]=(g.count[N]||0)+te;for(let $ of g.tasks){let pe=Pc.find(Ae=>Ae[0]===$);!g.paid[$]&&(g.count[$]||0)>=pe[2]&&(g.paid[$]=1,h.data.dust+=100,c("Commission done: "+pe[1]+" \xB7 +100 Stardust",3),g.tasks.every(Ae=>g.paid[Ae])&&(h.data.dust+=200,c("All commissions done! +200 Stardust",3)),l())}}function ke(N){ue("kills"),N===d&&(d=null,g.beat[N.zone]=1,h.data.dust+=Qe.bossDust,h.data.books+=12,h.data.sigils+=6,h.data.essence+=80,ue("boss"),v&&(v.visible=!1),b=0,o.banner("World Boss defeated","+"+Qe.bossDust+" Stardust and materials"),l())}function et(N){if(x(),f==="home")return;let te=fi[f],$=R[f]&&R[f].userData.motes;if($&&($.rotation.y+=N*.02,$.position.y=f==="ember"?($.position.y+N*.6)%3:f==="frost"?3-performance.now()/1400%3:Math.sin(performance.now()/1700)*.4),!d&&!g.beat[f]&&!o.busy()&&t.position.z-te.z<2&&de(),!!d&&(d.g.position.y=f==="neon"?Math.sin(performance.now()/500)*.6:d.g.position.y,y-=N,y<=0&&!b&&(v||(v=new Ie(new rs(4.2,48),new kt({color:"#ff2d3d",transparent:!0,opacity:.4,depthWrite:!1})),v.rotation.x=-Math.PI/2,e.add(v)),v.position.set(t.position.x,.08,t.position.z),v.visible=!0,b=1.3,y=d.hp<400?2.6:4.2),b&&(b-=N,v.material.opacity=.25+.35*Math.abs(Math.sin(b*9)),b<=0))){b=0,v.visible=!1;for(let pe=0;pe<24;pe++){let Ae=pe/24*6.28;p(v.position.x+Math.sin(Ae)*3.6,.5,v.position.z+Math.cos(Ae)*3.6,te.boss[1],1)}Math.hypot(t.position.x-v.position.x,t.position.z-v.position.z)<4.2&&t.position.y<1&&u(d?d.dmg*1.4:20)}}return{tick:et,kill:ke,note:ue,travel:ne,home:j,status:()=>(x(),{tasks:g.tasks.map(N=>{let te=Pc.find($=>$[0]===N);return[te[1],Math.min(te[2],g.count[N]||0),te[2],!!g.paid[N]]}),beat:g.beat,reset:Vy()}),zone:()=>f,title:()=>fi[f].name+(d?" \xB7 "+fi[f].boss[0]+" "+Math.max(0,Math.round(d.hp)):"")}}var Ya=(s,e,t,n,i,r)=>Object.assign({skin:s,hair:e,top:t,trim:n,legs:i,boots:"#2b2440"},r),sa={cove:{title:"The Captain and the Sunken Star",giver:"Marisol",body:"marisol",look:Ya("#d59a74","#7a2b1c","#8c2f2f","#ffd166","#241a14",{long:!0}),reward:{dust:1600,books:30,sigils:15,join:"marisol"},steps:[["talk","Speak with Marisol at the pier",[["Marisol","So you are the girl who woke the lighthouse. I have a ship, a torn map and no crew."],["Aiko","What is at the end of the map?"],["Marisol","The Sunken Star. It fell into these waters the night my old crew scattered."],["Aiko","Then let us find your pieces."]]],["find","Recover the torn map pieces",[["Marisol","Three pieces, washed up around the cove. Bring them to me."]],3],["hunt","Clear the wreckers off the beach",[["Marisol","Wreckers. They saw the pieces shine. Keep them off my deck!"],["Aiko","Stay behind me, captain."],["Marisol","Nobody has said that to me in years. I like it."]],6],["find","Dive for the three star shards",[["Marisol","The map is whole. The shards are in the shallows."],["Marisol","When this is over, will you stay for one night by the fire? Just to talk."],["Aiko","Ask me again when we have the star."]],3],["duel","Defeat Blacktide, the mutineer",[["Blacktide","That star was promised to me, Marisol!"],["Marisol","You were promised a share. You took the whole crew."],["Aiko","Then he answers to both of us."]],1],["talk","Return the star to Marisol",[["Marisol","You gave it back. You could have kept it."],["Aiko","It was never mine."],["Marisol","Then take what is: a place on my ship, and me along with it."]]]]},sand:{title:"Water for Sandhaven",giver:"Nadim",look:Ya("#c98d6b","#2a1a10","#c58a3d","#fff0c2","#5a3d22"),reward:{dust:600,books:14,sigils:6},steps:[["talk","Speak with Nadim in the city",[["Nadim","The wells are dry. The pump stones were stolen."],["Aiko","Where did they go?"]]],["find","Collect the pump stones",[["Nadim","The thieves dropped them as they ran. Three of them."]],3],["hunt","Drive the raiders from the well",[["Nadim","They are coming back for the stones!"]],5],["talk","Tell Nadim the well is safe",[["Nadim","Listen. Water. The whole city will sleep well tonight."]]]]},frost:{title:"The Missing Lanterns",giver:"Elin",look:Ya("#f3cdb5","#e8d7a8","#3a6ea5","#f4faff","#2a4466",{long:!0,skirt:!0}),reward:{dust:600,books:14,sigils:6},steps:[["talk","Speak with Elin in the snow",[["Elin","My brother lit the road home with lanterns. They have gone out."],["Aiko","We will light them again."]]],["find","Find the frozen lanterns",[["Elin","Look along the street."]],4],["hunt","Break up the frost pack",[["Elin","Something followed the light. Be careful!"]],6],["talk","Return to Elin",[["Elin","He is home. He saw the lights from the ridge. Thank you."]]]]},neon:{title:"Signal in the Static",giver:"Juno",look:Ya("#e8bb9a","#46e0ff","#1d1f3a","#ff3d9a","#10131f",{pony:!0}),reward:{dust:700,books:16,sigils:8},steps:[["talk","Speak with Juno under the towers",[["Juno","Something is eating the signal. Half the harbour cannot call home."],["Aiko","Show me."]]],["find","Restore the relay nodes",[["Juno","Touch each node to restart it."]],3],["hunt","Purge the static swarm",[["Juno","They noticed. Here they come!"]],7],["talk","Check in with Juno",[["Juno","Full bars. You are a legend, you know that?"]]]]},ember:{title:"The Smith of the Caldera",giver:"Garron",look:Ya("#a9745a","#d8d8d8","#3a2620","#ff8a1f","#20120e",{wide:1.3,size:1.1}),reward:{dust:900,books:20,sigils:12},steps:[["talk","Speak with Garron at the forge",[["Garron","My forge is cold, and only ember ore wakes it."]]],["find","Mine the ember ore",[["Garron","Mind the lava."]],4],["hunt","Defend the forge",[["Garron","The heat draws them. Hold the line!"]],8],["talk","Return to Garron",[["Garron","Hear that hammer? Forty years, and it still sings. Take this."]]]]}};function zp(s){let{scene:e,hero:t,foes:n,foe:i,save:r,story:a,say:o,keep:c,party:l,realm:h,burst:u}=s,p=r.world||(r.world={}),m=null,g=null,x=[],f=[],d=!1,y=new _i(.35),v=new Xt({color:"#ffe08a",emissive:"#ffc43d",emissiveIntensity:2}),b=L=>p[L]||(p[L]={step:0});function R(){g&&e.remove(g.g),g=null;for(let L of x)e.remove(L);x=[];for(let L of f){let ne=n.indexOf(L);ne>=0&&n.splice(ne,1),e.remove(L.g)}f=[],d=!1}let _=()=>fi[m];function E(L){if(R(),m=sa[L]?L:null,!m)return;let ne=sa[m],j=_();g=rr(ne.look),g.g.position.set(j.x-4.5,0,j.z+22),g.g.rotation.y=0,e.add(g.g),ne.body&&sr(g,ne.body,s.load3d)}function A(){let L=sa[m],ne=b(m),j=L.steps[ne.step];if(!j||d)return;d=!0;let[re,,,q]=j,de=_();if(re==="find")for(let ue=0;ue<q;ue++){let ke=new Ie(y,v);ke.position.set(de.x+(ue%2?1:-1)*(3+ue*2.3%4),1,de.z+14-ue*9),e.add(ke),x.push(ke)}if(re==="hunt")for(let ue=0;ue<q;ue++){let ke=i(["slime","wisp","brute","rival"][ue%4],de.x+Math.sin(ue*1.7)*6,de.z+4+Math.cos(ue*1.7)*6,1.3);ke.zone=m,f.push(ke)}if(re==="duel"){let ue=i("rival",de.x,de.z-6,6);ue.zone=m,ue.g.scale.setScalar(1.6),ue.r=1.4,f.push(ue)}}function M(){let L=sa[m],ne=b(m);if(ne.step++,d=!1,c(),ne.step>=L.steps.length){let re=L.reward,q=l.data;q.dust+=re.dust,q.books+=re.books,q.sigils+=re.sigils,re.join&&l.gift(re.join),a.banner("World quest complete",L.title+" \xB7 +"+re.dust+" Stardust");return}let j=L.steps[ne.step];j[0]!=="talk"&&(a.play(j[2]),A())}function S(){if(!m||a.busy())return!1;let L=sa[m],ne=b(m);if(g.g.position.distanceTo(t.position)>3)return!1;let j=L.steps[ne.step];return j?j[0]==="talk"?(a.play(j[2],{done:M}),!0):(o(j[1],2.5),A(),!0):(a.play([[L.giver,"Good to see you again. The road is kinder since you came."]]),!0)}function I(L){let ne=f.indexOf(L);ne<0||(f.splice(ne,1),f.length||M())}function V(L,ne){if(m){g&&(g.m&&g.m.step(L,"Idle"),g.g.rotation.y=Math.atan2(t.position.x-g.g.position.x,t.position.z-g.g.position.z)),!d&&b(m).step>0&&!a.busy()&&A();for(let j=x.length-1;j>=0;j--){let re=x[j];re.rotation.y=ne*2,re.position.y=1+Math.sin(ne*3+j)*.15,Math.hypot(re.position.x-t.position.x,re.position.z-t.position.z)<1.6&&(u(re.position.x,1,re.position.z,"#ffe08a",14),e.remove(re),x.splice(j,1),o(x.length?x.length+" left":"Got them all",2),x.length||M())}}}return{arrive:E,clear:R,tick:V,interact:S,kill:I,title:()=>{if(!m)return"";let L=sa[m],ne=L.steps[b(m).step];return ne?ne[1]+(f.length>1?" ("+f.length+")":""):""}}}var Ka=new P;function di(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Ka.copy(e),Ka[n]=0,Ka.normalize();let l=.5*a/(a+o),h=1-Ka.angleTo(s)/c;return Math.sign(Ka[t])===1?h*l:o/(a+o)+l+l*(1-h)}var or=class extends An{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,g=new P,x=.5/i;for(let f=0,d=0;f<h.length;f+=3,d+=2)switch(o.fromArray(h,f),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[f+0]=l.x*Math.sign(o.x)+c.x*r,h[f+1]=l.y*Math.sign(o.y)+c.y*r,h[f+2]=l.z*Math.sign(o.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/m)){case 0:g.set(1,0,0),p[d+0]=di(g,c,"z","y",r,n),p[d+1]=1-di(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),p[d+0]=1-di(g,c,"z","y",r,n),p[d+1]=1-di(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),p[d+0]=1-di(g,c,"x","z",r,e),p[d+1]=di(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),p[d+0]=1-di(g,c,"x","z",r,e),p[d+1]=1-di(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),p[d+0]=1-di(g,c,"x","y",r,e),p[d+1]=1-di(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),p[d+0]=di(g,c,"x","y",r,e),p[d+1]=1-di(g,c,"y","x",r,t);break}}};var sn=(s,e)=>s+Math.random()*(e-s);function Bp(s,e,t,n){let i=[],r={},a=d=>r[d]||(r[d]=Xn({color:d})),o=(d,y=1.6)=>r[d+y]||(r[d+y]=new Xt({color:d,emissive:d,emissiveIntensity:y})),c=(d,y)=>new kt({color:d,transparent:!0,opacity:y,depthWrite:!1,blending:ei,side:nn}),l={box:new or(1,1,1,2,.06),cyl:new ni(.5,.5,1,20),cone:new yn(.5,1,20),ball:new Ln(.5,20,14),roof:new yn(.72,1,4),ico:new Cs(.5,0)},h=(d,y,v,b,R,_,E,A,M=e)=>{let S=new Ie(l[d]||d,typeof y=="string"?a(y):y);return S.scale.set(v,b,R),S.position.set(_,E,A),S.castShadow=!n,S.receiveShadow=!0,M.add(S),S},u=(d,y,v=0)=>{let b=new wt;return b.position.set(d,0,y),b.rotation.y=v,e.add(b),b},p=(d,y,v,b)=>t.push({x:d,z:y,r:v,h:b});function m(d,y,v,b,R){let _=u(d,y,v);h("box",b,4.2,2.6,3.4,0,1.3,0,_),h("roof",R,4.6,1.9,4,0,3.55,0,_).rotation.y=Math.PI/4,h("box","#6b4a34",.9,1.5,.12,0,.75,1.72,_);for(let E of[-1.3,1.3])h("box",o("#ffd27a",1.1),.7,.7,.1,E,1.5,1.72,_);h("box","#8d7864",.5,1.4,.5,1.2,3.6,-.6,_),p(d,y,2.4,4)}function g(d,y,v,b=1){let R=u(d,y);for(let _=0;_<4;_++)h("ico",o(v,1.3),sn(.3,.7)*b,sn(1.1,2.4)*b,sn(.3,.7)*b,sn(-.6,.6)*b,sn(.4,.9)*b,sn(-.6,.6)*b,R).rotation.set(sn(-.35,.35),sn(0,6),sn(-.35,.35));return p(d,y,.8*b),R}function x(d,y,v,b){let R=[];for(let _=0;_<d;_++){let E=new wt,A=h("box",b,.8,.03,.22,-.4,0,0,E),M=h("box",b,.8,.03,.22,.4,0,0,E);A.castShadow=M.castShadow=!1,e.add(E),R.push({g:E,l:A,rr:M,a:sn(0,6),r:y+sn(-8,8),h:v+sn(-2,3),v:sn(.12,.2),p:sn(0,6)})}i.push((_,E)=>{for(let A of R){A.a+=_*A.v,A.g.position.set(Math.cos(A.a)*A.r,A.h+Math.sin(E+A.p),Math.sin(A.a)*A.r),A.g.rotation.y=-A.a;let M=Math.sin(E*7+A.p)*.55;A.l.rotation.z=-M,A.rr.rotation.z=M}})}function f(d,y=3.4){for(let[v,b,R]of d){h("cyl","#5b4636",.14,y,.14,v,y/2,b);let _=h(new Oi(1.1,1.8,8,1),new Xt({color:R,side:nn,roughness:.8}),1,1,1,v+.65,y-1,b),E=Float32Array.from(_.geometry.attributes.position.array);i.push((A,M)=>{let S=_.geometry.attributes.position;for(let I=0;I<S.count;I++){let V=(E[I*3]+.55)/1.1;S.setZ(I,Math.sin(M*3+V*4+v)*.16*V)}S.needsUpdate=!0})}}if(s==="quest"){m(17,-9,-1.1,"#f2e3c4","#c8553d"),m(-16,13,2.3,"#e9efe2","#3f6f8f"),m(14,18,-2.5,"#f6dcc8","#7a5ea8");let d=u(0,-26);for(let b of[-2.6,2.6])h("cyl","#c0392b",.55,5.4,.55,b,2.7,0,d),p(b,-26,.45);h("box","#c0392b",7.4,.45,.7,0,5.3,0,d),h("box","#2d2a32",8.2,.3,.9,0,5.75,0,d),h("box","#c0392b",5.8,.25,.4,0,4.4,0,d);let y=u(34,-28);h("cyl","#6d4c35",2.6,8,2.6,0,4,0,y);for(let[b,R,_,E]of[[0,10,0,8],[3,8.6,1,5],[-3,8.8,-1,5.4],[0,12.4,-1,5]])h("ico","#ff9ec4",E,E*.75,E,b,R,_,y);p(34,-28,1.6,8);let v=[];for(let b=0;b<14;b++){let R=b/14*6.28;v.push(h("ball",o("#fff0a8",2),.28,.36,.28,Math.cos(R)*3.4,sn(5,7.4),Math.sin(R)*3.4,y))}i.push((b,R)=>v.forEach((_,E)=>{_.position.y+=Math.sin(R*1.5+E)*.003}));for(let b=0;b<9;b++){let R=b/9*6.28,_=-38+Math.cos(R)*7,E=26+Math.sin(R)*7,A=b%3===0?1.4:sn(3,5.2);h("cyl","#d8cdb4",1.1,A,1.1,_,A/2,E),h("box","#c4b798",1.5,.3,1.5,_,A+.1,E),p(_,E,.7,A)}g(-38,26,"#6ecbff",1.4),f([[5,-9,"#e5484d"],[-5,-9,"#5b4be0"],[13,-5,"#22a06b"]]),x(n?5:11,36,17,"#ffffff")}if(s==="survival"){let d=u(26,30,.7);h("box","#7b5335",7,1.8,2.8,0,.7,0,d).rotation.z=.16,h("cone","#7b5335",2.6,3,2.6,4.6,1.4,0,d).rotation.z=-1.4,h("cyl","#5b3d28",.3,6,.3,-.5,3.8,0,d).rotation.z=.35,h("box","#e9e2d0",.06,2.6,2.4,-1.4,4,0,d).rotation.z=.35,p(26,30,3.2,3);let y=u(-30,-26);h("cyl","#e9e2d0",3.4,9,3.4,0,4.5,0,y),h("cyl","#c0392b",3.5,1.4,3.5,0,4,0,y),h("cyl",o("#ffd166",2.4),2.2,1.3,2.2,0,9.7,0,y),h("cone","#c0392b",3.4,1.6,3.4,0,11.2,0,y),p(-30,-26,1.9,10);let v=new wt;v.position.set(0,9.7,0),y.add(v);let b=new Ie(new yn(2.6,26,24,1,!0),c("#ffe9a8",.1));b.rotation.z=Math.PI/2,b.position.x=13,v.add(b),i.push(R=>{v.rotation.y+=R*.6});for(let[R,_,E]of[[-9,-7,"#c8553d"],[-12,-2,"#3f6f8f"]])h("roof",E,3,2,3,R,1,_).rotation.y=.5,p(R,_,1.4,2);f([[-7,-3,"#ffd166"]]),x(n?4:8,30,14,"#f4f1ea")}if(s==="dungeon"){for(let v=0;v<6;v++){let b=v/6*6.28+.5,R=Math.sin(b)*12,_=Math.cos(b)*12;h("box","#4a3f70",2,.6,2,R,.3,_),h("cyl","#5a4d86",1.2,6,1.2,R,3,_),h("box","#4a3f70",1.8,.5,1.8,R,6.1,_),h("ico",o(v%2?"#8b6cff":"#ff6fa8",2.2),.7,.9,.7,R,7,_),p(R,_,.9,6)}g(-15,-4,"#8b6cff"),g(15,5,"#44e0ff"),g(3,16,"#ff5dd1",.8);let d=h("ico",o("#c58bff",2),2.6,3.4,2.6,0,9,-22),y=h(new qn(2.6,.09,8,48),o("#8b6cff",2),1,1,1,0,9,-22);i.push((v,b)=>{d.rotation.y+=v*.5,d.scale.setScalar(2.6+Math.sin(b*2.4)*.18),y.rotation.x+=v*.7,y.rotation.y+=v*.4})}if(s==="arena"){let d=new zi(new Rs(.35,.5,4,8),a("#ffffff"),n?90:260),y=new qt,v=["#ff6fd8","#6ef3d6","#ffd166","#8b6cff","#ff8a5c"].map(_=>new Pe(_)),b=[];for(let _=0;_<d.count;_++){let E=_%3,A=_/d.count*6.283*3+E*.03,M=30+E*2.2;b.push({x:Math.sin(A)*M,y:3+E*1.6,z:Math.cos(A)*M,p:sn(0,6)}),d.setColorAt(_,v[_%5])}e.add(d),i.push((_,E)=>{b.forEach((A,M)=>{y.position.set(A.x,A.y+Math.max(0,Math.sin(E*4+A.p))*.4,A.z),y.updateMatrix(),d.setMatrixAt(M,y.matrix)}),d.instanceMatrix.needsUpdate=!0});for(let _ of[30,32.2,34.4])h(new qn(_,.5,6,90),"#2e2350",1,1,1,0,2+(_-30)/2.2*1.6,0).rotation.x=Math.PI/2;let R=[[11,"#6ef3d6",11],[15,"#ff5dd1",13]].map(([_,E,A])=>{let M=h(new qn(_,.12,8,100),o(E,2),1,1,1,0,A,0);return M.castShadow=!1,M});i.push((_,E)=>R.forEach((A,M)=>{A.rotation.x=Math.PI/2+Math.sin(E*.4+M*2)*.14,A.rotation.y=Math.cos(E*.3+M)*.14}));for(let _=0;_<4;_++){let E=u(Math.sin(_*1.57+.78)*24,Math.cos(_*1.57+.78)*24),A=new Ie(new yn(2.4,16,20,1,!0),c(_%2?"#ff5dd1":"#6ef3d6",.07));A.position.y=8,E.add(A),i.push((M,S)=>{E.rotation.z=Math.sin(S*.8+_)*.22,E.rotation.x=Math.cos(S*.6+_)*.22})}}if(s==="city"){let d=u(0,-11);h("cyl","#d9d2c5",7,.8,7,0,.4,0,d),h("cyl",o("#59c9ff",.7),6.2,.1,6.2,0,.82,0,d),h("cyl","#c9c0ae",1.1,2.6,1.1,0,1.8,0,d),h("cyl","#d9d2c5",2.8,.35,2.8,0,3.1,0,d),p(0,-11,3.7,2);let y=[];for(let v=0;v<(n?30:70);v++)y.push({m:h("ball",o("#bfeaff",1.2),.13,.13,.13,0,3,0,d),a:sn(0,6.28),p:sn(0,1),r:sn(1.4,2.8)});i.push(v=>{for(let b of y)b.p=(b.p+v*.8)%1,b.m.position.set(Math.cos(b.a)*b.r*b.p,3.3+Math.sin(b.p*3.14)*1.5-b.p*2.4,Math.sin(b.a)*b.r*b.p)});for(let[v,b]of[[7,7],[-7,7],[7,-7],[-7,-7],[18,7],[-18,7],[7,18],[7,-20]])h("cyl","#3d4352",.18,3.6,.18,v,1.8,b),h("ball",o("#ffe2a0",1.8),.55,.55,.55,v,3.8,b),p(v,b,.25);for(let[v,b,R]of[[-6,-15,.5],[6,-15,-.5],[0,9,0]]){let _=u(v,b,R);h("box","#9a6b42",2.6,.18,.8,0,.6,0,_),h("box","#9a6b42",2.6,.7,.14,0,1.05,-.36,_);for(let E of[-1.1,1.1])h("box","#3d4352",.14,.6,.7,E,.3,0,_);p(v,b,1.1,.8)}for(let v=0;v<9;v++){let b=["#e5484d","#5b4be0","#e2a400","#22a06b"][v%4],R=sn(-34,34),_=sn(-34,34),E=u(R,_),A=h("ball",b,1.5,1.8,1.5,0,9,0,E),M=h("cyl","#666666",.03,3,.03,0,6.8,0,E);A.castShadow=M.castShadow=!1,i.push((S,I)=>{E.position.y=Math.sin(I*.7+v)*.8})}x(n?4:9,34,16,"#4a5066")}if(s==="drive"){let d=[];for(let v=0;v<(n?14:30);v++){let b=v%11-5,R=v%2===0,_=v%4<2?1:-1,E=new wt;h("box",["#3b82f6","#f59e0b","#10b981","#8b5cf6","#e5e7eb"][v%5],1.7,.6,3.2,0,.65,0,E),h("box","#10162a",1.45,.5,1.5,0,1.15,-.2,E),h("box",o("#fff1b8",2),1.3,.14,.08,0,.7,1.62,E),h("box",o("#ff1f4f",2),1.3,.12,.08,0,.72,-1.62,E),E.rotation.y=R?_>0?0:Math.PI:_>0?Math.PI/2:-Math.PI/2,e.add(E),d.push({g:E,along:R,dir:_,at:sn(-110,110),v:sn(7,13),off:b*22-_*(R?2:-2)})}i.push(v=>{for(let b of d)b.at+=b.dir*b.v*v,b.at>115&&(b.at=-115),b.at<-115&&(b.at=115),b.g.position.set(b.along?b.off:b.at,0,b.along?b.at:b.off)});let y=(v,b)=>{let R=document.createElement("canvas");R.width=512,R.height=256;let _=R.getContext("2d");_.fillStyle="#0b0f24",_.fillRect(0,0,512,256),_.strokeStyle=b,_.lineWidth=12,_.strokeRect(14,14,484,228),_.fillStyle=b,_.font="700 76px system-ui",_.textAlign="center",_.textBaseline="middle",_.fillText(v,256,130,440);let E=new Rn(R);return E.colorSpace=tn,new kt({map:E,side:nn})};[["MARKETERR","#6ef3d6"],["OPEN 24/7","#ff5dd1"],["SEO DINER","#ffd166"],["AUTOMATE","#8b9dff"],["AIKO \u2665","#ff6b8a"],["NOVA FM","#7ce38b"]].forEach(([v,b],R)=>{let _=y(v,b);for(let E=0;E<3;E++){let A=new Ie(new Oi(7,3.5),_);A.position.set(((R+E*2)%9-4)*22+5.4,6.5,((R*2+E*3)%9-4)*22+11),A.rotation.y=-Math.PI/2,e.add(A)}});for(let v=0;v<4;v++){let b=u((v%2?1:-1)*55,(v<2?1:-1)*55),R=new Ie(new yn(5,70,20,1,!0),c("#9db4ff",.05));R.position.y=35,R.rotation.x=Math.PI,b.add(R),i.push((_,E)=>{b.rotation.z=Math.sin(E*.35+v*1.7)*.5,b.rotation.x=Math.cos(E*.28+v)*.4})}}for(let d=0;d<18&&(s==="quest"||s==="survival");d++){let y=sn(0,6.28),v=sn(12,s==="quest"?64:46),b=Va();b.position.set(Math.cos(y)*v,.1,Math.sin(y)*v),b.scale.setScalar(sn(.3,.7)),e.add(b)}return{step(d,y){for(let v of i)v(d,y)}}}var kc=class extends qr{constructor(){super();let e=new An;e.deleteAttribute("uv");let t=new Xt({side:gn}),n=new Xt,i=new Si(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ie(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ie(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ie(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Ie(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Ie(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Ie(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ie(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let p=new Ie(e,ra(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let m=new Ie(e,ra(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new Ie(e,ra(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ie(e,ra(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let f=new Ie(e,ra(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ie(e,ra(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ra(s){let e=new kt;return e.color.setScalar(s),e}var Lt=(s,e)=>s+Math.random()*(e-s),Ai=(s,e,t)=>Math.max(e,Math.min(t,s)),zs=(s,e,t)=>new P(s,e,t),Ri={get(s){try{return JSON.parse(localStorage.getItem(s))}catch{return null}},set(s,e){try{localStorage.setItem(s,JSON.stringify(e))}catch{}}},jn=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!=null&&(n.textContent=t),n},Dc={},Hp,Gp=()=>Hp||(Hp=new or(1,1,1,4,.12)),Ja=s=>Dc[s]||(Dc[s]=Xn({color:s})),On=(s,e=1.4)=>Dc["g"+s+e]||(Dc["g"+s+e]=new Xt({color:s,emissive:s,emissiveIntensity:e})),aa={box:new An(1,1,1),ball:new Ln(.5,40,28),cone:new yn(.5,1,32),cyl:new ni(.5,.5,1,36),rock:new Jr(.5)};function ot(s,e,t,n,i,r=0,a=0,o=0,c){let l=new Ie(aa[s],Ja(e));return l.scale.set(t,n,i),l.position.set(r,a,o),l.castShadow=l.receiveShadow=!0,c&&c.add(l),l}var Ci=[{name:"Fire",c:"#ff6b35",i:"\u{1F525}"},{name:"Ice",c:"#6ecbff",i:"\u2744\uFE0F"},{name:"Lightning",c:"#c58bff",i:"\u26A1"},{name:"Water",c:"#3f8cff",i:"\u{1F4A7}"},{name:"Wind",c:"#5ff0c0",i:"\u{1F32A}\uFE0F"},{name:"Stone",c:"#e0b04a",i:"\u{1FAA8}"}],Wy={"Fire+Ice":["Melt",2.2],"Fire+Lightning":["Overload",1.9],"Ice+Lightning":["Shatter",1.7],"Fire+Water":["Vaporize",2],"Ice+Water":["Freeze",1.4],"Lightning+Water":["Electro-charge",1.8],"Fire+Wind":["Swirl",1.6],"Ice+Wind":["Swirl",1.6],"Lightning+Wind":["Swirl",1.6],"Water+Wind":["Swirl",1.6],"Fire+Stone":["Crystallize",1.3],"Ice+Stone":["Crystallize",1.3],"Lightning+Stone":["Crystallize",1.3],"Water+Stone":["Crystallize",1.3]};function qy(s,e,t){let n=t.config||{};_p(n.quest),kp();let i=Ai(Number(n.difficulty)||1,.5,3),r=t.speed||1,a=jn("div","w3"),o=jn("div","w3-hud"),c=jn("div","w3-hp"),l=jn("i"),h=jn("div","w3-note","Loading\u2026"),u=jn("div","w3-stick"),p=jn("i"),m=jn("div","w3-pad");c.appendChild(l),u.appendChild(p);let g;try{g=new qo({antialias:!0,powerPreference:"high-performance"})}catch{return e.appendChild(jn("p","g-info","This game needs 3D graphics (WebGL), which this browser has switched off.")),()=>{}}g.shadowMap.enabled=!0,g.shadowMap.type=zh,g.toneMapping=za,g.toneMappingExposure=1.05,g.domElement.className="w3-canvas",g.domElement.tabIndex=0,a.append(g.domElement,o,c,h,u,m),e.appendChild(a);let x=new qr,f=new mn(60,1,.1,400),d={quest:"#9fd3ff",survival:"#9fd3ff",dungeon:"#17132b",drive:"#141a35",arena:"#2a1b3d",city:"#bfe3ff"}[s];x.background=new Pe(d),x.fog=new Xo(d,50,170);let y={quest:{high:"#2a63e0",sun:"#ffe2a8",night:0,shafts:.8,bloom:.42,threshold:.92,sat:1.24,tint:"#fff3e6"},survival:{high:"#2a63e0",sun:"#ffe2a8",night:0,shafts:.8,bloom:.45,threshold:.92,sat:1.2,tint:"#fff3e6"},dungeon:{high:"#05030c",sun:"#8b6cff",night:.4,bloom:.85,threshold:.72,sat:1.18,tint:"#f1e6ff"},drive:{high:"#03040d",sun:"#c9d6ff",night:1,bloom:.3,threshold:.92,sat:1.25,tint:"#e8f0ff"},arena:{high:"#0b0518",sun:"#ff7ad9",night:.8,bloom:.45,threshold:.85,sat:1.22,tint:"#ffeafc"},city:{high:"#2f7ae0",sun:"#fff0c0",night:0,shafts:.7,bloom:.4,threshold:.93,sat:1.24,tint:"#fff6ea"}}[s],v=new Wr(g),b=v.fromScene(new kc,.04);v.dispose(),x.environment=b.texture,x.environmentIntensity=s==="drive"?.08:.3;let R=lp(x.fog.color,y.high,y.sun,y.night);x.add(R);let _=new ac("#dbeaff","#6a5578",1.45),E=new er("#ffedc8",2.3);E.position.set(18,30,12),x.add(_,E,E.target);let A=new er({dungeon:"#7a5cff",arena:"#ff5dd1",drive:"#4f8cff"}[s]||"#9cc8ff",.7);A.position.set(-14,12,-18),x.add(A,A.target),E.castShadow=!0,E.shadow.mapSize.set(1024,1024),Object.assign(E.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:90}),E.shadow.radius=2.5,E.shadow.bias=-4e-4,E.shadow.normalBias=.03;function M(k,le,K,fe,oe){let ge=new zi(typeof k=="string"?aa[k]:k,oe||Ja(le),K),Te=new qt;for(let be=0;be<K;be++)fe(Te,be),Te.updateMatrix(),ge.setMatrixAt(be,Te.matrix);return ge.receiveShadow=!0,x.add(ge),ge}let S=(k,le)=>{let K=Lt(0,6.283),fe=Math.sqrt(Lt(k*k,le*le));return[Math.cos(K)*fe,Math.sin(K)*fe]};function I(k){x.add(dp(k,V.level==="lite"?1800:L?3600:11e3,3));for(let le of["#ffe066","#ff8fb1","#ffffff"])M("ball",le,70,K=>{let[fe,oe]=S(5,k);K.position.set(fe,.22,oe),K.scale.setScalar(Lt(.16,.26)),K.rotation.set(0,0,0)});mp(x)}let V=fp(g,x,f,E,y),F=Ri.get("mk:w3:gfx"),L=matchMedia("(pointer:coarse)").matches,ne=!ir.includes(F),j=()=>{let k=a.clientWidth||360,le=a.clientHeight||480;V.size(k,le),f.aspect=k/le,f.updateProjectionMatrix()},re=new ResizeObserver(j);re.observe(a),j(),V.set(ne?L?"high":"ultra":F);let q=jn("button","w3-gfx");q.type="button";let de=()=>{q.textContent="Graphics: "+V.level[0].toUpperCase()+V.level.slice(1)};q.onclick=()=>{ne=!1,V.set(ir[(ir.indexOf(V.level)+1)%ir.length]),Ri.set("mk:w3:gfx",V.level),de()},de(),a.appendChild(q);let ue=0,ke=0,et=k=>{!ne||V.level==="lite"||document.hidden||k>.5||(ue++,ke+=k,!(ke<3)&&(ue/ke<34&&(V.set(ir[ir.indexOf(V.level)+1]),de()),ue=ke=0))},Ye={},N={x:0,y:0},te={},$=0,pe=.38,Ae=null,We=null,Ne=0,qe=0,tt=!1,Et=k=>{te[k]=!0},D={KeyJ:"attack",KeyK:"skill",KeyL:"dodge",KeyE:"use",KeyQ:"swap",Space:"jump"},ut=k=>{k.target.tagName!=="INPUT"&&(/^(Arrow|Space)/.test(k.code)&&k.preventDefault(),Ye[k.code]=!0,!k.repeat&&_t&&_t.onKey(k.code),!k.repeat&&D[k.code]&&Et(D[k.code]))},H=k=>{Ye[k.code]=!1};addEventListener("keydown",ut),addEventListener("keyup",H);let J=g.domElement,ae=k=>{let le=u.getBoundingClientRect(),K=(k.clientX-le.left-le.width/2)/(le.width/2),fe=(k.clientY-le.top-le.height/2)/(le.height/2),oe=Math.hypot(K,fe);oe>1&&(K/=oe,fe/=oe),N.x=K,N.y=fe,p.style.transform=`translate(${K*30}px,${fe*30}px)`};u.onpointerdown=k=>{Ae=k.pointerId,u.setPointerCapture(k.pointerId),ae(k),k.preventDefault()},u.onpointermove=k=>{k.pointerId===Ae&&ae(k)},u.onpointerup=u.onpointercancel=()=>{Ae=null,N.x=N.y=0,p.style.transform=""},J.onpointerdown=k=>{We=k.pointerId,Ne=k.clientX,qe=k.clientY,J.setPointerCapture(k.pointerId),J.focus(),k.preventDefault()},J.onpointermove=k=>{k.pointerId===We&&($-=(k.clientX-Ne)*.008,pe=Ai(pe+(k.clientY-qe)*.004,.1,1.1),Ne=k.clientX,qe=k.clientY)},J.onpointerup=J.onpointercancel=()=>{We=null};let _e={};function Ee(k,le){let K=jn("button","w3-btn",le);return K.type="button",K.onpointerdown=fe=>{fe.preventDefault(),Et(k),k==="jump"&&(tt=!0)},K.onpointerup=K.onpointerleave=K.onpointercancel=()=>{k==="jump"&&(tt=!1)},m.appendChild(K),_e[k]=K,K}let C=jn("button","w3-full","\u26F6");C.type="button",C.setAttribute("aria-label","Full screen"),C.onclick=()=>{document.fullscreenElement?document.exitFullscreen():a.requestFullscreen&&a.requestFullscreen()},a.appendChild(C);let w=0,G=(k,le=2.5)=>{h.textContent=k,h.style.display=k?"":"none",w=le},ee=[],Q=[];function ie(k,le){let K={quest:"meadow",survival:"meadow",dungeon:"stone",arena:"arena",city:"paving",drive:"night"}[s],fe=new Ie(new rs(le,128),Mc(k,K));return fe.rotation.x=-Math.PI/2,fe.receiveShadow=!0,x.add(fe),fe}function Ce(k,le){let K=pp(s==="quest"&&Math.random()<.18);K.scale.setScalar(Lt(.85,1.3)),K.rotation.y=Lt(0,6),K.position.set(k,0,le),x.add(K);let fe={x:k,z:le,r:.5,obj:K,kind:"wood",hp:3};return ee.push(fe),fe}function Se(k,le){let K=Va();K.scale.set(Lt(1.2,2.2),Lt(1,1.6),Lt(1.2,2.2)),K.rotation.y=Lt(0,6),K.position.set(k,.3,le),x.add(K);let fe={x:k,z:le,r:.8,obj:K,kind:"stone",hp:3};return ee.push(fe),fe}function Re(k,le,K,fe){for(let oe=0;oe<k;oe++){let ge=Lt(0,7),Te=Lt(K,fe);le(Math.cos(ge)*Te,Math.sin(ge)*Te)}}function at(k){x.remove(k.obj);let le=ee.indexOf(k);le>-1&&ee.splice(le,1)}function me(k,le){for(let K of ee){let fe=k.x-K.x,oe=k.z-K.z,ge=Math.hypot(fe,oe),Te=le+K.r;ge<Te&&ge>.001&&k.y<(K.h||2.5)&&(k.x=K.x+fe/ge*Te,k.z=K.z+oe/ge*Te)}}function Le(k,le,K){let fe=document.createElement("canvas");fe.width=fe.height=128;let oe=fe.getContext("2d");oe.fillStyle=k,oe.fillRect(0,0,128,128);let ge=document.createElement("canvas");ge.width=ge.height=128;let Te=ge.getContext("2d");Te.fillStyle="#000",Te.fillRect(0,0,128,128);for(let Ve=8;Ve<120;Ve+=20)for(let Pt=8;Pt<120;Pt+=20){let dt=Math.random()<(K?.45:.2);oe.fillStyle=dt?"#ffe7a8":K?"#141830":"#cfe8ff",oe.fillRect(Pt,Ve,12,13),dt&&(Te.fillStyle="#ffd27a",Te.fillRect(Pt,Ve,12,13))}let be=new Rn(fe),Ke=new Rn(ge);return be.colorSpace=Ke.colorSpace=tn,new Xt({map:be,emissiveMap:Ke,emissive:"#ffffff",emissiveIntensity:K?1.2:.25,roughness:.7})}let X=new wt;x.add(X);let W={hp:100,max:100,atk:10,vy:0,y:0,cd:0,skillCd:0,dodge:0,inv:0,el:0,face:0,swing:0},ze=null,mt={},je=null,Tt=(k,le)=>new kt({color:new Pe(k).multiplyScalar(2),transparent:!0,opacity:le,depthWrite:!1,blending:ei,side:nn}),z=new Ie(new Mi(.55,.72,40),Tt(Ci[0].c,.5));z.rotation.x=-Math.PI/2,z.position.y=.05;let De=new Ie(new Mi(.9,1.9,32,1,0,2.3),Tt("#bfe4ff",0));De.rotation.x=-Math.PI/2,De.position.y=1;let se=new Ie(new Mi(.82,1,64),Tt("#ff6b35",0));se.rotation.x=-Math.PI/2;let he=1;s!=="drive"&&X.add(z,De),x.add(se);let ve=Xu(1.5);s!=="drive"&&X.add(ve);let Ue=gp();x.add(Ue.mesh);let ft=bp(x),bt=null,Kt=0,Ct=0,on=new wt;ot("cyl","#7c6cff",.6,.9,.6,0,.75,0,on),ot("ball","#ffd9c4",.55,.55,.55,0,1.45,0,on),ot("ball","#3b2a66",.6,.4,.6,0,1.65,-.04,on),X.add(on);let $t=new wt;ot("box","#e9f1ff",.08,.06,1.1,0,0,.65,$t).material=On("#bfe4ff",1.6),ot("box","#ffd166",.3,.08,.08,0,0,.08,$t),$t.position.set(.45,1,.1),X.add($t),$t.visible=!1;function Wi(k){let le=mt[k];!le||le===je||(le.reset().fadeIn(.18).play(),je&&je.fadeOut(.18),je=le)}let Ii=!1,Jn=null,O=Ri.get("mk:w3:"+s)||{},ce=[["casual",1],["biker",2],["office",3],["saree",4],["boss",5],["gown",6],["kimono",7],["lehenga",8],["active",1],["tracksuit",2],["surf",3],["jumpsuit",4],["succubus",6]],Fe=(Ri.get("mk:w3:quest")||{}).level||1,xe=Ri.get("mk:w3:outfit")||"casual";ce.some(k=>k[0]===xe&&k[1]<=Fe)||(xe="casual");let Be=new dc;Be.setMeshoptDecoder(np);let Je="/models/aiko/"+xe+".glb";s!=="drive"&&Be.load(t.files&&t.files[Je]||Je,k=>{if(Ii)return;let le=k.scene;le.traverse(oe=>{/^HAIR_/.test(oe.name)&&!/^HAIR_long/.test(oe.name)&&(oe.visible=!1),oe.isMesh&&(oe.frustumCulled=!1,oe.castShadow=!0)}),Bu(le),V.level==="lite"&&le.traverse(oe=>{oe.userData.outline&&(oe.visible=!1)}),le.updateMatrixWorld(!0);let K=new Dn().setFromObject(le),fe=K.max.y-K.min.y;fe>.01&&(le.scale.multiplyScalar(1.75/fe),le.position.y=-K.min.y*1.75/fe),X.remove(on),X.add(le),Jn=le,ze=new ea(le);for(let oe of k.animations)mt[oe.name]=ze.clipAction(oe);Wi("Idle"),bt=ip(le),G(yt,6)},k=>{k.total&&G("Loading Aiko\u2026 "+Math.round(k.loaded/k.total*100)+"%",9)},()=>G(yt,6));let nt=(k,le)=>Be.load(k+"?v=2",K=>{if(Ii)return;let fe=K.scene;fe.traverse(oe=>{oe.isMesh&&(oe.frustumCulled=!1,oe.castShadow=!0)}),Bu(fe),V.level==="lite"&&fe.traverse(oe=>{oe.userData.outline&&(oe.visible=!1)}),fe.updateMatrixWorld(!0),le(fe,K.animations)},void 0,()=>{}),ct=zu(.003),st=[],pt=[],zt=0,T=0,B={slime:{hp:22,v:2.2,dmg:6,c:"#58d68d"},wisp:{hp:16,v:3.6,dmg:5,c:"#ffb347"},brute:{hp:60,v:1.7,dmg:14,c:"#e5626f"},boss:{hp:420,v:2,dmg:22,c:"#8e44ec"},queen:{hp:650,v:2.3,dmg:20,c:"#ff3d9a"},rival:{hp:70,v:3.4,dmg:9,c:"#ff5dd1"}};function Z(k,le,K,fe=1){let oe=B[k],ge=new wt;if(s==="quest"&&(fe*=Qe.enemyHp),k==="slime")ot("ball",oe.c,1.2,.9,1.2,0,.45,0,ge);else if(k==="wisp")ot("ball",oe.c,.7,.7,.7,0,1.3,0,ge),ot("cone","#ffd166",.5,.8,.5,0,1.9,0,ge);else if(k==="rival")ot("cyl",oe.c,.6,.9,.6,0,.75,0,ge),ot("ball","#ffd9c4",.55,.55,.55,0,1.45,0,ge),ot("box","#e9f1ff",.08,.08,1,.45,1,.4,ge);else{let Ve=k==="boss"||k==="queen"?2.4:1.3;ot("box",oe.c,Ve,Ve*1.1,Ve*.8,0,Ve*.65,0,ge),ot("ball",oe.c,Ve*.7,Ve*.7,Ve*.7,0,Ve*1.45,0,ge),ot("cone","#ffd166",Ve*.2,Ve*.5,Ve*.2,-Ve*.25,Ve*1.95,0,ge),ot("cone","#ffd166",Ve*.2,Ve*.5,Ve*.2,Ve*.25,Ve*1.95,0,ge)}let Te=k==="boss"||k==="queen"?2.4:k==="brute"?1.3:1;ot("ball","#111111",.17,.17,.1,-.18*Te,k==="slime"?.6:k==="wisp"?1.35:1.45*Te,.5*Te*(k==="rival"||k==="wisp"?.55:.75),ge),ot("ball","#111111",.17,.17,.1,.18*Te,k==="slime"?.6:k==="wisp"?1.35:1.45*Te,.5*Te*(k==="rival"||k==="wisp"?.55:.75),ge);for(let Ve of ge.children.slice()){if(Ve.geometry&&Ve.geometry.type==="PlaneGeometry")continue;if(Ve.material===Ja("#111111")){let dt=new Ie(aa.ball,On("#ffffff",1.3));dt.scale.set(.3,.3,.3),dt.position.set(.22,.22,.5),Ve.add(dt);continue}let Pt=new Ie(Ve.geometry,ct);Pt.userData.outline=!0,Pt.visible=V.level!=="lite",Ve.add(Pt)}if(ge.position.set(le,0,K),x.add(ge),ge.add(Xu(k==="boss"?4.4:k==="brute"?2.4:1.6)),k==="boss"){let Ve=new Ie(new qn(2.2,.14,8,40),On("#c58bff",2));Ve.rotation.x=Math.PI/2,Ve.position.y=.15,ge.add(Ve)}let be=ot("ball","#fff",.25,.25,.25,0,k==="boss"?6:2.6,0,ge);be.visible=!1;let Ke={kind:k,g:ge,hp:oe.hp*fe*i,v:oe.v*r,dmg:oe.dmg*i,r:k==="boss"?1.6:.6,hit:0,el:null,mark:be,slow:0};return st.push(Ke),Ke}function Y(k,le,K,fe,oe=8){for(let ge=0;ge<oe;ge++){let Te=ot("ball",fe,.2,.2,.2,k,le,K);Te.material=On(fe,1.8),Te.castShadow=!1,x.add(Te),pt.push({m:Te,v:zs(Lt(-4,4),Lt(1,5),Lt(-4,4)),t:.45})}}function U(k,le,K){if(le*=W.mul||1,Math.random()<(W.crit||0)&&(le*=1+(W.critd||.5)),K!=null){if(k.el!=null&&k.el!==K){let fe=Wy[[k.el,K].sort().map(oe=>Ci[oe].name).join("+")];if(fe){if(le*=fe[1],fe[0]==="Freeze"&&(k.slow=5),fe[0]==="Crystallize"&&(W.shield=Math.max(W.shield||0,W.max*.12)),fe[0]==="Swirl")for(let oe of st)oe!==k&&oe.g.position.distanceTo(k.g.position)<5&&(oe.hp=Math.max(1,oe.hp-le*.5),oe.hit=.15);G(fe[0]+"!",1),Y(k.g.position.x,1.5,k.g.position.z,"#ffffff",14)}k.el=null,k.mark.visible=!1}else k.el=K,k.mark.material=Ja(Ci[K].c),k.mark.visible=!0;K===1&&(k.slow=2.5)}ft.add(k.g.position.x,k.kind==="boss"?5:2.1,k.g.position.z,le,K!=null?Ci[K].c:"#ffffff"),Ct=.045,Kt=Math.max(Kt,.12),k.hp-=le,k.hit=.15,Y(k.g.position.x,1,k.g.position.z,B[k.kind].c,4),k.hp<=0&&(pt.push({m:k.g,v:zs(0,1.5,0),t:.32,die:.32,s:k.g.scale.x}),Y(k.g.position.x,1.2,k.g.position.z,"#ffffff",10),st.splice(st.indexOf(k),1),zt++,T+=k.kind==="queen"?2500:k.kind==="boss"?1e3:k.kind==="brute"?60:k.kind==="rival"?150:25,rt(k))}function Me(k){if(!(W.inv>0||ye)){if(k*=1-(W.guard||0),W.shield>0){let le=Math.min(W.shield,k);W.shield-=le,k-=le}if(W.hp-=k,W.inv=.7,Kt=.35,Y(X.position.x,1.2,X.position.z,"#ff3355"),W.hp<=0){if(_t&&_t.active())return _t.exit("You fell. Rest up and try again.");if(Vt&&Vt.zone()!=="home")return Vt.home(),G("You fell. A waypoint brought you home.",4);W.hp=0,Xe("You fell.")}}}let ye=!1;function Xe(k){ye||(ye=!0,G(k,99),t.over(Math.round(T)))}let He=()=>{},rt=()=>{},lt=()=>{},Ge=()=>"",yt="",Nt=60,Bt=!1,wn=!1,Ut=!1,it=(k,le)=>{let K=new wt;return ot("box","#b9792f",1.2,.7,.8,0,.35,0,K),ot("box","#ffd166",1.25,.15,.85,0,.75,0,K),K.position.set(k,0,le),x.add(K),{g:K,x:k,z:le}},Pi=(k,le,K)=>{let fe=new wt;return ot("cyl",K,.7,1.1,.7,0,.9,0,fe),ot("ball","#f1c7a5",.6,.6,.6,0,1.75,0,fe),ot("cone","#ffd166",.35,.6,.35,0,3,0,fe).rotation.x=Math.PI,fe.position.set(k,0,le),x.add(fe),ee.push({x:k,z:le,r:.5}),{g:fe,x:k,z:le}},Ft=(k,le=2.4)=>Math.hypot(X.position.x-k.x,X.position.z-k.z)<le,zn=k=>{for(O.xp=(O.xp||0)+k,O.level=O.level||1;O.xp>=O.level*100;)O.xp-=O.level*100,O.level++,W.max+=12,W.hp=W.max,W.atk+=2,G("Level "+O.level+"! New power.",2.5)},rn=null,En=null,_t=null,Gt=null,Vt=null,Bn=null,ln=0,Zn=[];if(s==="quest"){Nt=70,Ut=!0,ie("#86d86a",74);let k=Hu(240,"#1666c4","#43d6d0");k.position.y=-.4,x.add(k),I(70);let le=new Ie(new Mi(72,78,64),Ja("#ffe3a3"));le.rotation.x=-Math.PI/2,le.position.y=-.15,x.add(le);for(let[ge,Te]of[[9,9],[-9,7],[7,-14]])ot("cyl","#6b5a4a",.2,2.4,.2,ge,1.2,Te,x),ot("box","#ffd166",.5,.6,.5,ge,2.6,Te,x).material=On("#ffc44d",1.6);Re(60,Ce,10,68),Re(30,Se,8,68);let K=ot("cyl","#c9b8a0",5,9,5,-24,4.5,-20);x.add(K),ee.push({x:-24,z:-20,r:2.6,h:9}),ot("cyl","#b39c7d",6,.6,6,-24,9.2,-20,x),O.level=O.level||1,O.quest=O.quest||0,O.n=O.n||0,O.chests=O.chests||[],W.max=100+(O.level-1)*12,W.hp=W.max,W.atk=10+(O.level-1)*2;let fe=Math.max(1,Number(n.quest_kills)||6),oe=Ai(Number(n.boss_hp)||1,.5,4);En=()=>{rn=yp({solids:ee,load3d:nt,scene:x,hero:X,foes:st,foe:Z,hurt:U,save:O,P:W,story:Hn,chest:it,burst:Y,gain:zn,goal:fe,bossHp:oe,queenHp:B.queen.hp*oe*i,aura:z,paused:()=>!!(_t&&_t.active())||!!(Vt&&Vt.zone()!=="home"),framed:ge=>a.classList.toggle("w3-kiss",ge),keep:()=>Ri.set("mk:w3:quest",O),addScore:ge=>{T+=ge},solid:(ge,Te)=>ee.push({x:ge,z:Te,r:.5})}),He=rn.update,rt=rn.kill,lt=rn.use,Ge=()=>"Lv "+O.level+" \xB7 "+rn.title()+" \xB7 Score "+Math.round(T)}}if(s==="dungeon"){Nt=17,ie("#3a3357",19),_.intensity=1.2,E.intensity=1.3;for(let oe=0;oe<8;oe++){let ge=oe/8*6.283,Te=Math.sin(ge)*17.4,be=Math.cos(ge)*17.4;if(ot("cyl","#2b2444",.35,2.6,.35,Te,1.3,be,x),ot("cone","#ff9a3c",.6,1,.6,Te,3,be,x).material=On("#ff8a2a",2.2),oe%2===0){let Ke=new Si("#ff8a3c",40,16);Ke.position.set(Te*.9,3,be*.9),x.add(Ke)}}let k=new Ie(new Mi(6,6.4,48),On("#8b6cff",1.6));k.rotation.x=-Math.PI/2,k.position.y=.03,x.add(k);for(let oe=0;oe<70;oe++){let[ge,Te]=S(3,18),be=Va("#6a5f95",!1);be.position.set(ge,.03,Te),be.scale.setScalar(Lt(.12,.42)),be.rotation.y=Lt(0,6),x.add(be)}let le=Mc("#6a5c96","stone");for(let oe=0;oe<34;oe++){let ge=oe/34*Math.PI*2,Te=ot("box","#554b7d",3.6,Lt(2.5,4),1.4,Math.sin(ge)*19,1.5,Math.cos(ge)*19,x);Te.geometry=Gp(),Te.material=le,Te.rotation.y=ge}let K=0,fe=2;He=oe=>{if(st.length||(fe-=oe,fe>0))return;fe=2.5,K&&(W.hp=Math.min(W.max,W.hp+W.max*.3),W.atk+=1.5,T+=K*100),K++;let ge=1+K*.14;if(K%5===0)Z("boss",0,-12,K/8);else for(let Te=0;Te<Math.min(12,2+K);Te++){let be=Lt(0,7);Z(["slime","wisp","brute"][Math.floor(Lt(0,Math.min(3,1+K/2)))],Math.cos(be)*14,Math.sin(be)*14,ge)}G(K%5===0?"Floor "+K+": boss":"Floor "+K,2)},Ge=()=>"Floor "+K+" \xB7 Enemies "+st.length+" \xB7 Score "+Math.round(T),yt="Clear each floor. Every 5th floor has a boss.",W.stat=()=>({floor:K})}if(s==="survival"){Nt=50,wn=!0,ie("#86c06c",54),I(52);let k=Hu(240,"#14589e","#3cc4c4");k.position.y=-.4,x.add(k),Re(55,Ce,6,50),Re(28,Se,8,50);let le=0,K=0,fe=0,oe=0,ge=!1,Te=0,be=[],Ke=[],Ve=45,Pt=35,dt=Mt=>{Mt.kind==="wood"?(le+=3,W.woodTotal=(W.woodTotal||0)+3):K+=2,T+=5,at(Mt),G("+"+(Mt.kind==="wood"?"3 wood":"2 stone"),1),setTimeout(()=>{Ii||Re(1,Mt.kind==="wood"?Ce:Se,16,48)},15e3)};W.chop=()=>{let Mt=zs(Math.sin(W.face),0,Math.cos(W.face));for(let Ze of ee.slice()){if(!Ze.kind)continue;let ht=Ze.x-X.position.x,Ot=Ze.z-X.position.z,jt=Math.hypot(ht,Ot);if(jt<2.6&&(ht*Mt.x+Ot*Mt.z)/(jt||1)>.2){Ze.hp--,Y(Ze.x,1,Ze.z,Ze.kind==="wood"?"#8a5a34":"#8d91a3",6),Ze.hp<=0&&dt(Ze);return}}};let Qt=()=>[X.position.x+Math.sin(W.face)*2.2,X.position.z+Math.cos(W.face)*2.2],fn={wall:()=>{if(le<5)return G("A wall needs 5 wood");le-=5;let[Mt,Ze]=Qt(),ht=ot("box","#a9743f",1.8,1.8,1.8,Mt,.9,Ze,x);ht.geometry=Gp(),ee.push({x:Mt,z:Ze,r:1,obj:ht})},fire:()=>{if(le<8)return G("A campfire needs 8 wood");le-=8;let[Mt,Ze]=Qt();ot("cyl","#5b3a22",1.2,.3,1.2,Mt,.15,Ze,x),ot("cone","#ff8c2a",.8,1.2,.8,Mt,.8,Ze,x);let ht=new Si("#ff9a3c",20,14);ht.position.set(Mt,2,Ze),x.add(ht),Ke.push({x:Mt,z:Ze})},turret:()=>{if(le<10||K<8)return G("A turret needs 10 wood and 8 stone");le-=10,K-=8;let[Mt,Ze]=Qt();ot("cyl","#6b708a",1.2,1.4,1.2,Mt,.7,Ze,x),ot("ball","#6ef3d6",.7,.7,.7,Mt,1.7,Ze,x),ee.push({x:Mt,z:Ze,r:.7}),be.push({x:Mt,z:Ze,cd:0})}};W.builds=fn,He=Mt=>{fe+=Mt;let Ze=fe%(Ve+Pt),ht=Ze>Ve;if(ht!==ge)if(ge=ht,ge)G("Night falls. Defend yourself!",3);else{oe++,T+=1e3,G("Sunrise. You survived night "+oe+".",3);for(let At of st.splice(0))x.remove(At.g)}let Ot=ge?.25:1;_.intensity+=(1.7*Ot-_.intensity)*Mt,E.intensity+=(1.4*Ot-E.intensity)*Mt,x.background.lerp(new Pe(ge?"#0c1230":"#9fd3ff"),Mt),x.fog.color.copy(x.background);let jt=R.material.uniforms;if(jt.night.value+=((ge?1:0)-jt.night.value)*Mt,jt.high.value.lerp(new Pe(ge?"#02030d":"#2a63e0"),Mt),k.material.uniforms.glint.value=ge?.35:1,ge&&(Te-=Mt,Te<=0&&st.length<6+oe*2)){let At=Lt(0,7);Z(["slime","slime","wisp","brute"][Math.floor(Lt(0,Math.min(4,2+oe)))],Ai(X.position.x+Math.cos(At)*18,-48,48),Ai(X.position.z+Math.sin(At)*18,-48,48),1+oe*.15),Te=Math.max(1,3-oe*.3)}for(let At of be){if(At.cd-=Mt,At.cd>0)continue;let hn=st.find(ps=>Math.hypot(ps.g.position.x-At.x,ps.g.position.z-At.z)<12);hn&&(At.cd=1,Y(hn.g.position.x,1.5,hn.g.position.z,"#6ef3d6",5),U(hn,9))}for(let At of Ke)Ft(At,3.5)&&(W.hp=Math.min(W.max,W.hp+4*Mt))},Ge=()=>(ge?"\u{1F319} Night ":"\u2600\uFE0F Day ")+(oe+1)+" \xB7 Wood "+le+" \xB7 Stone "+K+" \xB7 Score "+Math.round(T),yt="Attack trees and rocks to gather. Build before night.",W.stat=()=>({woodTotal:W.woodTotal||0,nights:oe})}if(s==="arena"){Nt=20,ie("#4b3a6b",22);let k=new Ie(new qn(21,.3,8,80),On("#ff5dd1",1.8));k.rotation.x=Math.PI/2,k.position.y=.5,x.add(k);for(let[fe,oe]of[[6,"#6ef3d6"],[13,"#8b6cff"]]){let ge=new Ie(new Mi(fe,fe+.25,64),On(oe,1.5));ge.rotation.x=-Math.PI/2,ge.position.y=.03,x.add(ge)}for(let fe=0;fe<16;fe++){let oe=fe/16*6.283,ge=Math.sin(oe)*26,Te=Math.cos(oe)*26;ot("box","#2e2350",4,5,4,ge,2.5,Te,x),ot("box","#6ef3d6",.4,6,.4,ge*.9,3,Te*.9,x).material=On(["#6ef3d6","#ff5dd1","#ffd166"][fe%3],2)}for(let[fe,oe]of[[8,8],[-8,8],[8,-8],[-8,-8]])ot("cyl","#8173ab",2,3.5,2,fe,1.75,oe,x),ee.push({x:fe,z:oe,r:1.1});let le=0,K=2;He=fe=>{if(st.length||(K-=fe,K>0))return;K=3,le&&(T+=500,W.hp=W.max),le++;let oe=Math.min(6,1+Math.ceil(le/2));for(let ge=0;ge<oe;ge++){let Te=ge/oe*6.28+3.14;Z("rival",Math.sin(Te)*16,Math.cos(Te)*16,1+le*.12)}G("Round "+le,2)},Ge=()=>"Round "+le+" \xB7 Rivals "+st.length+" \xB7 Score "+Math.round(T),yt="Beat the rival bots. Mix elements for big damage.",W.stat=()=>({round:le})}if(s==="city"){Nt=46,Bt=!0,ie("#b9c4cf",52),Re(36,Ce,38,50);for(let Te=-40;Te<=40;Te+=40)ot("box","#5c6470",100,.05,6,0,.03,Te,x),ot("box","#5c6470",6,.06,100,Te,.03,0,x);let k=(Te,be,Ke,Ve)=>{let Pt=document.createElement("canvas");Pt.width=512,Pt.height=96;let dt=Pt.getContext("2d");dt.fillStyle="#17130f",dt.fillRect(0,0,512,96),dt.fillStyle="#fff",dt.font="600 44px system-ui",dt.textAlign="center",dt.textBaseline="middle",dt.fillText(Te,256,50,490);let Qt=new As(new ss({map:new Rn(Pt)}));Qt.scale.set(8,1.5,1),Qt.position.set(be,Ke,Ve),x.add(Qt)},K=[["Websites","/studio","#5b4be0"],["SEO","/landing-pages/seo","#22a06b"],["Automation","/landing-pages/automation","#e2a400"],["E-commerce","/landing-pages/ecommerce-operations","#e5484d"],["Projects","/work","#3b82f6"],["Start a project","/start-a-project","#d946a6"],["All games","/play","#0ea5a5"],["About","/about","#8a5a34"]].map(([Te,be,Ke],Ve)=>{let Pt=Ve/8*6.283+.39,dt=Math.sin(Pt)*30,Qt=Math.cos(Pt)*30,fn=7+Ve%3*2;return ot("box",Ke,7,fn,7,dt,fn/2,Qt,x).material=Le(Ke,fn),ot("box","#f4f1ea",7.6,.4,7.6,dt,fn+.2,Qt,x),ee.push({x:dt,z:Qt,r:4.2,h:fn}),k(Te,dt,fn+1.4,Qt),{name:Te,url:be,x:dt*.82,z:Qt*.82}}),fe=[];Re(20,(Te,be)=>{let Ke=ot("rock","#ffd166",.8,.8,.8,Te,1,be,x);fe.push(Ke)},5,24);let oe=0,ge=null;He=Te=>{oe+=Te;for(let Ke of fe)Ke.rotation.y+=Te*2,Ke.visible&&Ft(Ke.position,1.3)&&(Ke.visible=!1,T+=100,Y(Ke.position.x,1,Ke.position.z,"#ffd166"),t.score(T),fe.every(Ve=>!Ve.visible)&&(T+=Math.max(0,Math.round(3e3-oe*10)),Xe("All stars collected!")));let be=K.find(Ke=>Ft(Ke,3.5));be!==ge&&(ge=be,be&&G("Press Use to visit "+be.name,3))},lt=()=>{ge&&location.assign(ge.url)},Ge=()=>"Stars "+fe.filter(Te=>!Te.visible).length+"/20 \xB7 Score "+Math.round(T),yt="Explore marketerr City. Collect stars and visit the buildings.",W.stat=()=>({stars:fe.filter(Te=>!Te.visible).length})}if(s==="drive"){Bt=!0,Nt=118,ie("#232844",175);let k=Mc("#2b3150","night");for(let Ze=-5;Ze<=5;Ze++)ot("box","#3a4160",240,.05,8,0,.03,Ze*22,x).material=k,ot("box","#3a4160",8,.06,240,Ze*22,.03,0,x).material=k;let le=["#6c5ce7","#00b894","#e17055","#0984e3","#fd79a8"],K=["#2a2f55","#33294f","#1f3352"].map(Ze=>Le(Ze,10,!0));_.intensity=1.1,E.intensity=.9,M("box","",520,(Ze,ht)=>{let Ot=ht%10-5,jt=-115+Math.floor(ht/20)*9;Ze.rotation.set(0,ht%20<10?0:Math.PI/2,0),Ze.position.set(ht%20<10?Ot*22:jt,.07,ht%20<10?jt:Ot*22),Ze.scale.set(.25,.02,3)},On("#ffe9a3",.9)),M("ball","",100,(Ze,ht)=>{Ze.position.set((ht%10-5)*22+4.3,4.2,(Math.floor(ht/10)-5)*22+4.3),Ze.rotation.set(0,0,0),Ze.scale.setScalar(.8)},On("#ffd28a",2.5)),M("cyl","#3a3f5c",100,(Ze,ht)=>{Ze.position.set((ht%10-5)*22+4.3,2.1,(Math.floor(ht/10)-5)*22+4.3),Ze.rotation.set(0,0,0),Ze.scale.set(.18,4.2,.18)});for(let Ze=-5;Ze<5;Ze++)for(let ht=-5;ht<5;ht++){let Ot=Ze*22+11,jt=ht*22+11,At=Lt(5,18);ot("box","#222744",11,At,11,Ot,At/2,jt,x).material=K[Math.floor(Lt(0,K.length))],ot("box",le[Math.floor(Lt(0,5))],11.3,.25,11.3,Ot,At,jt,x).material=On(le[Math.floor(Lt(0,5))],1.6),ee.push({x:Ot,z:jt,r:6.4,h:At})}X.remove(on);let fe=new Nn({color:"#e81e5a",metalness:.65,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMap:b.texture,envMapIntensity:.7}),oe=new Nn({color:"#0a1020",metalness:.9,roughness:.04,envMap:b.texture,envMapIntensity:.45}),ge=(Ze,ht,Ot,jt,At,hn,ps)=>{let ca=new Ie(new or(ht,Ot,jt,6,ps),Ze);return ca.position.set(0,At,hn),ca.castShadow=ca.receiveShadow=!0,X.add(ca),ca};ge(fe,1.85,.55,3.5,.66,0,.24),ge(fe,1.7,.3,1.3,.9,1,.14),ge(oe,1.45,.55,1.65,1.12,-.25,.26),ge(fe,1.3,.12,1,1.42,-.35,.05);let Te=[],be=new Xt({color:"#0b0b0f",roughness:.85}),Ke=new Xt({color:"#cfd6e6",metalness:1,roughness:.2});for(let[Ze,ht]of[[-1,1.15],[1,1.15],[-1,-1.15],[1,-1.15]]){let Ot=new wt,jt=new wt;Ot.position.set(Ze*.93,.42,ht),Ot.add(jt),X.add(Ot);let At=new Ie(new qn(.3,.13,14,32),be);At.rotation.y=Math.PI/2,jt.add(At);for(let hn=0;hn<5;hn++){let ps=new Ie(aa.box,Ke);ps.scale.set(.1,.52,.07),ps.rotation.x=hn/5*Math.PI,jt.add(ps)}Te.push({steer:Ot,spin:jt,front:ht>0})}ot("box","#fff6c2",1.4,.2,.1,0,.75,1.72,X).material=On("#fff1b8",1.6),ot("box","#ff2050",1.5,.16,.1,0,.78,-1.72,X).material=On("#ff1f4f",1.5),ot("box","#6ef3d6",1.9,.06,3.1,0,.36,0,X).material=On("#38ffd2",.8),ot("box","#ff3b6b",1.9,.1,.5,0,1.15,-1.55,X);let Ve=new $r("#fff1c4",30,40,.55,.6);Ve.position.set(0,1.2,1.6),Ve.target.position.set(0,0,14),X.add(Ve,Ve.target);let Pt=ot("cyl","#6ef3d6",4,30,4,0,15,0,x);Pt.material=new kt({color:"#6ef3d6",transparent:!0,opacity:.35});let dt=0,Qt=60,fn=0,Mt=()=>{Pt.position.set(Math.round(Lt(-4,4))*22,15,Math.round(Lt(-4,4))*22)};Mt(),W.drive=Ze=>{let ht=(Ye.KeyW||Ye.ArrowUp?1:0)-(Ye.KeyS||Ye.ArrowDown?1:0)-N.y,Ot=(Ye.KeyD||Ye.ArrowRight?1:0)-(Ye.KeyA||Ye.ArrowLeft?1:0)+N.x;dt+=Ai(ht,-1,1)*24*Ze,dt*=Math.pow(.45,Ze),dt=Ai(dt,-10,32*r),W.face-=Ai(Ot,-1,1)*Ze*2.2*Ai(dt/8,-1,1),X.rotation.y=W.face;let jt=X.position.x+Math.sin(W.face)*dt*Ze,At=X.position.z+Math.cos(W.face)*dt*Ze;X.position.x=jt,X.position.z=At,me(X.position,1.2),Math.hypot(X.position.x-jt,X.position.z-At)>.01&&(dt*=.9);for(let hn of Te)hn.spin.rotation.x+=dt*Ze/.4,hn.front&&(hn.steer.rotation.y=-Ai(Ot,-1,1)*.45);W.speed=Math.abs(dt),$+=Math.atan2(Math.sin(W.face-$),Math.cos(W.face-$))*Math.min(1,Ze*3)},He=Ze=>{Qt-=Ze,Math.hypot(X.position.x-Pt.position.x,X.position.z-Pt.position.z)<4&&(fn++,T+=300+Math.round(Qt)*5,Qt=Math.min(60,Qt+18-Math.min(10,fn*i*.6)),G("Delivered! Next drop is lit.",2),Mt()),Qt<=0&&(Qt=0,Xe("Out of time."))},Ge=()=>{let Ze=Math.round(Math.hypot(X.position.x-Pt.position.x,X.position.z-Pt.position.z));return"\u23F1 "+Math.ceil(Qt)+"s \xB7 Drops "+fn+" \xB7 "+Ze+" m \xB7 "+Math.round(Math.abs(dt)*4)+" km/h"},yt="Drive to the glowing beacon before time runs out.",W.stat=()=>({drops:fn})}let ki={quest:[{color:"#ffb3d1",n:260,size:.2,fall:.55,sway:1.4,additive:!1},{color:"#fff2a8",n:120,size:.16,fall:-.2,sway:.8,high:5,bright:1.6}],survival:[{color:"#d8ff7a",n:170,size:.2,fall:-.1,sway:1.2,high:5,bright:2}],dungeon:[{color:"#ff8a3a",n:260,size:.17,fall:-1.1,sway:.9,spread:18,high:8,bright:2.2},{color:"#9d7bff",n:90,size:.24,fall:-.3,sway:.6,spread:18,bright:1.6}],arena:[{color:"#ff6fd8",n:180,size:.2,fall:-.9,sway:.5,bright:2},{color:"#6ef3d6",n:180,size:.2,fall:-.6,sway:.5,bright:2}],city:[{color:"#fff3b0",n:160,size:.18,fall:.25,sway:1,bright:1.6}],drive:[{color:"#8fb4ff",n:900,size:.13,fall:17,sway:.2,spread:30,high:16}]}[s].map(k=>{let le=hp(k);return x.add(le.points),le});if(s!=="drive"?(Bt||(Ee("attack","\u2694\uFE0F"),Ee("skill","\u{1F525}"),Ee("swap","Fire"),Ee("dodge","Dodge")),Ee("jump","Jump"),(s==="quest"||s==="city")&&Ee("use","Use"),s==="survival"&&(Ee("wall","Wall 5\u{1FAB5}"),Ee("fire","Fire 8\u{1FAB5}"),Ee("turret","Turret"))):u.title="Up to accelerate, left and right to steer",s==="quest"){let k=jn("select","w3-outfit");k.setAttribute("aria-label","Outfit");for(let[K,fe]of ce){let oe=jn("option","",K+(fe>Fe?" (level "+fe+")":""));oe.value=K,oe.disabled=fe>Fe,k.appendChild(oe)}k.value=xe,k.onchange=()=>{Ri.set("mk:w3:outfit",k.value),G("Outfit saved. It shows when you next start.",3)},a.appendChild(k);let le=jn("button","w3-bank","Finish & save score");le.type="button",le.onclick=()=>Xe("Run finished. Your progress is saved."),a.appendChild(le)}let Za=Bp(s,x,ee,V.level==="lite"),Hn=vp(s,a,W.stat,()=>{T+=250});if(En){En(),_t=Dp({load3d:nt,scene:x,hero:X,foes:st,foe:Z,hurt:U,P:W,save:O,story:Hn,box:a,burst:Y,say:G,gain:zn,chest:it,keep:()=>Ri.set("mk:w3:quest",O),pause:()=>Hn.cine()||ye,reset:rn.reset,npc:()=>rn.npc,zones:fi,realm:()=>Vt,note:oe=>Vt&&Vt.note(oe),press:Et,showAiko:oe=>{bt&&bt.root?bt.root.visible=oe:Jn&&(Jn.visible=oe)},cinema:(oe,ge,Te,be)=>{ln=2.4,Hn.banner(Te,be),a.classList.add("w3-ulting"),oe.forEach((Ke,Ve)=>{let Pt=new Ie(new ni(1,1,1,48,1,!0),new kt({color:Ke,transparent:!0,opacity:.3,side:nn,depthWrite:!1,blending:ei}));Pt.position.copy(X.position),x.add(Pt),Zn.push({m:Pt,t:-Ve*.35})})}}),Gt=Fp({load3d:nt,scene:x,hero:X,save:O,story:Hn,say:G,saga:rn,party:_t,keep:()=>Ri.set("mk:w3:quest",O)}),Vt=Op({scene:x,hero:X,foes:st,foe:Z,P:W,save:O,story:Hn,say:G,party:_t,damage:Me,burst:Y,solids:ee,reset:rn.reset,arrive:oe=>Bn&&Bn.arrive(oe),snap:()=>{ri.set(X.position.x,X.position.y+1.3,X.position.z),$=Bs=Math.PI},keep:()=>Ri.set("mk:w3:quest",O)}),Bn=zp({load3d:nt,scene:x,hero:X,foes:st,foe:Z,save:O,story:Hn,say:G,party:_t,realm:Vt,burst:Y,keep:()=>Ri.set("mk:w3:quest",O)});let[k,le,K,fe]=[He,rt,lt,Ge];He=oe=>{Vt.zone()!=="home"?(Vt.tick(oe),Bn.tick(oe,Fn.value)):_t.active()||k(oe)},rt=oe=>{_t.kill(oe),Vt.kill(oe),Bn.kill(oe),!_t.active()&&Vt.zone()==="home"?le(oe):zn(oe.kind==="boss"?400:18)},lt=()=>{if(Hn.busy())return Hn.advance();if(!_t.interact()&&!(Vt.zone()!=="home"&&Bn.interact())){if(Gt.interact())return Vt.note("love");Vt.zone()==="home"&&K()}},Ge=()=>(_t.active()?"Lv "+O.level+" \xB7 "+_t.title()+" \xB7 Score "+Math.round(T):Vt.zone()!=="home"?"Lv "+O.level+" \xB7 "+Vt.title()+(Bn.title()?" \xB7 \u25B8 "+Bn.title():""):fe())+(W.shield>1?" \xB7 \u{1F6E1} "+Math.round(W.shield):"")}let Lc=0,tf=performance.now(),Nc=0,Bs=$,oa=pe,ri=zs(0,1.3,0);function nf(k){if(Ii)return;Lc=requestAnimationFrame(nf);let le=(k-tf)/1e3,K=Ai(le,0,.05);tf=k,Ct>0&&(Ct-=K,K*=.15),(ze||s==="drive")&&et(le),Fn.value+=K,Hn.step(K),Za.step(K,Fn.value);let fe=Hn.cine();if(fe&&(te.jump||te.use||te.attack)&&Hn.advance(),rn&&rn.tick(K,Fn.value),_t&&_t.tick(K,Fn.value,fe||ye),Gt&&Gt.tick(K,Fn.value),w>0&&(w-=K,w<=0&&!ye&&(h.style.display="none")),fe&&Wi("Idle"),!ye&&!fe&&!(_t&&_t.open())){W.inv-=K,W.cd-=K,W.skillCd-=K,W.dodge-=K,W.swing-=K,s==="drive"?W.drive(K):Vp(K),He(K);for(let be of st.slice()){let Ke=X.position.x-be.g.position.x,Ve=X.position.z-be.g.position.z,Pt=Math.hypot(Ke,Ve)||1;if(be.hit-=K,be.slow-=K,be.g.rotation.y=Math.atan2(Ke,Ve),Pt>be.r+.6){let Mt=be.v*(be.slow>0?.5:1)*K;be.g.position.x+=Ke/Pt*Mt,be.g.position.z+=Ve/Pt*Mt,be.kind!=="wisp"&&me(be.g.position,be.r*.7)}else X.position.y<1.5&&Me(be.dmg);let dt=Math.sin(k/220+be.g.id),Qt=be.hit>0?1+be.hit:1;be.g.position.y=be.kind==="slime"?Math.abs(dt)*.4:be.kind==="wisp"?Math.sin(k/300+be.g.id)*.18:Math.abs(Math.sin(k/140+be.g.id))*.07;let fn=be.kind==="slime"?(Math.abs(dt)-.5)*.26:Math.sin(k/280+be.g.id)*.02;be.g.scale.set(Qt*(1-fn*.6),Qt*(1+fn),Qt*(1-fn*.6)),be.g.rotation.z=be.kind==="slime"||be.kind==="wisp"?0:Math.sin(k/140+be.g.id)*.05}}for(let be=pt.length-1;be>=0;be--){let Ke=pt[be];Ke.t-=K,Ke.v.y-=12*K,Ke.m.position.addScaledVector(Ke.v,K),Ke.die&&Ke.m.scale.setScalar(Math.max(.01,Ke.s*Ke.t/Ke.die)),Ke.t<=0&&(x.remove(Ke.m),pt.splice(be,1))}bt&&bt.restore(),ze&&ze.update(K),bt&&bt.apply(K,X),rn&&rn.pose(),_t&&_t.pose(K,Fn.value),qu.value.copy(X.position),ft.step(le>0?Math.min(le,.05):0),ve.position.y=.04-X.position.y,s!=="drive"&&Ue.step(K,$t,W.swing>0,Ci[W.el].c),E.position.set(X.position.x+18,30,X.position.z+12),E.target.position.copy(X.position),R.position.copy(X.position);for(let be of ki)be.step(K,X.position);A.position.set(X.position.x-14,12,X.position.z-18),A.target.position.copy(X.position),z.position.y=.05-X.position.y,z.rotation.z+=K*1.5,z.material.opacity=.35+Math.sin(k/300)*.15,De.material.opacity=W.swing>0?W.swing/.2*.8:0,De.rotation.z=-Math.PI/2-1.15+(1-Math.max(0,W.swing)/.2)*1.4,he<1&&(he+=K*2.6,se.scale.setScalar(.5+he*5),se.material.opacity=Math.max(0,1-he));let oe=1-Math.exp(-K*11);Bs+=Math.atan2(Math.sin($-Bs),Math.cos($-Bs))*oe,oa+=(pe-oa)*oe,ri.lerp(zs(X.position.x,X.position.y*.7+1.3,X.position.z),1-Math.exp(-K*14));let ge=s==="drive"?10:6.2;if(f.position.set(ri.x-Math.sin(Bs)*Math.cos(oa)*ge,ri.y+Math.sin(oa)*ge,ri.z-Math.cos(Bs)*Math.cos(oa)*ge),f.lookAt(ri),fe&&!(rn&&rn.camera(f))&&Hn.time()<30){let be=Hn.time(),Ke=$+2.6-be*.16,Ve=ge+13-Math.min(9,be*.8);f.position.set(ri.x-Math.sin(Ke)*Ve,ri.y+7-Math.min(5,be*.45),ri.z-Math.cos(Ke)*Ve),f.lookAt(ri.x,ri.y+.6,ri.z)}if(fe&&ln>0&&(ln=0,a.classList.remove("w3-ulting")),ln>0){ln-=K;let be=Math.sin(Math.PI*Math.min(1,Math.max(0,1-ln/2.4))),Ke=Bs+(2.4-ln)*1.1,Ve=ge+12*be;f.position.set(X.position.x-Math.sin(Ke)*Ve,2.5+8*be,X.position.z-Math.cos(Ke)*Ve),f.lookAt(X.position.x,1.4,X.position.z),ln<=0&&a.classList.remove("w3-ulting")}for(let be=Zn.length-1;be>=0;be--){let Ke=Zn[be];Ke.t+=K;let Ve=Math.max(0,Ke.t);Ke.m.scale.set(1+Ve*9,.25+1.5*Math.max(0,1-Ve),1+Ve*9),Ke.m.material.opacity=Ke.t<0?0:Math.max(0,.3-Ve*.2),Ve>1.5&&(x.remove(Ke.m),Ke.m.geometry.dispose(),Ke.m.material.dispose(),Zn.splice(be,1))}Kt>0&&(Kt=Math.max(0,Kt-K*1.4),f.position.x+=Lt(-Kt,Kt)*.5,f.position.y+=Lt(-Kt,Kt)*.5);let Te=58+(s==="drive"?(W.speed||0)*.5:W.dodge>.5?10:0);Math.abs(f.fov-Te)>.05&&(f.fov+=(Te-f.fov)*oe,f.updateProjectionMatrix()),Nc-=K,Nc<=0&&(Nc=.15,o.textContent=Ge(),l.style.width=W.hp/W.max*100+"%",c.style.display=Bt?"none":"",s!=="city"&&t.score(Math.round(T)));for(let be in te)delete te[be];V.render()}function Vp(k){let le=N.x+(Ye.KeyD||Ye.ArrowRight?1:0)-(Ye.KeyA||Ye.ArrowLeft?1:0),K=-N.y+(Ye.KeyW||Ye.ArrowUp?1:0)-(Ye.KeyS||Ye.ArrowDown?1:0),fe=Math.hypot(le,K);fe>1&&(le/=fe,K/=fe);let oe=zs(Math.sin($),0,Math.cos($)),ge=zs(-oe.z,0,oe.x),Te=oe.multiplyScalar(K).addScaledVector(ge,le),be=Te.lengthSq()>.02;be&&(W.face=Math.atan2(Te.x,Te.z));let Ke=1-Math.exp(-k*13);W.vx=(W.vx||0)+((be?Te.x:0)-(W.vx||0))*Ke,W.vz=(W.vz||0)+((be?Te.z:0)-(W.vz||0))*Ke,te.dodge&&W.dodge<=0&&(W.dodge=.8,W.inv=.45,Y(X.position.x,.5,X.position.z,"#ffffff"));let Ve=W.dodge>.55?3:1,Pt=5.6*k*Ve;X.position.x+=(Ve>1&&!be?Math.sin(W.face):W.vx)*Pt,X.position.z+=(Ve>1&&!be?Math.cos(W.face):W.vz)*Pt,W.stepT=(W.stepT||0)-k,be&&X.position.y===0&&W.stepT<=0&&(W.stepT=.26,qp(X.position.x,X.position.z)),me(X.position,.45);let dt=W.zone||{x:0,z:0,r:Nt},Qt=X.position.x-dt.x,fn=X.position.z-dt.z,Mt=Math.hypot(Qt,fn);if(Mt>dt.r&&(X.position.x=dt.x+Qt*dt.r/Mt,X.position.z=dt.z+fn*dt.r/Mt),te.jump&&X.position.y<=0&&(W.vy=Ut?9:7),W.vy-=18*k,Ut&&W.vy<0&&X.position.y>.3&&(tt||Ye.Space)&&(W.vy=Math.max(W.vy,-1.6)),X.position.y=Math.max(0,X.position.y+W.vy*k),X.position.y===0&&(W.vy=0),X.rotation.y+=Math.atan2(Math.sin(W.face-X.rotation.y),Math.cos(W.face-X.rotation.y))*(1-Math.exp(-k*16)),Wi(X.position.y>.1?"Jump":be?"Walk":"Idle"),te.swap&&(W.el=(W.el+1)%Ci.length,z.material.color.set(Ci[W.el].c).multiplyScalar(2),_e.swap&&(_e.swap.textContent=Ci[W.el].name,_e.skill.textContent=Ci[W.el].i)),te.attack&&W.cd<=0&&!Bt){let ht=_t?_t.attack():{kind:wc.sword,mult:1,elem:null},Ot=ht.kind;if(W.cd=Ot.cd,W.swing=.2,wn&&W.chop(),!Ot.shot)sf(Ot.range,W.atk*ht.mult,ht.elem,!0);else{let jt=st.map(At=>[At,Math.hypot(At.g.position.x-X.position.x,At.g.position.z-X.position.z)]).filter(At=>At[1]<Ot.range).sort((At,hn)=>At[1]-hn[1])[0];if(jt){let At=jt[0].g.position;W.face=Math.atan2(At.x-X.position.x,At.z-X.position.z);for(let hn=1;hn<9;hn++)Y(X.position.x+(At.x-X.position.x)*hn/9,1.1,X.position.z+(At.z-X.position.z)*hn/9,Ot.elemental?Ci[ht.elem==null?W.el:ht.elem].c:"#ffe9a8",1);U(jt[0],W.atk*ht.mult,Ot.elemental?ht.elem==null?W.el:ht.elem:null)}}}if(te.skill&&W.skillCd<=0&&!Bt&&!(_t&&_t.field()!=="aiko"&&_t.skill())){W.skillCd=3;let ht=Ci[W.el].c;he=0,se.position.set(X.position.x,.2,X.position.z),se.material.color.set(ht).multiplyScalar(2.4);for(let Ot=0;Ot<26;Ot++){let jt=Ot/26*6.28;Y(X.position.x+Math.sin(jt)*3.5,.6,X.position.z+Math.cos(jt)*3.5,ht,1)}sf(5,W.atk*1.6,W.el,!1)}if(_e.skill&&(_e.skill.style.opacity=W.skillCd>0?.4:1),_t&&$t.userData.id!==_t.weapon()&&($t.userData.id=_t.weapon(),$t.clear(),$t.add(...Ec($t.userData.id).children)),$t.visible=W.swing>0&&!(_t&&_t.field()!=="aiko"),$t.visible&&($t.rotation.y=W.swing/.2*2.4-1.2),te.use&&lt(),W.builds)for(let ht in W.builds)te[ht]&&W.builds[ht]()}let Wp=new kt({color:"#d9cdb4",transparent:!0,opacity:.4,depthWrite:!1});function qp(k,le){for(let K=0;K<2;K++){let fe=new Ie(aa.ball,Wp);fe.scale.setScalar(Lt(.07,.13)),fe.position.set(k+Lt(-.2,.2),.08,le+Lt(-.2,.2)),x.add(fe),pt.push({m:fe,v:zs(Lt(-.6,.6),Lt(1.4,2.4),Lt(-.6,.6)),t:.3})}}function sf(k,le,K,fe){for(let oe of st.slice()){let ge=oe.g.position.x-X.position.x,Te=oe.g.position.z-X.position.z,be=Math.hypot(ge,Te);be>k+oe.r||fe&&be>1.2&&(ge*Math.sin(W.face)+Te*Math.cos(W.face))/be<.25||U(oe,le,K)}}return G(s==="drive"?"":"Loading\u2026",30),Lc=requestAnimationFrame(nf),window.__MK_TEST&&(window.__mk3={get saga(){return rn},get romance(){return Gt},get realm(){return Vt},get quests(){return Bn},get party(){return _t},save:O,story:Hn,hero:X,foes:st,P:W,press:Et,cam:f,scene:x,pipe:V}),()=>{Ii=!0,cancelAnimationFrame(Lc),re.disconnect(),removeEventListener("keydown",ut),removeEventListener("keyup",H),document.fullscreenElement===a&&document.exitFullscreen(),x.traverse(k=>{k.isMesh&&!Object.values(aa).includes(k.geometry)&&k.geometry.dispose()}),b.dispose(),V.dispose(),g.dispose(),g.forceContextLoss()}}window.MKGames=window.MKGames||{};for(let[s,e]of[["aikos-quest","quest"],["dungeon-raider","dungeon"],["survival-island","survival"],["city-drive","drive"],["arena-battle","arena"],["marketerr-city","city"]])window.MKGames[s]=(t,n)=>qy(e,t,n);})();
