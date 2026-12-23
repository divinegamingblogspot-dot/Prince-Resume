(()=>{var Bp=0,$u=1,zp=2;var yd=1,Nh=2,qi=3,Ci=0,mn=1,tn=2,Ri=0,ys=1,Zn=2,ef=3,tf=4,Hp=5,Xs=100,Gp=101,Vp=102,Wp=103,qp=104,Xp=200,jp=201,Yp=202,Kp=203,pl=204,ml=205,Jp=206,Zp=207,Qp=208,$p=209,em=210,tm=211,nm=212,im=213,sm=214,gl=0,bl=1,xl=2,Ir=3,vl=4,yl=5,_l=6,Ml=7,_d=0,rm=1,am=2,_s=0,Uh=1,Fh=2,Oh=3,Ua=4,om=5,Bh=6,zh=7,nf="attached",cm="detached",Md=300,Dr=301,Lr=302,Sl=303,wl=304,rc=306,Ys=1e3,ji=1001,Ea=1002,In=1003,Hh=1004;var wr=1005;var Pn=1006,va=1007;var Ai=1008;var Ji=1009,Sd=1010,wd=1011,Ta=1012,Gh=1013,Ks=1014,mi=1015,ei=1016,Vh=1017,Wh=1018,kr=1020,Ed=35902,Td=1021,Ad=1022,si=1023,Rd=1024,Cd=1025,Rr=1026,Nr=1027,qh=1028,Xh=1029,Pd=1030,jh=1031;var Yh=1033,To=33776,Ao=33777,Ro=33778,Co=33779,El=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Dl=37808,Ll=37809,kl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,Hl=37817,Gl=37818,Vl=37819,Wl=37820,ql=37821,Po=36492,Xl=36494,jl=36495,Id=36283,Yl=36284,Kl=36285,Jl=36286,lm=2200,hm=2201,um=2202,Ur=2300,Fr=2301,Dc=2302,Er=2400,Tr=2401,Io=2402,Kh=2500,fm=2501,Dd=0,ac=1,Fa=2,dm=3200,pm=3201;var Jh=0,mm=1,bs="",en="srgb",Un="srgb-linear",oc="linear",Wt="srgb";var rr=7680;var sf=519,gm=512,bm=513,xm=514,Ld=515,vm=516,ym=517,_m=518,Mm=519,Zl=35044;var rf="300 es",Yi=2e3,Do=2001,Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,ya=Math.PI/180,Or=180/Math.PI;function gi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function dn(s,e,t){return Math.max(e,Math.min(t,s))}function Zh(s,e){return(s%e+e)%e}function Sm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function wm(s,e,t){return s!==e?(t-s)/(e-s):0}function _a(s,e,t){return(1-t)*s+t*e}function Em(s,e,t,n){return _a(s,e,1-Math.exp(-t*n))}function Tm(s,e=1){return e-Math.abs(Zh(s,e*2)-e)}function Am(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Rm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Cm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Pm(s,e){return s+Math.random()*(e-s)}function Im(s){return s*(.5-Math.random())}function Dm(s){s!==void 0&&(af=s);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(s){return s*ya}function km(s){return s*Or}function Nm(s){return(s&s-1)===0&&s!==0}function Um(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Om(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*p,o*l);break;case"YZY":s.set(c*p,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*p,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*m,o*l);break;case"YXY":s.set(c*m,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var kd={DEG2RAD:ya,RAD2DEG:Or,generateUUID:gi,clamp:dn,euclideanModulo:Zh,mapLinear:Sm,inverseLerp:wm,lerp:_a,damp:Em,pingpong:Tm,smoothstep:Am,smootherstep:Rm,randInt:Cm,randFloat:Pm,randFloatSpread:Im,seededRandom:Dm,degToRad:Lm,radToDeg:km,isPowerOfTwo:Nm,ceilPowerOfTwo:Um,floorPowerOfTwo:Fm,setQuaternionFromProperEuler:Om,normalize:Yt,denormalize:pi},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],m=n[5],g=n[8],x=i[0],f=i[3],d=i[6],y=i[1],v=i[4],b=i[7],A=i[2],_=i[5],T=i[8];return r[0]=a*x+o*y+c*A,r[3]=a*f+o*v+c*_,r[6]=a*d+o*b+c*T,r[1]=l*x+h*y+u*A,r[4]=l*f+h*v+u*_,r[7]=l*d+h*b+u*T,r[2]=p*x+m*y+g*A,r[5]=p*f+m*v+g*_,r[8]=p*d+m*b+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,p=o*c-h*r,m=l*r-a*c,g=t*u+n*p+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=p*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new xt;function Nd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bm(){let s=Aa("canvas");return s.style.display="block",s}var of={};function ba(s){s in of||(of[s]=!0,console.warn(s))}function zm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Tt={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Wt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Wt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?oc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cf=[.64,.33,.3,.6,.15,.06],lf=[.2126,.7152,.0722],hf=[.3127,.329],uf=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[Un]:{primaries:cf,whitePoint:hf,transfer:oc,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:lf,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:cf,whitePoint:hf,transfer:Wt,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:lf,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var ar,Ql=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ar===void 0&&(ar=Aa("canvas")),ar.width=e.width,ar.height=e.height;let n=ar.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,Lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(kc(i[a].image)):r.push(kc(i[a]))}else r=kc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function kc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ql.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,_n=class s extends Zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ji,i=ji,r=Pn,a=Ai,o=si,c=Ji,l=s.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=gi(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Md;_n.DEFAULT_ANISOTROPY=1;var Ht=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],m=c[5],g=c[9],x=c[2],f=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(m+1)/2,A=(d+1)/2,_=(h+p)/4,T=(u+x)/4,R=(g+f)/4;return v>b&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=_/n,r=T/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=_/i,r=R/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=R/r),this.set(n,i,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-x)/y,this.z=(p-h)/y,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Lo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends $l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],p=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==p||l!==m||h!==g){let f=1-o,d=c*p+l*m+h*g+u*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let A=Math.sqrt(v),_=Math.atan2(A,d*y);f=Math.sin(f*_)/A,o=Math.sin(o*_)/A}let b=o*y;if(c=c*f+p*b,l=l*f+m*b,h=h*f+g*b,u=u*f+x*b,f===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*m-l*p,e[t+1]=c*g+h*p+l*u-o*m,e[t+2]=l*g+h*m+o*p-c*u,e[t+3]=h*g-o*u-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),p=c(n/2),m=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*m*g,this._y=l*m*u-p*h*g,this._z=l*h*g+p*m*u,this._w=l*h*u-p*m*g;break;case"YXZ":this._x=p*h*u+l*m*g,this._y=l*m*u-p*h*g,this._z=l*h*g-p*m*u,this._w=l*h*u+p*m*g;break;case"ZXY":this._x=p*h*u-l*m*g,this._y=l*m*u+p*h*g,this._z=l*h*g+p*m*u,this._w=l*h*u-p*m*g;break;case"ZYX":this._x=p*h*u-l*m*g,this._y=l*m*u+p*h*g,this._z=l*h*g-p*m*u,this._w=l*h*u+p*m*g;break;case"YZX":this._x=p*h*u+l*m*g,this._y=l*m*u+p*h*g,this._z=l*h*g-p*m*u,this._w=l*h*u-p*m*g;break;case"XZY":this._x=p*h*u-l*m*g,this._y=l*m*u-p*h*g,this._z=l*h*g+p*m*u,this._w=l*h*u+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-i)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new I,df=new gn,Dn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),Ka.subVectors(this.max,aa),or.subVectors(e.a,aa),cr.subVectors(e.b,aa),lr.subVectors(e.c,aa),us.subVectors(cr,or),fs.subVectors(lr,cr),Bs.subVectors(or,lr);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Bs.z,Bs.y,us.z,0,-us.x,fs.z,0,-fs.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Bs.y,Bs.x,0];return!Uc(t,or,cr,lr,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Uc(t,or,cr,lr,Ka))?!1:(Ja.crossVectors(us,fs),t=[Ja.x,Ja.y,Ja.z],Uc(t,or,cr,lr,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new I,new I,new I,new I,new I,new I,new I,new I],ui=new I,Ya=new Dn,or=new I,cr=new I,lr=new I,us=new I,fs=new I,Bs=new I,aa=new I,Ka=new I,Ja=new I,zs=new I;function Uc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zs.fromArray(s,r);let o=i.x*Math.abs(zs.x)+i.y*Math.abs(zs.y)+i.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qm=new Dn,oa=new I,Fc=new I,Qn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(oa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Fc)),this.expandByPoint(oa.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new I,Oc=new I,Za=new I,ds=new I,Bc=new I,Qa=new I,zc=new I,Br=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oc.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Za),o=ds.dot(this.direction),c=-ds.dot(Za),l=ds.lengthSq(),h=Math.abs(1-a*a),u,p,m,g;if(h>0)if(u=a*c-o,p=a*o-c,g=r*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,m=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Oc).addScaledVector(Za,p),m}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),i=zi.dot(zi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,i,r){Bc.subVectors(t,e),Qa.subVectors(n,e),zc.crossVectors(Bc,Qa);let a=this.direction.dot(zc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ds.subVectors(this.origin,e);let c=o*this.direction.dot(Qa.crossVectors(ds,Qa));if(c<0)return null;let l=o*this.direction.dot(Bc.cross(ds));if(l<0||c+l>a)return null;let h=-o*ds.dot(zc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,p,m,g,x,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,p,m,g,x,f)}set(e,t,n,i,r,a,o,c,l,h,u,p,m,g,x,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=m,d[7]=g,d[11]=x,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=p-x*l,t[9]=-o*c,t[2]=x-p*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,m=c*u,g=l*h,x=l*u;t[0]=p+x*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=x+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,m=c*u,g=l*h,x=l*u;t[0]=p-x*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=x-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-m,t[8]=p*l+x,t[1]=c*u,t[5]=x*l+p,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-p*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+g,t[10]=p-x*u}else if(e.order==="XZY"){let p=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+x,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,jm)}lookAt(e,t,n){let i=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ps.crossVectors(n,Kn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ps.crossVectors(n,Kn)),ps.normalize(),$a.crossVectors(Kn,ps),i[0]=ps.x,i[4]=$a.x,i[8]=Kn.x,i[1]=ps.y,i[5]=$a.y,i[9]=Kn.y,i[2]=ps.z,i[6]=$a.z,i[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],m=n[13],g=n[2],x=n[6],f=n[10],d=n[14],y=n[3],v=n[7],b=n[11],A=n[15],_=i[0],T=i[4],R=i[8],M=i[12],S=i[1],P=i[5],B=i[9],W=i[13],H=i[2],se=i[6],Z=i[10],fe=i[14],X=i[3],he=i[7],ue=i[11],Fe=i[15];return r[0]=a*_+o*S+c*H+l*X,r[4]=a*T+o*P+c*se+l*he,r[8]=a*R+o*B+c*Z+l*ue,r[12]=a*M+o*W+c*fe+l*Fe,r[1]=h*_+u*S+p*H+m*X,r[5]=h*T+u*P+p*se+m*he,r[9]=h*R+u*B+p*Z+m*ue,r[13]=h*M+u*W+p*fe+m*Fe,r[2]=g*_+x*S+f*H+d*X,r[6]=g*T+x*P+f*se+d*he,r[10]=g*R+x*B+f*Z+d*ue,r[14]=g*M+x*W+f*fe+d*Fe,r[3]=y*_+v*S+b*H+A*X,r[7]=y*T+v*P+b*se+A*he,r[11]=y*R+v*B+b*Z+A*ue,r[15]=y*M+v*W+b*fe+A*Fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],m=e[14],g=e[3],x=e[7],f=e[11],d=e[15];return g*(+r*c*u-i*l*u-r*o*p+n*l*p+i*o*m-n*c*m)+x*(+t*c*m-t*l*p+r*a*p-i*a*m+i*l*h-r*c*h)+f*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*h-n*l*h)+d*(-i*o*h-t*c*u+t*o*p+i*a*u-n*a*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],m=e[11],g=e[12],x=e[13],f=e[14],d=e[15],y=u*f*l-x*p*l+x*c*m-o*f*m-u*c*d+o*p*d,v=g*p*l-h*f*l-g*c*m+a*f*m+h*c*d-a*p*d,b=h*x*l-g*u*l+g*o*m-a*x*m-h*o*d+a*u*d,A=g*u*c-h*x*c-g*o*p+a*x*p+h*o*f-a*u*f,_=t*y+n*v+i*b+r*A;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=y*T,e[1]=(x*p*r-u*f*r-x*i*m+n*f*m+u*i*d-n*p*d)*T,e[2]=(o*f*r-x*c*r+x*i*l-n*f*l-o*i*d+n*c*d)*T,e[3]=(u*c*r-o*p*r-u*i*l+n*p*l+o*i*m-n*c*m)*T,e[4]=v*T,e[5]=(h*f*r-g*p*r+g*i*m-t*f*m-h*i*d+t*p*d)*T,e[6]=(g*c*r-a*f*r-g*i*l+t*f*l+a*i*d-t*c*d)*T,e[7]=(a*p*r-h*c*r+h*i*l-t*p*l-a*i*m+t*c*m)*T,e[8]=b*T,e[9]=(g*u*r-h*x*r-g*n*m+t*x*m+h*n*d-t*u*d)*T,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*d+t*o*d)*T,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*m-t*o*m)*T,e[12]=A*T,e[13]=(h*x*i-g*u*i+g*n*p-t*x*p-h*n*f+t*u*f)*T,e[14]=(g*o*i-a*x*i-g*n*c+t*x*c+a*n*f-t*o*f)*T,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*p+t*o*p)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,p=r*l,m=r*h,g=r*u,x=a*h,f=a*u,d=o*u,y=c*l,v=c*h,b=c*u,A=n.x,_=n.y,T=n.z;return i[0]=(1-(x+d))*A,i[1]=(m+b)*A,i[2]=(g-v)*A,i[3]=0,i[4]=(m-b)*_,i[5]=(1-(p+d))*_,i[6]=(f+y)*_,i[7]=0,i[8]=(g+v)*T,i[9]=(f-y)*T,i[10]=(1-(p+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=hr.set(i[0],i[1],i[2]).length(),a=hr.set(i[4],i[5],i[6]).length(),o=hr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],fi.copy(this);let l=1/r,h=1/a,u=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Yi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),m,g;if(o===Yi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Do)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Yi){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),p=(t+e)*l,m=(n+i)*h,g,x;if(o===Yi)g=(a+r)*u,x=-2*u;else if(o===Do)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new I,fi=new gt,Xm=new I(0,0,0),jm=new I(1,1,1),ps=new I,$a=new I,Kn=new I,pf=new gt,mf=new gn,Pi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,gf=new I,ur=new gn,Hi=new gt,eo=new I,ca=new I,Km=new I,Jm=new gn,bf=new I(1,0,0),xf=new I(0,1,0),vf=new I(0,0,1),yf={type:"added"},Zm={type:"removed"},fr={type:"childadded",child:null},Hc={type:"childremoved",child:null},Gt=class s extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new Pi,n=new gn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new xt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ca,eo,this.up):Hi.lookAt(eo,ca,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),ur.setFromRotationMatrix(Hi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Gt.DEFAULT_UP=new I(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new I,Gi=new I,Gc=new I,Vi=new I,dr=new I,pr=new I,_f=new I,Vc=new I,Wc=new I,qc=new I,Xc=new Ht,jc=new Ht,Yc=new Ht,xs=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),di.subVectors(e,t),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){di.subVectors(i,t),Gi.subVectors(n,t),Gc.subVectors(e,t);let a=di.dot(di),o=di.dot(Gi),c=di.dot(Gc),l=Gi.dot(Gi),h=Gi.dot(Gc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Xc.setScalar(0),jc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,n,i){return di.subVectors(n,t),Gi.subVectors(e,t),di.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),di.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;dr.subVectors(i,n),pr.subVectors(r,n),Vc.subVectors(e,n);let c=dr.dot(Vc),l=pr.dot(Vc);if(c<=0&&l<=0)return t.copy(n);Wc.subVectors(e,i);let h=dr.dot(Wc),u=pr.dot(Wc);if(h>=0&&u<=h)return t.copy(i);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(dr,a);qc.subVectors(e,r);let m=dr.dot(qc),g=pr.dot(qc);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(pr,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return _f.subVectors(r,i),o=(u-h)/(u-h+(m-g)),t.copy(i).addScaledVector(_f,o);let d=1/(f+x+p);return a=x*d,o=p*d,t.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},to={h:0,s:0,l:0};function Kc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Tt.workingColorSpace){if(e=Zh(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return Tt.toWorkingColorSpace(this,i),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Tt.fromWorkingColorSpace(Cn.copy(this),e),Math.round(dn(Cn.r*255,0,255))*65536+Math.round(dn(Cn.g*255,0,255))*256+Math.round(dn(Cn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(Cn.copy(this),t);let n=Cn.r,i=Cn.g,r=Cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=en){Tt.fromWorkingColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,i=Cn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(to);let n=_a(ms.h,to.h,t),i=_a(ms.s,to.s,t),r=_a(ms.l,to.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Te;Te.NAMES=Ud;var Qm=0,Hn=class extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=gi(),this.name="",this.blending=ys,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==Xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new I,no=new Me,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}};var Uo=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=0,ii=new gt,Jc=new Gt,mr=new I,Jn=new Dn,la=new Dn,yn=new I,Jt=class s extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nd(e)?Fo:Uo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Jn.min,la.min),Jn.expandByPoint(yn),yn.addVectors(Jn.max,la.max),Jn.expandByPoint(yn)):(Jn.expandByPoint(la.min),Jn.expandByPoint(la.max))}Jn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)yn.fromBufferAttribute(o,l),c&&(mr.fromBufferAttribute(e,l),yn.add(mr)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new I,c[R]=new I;let l=new I,h=new I,u=new I,p=new Me,m=new Me,g=new Me,x=new I,f=new I;function d(R,M,S){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),m.sub(p),g.sub(p);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),o[R].add(x),o[M].add(x),o[S].add(x),c[R].add(f),c[M].add(f),c[S].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){let S=y[R],P=S.start,B=S.count;for(let W=P,H=P+B;W<H;W+=3)d(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let v=new I,b=new I,A=new I,_=new I;function T(R){A.fromBufferAttribute(i,R),_.copy(A);let M=o[R];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(_,M);let P=b.dot(c[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,M=y.length;R<M;++R){let S=y[R],P=S.start,B=S.count;for(let W=P,H=P+B;W<H;W+=3)T(e.getX(W+0)),T(e.getX(W+1)),T(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),x=e.getX(p+1),f=e.getX(p+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),m=0,g=0;for(let x=0,f=c.length;x<f;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let d=0;d<h;d++)p[g++]=l[m++]}return new sn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],m=e(p,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mf=new gt,Hs=new Br,io=new Qn,Sf=new I,so=new I,ro=new I,ao=new I,Zc=new I,oo=new I,wf=new I,co=new I,Ie=class extends Gt{constructor(e=new Jt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Zc.fromBufferAttribute(u,e),a?oo.addScaledVector(Zc,h):oo.addScaledVector(Zc.sub(t),h))}t.add(oo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(io.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(io,Sf)===null||Hs.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(Mf.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(Mf),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],d=a[f.materialIndex],y=Math.max(f.start,m.start),v=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=y,A=v;b<A;b+=3){let _=o.getX(b),T=o.getX(b+1),R=o.getX(b+2);i=lo(this,d,e,n,l,h,u,_,T,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=g,d=x;f<d;f+=3){let y=o.getX(f),v=o.getX(f+1),b=o.getX(f+2);i=lo(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],d=a[f.materialIndex],y=Math.max(f.start,m.start),v=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let b=y,A=v;b<A;b+=3){let _=b,T=b+1,R=b+2;i=lo(this,d,e,n,l,h,u,_,T,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let f=g,d=x;f<d;f+=3){let y=f,v=f+1,b=f+2;i=lo(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function eg(s,e,t,n,i,r,a,o){let c;if(e.side===mn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ci,o),c===null)return null;co.copy(o),co.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(co);return l<t.near||l>t.far?null:{distance:l,point:co.clone(),object:s}}function lo(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,so),s.getVertexPosition(c,ro),s.getVertexPosition(l,ao);let h=eg(s,e,t,n,so,ro,ao,wf);if(h){let u=new I;xs.getBarycoord(wf,so,ro,ao,u),i&&(h.uv=xs.getInterpolatedAttribute(i,o,c,l,u,new Me)),r&&(h.uv1=xs.getInterpolatedAttribute(r,o,c,l,u,new Me)),a&&(h.normal=xs.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new I,materialIndex:0};xs.getNormal(so,ro,ao,p.normal),h.face=p,h.barycoord=u}return h}var An=class s extends Jt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(x,f,d,y,v,b,A,_,T,R,M){let S=b/T,P=A/R,B=b/2,W=A/2,H=_/2,se=T+1,Z=R+1,fe=0,X=0,he=new I;for(let ue=0;ue<Z;ue++){let Fe=ue*P-W;for(let Xe=0;Xe<se;Xe++){let et=Xe*S-B;he[x]=et*y,he[f]=Fe*v,he[d]=H,l.push(he.x,he.y,he.z),he[x]=0,he[f]=0,he[d]=_>0?1:-1,h.push(he.x,he.y,he.z),u.push(Xe/T),u.push(1-ue/R),fe+=1}}for(let ue=0;ue<R;ue++)for(let Fe=0;Fe<T;Fe++){let Xe=p+Fe+se*ue,et=p+Fe+se*(ue+1),F=p+(Fe+1)+se*(ue+1),J=p+(Fe+1)+se*ue;c.push(Xe,et,J),c.push(et,F,J),X+=6}o.addGroup(m,X,M),m+=X,p+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zn(s){let e={};for(let t=0;t<s.length;t++){let n=zr(s[t]);for(let i in n)e[i]=n[i]}return e}function tg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Fd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var Li={clone:zr,merge:zn},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Hn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new I,Ef=new Me,Tf=new Me,pn=class extends Oo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Tf),t.subVectors(Tf,Ef)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gr=-90,br=1,th=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new pn(gr,br,e,t);i.layers=this.layers,this.add(i);let r=new pn(gr,br,e,t);r.layers=this.layers,this.add(r);let a=new pn(gr,br,e,t);a.layers=this.layers,this.add(a);let o=new pn(gr,br,e,t);o.layers=this.layers,this.add(o);let c=new pn(gr,br,e,t);c.layers=this.layers,this.add(c);let l=new pn(gr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bo=class extends _n{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Dr,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nh=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ri});r.uniforms.tEquirect.value=t;let a=new Ie(i,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Pn),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Qc=new I,sg=new I,rg=new xt,Xi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Qc.subVectors(n,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rg.getNormalMatrix(e),i=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new Qn,ho=new I,Ra=class{constructor(e=new Xi,t=new Xi,n=new Xi,i=new Xi,r=new Xi,a=new Xi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],p=i[7],m=i[8],g=i[9],x=i[10],f=i[11],d=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(c-r,p-l,f-m,b-d).normalize(),n[1].setComponents(c+r,p+l,f+m,b+d).normalize(),n[2].setComponents(c+a,p+h,f+g,b+y).normalize(),n[3].setComponents(c-a,p-h,f-g,b-y).normalize(),n[4].setComponents(c-o,p-u,f-x,b-v).normalize(),t===Yi)n[5].setComponents(c+o,p+u,f+x,b+v).normalize();else if(t===Do)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ho.x=i.normal.x>0?e.max.x:e.min.x,ho.y=i.normal.y>0?e.max.y:e.min.y,ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Od(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ag(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<u.length;m++){let g=u[p],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Ii=class s extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,p=t/c,m=[],g=[],x=[],f=[];for(let d=0;d<h;d++){let y=d*p-a;for(let v=0;v<l;v++){let b=v*u-r;g.push(b,-y,0),x.push(0,0,1),f.push(v/o),f.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){let v=y+l*d,b=y+l*(d+1),A=y+1+l*(d+1),_=y+1+l*d;m.push(v,b,_),m.push(b,A,_)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,pb=`#define DISTANCE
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
}`,mb=`#define DISTANCE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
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
}`,vb=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,_b=`uniform vec3 diffuse;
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
}`,Mb=`#define LAMBERT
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
}`,Sb=`#define LAMBERT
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
}`,wb=`#define MATCAP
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
}`,Eb=`#define MATCAP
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
}`,Tb=`#define NORMAL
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
}`,Ab=`#define NORMAL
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Db=`#define TOON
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
}`,Lb=`#define TOON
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
}`,kb=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Fb=`uniform vec3 color;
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
}`,Ob=`uniform float rotation;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:og,alphahash_pars_fragment:cg,alphamap_fragment:lg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:fg,aomap_fragment:dg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:bg,beginnormal_vertex:xg,bsdfs:vg,iridescence_fragment:yg,bumpmap_pars_fragment:_g,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Lg,displacementmap_vertex:kg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Hg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:$g,envmap_vertex:Vg,fog_vertex:Wg,fog_pars_vertex:qg,fog_fragment:Xg,fog_pars_fragment:jg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Kg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Qg,lights_toon_fragment:e0,lights_toon_pars_fragment:t0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:c0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:f0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:x0,morphinstance_vertex:v0,morphcolor_vertex:y0,morphnormal_vertex:_0,morphtarget_pars_vertex:M0,morphtarget_vertex:S0,normal_fragment_begin:w0,normal_fragment_maps:E0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:L0,opaque_fragment:k0,packing:N0,premultiplied_alpha_fragment:U0,project_vertex:F0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:q0,skinbase_vertex:X0,skinning_pars_vertex:j0,skinning_vertex:Y0,skinnormal_vertex:K0,specularmap_fragment:J0,specularmap_pars_fragment:Z0,tonemapping_fragment:Q0,tonemapping_pars_fragment:$0,transmission_fragment:eb,transmission_pars_fragment:tb,uv_pars_fragment:nb,uv_pars_vertex:ib,uv_vertex:sb,worldpos_vertex:rb,background_vert:ab,background_frag:ob,backgroundCube_vert:cb,backgroundCube_frag:lb,cube_vert:hb,cube_frag:ub,depth_vert:fb,depth_frag:db,distanceRGBA_vert:pb,distanceRGBA_frag:mb,equirect_vert:gb,equirect_frag:bb,linedashed_vert:xb,linedashed_frag:vb,meshbasic_vert:yb,meshbasic_frag:_b,meshlambert_vert:Mb,meshlambert_frag:Sb,meshmatcap_vert:wb,meshmatcap_frag:Eb,meshnormal_vert:Tb,meshnormal_frag:Ab,meshphong_vert:Rb,meshphong_frag:Cb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Db,meshtoon_frag:Lb,points_vert:kb,points_frag:Nb,shadow_vert:Ub,shadow_frag:Fb,sprite_vert:Ob,sprite_frag:Bb},Ue={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Ti={basic:{uniforms:zn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:zn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:zn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:zn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:zn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Te(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:zn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:zn([Ue.points,Ue.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:zn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:zn([Ue.common,Ue.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:zn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:zn([Ue.sprite,Ue.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:zn([Ue.common,Ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:zn([Ue.lights,Ue.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Ti.physical={uniforms:zn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var uo={r:0,b:0,g:0},Vs=new Pi,zb=new gt;function Hb(s,e,t,n,i,r,a){let o=new Te(0),c=r===!0?0:1,l,h,u=null,p=0,m=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=g(y);b===null?d(o,c):b&&b.isColor&&(d(b,1),v=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===rc)?(h===void 0&&(h=new Ie(new An(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:zr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,_,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Vs.copy(v.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zb.makeRotationFromEuler(Vs)),h.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Wt,(u!==b||p!==b.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,p=b.version,m=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ie(new Ii(2,2),new cn({name:"BackgroundMaterial",uniforms:zr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,p=b.version,m=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(uo,Fd(s)),n.buffers.color.setClear(uo.r,uo.g,uo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(o,c)},render:x,addToRenderList:f}}function Gb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(S,P,B,W,H){let se=!1,Z=u(W,B,P);r!==Z&&(r=Z,l(r.object)),se=m(S,W,B,H),se&&g(S,W,B,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,b(S,P,B,W),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,B){let W=B.wireframe===!0,H=n[S.id];H===void 0&&(H={},n[S.id]=H);let se=H[P.id];se===void 0&&(se={},H[P.id]=se);let Z=se[W];return Z===void 0&&(Z=p(c()),se[W]=Z),Z}function p(S){let P=[],B=[],W=[];for(let H=0;H<t;H++)P[H]=0,B[H]=0,W[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:W,object:S,attributes:{},index:null}}function m(S,P,B,W){let H=r.attributes,se=P.attributes,Z=0,fe=B.getAttributes();for(let X in fe)if(fe[X].location>=0){let ue=H[X],Fe=se[X];if(Fe===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Fe=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Fe=S.instanceColor)),ue===void 0||ue.attribute!==Fe||Fe&&ue.data!==Fe.data)return!0;Z++}return r.attributesNum!==Z||r.index!==W}function g(S,P,B,W){let H={},se=P.attributes,Z=0,fe=B.getAttributes();for(let X in fe)if(fe[X].location>=0){let ue=se[X];ue===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));let Fe={};Fe.attribute=ue,ue&&ue.data&&(Fe.data=ue.data),H[X]=Fe,Z++}r.attributes=H,r.attributesNum=Z,r.index=W}function x(){let S=r.newAttributes;for(let P=0,B=S.length;P<B;P++)S[P]=0}function f(S){d(S,0)}function d(S,P){let B=r.newAttributes,W=r.enabledAttributes,H=r.attributeDivisors;B[S]=1,W[S]===0&&(s.enableVertexAttribArray(S),W[S]=1),H[S]!==P&&(s.vertexAttribDivisor(S,P),H[S]=P)}function y(){let S=r.newAttributes,P=r.enabledAttributes;for(let B=0,W=P.length;B<W;B++)P[B]!==S[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function v(S,P,B,W,H,se,Z){Z===!0?s.vertexAttribIPointer(S,P,B,H,se):s.vertexAttribPointer(S,P,B,W,H,se)}function b(S,P,B,W){x();let H=W.attributes,se=B.getAttributes(),Z=P.defaultAttributeValues;for(let fe in se){let X=se[fe];if(X.location>=0){let he=H[fe];if(he===void 0&&(fe==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),fe==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),he!==void 0){let ue=he.normalized,Fe=he.itemSize,Xe=e.get(he);if(Xe===void 0)continue;let et=Xe.buffer,F=Xe.type,J=Xe.bytesPerElement,re=F===s.INT||F===s.UNSIGNED_INT||he.gpuType===Gh;if(he.isInterleavedBufferAttribute){let de=he.data,ke=de.stride,Ye=he.offset;if(de.isInstancedInterleavedBuffer){for(let We=0;We<X.locationSize;We++)d(X.location+We,de.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let We=0;We<X.locationSize;We++)f(X.location+We);s.bindBuffer(s.ARRAY_BUFFER,et);for(let We=0;We<X.locationSize;We++)v(X.location+We,Fe/X.locationSize,F,ue,ke*J,(Ye+Fe/X.locationSize*We)*J,re)}else{if(he.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)d(X.location+de,he.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let de=0;de<X.locationSize;de++)f(X.location+de);s.bindBuffer(s.ARRAY_BUFFER,et);for(let de=0;de<X.locationSize;de++)v(X.location+de,Fe/X.locationSize,F,ue,Fe*J,Fe/X.locationSize*de*J,re)}}else if(Z!==void 0){let ue=Z[fe];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(X.location,ue);break;case 3:s.vertexAttrib3fv(X.location,ue);break;case 4:s.vertexAttrib4fv(X.location,ue);break;default:s.vertexAttrib1fv(X.location,ue)}}}}y()}function A(){R();for(let S in n){let P=n[S];for(let B in P){let W=P[B];for(let H in W)h(W[H].object),delete W[H];delete P[B]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let B in P){let W=P[B];for(let H in W)h(W[H].object),delete W[H];delete P[B]}delete n[S.id]}function T(S){for(let P in n){let B=n[P];if(B[S.id]===void 0)continue;let W=B[S.id];for(let H in W)h(W[H].object),delete W[H];delete B[S.id]}}function R(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function Vb(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function c(l,h,u,p){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Wb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==si&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ji&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mi&&!R)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:A,maxSamples:_}}function qb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Xi,o=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||i;return i=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):l();else{let y=r?0:n,v=y*4,b=d.clippingState||null;c.value=b,b=h(g,p,v,m);for(let A=0;A!==v;++A)b[A]=t[A];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let d=m+x*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let v=0,b=m;v!==x;++v,b+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(f,b),f[b+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function Xb(s){let e=new WeakMap;function t(a,o){return o===Sl?a.mapping=Dr:o===wl&&(a.mapping=Lr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sl||o===wl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new nh(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ms=class extends Oo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ar=4,Af=[.125,.215,.35,.446,.526,.582],js=20,$c=new Ms,Rf=new Te,el=null,tl=0,nl=0,il=!1,qs=(1+Math.sqrt(5))/2,xr=1/qs,Cf=[new I(-qs,xr,0),new I(qs,xr,0),new I(-xr,0,qs),new I(xr,0,qs),new I(0,qs,-xr),new I(0,qs,xr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(el,tl,nl),this._renderer.xr.enabled=il,e.scissorTest=!1,fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:ei,format:si,colorSpace:Un,depthBuffer:!1},i=Pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jb(r)),this._blurMaterial=Yb(r,e,t)}return i}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,$c)}_sceneToCubeUV(e,t,n,i){let o=new pn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Rf),h.toneMapping=_s,h.autoClear=!1;let m=new Dt({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new Ie(new An,m),x=!1,f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,x=!0):(m.color.copy(Rf),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):y===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let v=this._cubeSize;fo(i,y*v,d>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Dr||e.mapping===Lr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;fo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,$c)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cf[(i-r-1)%Cf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[i],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*js-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):js;f>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${js}`);let d=[],y=0;for(let T=0;T<js;++T){let R=T/x,M=Math.exp(-R*R/2);d.push(M),T===0?y+=M:T<f&&(y+=2*M)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let b=this._sizeLods[i],A=3*b*(i>v-Ar?i-v+Ar:0),_=4*(this._cubeSize-b);fo(t,A,_,3*b,2*b),c.setRenderTarget(t),c.render(u,$c)}};function jb(s){let e=[],t=[],n=[],i=s,r=s-Ar+1+Af.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Ar?c=Af[a-s+Ar-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,f=2,d=1,y=new Float32Array(x*g*m),v=new Float32Array(f*g*m),b=new Float32Array(d*g*m);for(let _=0;_<m;_++){let T=_%3*2/3-1,R=_>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,x*g*_),v.set(p,f*g*_);let S=[_,_,_,_,_,_];b.set(S,d*g*_)}let A=new Jt;A.setAttribute("position",new sn(y,x)),A.setAttribute("uv",new sn(v,f)),A.setAttribute("faceIndex",new sn(b,d)),e.push(A),i>Ar&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pf(s,e,t){let n=new Tn(s,e,t);return n.texture.mapping=rc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Yb(s,e,t){let n=new Float32Array(js),i=new I(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function If(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Df(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function Kb(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Sl||c===wl,h=c===Dr||c===Lr;if(l||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Hr(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new Hr(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ba("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Zb(s,e,t,n){let i={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let f=0,d=x.length;f<d;f++)e.remove(x[f])}p.removeEventListener("dispose",a),delete i[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let g in p)e.update(p[g],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let f=0,d=x.length;f<d;f++)e.update(x[f],s.ARRAY_BUFFER)}}function l(u){let p=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let v=0,b=y.length;v<b;v+=3){let A=y[v+0],_=y[v+1],T=y[v+2];p.push(A,_,_,T,T,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let A=v+0,_=v+1,T=v+2;p.push(A,_,_,T,T,A)}}else return;let f=new(Nd(p)?Fo:Uo)(p,1);f.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,f)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Qb(s,e,t){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){s.drawElements(n,m,r,p*a),t.update(m,n,1)}function l(p,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,p*a,g),t.update(m,n,g))}function h(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let f=0;for(let d=0;d<g;d++)f+=m[d];t.update(f,n,1)}function u(p,m,g,x){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<p.length;d++)l(p[d]/a,m[d],x[d]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*x[y];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $b(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ex(s,e,t){let n=new WeakMap,i=new Ht;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*A*4*u),T=new ko(_,b,A,u);T.type=mi,T.needsUpdate=!0;let R=v*4;for(let S=0;S<u;S++){let P=f[S],B=d[S],W=y[S],H=b*A*4*S;for(let se=0;se<P.count;se++){let Z=se*R;m===!0&&(i.fromBufferAttribute(P,se),_[H+Z+0]=i.x,_[H+Z+1]=i.y,_[H+Z+2]=i.z,_[H+Z+3]=0),g===!0&&(i.fromBufferAttribute(B,se),_[H+Z+4]=i.x,_[H+Z+5]=i.y,_[H+Z+6]=i.z,_[H+Z+7]=0),x===!0&&(i.fromBufferAttribute(W,se),_[H+Z+8]=i.x,_[H+Z+9]=i.y,_[H+Z+10]=i.z,_[H+Z+11]=W.itemSize===4?i.w:1)}}p={count:u,texture:T,size:new Me(b,A)},n.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function tx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var zo=class extends _n{constructor(e,t,n,i,r,a,o,c,l,h=Rr){if(h!==Rr&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rr&&(n=Ks),n===void 0&&h===Nr&&(n=kr),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bd=new _n,Lf=new zo(1,1),zd=new ko,Hd=new eh,Gd=new Bo,kf=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function $r(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=kf[i];if(r===void 0&&(r=new Float32Array(i),kf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function bn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function xn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function cc(s,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function nx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2fv(this.addr,e),xn(t,e)}}function sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;s.uniform3fv(this.addr,e),xn(t,e)}}function rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4fv(this.addr,e),xn(t,e)}}function ax(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;Of.set(n),s.uniformMatrix2fv(this.addr,!1,Of),xn(t,n)}}function ox(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;Ff.set(n),s.uniformMatrix3fv(this.addr,!1,Ff),xn(t,n)}}function cx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;Uf.set(n),s.uniformMatrix4fv(this.addr,!1,Uf),xn(t,n)}}function lx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2iv(this.addr,e),xn(t,e)}}function ux(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3iv(this.addr,e),xn(t,e)}}function fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4iv(this.addr,e),xn(t,e)}}function dx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2uiv(this.addr,e),xn(t,e)}}function mx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3uiv(this.addr,e),xn(t,e)}}function gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4uiv(this.addr,e),xn(t,e)}}function bx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lf.compareFunction=Ld,r=Lf):r=Bd,t.setTexture2D(e||r,i)}function xx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hd,i)}function vx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gd,i)}function yx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zd,i)}function _x(s){switch(s){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}function Mx(s,e){s.uniform1fv(this.addr,e)}function Sx(s,e){let t=$r(e,this.size,2);s.uniform2fv(this.addr,t)}function wx(s,e){let t=$r(e,this.size,3);s.uniform3fv(this.addr,t)}function Ex(s,e){let t=$r(e,this.size,4);s.uniform4fv(this.addr,t)}function Tx(s,e){let t=$r(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ax(s,e){let t=$r(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Rx(s,e){let t=$r(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Cx(s,e){s.uniform1iv(this.addr,e)}function Px(s,e){s.uniform2iv(this.addr,e)}function Ix(s,e){s.uniform3iv(this.addr,e)}function Dx(s,e){s.uniform4iv(this.addr,e)}function Lx(s,e){s.uniform1uiv(this.addr,e)}function kx(s,e){s.uniform2uiv(this.addr,e)}function Nx(s,e){s.uniform3uiv(this.addr,e)}function Ux(s,e){s.uniform4uiv(this.addr,e)}function Fx(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Bd,r[a])}function Ox(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Hd,r[a])}function Bx(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Gd,r[a])}function zx(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);bn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||zd,r[a])}function Hx(s){switch(s){case 5126:return Mx;case 35664:return Sx;case 35665:return wx;case 35666:return Ex;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Dx;case 5125:return Lx;case 36294:return kx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_x(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},sl=/(\w+)(\])?(\[|\.)?/g;function Bf(s,e){s.seq.push(e),s.map[e.id]=e}function Gx(s,e,t){let n=s.name,i=n.length;for(sl.lastIndex=0;;){let r=sl.exec(n),a=sl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Bf(t,l===void 0?new ih(o,s,e):new sh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new rh(o),Bf(t,u)),t=u}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Gx(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function zf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Vx=37297,Wx=0;function qx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hf=new xt;function Xx(s){Tt._getMatrix(Hf,Tt.workingColorSpace,s);let e=`mat3( ${Hf.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case oc:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Gf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+qx(s.getShaderSource(e),a)}else return i}function jx(s,e){let t=Xx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yx(s,e){let t;switch(e){case Uh:t="Linear";break;case Fh:t="Reinhard";break;case Oh:t="Cineon";break;case Ua:t="ACESFilmic";break;case Bh:t="AgX";break;case zh:t="Neutral";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var po=new I;function Kx(){Tt.getLuminanceCoefficients(po);let s=po.x.toFixed(4),e=po.y.toFixed(4),t=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Zx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function xa(s){return s!==""}function Vf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(s){return s.replace($x,tv)}var ev=new Map;function tv(s,e){let t=St[e];if(t===void 0){let n=ev.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(s){return s.replace(nv,iv)}function iv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function sv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function rv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Dr:case Lr:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function av(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Lr&&(e="ENVMAP_MODE_REFRACTION"),e}function ov(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _d:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case am:e="ENVMAP_BLENDING_ADD";break}return e}function cv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sv(t),l=rv(t),h=av(t),u=ov(t),p=cv(t),m=Jx(t),g=Zx(r),x=i.createProgram(),f,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),d.length>0&&(d+=`
`)):(f=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),d=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?St.tonemapping_pars_fragment:"",t.toneMapping!==_s?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=ah(a),a=Vf(a,t),a=Wf(a,t),o=ah(o),o=Vf(o,t),o=Wf(o,t),a=qf(a),o=qf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+f+a,b=y+d+o,A=zf(i,i.VERTEX_SHADER,v),_=zf(i,i.FRAGMENT_SHADER,b);i.attachShader(x,A),i.attachShader(x,_),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(x).trim(),W=i.getShaderInfoLog(A).trim(),H=i.getShaderInfoLog(_).trim(),se=!0,Z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(se=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,_);else{let fe=Gf(i,A,"vertex"),X=Gf(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+fe+`
`+X)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(W===""||H==="")&&(Z=!1);Z&&(P.diagnostics={runnable:se,programLog:B,vertexShader:{log:W,prefix:f},fragmentShader:{log:H,prefix:d}})}i.deleteShader(A),i.deleteShader(_),R=new Pr(i,x),M=Qx(i,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Vx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=_,this}var hv=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ch(e),t.set(e,n)),n}},ch=class{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}};function uv(s,e,t,n,i,r,a){let o=new No,c=new oh,l=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function f(M,S,P,B,W){let H=B.fog,se=W.geometry,Z=M.isMeshStandardMaterial?B.environment:null,fe=(M.isMeshStandardMaterial?t:e).get(M.envMap||Z),X=fe&&fe.mapping===rc?fe.image.height:null,he=g[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ue=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Fe=ue!==void 0?ue.length:0,Xe=0;se.morphAttributes.position!==void 0&&(Xe=1),se.morphAttributes.normal!==void 0&&(Xe=2),se.morphAttributes.color!==void 0&&(Xe=3);let et,F,J,re;if(he){let Rt=Ti[he];et=Rt.vertexShader,F=Rt.fragmentShader}else et=M.vertexShader,F=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),re=c.getFragmentShaderID(M);let de=s.getRenderTarget(),ke=s.state.buffers.depth.getReversed(),Ye=W.isInstancedMesh===!0,We=W.isBatchedMesh===!0,Ae=!!M.map,z=!!M.matcap,ae=!!fe,D=!!M.aoMap,Ke=!!M.lightMap,Re=!!M.bumpMap,Ve=!!M.normalMap,pe=!!M.displacementMap,lt=!!M.emissiveMap,Ee=!!M.metalnessMap,C=!!M.roughnessMap,w=M.anisotropy>0,G=M.clearcoat>0,Q=M.dispersion>0,ce=M.iridescence>0,ee=M.sheen>0,Oe=M.transmission>0,we=w&&!!M.anisotropyMap,Ce=G&&!!M.clearcoatMap,ut=G&&!!M.clearcoatNormalMap,be=G&&!!M.clearcoatRoughnessMap,Be=ce&&!!M.iridescenceMap,q=ce&&!!M.iridescenceThicknessMap,V=ee&&!!M.sheenColorMap,De=ee&&!!M.sheenRoughnessMap,yt=!!M.specularMap,ht=!!M.specularColorMap,Pt=!!M.specularIntensityMap,O=Oe&&!!M.transmissionMap,Pe=Oe&&!!M.thicknessMap,$=!!M.gradientMap,oe=!!M.alphaMap,ve=M.alphaTest>0,Le=!!M.alphaHash,dt=!!M.extensions,bt=_s;M.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(bt=s.toneMapping);let Xt={shaderID:he,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:F,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:We,batchingColor:We&&W._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&W.instanceColor!==null,instancingMorph:Ye&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Un,alphaToCoverage:!!M.alphaToCoverage,map:Ae,matcap:z,envMap:ae,envMapMode:ae&&fe.mapping,envMapCubeUVHeight:X,aoMap:D,lightMap:Ke,bumpMap:Re,normalMap:Ve,displacementMap:p&&pe,emissiveMap:lt,normalMapObjectSpace:Ve&&M.normalMapType===mm,normalMapTangentSpace:Ve&&M.normalMapType===Jh,metalnessMap:Ee,roughnessMap:C,anisotropy:w,anisotropyMap:we,clearcoat:G,clearcoatMap:Ce,clearcoatNormalMap:ut,clearcoatRoughnessMap:be,dispersion:Q,iridescence:ce,iridescenceMap:Be,iridescenceThicknessMap:q,sheen:ee,sheenColorMap:V,sheenRoughnessMap:De,specularMap:yt,specularColorMap:ht,specularIntensityMap:Pt,transmission:Oe,transmissionMap:O,thicknessMap:Pe,gradientMap:$,opaque:M.transparent===!1&&M.blending===ys&&M.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Le,combine:M.combine,mapUv:Ae&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:Ke&&x(M.lightMap.channel),bumpMapUv:Re&&x(M.bumpMap.channel),normalMapUv:Ve&&x(M.normalMap.channel),displacementMapUv:pe&&x(M.displacementMap.channel),emissiveMapUv:lt&&x(M.emissiveMap.channel),metalnessMapUv:Ee&&x(M.metalnessMap.channel),roughnessMapUv:C&&x(M.roughnessMap.channel),anisotropyMapUv:we&&x(M.anisotropyMap.channel),clearcoatMapUv:Ce&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:q&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:V&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(M.sheenRoughnessMap.channel),specularMapUv:yt&&x(M.specularMap.channel),specularColorMapUv:ht&&x(M.specularColorMap.channel),specularIntensityMapUv:Pt&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:Pe&&x(M.thicknessMap.channel),alphaMapUv:oe&&x(M.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Ve||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!se.attributes.uv&&(Ae||oe),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:W.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:Ae&&M.map.isVideoTexture===!0&&Tt.getTransfer(M.map.colorSpace)===Wt,decodeVideoTextureEmissive:lt&&M.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(M.emissiveMap.colorSpace)===Wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:dt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&M.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function d(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let S=g[M.type],P;if(S){let B=Ti[S];P=Li.clone(B.uniforms)}else P=M.uniforms;return P}function A(M,S){let P;for(let B=0,W=h.length;B<W;B++){let H=h[B];if(H.cacheKey===S){P=H,++P.usedTimes;break}}return P===void 0&&(P=new lv(s,S,M,r),h.push(P)),P}function _(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:b,acquireProgram:A,releaseProgram:_,releaseShaderCache:T,programs:h,dispose:R}}function fv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function dv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function jf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,p,m,g,x,f){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},s[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=f),e++,d}function o(u,p,m,g,x,f){let d=a(u,p,m,g,x,f);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):t.push(d)}function c(u,p,m,g,x,f){let d=a(u,p,m,g,x,f);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):t.unshift(d)}function l(u,p){t.length>1&&t.sort(u||dv),n.length>1&&n.sort(p||jf),i.length>1&&i.sort(p||jf)}function h(){for(let u=e,p=s.length;u<p;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function pv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Yf,s.set(n,[a])):i>=r.length?(a=new Yf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function mv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Te};break;case"SpotLight":t={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function gv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var bv=0;function xv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function vv(s){let e=new mv,t=gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new gt,a=new gt;function o(l){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,x=0,f=0,d=0,y=0,v=0,b=0,A=0,_=0,T=0;l.sort(xv);for(let M=0,S=l.length;M<S;M++){let P=l[M],B=P.color,W=P.intensity,H=P.distance,se=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*W,u+=B.g*W,p+=B.b*W;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],W);T++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let fe=P.shadow,X=t.get(P);X.shadowIntensity=fe.intensity,X.shadowBias=fe.bias,X.shadowNormalBias=fe.normalBias,X.shadowRadius=fe.radius,X.shadowMapSize=fe.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=P.shadow.matrix,y++}n.directional[m]=Z,m++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(B).multiplyScalar(W),Z.distance=H,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[x]=Z;let fe=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,fe.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[x]=fe.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=fe.intensity,X.shadowBias=fe.bias,X.shadowNormalBias=fe.normalBias,X.shadowRadius=fe.radius,X.shadowMapSize=fe.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=se,b++}x++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy(B).multiplyScalar(W),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=Z,f++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let fe=P.shadow,X=t.get(P);X.shadowIntensity=fe.intensity,X.shadowBias=fe.bias,X.shadowNormalBias=fe.normalBias,X.shadowRadius=fe.radius,X.shadowMapSize=fe.mapSize,X.shadowCameraNear=fe.camera.near,X.shadowCameraFar=fe.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=se,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=Z,g++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(W),Z.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[d]=Z,d++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==f||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==b||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+A-_,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=T,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=f,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=b,R.numSpotMaps=A,R.numLightProbes=T,n.version=bv++)}function c(l,h){let u=0,p=0,m=0,g=0,x=0,f=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let v=l[d];if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),u++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(f),m++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(f),x++}}}return{setup:o,setupView:c,state:n}}function Kf(s){let e=new vv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function yv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Kf(s),e.set(i,[o])):r>=a.length?(o=new Kf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var lh=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hh=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`;function Sv(s,e,t){let n=new Ra,i=new Me,r=new Me,a=new Ht,o=new lh({depthPacking:pm}),c=new hh,l={},h=t.maxTextureSize,u={[Ci]:mn,[mn]:Ci,[tn]:tn},p=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:_v,fragmentShader:Mv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let d=this.type;this.render=function(_,T,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;let M=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Ri),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=d!==qi&&this.type===qi,H=d===qi&&this.type!==qi;for(let se=0,Z=_.length;se<Z;se++){let fe=_[se],X=fe.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let he=X.getFrameExtents();if(i.multiply(he),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/he.x),i.x=r.x*he.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/he.y),i.y=r.y*he.y,X.mapSize.y=r.y)),X.map===null||W===!0||H===!0){let Fe=this.type!==qi?{minFilter:In,magFilter:In}:{};X.map!==null&&X.map.dispose(),X.map=new Tn(i.x,i.y,Fe),X.map.texture.name=fe.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let ue=X.getViewportCount();for(let Fe=0;Fe<ue;Fe++){let Xe=X.getViewport(Fe);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),B.viewport(a),X.updateMatrices(fe,Fe),n=X.getFrustum(),b(T,R,X.camera,fe,this.type)}X.isPointLightShadow!==!0&&this.type===qi&&y(X,R),X.needsUpdate=!1}d=this.type,f.needsUpdate=!1,s.setRenderTarget(M,S,P)};function y(_,T){let R=e.update(x);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Tn(i.x,i.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(T,null,R,p,x,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(T,null,R,m,x,null)}function v(_,T,R,M){let S=null,P=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=S.uuid,W=T.uuid,H=l[B];H===void 0&&(H={},l[B]=H);let se=H[W];se===void 0&&(se=S.clone(),H[W]=se,T.addEventListener("dispose",A)),S=se}if(S.visible=T.visible,S.wireframe=T.wireframe,M===qi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=s.properties.get(S);B.light=R}return S}function b(_,T,R,M,S){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===qi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);let W=e.update(_),H=_.material;if(Array.isArray(H)){let se=W.groups;for(let Z=0,fe=se.length;Z<fe;Z++){let X=se[Z],he=H[X.materialIndex];if(he&&he.visible){let ue=v(_,he,M,S);_.onBeforeShadow(s,_,T,R,W,ue,X),s.renderBufferDirect(R,null,W,ue,_,X),_.onAfterShadow(s,_,T,R,W,ue,X)}}}else if(H.visible){let se=v(_,H,M,S);_.onBeforeShadow(s,_,T,R,W,se,null),s.renderBufferDirect(R,null,W,se,_,null),_.onAfterShadow(s,_,T,R,W,se,null)}}let B=_.children;for(let W=0,H=B.length;W<H;W++)b(B[W],T,R,M,S)}function A(_){_.target.removeEventListener("dispose",A);for(let R in l){let M=l[R],S=_.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var wv={[gl]:bl,[xl]:_l,[vl]:Ml,[Ir]:yl,[bl]:gl,[_l]:xl,[Ml]:vl,[yl]:Ir};function Ev(s,e){function t(){let O=!1,Pe=new Ht,$=null,oe=new Ht(0,0,0,0);return{setMask:function(ve){$!==ve&&!O&&(s.colorMask(ve,ve,ve,ve),$=ve)},setLocked:function(ve){O=ve},setClear:function(ve,Le,dt,bt,Xt){Xt===!0&&(ve*=bt,Le*=bt,dt*=bt),Pe.set(ve,Le,dt,bt),oe.equals(Pe)===!1&&(s.clearColor(ve,Le,dt,bt),oe.copy(Pe))},reset:function(){O=!1,$=null,oe.set(-1,0,0,0)}}}function n(){let O=!1,Pe=!1,$=null,oe=null,ve=null;return{setReversed:function(Le){if(Pe!==Le){let dt=e.get("EXT_clip_control");Pe?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);let bt=ve;ve=null,this.setClear(bt)}Pe=Le},getReversed:function(){return Pe},setTest:function(Le){Le?de(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(Le){$!==Le&&!O&&(s.depthMask(Le),$=Le)},setFunc:function(Le){if(Pe&&(Le=wv[Le]),oe!==Le){switch(Le){case gl:s.depthFunc(s.NEVER);break;case bl:s.depthFunc(s.ALWAYS);break;case xl:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case vl:s.depthFunc(s.EQUAL);break;case yl:s.depthFunc(s.GEQUAL);break;case _l:s.depthFunc(s.GREATER);break;case Ml:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=Le}},setLocked:function(Le){O=Le},setClear:function(Le){ve!==Le&&(Pe&&(Le=1-Le),s.clearDepth(Le),ve=Le)},reset:function(){O=!1,$=null,oe=null,ve=null,Pe=!1}}}function i(){let O=!1,Pe=null,$=null,oe=null,ve=null,Le=null,dt=null,bt=null,Xt=null;return{setTest:function(Rt){O||(Rt?de(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(Rt){Pe!==Rt&&!O&&(s.stencilMask(Rt),Pe=Rt)},setFunc:function(Rt,on,Qt){($!==Rt||oe!==on||ve!==Qt)&&(s.stencilFunc(Rt,on,Qt),$=Rt,oe=on,ve=Qt)},setOp:function(Rt,on,Qt){(Le!==Rt||dt!==on||bt!==Qt)&&(s.stencilOp(Rt,on,Qt),Le=Rt,dt=on,bt=Qt)},setLocked:function(Rt){O=Rt},setClear:function(Rt){Xt!==Rt&&(s.clearStencil(Rt),Xt=Rt)},reset:function(){O=!1,Pe=null,$=null,oe=null,ve=null,Le=null,dt=null,bt=null,Xt=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,m=[],g=null,x=!1,f=null,d=null,y=null,v=null,b=null,A=null,_=null,T=new Te(0,0,0),R=0,M=!1,S=null,P=null,B=null,W=null,H=null,se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,fe=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=fe>=1):X.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=fe>=2);let he=null,ue={},Fe=s.getParameter(s.SCISSOR_BOX),Xe=s.getParameter(s.VIEWPORT),et=new Ht().fromArray(Fe),F=new Ht().fromArray(Xe);function J(O,Pe,$,oe){let ve=new Uint8Array(4),Le=s.createTexture();s.bindTexture(O,Le),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<$;dt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,oe,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(Pe+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return Le}let re={};re[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),re[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),re[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(s.DEPTH_TEST),a.setFunc(Ir),Re(!1),Ve($u),de(s.CULL_FACE),D(Ri);function de(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function ke(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ye(O,Pe){return u[O]!==Pe?(s.bindFramebuffer(O,Pe),u[O]=Pe,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Pe),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function We(O,Pe){let $=m,oe=!1;if(O){$=p.get(Pe),$===void 0&&($=[],p.set(Pe,$));let ve=O.textures;if($.length!==ve.length||$[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,dt=ve.length;Le<dt;Le++)$[Le]=s.COLOR_ATTACHMENT0+Le;$.length=ve.length,oe=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,oe=!0);oe&&s.drawBuffers($)}function Ae(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let z={[Xs]:s.FUNC_ADD,[Gp]:s.FUNC_SUBTRACT,[Vp]:s.FUNC_REVERSE_SUBTRACT};z[Wp]=s.MIN,z[qp]=s.MAX;let ae={[Xp]:s.ZERO,[jp]:s.ONE,[Yp]:s.SRC_COLOR,[pl]:s.SRC_ALPHA,[em]:s.SRC_ALPHA_SATURATE,[Qp]:s.DST_COLOR,[Jp]:s.DST_ALPHA,[Kp]:s.ONE_MINUS_SRC_COLOR,[ml]:s.ONE_MINUS_SRC_ALPHA,[$p]:s.ONE_MINUS_DST_COLOR,[Zp]:s.ONE_MINUS_DST_ALPHA,[tm]:s.CONSTANT_COLOR,[nm]:s.ONE_MINUS_CONSTANT_COLOR,[im]:s.CONSTANT_ALPHA,[sm]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,Pe,$,oe,ve,Le,dt,bt,Xt,Rt){if(O===Ri){x===!0&&(ke(s.BLEND),x=!1);return}if(x===!1&&(de(s.BLEND),x=!0),O!==Hp){if(O!==f||Rt!==M){if((d!==Xs||b!==Xs)&&(s.blendEquation(s.FUNC_ADD),d=Xs,b=Xs),Rt)switch(O){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.ONE,s.ONE);break;case ef:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ef:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,v=null,A=null,_=null,T.set(0,0,0),R=0,f=O,M=Rt}return}ve=ve||Pe,Le=Le||$,dt=dt||oe,(Pe!==d||ve!==b)&&(s.blendEquationSeparate(z[Pe],z[ve]),d=Pe,b=ve),($!==y||oe!==v||Le!==A||dt!==_)&&(s.blendFuncSeparate(ae[$],ae[oe],ae[Le],ae[dt]),y=$,v=oe,A=Le,_=dt),(bt.equals(T)===!1||Xt!==R)&&(s.blendColor(bt.r,bt.g,bt.b,Xt),T.copy(bt),R=Xt),f=O,M=!1}function Ke(O,Pe){O.side===tn?ke(s.CULL_FACE):de(s.CULL_FACE);let $=O.side===mn;Pe&&($=!$),Re($),O.blending===ys&&O.transparent===!1?D(Ri):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let oe=O.stencilWrite;o.setTest(oe),oe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function Ve(O){O!==Bp?(de(s.CULL_FACE),O!==P&&(O===$u?s.cullFace(s.BACK):O===zp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),P=O}function pe(O){O!==B&&(Z&&s.lineWidth(O),B=O)}function lt(O,Pe,$){O?(de(s.POLYGON_OFFSET_FILL),(W!==Pe||H!==$)&&(s.polygonOffset(Pe,$),W=Pe,H=$)):ke(s.POLYGON_OFFSET_FILL)}function Ee(O){O?de(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function C(O){O===void 0&&(O=s.TEXTURE0+se-1),he!==O&&(s.activeTexture(O),he=O)}function w(O,Pe,$){$===void 0&&(he===null?$=s.TEXTURE0+se-1:$=he);let oe=ue[$];oe===void 0&&(oe={type:void 0,texture:void 0},ue[$]=oe),(oe.type!==O||oe.texture!==Pe)&&(he!==$&&(s.activeTexture($),he=$),s.bindTexture(O,Pe||re[O]),oe.type=O,oe.texture=Pe)}function G(){let O=ue[he];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(O){et.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function De(O){F.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),F.copy(O))}function yt(O,Pe){let $=l.get(Pe);$===void 0&&($=new WeakMap,l.set(Pe,$));let oe=$.get(O);oe===void 0&&(oe=s.getUniformBlockIndex(Pe,O.name),$.set(O,oe))}function ht(O,Pe){let oe=l.get(Pe).get(O);c.get(Pe)!==oe&&(s.uniformBlockBinding(Pe,oe,O.__bindingPointIndex),c.set(Pe,oe))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},he=null,ue={},u={},p=new WeakMap,m=[],g=null,x=!1,f=null,d=null,y=null,v=null,b=null,A=null,_=null,T=new Te(0,0,0),R=0,M=!1,S=null,P=null,B=null,W=null,H=null,et.set(0,0,s.canvas.width,s.canvas.height),F.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:ke,bindFramebuffer:Ye,drawBuffers:We,useProgram:Ae,setBlending:D,setMaterial:Ke,setFlipSided:Re,setCullFace:Ve,setLineWidth:pe,setPolygonOffset:lt,setScissorTest:Ee,activeTexture:C,bindTexture:w,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:ce,texImage2D:Be,texImage3D:q,updateUBOMapping:yt,uniformBlockBinding:ht,texStorage2D:ut,texStorage3D:be,texSubImage2D:ee,texSubImage3D:Oe,compressedTexSubImage2D:we,compressedTexSubImage3D:Ce,scissor:V,viewport:De,reset:Pt}}function Jf(s,e,t,n){let i=Tv(n);switch(t){case Td:return s*e;case Rd:return s*e;case Cd:return s*e*2;case qh:return s*e/i.components*i.byteLength;case Xh:return s*e/i.components*i.byteLength;case Pd:return s*e*2/i.components*i.byteLength;case jh:return s*e*2/i.components*i.byteLength;case Ad:return s*e*3/i.components*i.byteLength;case si:return s*e*4/i.components*i.byteLength;case Yh:return s*e*4/i.components*i.byteLength;case To:case Ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Rl:return Math.max(s,16)*Math.max(e,8)/4;case El:case Al:return Math.max(s,8)*Math.max(e,8)/2;case Cl:case Pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Po:case Xl:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Id:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kl:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tv(s){switch(s){case Ji:case Sd:return{byteLength:1,components:1};case Ta:case wd:case ei:return{byteLength:2,components:1};case Vh:case Wh:return{byteLength:2,components:4};case Ks:case Gh:case mi:return{byteLength:4,components:1};case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Av(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Aa("canvas")}function x(C,w,G){let Q=1,ce=Ee(C);if((ce.width>G||ce.height>G)&&(Q=G/Math.max(ce.width,ce.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ee=Math.floor(Q*ce.width),Oe=Math.floor(Q*ce.height);u===void 0&&(u=g(ee,Oe));let we=w?g(ee,Oe):u;return we.width=ee,we.height=Oe,we.getContext("2d").drawImage(C,0,0,ee,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ee+"x"+Oe+")."),we}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function f(C){return C.generateMipmaps}function d(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,w,G,Q,ce=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=w;if(w===s.RED&&(G===s.FLOAT&&(ee=s.R32F),G===s.HALF_FLOAT&&(ee=s.R16F),G===s.UNSIGNED_BYTE&&(ee=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.R8UI),G===s.UNSIGNED_SHORT&&(ee=s.R16UI),G===s.UNSIGNED_INT&&(ee=s.R32UI),G===s.BYTE&&(ee=s.R8I),G===s.SHORT&&(ee=s.R16I),G===s.INT&&(ee=s.R32I)),w===s.RG&&(G===s.FLOAT&&(ee=s.RG32F),G===s.HALF_FLOAT&&(ee=s.RG16F),G===s.UNSIGNED_BYTE&&(ee=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.RG8UI),G===s.UNSIGNED_SHORT&&(ee=s.RG16UI),G===s.UNSIGNED_INT&&(ee=s.RG32UI),G===s.BYTE&&(ee=s.RG8I),G===s.SHORT&&(ee=s.RG16I),G===s.INT&&(ee=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),G===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),G===s.UNSIGNED_INT&&(ee=s.RGB32UI),G===s.BYTE&&(ee=s.RGB8I),G===s.SHORT&&(ee=s.RGB16I),G===s.INT&&(ee=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),G===s.UNSIGNED_INT&&(ee=s.RGBA32UI),G===s.BYTE&&(ee=s.RGBA8I),G===s.SHORT&&(ee=s.RGBA16I),G===s.INT&&(ee=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),w===s.RGBA){let Oe=ce?oc:Tt.getTransfer(Q);G===s.FLOAT&&(ee=s.RGBA32F),G===s.HALF_FLOAT&&(ee=s.RGBA16F),G===s.UNSIGNED_BYTE&&(ee=Oe===Wt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(C,w){let G;return C?w===null||w===Ks||w===kr?G=s.DEPTH24_STENCIL8:w===mi?G=s.DEPTH32F_STENCIL8:w===Ta&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ks||w===kr?G=s.DEPTH_COMPONENT24:w===mi?G=s.DEPTH_COMPONENT32F:w===Ta&&(G=s.DEPTH_COMPONENT16),G}function A(C,w){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function _(C){let w=C.target;w.removeEventListener("dispose",_),R(w),w.isVideoTexture&&h.delete(w)}function T(C){let w=C.target;w.removeEventListener("dispose",T),S(w)}function R(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,Q=p.get(G);if(Q){let ce=Q[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(C),Object.keys(Q).length===0&&p.delete(G)}n.remove(C)}function M(C){let w=n.get(C);s.deleteTexture(w.__webglTexture);let G=C.source,Q=p.get(G);delete Q[w.__cacheKey],a.memory.textures--}function S(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let ce=0;ce<w.__webglFramebuffer[Q].length;ce++)s.deleteFramebuffer(w.__webglFramebuffer[Q][ce]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=C.textures;for(let Q=0,ce=G.length;Q<ce;Q++){let ee=n.get(G[Q]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(G[Q])}n.remove(C)}let P=0;function B(){P=0}function W(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function H(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function se(C,w){let G=n.get(C);if(C.isVideoTexture&&pe(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(G,C,w);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function Z(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){F(G,C,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function fe(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){F(G,C,w);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function X(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}let he={[Ys]:s.REPEAT,[ji]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},ue={[In]:s.NEAREST,[Hh]:s.NEAREST_MIPMAP_NEAREST,[wr]:s.NEAREST_MIPMAP_LINEAR,[Pn]:s.LINEAR,[va]:s.LINEAR_MIPMAP_NEAREST,[Ai]:s.LINEAR_MIPMAP_LINEAR},Fe={[gm]:s.NEVER,[Mm]:s.ALWAYS,[bm]:s.LESS,[Ld]:s.LEQUAL,[xm]:s.EQUAL,[_m]:s.GEQUAL,[vm]:s.GREATER,[ym]:s.NOTEQUAL};function Xe(C,w){if(w.type===mi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===va||w.magFilter===wr||w.magFilter===Ai||w.minFilter===Pn||w.minFilter===va||w.minFilter===wr||w.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,he[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,he[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,he[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ue[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===In||w.minFilter!==wr&&w.minFilter!==Ai||w.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function et(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",_));let Q=w.source,ce=p.get(Q);ce===void 0&&(ce={},p.set(Q,ce));let ee=H(w);if(ee!==C.__cacheKey){ce[ee]===void 0&&(ce[ee]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ce[ee].usedTimes++;let Oe=ce[C.__cacheKey];Oe!==void 0&&(ce[C.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(w)),C.__cacheKey=ee,C.__webglTexture=ce[ee].texture}return G}function F(C,w,G){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);let ce=et(C,w),ee=w.source;t.bindTexture(Q,C.__webglTexture,s.TEXTURE0+G);let Oe=n.get(ee);if(ee.version!==Oe.__version||ce===!0){t.activeTexture(s.TEXTURE0+G);let we=Tt.getPrimaries(Tt.workingColorSpace),Ce=w.colorSpace===bs?null:Tt.getPrimaries(w.colorSpace),ut=w.colorSpace===bs||we===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let be=x(w.image,!1,i.maxTextureSize);be=lt(w,be);let Be=r.convert(w.format,w.colorSpace),q=r.convert(w.type),V=v(w.internalFormat,Be,q,w.colorSpace,w.isVideoTexture);Xe(Q,w);let De,yt=w.mipmaps,ht=w.isVideoTexture!==!0,Pt=Oe.__version===void 0||ce===!0,O=ee.dataReady,Pe=A(w,be);if(w.isDepthTexture)V=b(w.format===Nr,w.type),Pt&&(ht?t.texStorage2D(s.TEXTURE_2D,1,V,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,V,be.width,be.height,0,Be,q,null));else if(w.isDataTexture)if(yt.length>0){ht&&Pt&&t.texStorage2D(s.TEXTURE_2D,Pe,V,yt[0].width,yt[0].height);for(let $=0,oe=yt.length;$<oe;$++)De=yt[$],ht?O&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,De.width,De.height,Be,q,De.data):t.texImage2D(s.TEXTURE_2D,$,V,De.width,De.height,0,Be,q,De.data);w.generateMipmaps=!1}else ht?(Pt&&t.texStorage2D(s.TEXTURE_2D,Pe,V,be.width,be.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be.width,be.height,Be,q,be.data)):t.texImage2D(s.TEXTURE_2D,0,V,be.width,be.height,0,Be,q,be.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ht&&Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,V,yt[0].width,yt[0].height,be.depth);for(let $=0,oe=yt.length;$<oe;$++)if(De=yt[$],w.format!==si)if(Be!==null)if(ht){if(O)if(w.layerUpdates.size>0){let ve=Jf(De.width,De.height,w.format,w.type);for(let Le of w.layerUpdates){let dt=De.data.subarray(Le*ve/De.data.BYTES_PER_ELEMENT,(Le+1)*ve/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,Le,De.width,De.height,1,Be,dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,De.width,De.height,be.depth,Be,De.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,V,De.width,De.height,be.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,De.width,De.height,be.depth,Be,q,De.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,V,De.width,De.height,be.depth,0,Be,q,De.data)}else{ht&&Pt&&t.texStorage2D(s.TEXTURE_2D,Pe,V,yt[0].width,yt[0].height);for(let $=0,oe=yt.length;$<oe;$++)De=yt[$],w.format!==si?Be!==null?ht?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,De.width,De.height,Be,De.data):t.compressedTexImage2D(s.TEXTURE_2D,$,V,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?O&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,De.width,De.height,Be,q,De.data):t.texImage2D(s.TEXTURE_2D,$,V,De.width,De.height,0,Be,q,De.data)}else if(w.isDataArrayTexture)if(ht){if(Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,V,be.width,be.height,be.depth),O)if(w.layerUpdates.size>0){let $=Jf(be.width,be.height,w.format,w.type);for(let oe of w.layerUpdates){let ve=be.data.subarray(oe*$/be.data.BYTES_PER_ELEMENT,(oe+1)*$/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,oe,be.width,be.height,1,Be,q,ve)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Be,q,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,V,be.width,be.height,be.depth,0,Be,q,be.data);else if(w.isData3DTexture)ht?(Pt&&t.texStorage3D(s.TEXTURE_3D,Pe,V,be.width,be.height,be.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Be,q,be.data)):t.texImage3D(s.TEXTURE_3D,0,V,be.width,be.height,be.depth,0,Be,q,be.data);else if(w.isFramebufferTexture){if(Pt)if(ht)t.texStorage2D(s.TEXTURE_2D,Pe,V,be.width,be.height);else{let $=be.width,oe=be.height;for(let ve=0;ve<Pe;ve++)t.texImage2D(s.TEXTURE_2D,ve,V,$,oe,0,Be,q,null),$>>=1,oe>>=1}}else if(yt.length>0){if(ht&&Pt){let $=Ee(yt[0]);t.texStorage2D(s.TEXTURE_2D,Pe,V,$.width,$.height)}for(let $=0,oe=yt.length;$<oe;$++)De=yt[$],ht?O&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Be,q,De):t.texImage2D(s.TEXTURE_2D,$,V,Be,q,De);w.generateMipmaps=!1}else if(ht){if(Pt){let $=Ee(be);t.texStorage2D(s.TEXTURE_2D,Pe,V,$.width,$.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,q,be)}else t.texImage2D(s.TEXTURE_2D,0,V,Be,q,be);f(w)&&d(Q),Oe.__version=ee.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function J(C,w,G){if(w.image.length!==6)return;let Q=et(C,w),ce=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let ee=n.get(ce);if(ce.version!==ee.__version||Q===!0){t.activeTexture(s.TEXTURE0+G);let Oe=Tt.getPrimaries(Tt.workingColorSpace),we=w.colorSpace===bs?null:Tt.getPrimaries(w.colorSpace),Ce=w.colorSpace===bs||Oe===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ut=w.isCompressedTexture||w.image[0].isCompressedTexture,be=w.image[0]&&w.image[0].isDataTexture,Be=[];for(let oe=0;oe<6;oe++)!ut&&!be?Be[oe]=x(w.image[oe],!0,i.maxCubemapSize):Be[oe]=be?w.image[oe].image:w.image[oe],Be[oe]=lt(w,Be[oe]);let q=Be[0],V=r.convert(w.format,w.colorSpace),De=r.convert(w.type),yt=v(w.internalFormat,V,De,w.colorSpace),ht=w.isVideoTexture!==!0,Pt=ee.__version===void 0||Q===!0,O=ce.dataReady,Pe=A(w,q);Xe(s.TEXTURE_CUBE_MAP,w);let $;if(ut){ht&&Pt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,yt,q.width,q.height);for(let oe=0;oe<6;oe++){$=Be[oe].mipmaps;for(let ve=0;ve<$.length;ve++){let Le=$[ve];w.format!==si?V!==null?ht?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,0,0,Le.width,Le.height,V,Le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,yt,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,0,0,Le.width,Le.height,V,De,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve,yt,Le.width,Le.height,0,V,De,Le.data)}}}else{if($=w.mipmaps,ht&&Pt){$.length>0&&Pe++;let oe=Ee(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,yt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(be){ht?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Be[oe].width,Be[oe].height,V,De,Be[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,yt,Be[oe].width,Be[oe].height,0,V,De,Be[oe].data);for(let ve=0;ve<$.length;ve++){let dt=$[ve].image[oe].image;ht?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,0,0,dt.width,dt.height,V,De,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,yt,dt.width,dt.height,0,V,De,dt.data)}}else{ht?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,V,De,Be[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,yt,V,De,Be[oe]);for(let ve=0;ve<$.length;ve++){let Le=$[ve];ht?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,0,0,V,De,Le.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve+1,yt,V,De,Le.image[oe])}}}f(w)&&d(s.TEXTURE_CUBE_MAP),ee.__version=ce.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function re(C,w,G,Q,ce,ee){let Oe=r.convert(G.format,G.colorSpace),we=r.convert(G.type),Ce=v(G.internalFormat,Oe,we,G.colorSpace),ut=n.get(w),be=n.get(G);if(be.__renderTarget=w,!ut.__hasExternalTextures){let Be=Math.max(1,w.width>>ee),q=Math.max(1,w.height>>ee);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,ee,Ce,Be,q,w.depth,0,Oe,we,null):t.texImage2D(ce,ee,Ce,Be,q,0,Oe,we,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Ve(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ce,be.__webglTexture,0,Re(w)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ce,be.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let Q=w.depthTexture,ce=Q&&Q.isDepthTexture?Q.type:null,ee=b(w.stencilBuffer,ce),Oe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=Re(w);Ve(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,ee,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,ee,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ee,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,C)}else{let Q=w.textures;for(let ce=0;ce<Q.length;ce++){let ee=Q[ce],Oe=r.convert(ee.format,ee.colorSpace),we=r.convert(ee.type),Ce=v(ee.internalFormat,Oe,we,ee.colorSpace),ut=Re(w);G&&Ve(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Ce,w.width,w.height):Ve(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Ce,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),se(w.depthTexture,0);let ce=Q.__webglTexture,ee=Re(w);if(w.depthTexture.format===Rr)Ve(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(w.depthTexture.format===Nr)Ve(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ye(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",ce)};Q.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=Q}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ke(w.__webglFramebuffer,C)}else if(G){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),de(w.__webglDepthbuffer[Q],C,!1);else{let ce=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),de(w.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(C,w,G){let Q=n.get(C);w!==void 0&&re(Q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ye(C)}function Ae(C){let w=C.texture,G=n.get(C),Q=n.get(w);C.addEventListener("dispose",T);let ce=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Oe=ce.length>1;if(Oe||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,a.memory.textures++),ee){G.__webglFramebuffer=[];for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[we]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)G.__webglFramebuffer[we][Ce]=s.createFramebuffer()}else G.__webglFramebuffer[we]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)G.__webglFramebuffer[we]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let we=0,Ce=ce.length;we<Ce;we++){let ut=n.get(ce[we]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&Ve(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let we=0;we<ce.length;we++){let Ce=ce[we];G.__webglColorRenderbuffer[we]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[we]);let ut=r.convert(Ce.format,Ce.colorSpace),be=r.convert(Ce.type),Be=v(Ce.internalFormat,ut,be,Ce.colorSpace,C.isXRRenderTarget===!0),q=Re(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,Be,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,G.__webglColorRenderbuffer[we])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),de(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,w);for(let we=0;we<6;we++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)re(G.__webglFramebuffer[we][Ce],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ce);else re(G.__webglFramebuffer[we],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);f(w)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let we=0,Ce=ce.length;we<Ce;we++){let ut=ce[we],be=n.get(ut);t.bindTexture(s.TEXTURE_2D,be.__webglTexture),Xe(s.TEXTURE_2D,ut),re(G.__webglFramebuffer,C,ut,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,0),f(ut)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let we=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,Q.__webglTexture),Xe(we,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)re(G.__webglFramebuffer[Ce],C,w,s.COLOR_ATTACHMENT0,we,Ce);else re(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,we,0);f(w)&&d(we),t.unbindTexture()}C.depthBuffer&&Ye(C)}function z(C){let w=C.textures;for(let G=0,Q=w.length;G<Q;G++){let ce=w[G];if(f(ce)){let ee=y(C),Oe=n.get(ce).__webglTexture;t.bindTexture(ee,Oe),d(ee),t.unbindTexture()}}}let ae=[],D=[];function Ke(C){if(C.samples>0){if(Ve(C)===!1){let w=C.textures,G=C.width,Q=C.height,ce=s.COLOR_BUFFER_BIT,ee=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(C),we=w.length>1;if(we)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),we){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ce]);let ut=n.get(w[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,G,Q,0,0,G,Q,ce,s.NEAREST),c===!0&&(ae.length=0,D.length=0,ae.push(s.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ae.push(ee),D.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),we)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ce]);let ut=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,ut,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Re(C){return Math.min(i.maxSamples,C.samples)}function Ve(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function lt(C,w){let G=C.colorSpace,Q=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Un&&G!==bs&&(Tt.getTransfer(G)===Wt?(Q!==si||ce!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=B,this.setTexture2D=se,this.setTexture2DArray=Z,this.setTexture3D=fe,this.setTextureCube=X,this.rebindTextures=We,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ve}function Rv(s,e){function t(n,i=bs){let r,a=Tt.getTransfer(i);if(n===Ji)return s.UNSIGNED_BYTE;if(n===Vh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ed)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return s.BYTE;if(n===wd)return s.SHORT;if(n===Ta)return s.UNSIGNED_SHORT;if(n===Gh)return s.INT;if(n===Ks)return s.UNSIGNED_INT;if(n===mi)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===Td)return s.ALPHA;if(n===Ad)return s.RGB;if(n===si)return s.RGBA;if(n===Rd)return s.LUMINANCE;if(n===Cd)return s.LUMINANCE_ALPHA;if(n===Rr)return s.DEPTH_COMPONENT;if(n===Nr)return s.DEPTH_STENCIL;if(n===qh)return s.RED;if(n===Xh)return s.RED_INTEGER;if(n===Pd)return s.RG;if(n===jh)return s.RG_INTEGER;if(n===Yh)return s.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(a===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return a===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Ll||n===kl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Xl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Id||n===Yl||n===Kl||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var uh=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cv={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),d=this._getHandJoint(l,x);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new _n,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Zi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,m=null,g=null,x=new fh,f=t.getContextAttributes(),d=null,y=null,v=[],b=[],A=new Me,_=null,T=new pn;T.viewport=new Ht;let R=new pn;R.viewport=new Ht;let M=[T,R],S=new uh,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let J=v[F];return J===void 0&&(J=new Ma,v[F]=J),J.getTargetRaySpace()},this.getControllerGrip=function(F){let J=v[F];return J===void 0&&(J=new Ma,v[F]=J),J.getGripSpace()},this.getHand=function(F){let J=v[F];return J===void 0&&(J=new Ma,v[F]=J),J.getHandSpace()};function W(F){let J=b.indexOf(F.inputSource);if(J===-1)return;let re=v[J];re!==void 0&&(re.update(F.inputSource,F.frame,l||a),re.dispatchEvent({type:F.type,data:F.inputSource}))}function H(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",se);for(let F=0;F<v.length;F++){let J=b[F];J!==null&&(b[F]=null,v[F].disconnect(J))}P=null,B=null,x.reset(),e.setRenderTarget(d),m=null,p=null,u=null,i=null,y=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",H),i.addEventListener("inputsourceschange",se),f.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){let J={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Tn(m.framebufferWidth,m.framebufferHeight,{format:si,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let J=null,re=null,de=null;f.depth&&(de=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=f.stencil?Nr:Rr,re=f.stencil?kr:Ks);let ke={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(i,t),p=u.createProjectionLayer(ke),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Tn(p.textureWidth,p.textureHeight,{format:si,type:Ji,depthTexture:new zo(p.textureWidth,p.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function se(F){for(let J=0;J<F.removed.length;J++){let re=F.removed[J],de=b.indexOf(re);de>=0&&(b[de]=null,v[de].disconnect(re))}for(let J=0;J<F.added.length;J++){let re=F.added[J],de=b.indexOf(re);if(de===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=b.length){b.push(re),de=Ye;break}else if(b[Ye]===null){b[Ye]=re,de=Ye;break}if(de===-1)break}let ke=v[de];ke&&ke.connect(re)}}let Z=new I,fe=new I;function X(F,J,re){Z.setFromMatrixPosition(J.matrixWorld),fe.setFromMatrixPosition(re.matrixWorld);let de=Z.distanceTo(fe),ke=J.projectionMatrix.elements,Ye=re.projectionMatrix.elements,We=ke[14]/(ke[10]-1),Ae=ke[14]/(ke[10]+1),z=(ke[9]+1)/ke[5],ae=(ke[9]-1)/ke[5],D=(ke[8]-1)/ke[0],Ke=(Ye[8]+1)/Ye[0],Re=We*D,Ve=We*Ke,pe=de/(-D+Ke),lt=pe*-D;if(J.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(lt),F.translateZ(pe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ke[10]===-1)F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ee=We+pe,C=Ae+pe,w=Re-lt,G=Ve+(de-lt),Q=z*Ae/C*Ee,ce=ae*Ae/C*Ee;F.projectionMatrix.makePerspective(w,G,Q,ce,Ee,C),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function he(F,J){J===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(J.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let J=F.near,re=F.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(re=x.depthFar)),S.near=R.near=T.near=J,S.far=R.far=T.far=re,(P!==S.near||B!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,B=S.far),T.layers.mask=F.layers.mask|2,R.layers.mask=F.layers.mask|4,S.layers.mask=T.layers.mask|R.layers.mask;let de=F.parent,ke=S.cameras;he(S,de);for(let Ye=0;Ye<ke.length;Ye++)he(ke[Ye],de);ke.length===2?X(S,T,R):S.projectionMatrix.copy(T.projectionMatrix),ue(F,S,de)};function ue(F,J,re){re===null?F.matrix.copy(J.matrixWorld):(F.matrix.copy(re.matrixWorld),F.matrix.invert(),F.matrix.multiply(J.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Or*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(F){c=F,p!==null&&(p.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Fe=null;function Xe(F,J){if(h=J.getViewerPose(l||a),g=J,h!==null){let re=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let de=!1;re.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Ye=0;Ye<re.length;Ye++){let We=re[Ye],Ae=null;if(m!==null)Ae=m.getViewport(We);else{let ae=u.getViewSubImage(p,We);Ae=ae.viewport,Ye===0&&(e.setRenderTargetTextures(y,ae.colorTexture,p.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(y))}let z=M[Ye];z===void 0&&(z=new pn,z.layers.enable(Ye),z.viewport=new Ht,M[Ye]=z),z.matrix.fromArray(We.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(We.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ye===0&&(S.matrix.copy(z.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(z)}let ke=i.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let Ye=u.getDepthInformation(re[0]);Ye&&Ye.isValid&&Ye.texture&&x.init(e,Ye,i.renderState)}}for(let re=0;re<v.length;re++){let de=b[re],ke=v[re];de!==null&&ke!==void 0&&ke.update(de,J,l||a)}Fe&&Fe(F,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let et=new Od;et.setAnimationLoop(Xe),this.setAnimationLoop=function(F){Fe=F},this.dispose=function(){}}},Ws=new Pi,Dv=new gt;function Lv(s,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Fd(s)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function i(f,d,y,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),u(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d)):d.isMeshStandardMaterial?(r(f,d),p(f,d),d.isMeshPhysicalMaterial&&m(f,d,b)):d.isMeshMatcapMaterial?(r(f,d),g(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),x(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?c(f,d,y,v):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===mn&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===mn&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let y=e.get(d),v=y.envMap,b=y.envMapRotation;v&&(f.envMap.value=v,Ws.copy(b),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),f.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(Ws)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function c(f,d,y,v){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=v*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,y){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mn&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function x(f,d){let y=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kv(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function l(y,v){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",f));let A=v.program;n.updateUBOMapping(y,A);let _=e.render.frame;r[y.id]!==_&&(p(y),r[y.id]=_)}function h(y){let v=u();y.__bindingPointIndex=v;let b=s.createBuffer(),A=y.__size,_=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let v=i[y.id],b=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let _=0,T=b.length;_<T;_++){let R=Array.isArray(b[_])?b[_]:[b[_]];for(let M=0,S=R.length;M<S;M++){let P=R[M];if(m(P,_,M,A)===!0){let B=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],H=0;for(let se=0;se<W.length;se++){let Z=W[se],fe=x(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,s.bufferSubData(s.UNIFORM_BUFFER,B+H,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,H),H+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(y,v,b,A){let _=y.value,T=v+"_"+b;if(A[T]===void 0)return typeof _=="number"||typeof _=="boolean"?A[T]=_:A[T]=_.clone(),!0;{let R=A[T];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return A[T]=_,!0}else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function g(y){let v=y.uniforms,b=0,A=16;for(let T=0,R=v.length;T<R;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,P=M.length;S<P;S++){let B=M[S],W=Array.isArray(B.value)?B.value:[B.value];for(let H=0,se=W.length;H<se;H++){let Z=W[H],fe=x(Z),X=b%A,he=X%fe.boundary,ue=X+he;b+=he,ue!==0&&A-ue<fe.storage&&(b+=A-ue),B.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=fe.storage}}}let _=b%A;return _>0&&(b+=A-_),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function f(y){let v=y.target;v.removeEventListener("dispose",f);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function d(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:d}}var Ho=class{constructor(e={}){let{canvas:t=Bm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),f=null,d=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=_s,this.toneMappingExposure=1;let b=this,A=!1,_=0,T=0,R=null,M=-1,S=null,P=new Ht,B=new Ht,W=null,H=new Te(0),se=0,Z=t.width,fe=t.height,X=1,he=null,ue=null,Fe=new Ht(0,0,Z,fe),Xe=new Ht(0,0,Z,fe),et=!1,F=new Ra,J=!1,re=!1,de=new gt,ke=new gt,Ye=new I,We=new Ht,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function ae(){return R===null?X:1}let D=n;function Ke(E,U){return t.getContext(E,U)}try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",Le,!1),D===null){let U="webgl2";if(D=Ke(U,E),D===null)throw Ke(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Re,Ve,pe,lt,Ee,C,w,G,Q,ce,ee,Oe,we,Ce,ut,be,Be,q,V,De,yt,ht,Pt,O;function Pe(){Re=new Jb(D),Re.init(),ht=new Rv(D,Re),Ve=new Wb(D,Re,e,ht),pe=new Ev(D,Re),Ve.reverseDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),lt=new $b(D),Ee=new fv,C=new Av(D,Re,pe,Ee,Ve,ht,lt),w=new Xb(b),G=new Kb(b),Q=new ag(D),Pt=new Gb(D,Q),ce=new Zb(D,Q,lt,Pt),ee=new tx(D,ce,Q,lt),V=new ex(D,Ve,C),be=new qb(Ee),Oe=new uv(b,w,G,Re,Ve,Pt,be),we=new Lv(b,Ee),Ce=new pv,ut=new yv(Re),q=new Hb(b,w,G,pe,ee,m,c),Be=new Sv(b,ee,Ve),O=new kv(D,lt,Ve,pe),De=new Vb(D,Re,lt),yt=new Qb(D,Re,lt),lt.programs=Oe.programs,b.capabilities=Ve,b.extensions=Re,b.properties=Ee,b.renderLists=Ce,b.shadowMap=Be,b.state=pe,b.info=lt}Pe();let $=new dh(b,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(Z,fe,!1))},this.getSize=function(E){return E.set(Z,fe)},this.setSize=function(E,U,K=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,fe=U,t.width=Math.floor(E*X),t.height=Math.floor(U*X),K===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Z*X,fe*X).floor()},this.setDrawingBufferSize=function(E,U,K){Z=E,fe=U,X=K,t.width=Math.floor(E*K),t.height=Math.floor(U*K),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,U,K,Y){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,U,K,Y),pe.viewport(P.copy(Fe).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,U,K,Y){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,U,K,Y),pe.scissor(B.copy(Xe).multiplyScalar(X).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){pe.setScissorTest(et=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(E=!0,U=!0,K=!0){let Y=0;if(E){let k=!1;if(R!==null){let _e=R.texture.format;k=_e===Yh||_e===jh||_e===Xh}if(k){let _e=R.texture.type,ye=_e===Ji||_e===Ks||_e===Ta||_e===kr||_e===Vh||_e===Wh,je=q.getClearColor(),He=q.getClearAlpha(),st=je.r,ct=je.g,Ge=je.b;ye?(g[0]=st,g[1]=ct,g[2]=Ge,g[3]=He,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=st,x[1]=ct,x[2]=Ge,x[3]=He,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}U&&(Y|=D.DEPTH_BUFFER_BIT),K&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ce.dispose(),ut.dispose(),Ee.dispose(),w.dispose(),G.dispose(),ee.dispose(),Pt.dispose(),O.dispose(),Oe.dispose(),$.dispose(),$.removeEventListener("sessionstart",Oi),$.removeEventListener("sessionend",Mi),Yn.stop()};function oe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=lt.autoReset,U=Be.enabled,K=Be.autoUpdate,Y=Be.needsUpdate,k=Be.type;Pe(),lt.autoReset=E,Be.enabled=U,Be.autoUpdate=K,Be.needsUpdate=Y,Be.type=k}function Le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function dt(E){let U=E.target;U.removeEventListener("dispose",dt),bt(U)}function bt(E){Xt(E),Ee.remove(E)}function Xt(E){let U=Ee.get(E).programs;U!==void 0&&(U.forEach(function(K){Oe.releaseProgram(K)}),E.isShaderMaterial&&Oe.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,K,Y,k,_e){U===null&&(U=Ae);let ye=k.isMesh&&k.matrixWorld.determinant()<0,je=rt(E,U,K,Y,k);pe.setMaterial(Y,ye);let He=K.index,st=1;if(Y.wireframe===!0){if(He=ce.getWireframeAttribute(K),He===void 0)return;st=2}let ct=K.drawRange,Ge=K.attributes.position,_t=ct.start*st,kt=(ct.start+ct.count)*st;_e!==null&&(_t=Math.max(_t,_e.start*st),kt=Math.min(kt,(_e.start+_e.count)*st)),He!==null?(_t=Math.max(_t,0),kt=Math.min(kt,He.count)):Ge!=null&&(_t=Math.max(_t,0),kt=Math.min(kt,Ge.count));let Bt=kt-_t;if(Bt<0||Bt===1/0)return;Pt.setup(k,Y,je,K,He);let Mn,Nt=De;if(He!==null&&(Mn=Q.get(He),Nt=yt,Nt.setIndex(Mn)),k.isMesh)Y.wireframe===!0?(pe.setLineWidth(Y.wireframeLinewidth*ae()),Nt.setMode(D.LINES)):Nt.setMode(D.TRIANGLES);else if(k.isLine){let nt=Y.linewidth;nt===void 0&&(nt=1),pe.setLineWidth(nt*ae()),k.isLineSegments?Nt.setMode(D.LINES):k.isLineLoop?Nt.setMode(D.LINE_LOOP):Nt.setMode(D.LINE_STRIP)}else k.isPoints?Nt.setMode(D.POINTS):k.isSprite&&Nt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Nt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Nt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let nt=k._multiDrawStarts,Si=k._multiDrawCounts,Ut=k._multiDrawCount,On=He?Q.get(He).bytesPerElement:1,rn=Ee.get(Y).currentProgram.getUniforms();for(let Sn=0;Sn<Ut;Sn++)rn.setValue(D,"_gl_DrawID",Sn),Nt.render(nt[Sn]/On,Si[Sn])}else if(k.isInstancedMesh)Nt.renderInstances(_t,Bt,k.count);else if(K.isInstancedBufferGeometry){let nt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Si=Math.min(K.instanceCount,nt);Nt.renderInstances(_t,Bt,Si)}else Nt.render(_t,Bt)};function Rt(E,U,K){E.transparent===!0&&E.side===tn&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Ze(E,U,K),E.side=Ci,E.needsUpdate=!0,Ze(E,U,K),E.side=tn):Ze(E,U,K)}this.compile=function(E,U,K=null){K===null&&(K=E),d=ut.get(K),d.init(U),v.push(d),K.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),E!==K&&E.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let Y=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let _e=k.material;if(_e)if(Array.isArray(_e))for(let ye=0;ye<_e.length;ye++){let je=_e[ye];Rt(je,K,k),Y.add(je)}else Rt(_e,K,k),Y.add(_e)}),v.pop(),d=null,Y},this.compileAsync=function(E,U,K=null){let Y=this.compile(E,U,K);return new Promise(k=>{function _e(){if(Y.forEach(function(ye){Ee.get(ye).currentProgram.isReady()&&Y.delete(ye)}),Y.size===0){k(E);return}setTimeout(_e,10)}Re.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let on=null;function Qt(E){on&&on(E)}function Oi(){Yn.stop()}function Mi(){Yn.start()}let Yn=new Od;Yn.setAnimationLoop(Qt),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(E){on=E,$.setAnimationLoop(E),E===null?Yn.stop():Yn.start()},$.addEventListener("sessionstart",Oi),$.addEventListener("sessionend",Mi),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,U,R),d=ut.get(E,v.length),d.init(U),v.push(d),ke.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),F.setFromProjectionMatrix(ke),re=this.localClippingEnabled,J=be.init(this.clippingPlanes,re),f=Ce.get(E,y.length),f.init(),y.push(f),$.enabled===!0&&$.isPresenting===!0){let _e=b.xr.getDepthSensingMesh();_e!==null&&N(_e,U,-1/0,b.sortObjects)}N(E,U,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(he,ue),z=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,z&&q.addToRenderList(f,E),this.info.render.frame++,J===!0&&be.beginShadows();let K=d.state.shadowsArray;Be.render(K,E,U),J===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=f.opaque,k=f.transmissive;if(d.setupLights(),U.isArrayCamera){let _e=U.cameras;if(k.length>0)for(let ye=0,je=_e.length;ye<je;ye++){let He=_e[ye];Ne(Y,k,E,He)}z&&q.render(E);for(let ye=0,je=_e.length;ye<je;ye++){let He=_e[ye];te(f,E,He,He.viewport)}}else k.length>0&&Ne(Y,k,E,U),z&&q.render(E),te(f,E,U);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(b,E,U),Pt.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],J===!0&&be.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function N(E,U,K,Y){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||F.intersectsSprite(E)){Y&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ke);let ye=ee.update(E),je=E.material;je.visible&&f.push(E,ye,je,K,We.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||F.intersectsObject(E))){let ye=ee.update(E),je=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),We.copy(ye.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(ke)),Array.isArray(je)){let He=ye.groups;for(let st=0,ct=He.length;st<ct;st++){let Ge=He[st],_t=je[Ge.materialIndex];_t&&_t.visible&&f.push(E,ye,_t,K,We.z,Ge)}}else je.visible&&f.push(E,ye,je,K,We.z,null)}}let _e=E.children;for(let ye=0,je=_e.length;ye<je;ye++)N(_e[ye],U,K,Y)}function te(E,U,K,Y){let k=E.opaque,_e=E.transmissive,ye=E.transparent;d.setupLightsView(K),J===!0&&be.setGlobalState(b.clippingPlanes,K),Y&&pe.viewport(P.copy(Y)),k.length>0&&xe(k,U,K),_e.length>0&&xe(_e,U,K),ye.length>0&&xe(ye,U,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ne(E,U,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Tn(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?ei:Ji,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let _e=d.state.transmissionRenderTarget[Y.id],ye=Y.viewport||P;_e.setSize(ye.z,ye.w);let je=b.getRenderTarget();b.setRenderTarget(_e),b.getClearColor(H),se=b.getClearAlpha(),se<1&&b.setClearColor(16777215,.5),b.clear(),z&&q.render(K);let He=b.toneMapping;b.toneMapping=_s;let st=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),J===!0&&be.setGlobalState(b.clippingPlanes,Y),xe(E,K,Y),C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e),Re.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ge=0,_t=U.length;Ge<_t;Ge++){let kt=U[Ge],Bt=kt.object,Mn=kt.geometry,Nt=kt.material,nt=kt.group;if(Nt.side===tn&&Bt.layers.test(Y.layers)){let Si=Nt.side;Nt.side=mn,Nt.needsUpdate=!0,ze(Bt,K,Y,Mn,Nt,nt),Nt.side=Si,Nt.needsUpdate=!0,ct=!0}}ct===!0&&(C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e))}b.setRenderTarget(je),b.setClearColor(H,se),st!==void 0&&(Y.viewport=st),b.toneMapping=He}function xe(E,U,K){let Y=U.isScene===!0?U.overrideMaterial:null;for(let k=0,_e=E.length;k<_e;k++){let ye=E[k],je=ye.object,He=ye.geometry,st=Y===null?ye.material:Y,ct=ye.group;je.layers.test(K.layers)&&ze(je,U,K,He,st,ct)}}function ze(E,U,K,Y,k,_e){E.onBeforeRender(b,U,K,Y,k,_e),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(b,U,K,Y,E,_e),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=mn,k.needsUpdate=!0,b.renderBufferDirect(K,U,Y,k,E,_e),k.side=Ci,k.needsUpdate=!0,b.renderBufferDirect(K,U,Y,k,E,_e),k.side=tn):b.renderBufferDirect(K,U,Y,k,E,_e),E.onAfterRender(b,U,K,Y,k,_e)}function Ze(E,U,K){U.isScene!==!0&&(U=Ae);let Y=Ee.get(E),k=d.state.lights,_e=d.state.shadowsArray,ye=k.state.version,je=Oe.getParameters(E,k.state,_e,U,K),He=Oe.getProgramCacheKey(je),st=Y.programs;Y.environment=E.isMeshStandardMaterial?U.environment:null,Y.fog=U.fog,Y.envMap=(E.isMeshStandardMaterial?G:w).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,st===void 0&&(E.addEventListener("dispose",dt),st=new Map,Y.programs=st);let ct=st.get(He);if(ct!==void 0){if(Y.currentProgram===ct&&Y.lightsStateVersion===ye)return ot(E,je),ct}else je.uniforms=Oe.getUniforms(E),E.onBeforeCompile(je,b),ct=Oe.acquireProgram(je,He),st.set(He,ct),Y.uniforms=je.uniforms;let Ge=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=be.uniform),ot(E,je),Y.needsLights=Ot(E),Y.lightsStateVersion=ye,Y.needsLights&&(Ge.ambientLightColor.value=k.state.ambient,Ge.lightProbe.value=k.state.probe,Ge.directionalLights.value=k.state.directional,Ge.directionalLightShadows.value=k.state.directionalShadow,Ge.spotLights.value=k.state.spot,Ge.spotLightShadows.value=k.state.spotShadow,Ge.rectAreaLights.value=k.state.rectArea,Ge.ltc_1.value=k.state.rectAreaLTC1,Ge.ltc_2.value=k.state.rectAreaLTC2,Ge.pointLights.value=k.state.point,Ge.pointLightShadows.value=k.state.pointShadow,Ge.hemisphereLights.value=k.state.hemi,Ge.directionalShadowMap.value=k.state.directionalShadowMap,Ge.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ge.spotShadowMap.value=k.state.spotShadowMap,Ge.spotLightMatrix.value=k.state.spotLightMatrix,Ge.spotLightMap.value=k.state.spotLightMap,Ge.pointShadowMap.value=k.state.pointShadowMap,Ge.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=ct,Y.uniformsList=null,ct}function tt(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Pr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function ot(E,U){let K=Ee.get(E);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function rt(E,U,K,Y,k){U.isScene!==!0&&(U=Ae),C.resetTextureUnits();let _e=U.fog,ye=Y.isMeshStandardMaterial?U.environment:null,je=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Un,He=(Y.isMeshStandardMaterial?G:w).get(Y.envMap||ye),st=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ct=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!K.morphAttributes.position,_t=!!K.morphAttributes.normal,kt=!!K.morphAttributes.color,Bt=_s;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Bt=b.toneMapping);let Mn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Nt=Mn!==void 0?Mn.length:0,nt=Ee.get(Y),Si=d.state.lights;if(J===!0&&(re===!0||E!==S)){let wn=E===S&&Y.id===M;be.setState(Y,E,wn)}let Ut=!1;Y.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Si.state.version||nt.outputColorSpace!==je||k.isBatchedMesh&&nt.batching===!1||!k.isBatchedMesh&&nt.batching===!0||k.isBatchedMesh&&nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&nt.instancing===!1||!k.isInstancedMesh&&nt.instancing===!0||k.isSkinnedMesh&&nt.skinning===!1||!k.isSkinnedMesh&&nt.skinning===!0||k.isInstancedMesh&&nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&nt.instancingMorph===!1&&k.morphTexture!==null||nt.envMap!==He||Y.fog===!0&&nt.fog!==_e||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==be.numPlanes||nt.numIntersection!==be.numIntersection)||nt.vertexAlphas!==st||nt.vertexTangents!==ct||nt.morphTargets!==Ge||nt.morphNormals!==_t||nt.morphColors!==kt||nt.toneMapping!==Bt||nt.morphTargetsCount!==Nt)&&(Ut=!0):(Ut=!0,nt.__version=Y.version);let On=nt.currentProgram;Ut===!0&&(On=Ze(Y,U,k));let rn=!1,Sn=!1,wt=!1,zt=On.getUniforms(),jt=nt.uniforms;if(pe.useProgram(On.program)&&(rn=!0,Sn=!0,wt=!0),Y.id!==M&&(M=Y.id,Sn=!0),rn||S!==E){pe.buffers.depth.getReversed()?(de.copy(E.projectionMatrix),Hm(de),Gm(de),zt.setValue(D,"projectionMatrix",de)):zt.setValue(D,"projectionMatrix",E.projectionMatrix),zt.setValue(D,"viewMatrix",E.matrixWorldInverse);let wi=zt.map.cameraPosition;wi!==void 0&&wi.setValue(D,Ye.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&zt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&zt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Sn=!0,wt=!0)}if(k.isSkinnedMesh){zt.setOptional(D,k,"bindMatrix"),zt.setOptional(D,k,"bindMatrixInverse");let wn=k.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),zt.setValue(D,"boneTexture",wn.boneTexture,C))}k.isBatchedMesh&&(zt.setOptional(D,k,"batchingTexture"),zt.setValue(D,"batchingTexture",k._matricesTexture,C),zt.setOptional(D,k,"batchingIdTexture"),zt.setValue(D,"batchingIdTexture",k._indirectTexture,C),zt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&zt.setValue(D,"batchingColorTexture",k._colorsTexture,C));let Xn=K.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&V.update(k,K,On),(Sn||nt.receiveShadow!==k.receiveShadow)&&(nt.receiveShadow=k.receiveShadow,zt.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(jt.envMap.value=He,jt.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),Sn&&(zt.setValue(D,"toneMappingExposure",b.toneMappingExposure),nt.needsLights&&mt(jt,wt),_e&&Y.fog===!0&&we.refreshFogUniforms(jt,_e),we.refreshMaterialUniforms(jt,Y,X,fe,d.state.transmissionRenderTarget[E.id]),Pr.upload(D,tt(nt),jt,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pr.upload(D,tt(nt),jt,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&zt.setValue(D,"center",k.center),zt.setValue(D,"modelViewMatrix",k.modelViewMatrix),zt.setValue(D,"normalMatrix",k.normalMatrix),zt.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let wn=Y.uniformsGroups;for(let wi=0,Ei=wn.length;wi<Ei;wi++){let En=wn[wi];O.update(En,On),O.bind(En,On)}}return On}function mt(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Ot(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,U,K){Ee.get(E.texture).__webglTexture=U,Ee.get(E.depthTexture).__webglTexture=K;let Y=Ee.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=K===void 0,Y.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let K=Ee.get(E);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,K=0){R=E,_=U,T=K;let Y=!0,k=null,_e=!1,ye=!1;if(E){let He=Ee.get(E);if(He.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(He.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(He.__hasExternalTextures)C.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(He.__boundDepthTexture!==Ge){if(Ge!==null&&Ee.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let st=E.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(ye=!0);let ct=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ct[U])?k=ct[U][K]:k=ct[U],_e=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?k=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(ct)?k=ct[K]:k=ct,P.copy(E.viewport),B.copy(E.scissor),W=E.scissorTest}else P.copy(Fe).multiplyScalar(X).floor(),B.copy(Xe).multiplyScalar(X).floor(),W=et;if(pe.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&pe.drawBuffers(E,k),pe.viewport(P),pe.scissor(B),pe.setScissorTest(W),_e){let He=Ee.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,He.__webglTexture,K)}else if(ye){let He=Ee.get(E.texture),st=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,K||0,st)}M=-1},this.readRenderTargetPixels=function(E,U,K,Y,k,_e,ye){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(je=je[ye]),je){pe.bindFramebuffer(D.FRAMEBUFFER,je);try{let He=E.texture,st=He.format,ct=He.type;if(!Ve.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-Y&&K>=0&&K<=E.height-k&&D.readPixels(U,K,Y,k,ht.convert(st),ht.convert(ct),_e)}finally{let He=R!==null?Ee.get(R).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,U,K,Y,k,_e,ye){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(je=je[ye]),je){let He=E.texture,st=He.format,ct=He.type;if(!Ve.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-Y&&K>=0&&K<=E.height-k){pe.bindFramebuffer(D.FRAMEBUFFER,je);let Ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(U,K,Y,k,ht.convert(st),ht.convert(ct),0);let _t=R!==null?Ee.get(R).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,_t);let kt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await zm(D,kt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.deleteBuffer(Ge),D.deleteSync(kt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,K=0){E.isTexture!==!0&&(ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-K),k=Math.floor(E.image.width*Y),_e=Math.floor(E.image.height*Y),ye=U!==null?U.x:0,je=U!==null?U.y:0;C.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,ye,je,k,_e),pe.unbindTexture()},this.copyTextureToTexture=function(E,U,K=null,Y=null,k=0){E.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],U=arguments[2],k=arguments[3]||0,K=null);let _e,ye,je,He,st,ct,Ge,_t,kt,Bt=E.isCompressedTexture?E.mipmaps[k]:E.image;K!==null?(_e=K.max.x-K.min.x,ye=K.max.y-K.min.y,je=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,st=K.min.y,ct=K.isBox3?K.min.z:0):(_e=Bt.width,ye=Bt.height,je=Bt.depth||1,He=0,st=0,ct=0),Y!==null?(Ge=Y.x,_t=Y.y,kt=Y.z):(Ge=0,_t=0,kt=0);let Mn=ht.convert(U.format),Nt=ht.convert(U.type),nt;U.isData3DTexture?(C.setTexture3D(U,0),nt=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),nt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),nt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let Si=D.getParameter(D.UNPACK_ROW_LENGTH),Ut=D.getParameter(D.UNPACK_IMAGE_HEIGHT),On=D.getParameter(D.UNPACK_SKIP_PIXELS),rn=D.getParameter(D.UNPACK_SKIP_ROWS),Sn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,st),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ct);let wt=E.isDataArrayTexture||E.isData3DTexture,zt=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let jt=Ee.get(E),Xn=Ee.get(U),wn=Ee.get(jt.__renderTarget),wi=Ee.get(Xn.__renderTarget);pe.bindFramebuffer(D.READ_FRAMEBUFFER,wn.__webglFramebuffer),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ei=0;Ei<je;Ei++)wt&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,k,ct+Ei),E.isDepthTexture?(zt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,k,kt+Ei),D.blitFramebuffer(He,st,_e,ye,Ge,_t,_e,ye,D.DEPTH_BUFFER_BIT,D.NEAREST)):zt?D.copyTexSubImage3D(nt,k,Ge,_t,kt+Ei,He,st,_e,ye):D.copyTexSubImage2D(nt,k,Ge,_t,kt+Ei,He,st,_e,ye);pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else zt?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(nt,k,Ge,_t,kt,_e,ye,je,Mn,Nt,Bt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(nt,k,Ge,_t,kt,_e,ye,je,Mn,Bt.data):D.texSubImage3D(nt,k,Ge,_t,kt,_e,ye,je,Mn,Nt,Bt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,k,Ge,_t,_e,ye,Mn,Nt,Bt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,k,Ge,_t,Bt.width,Bt.height,Mn,Bt.data):D.texSubImage2D(D.TEXTURE_2D,k,Ge,_t,_e,ye,Mn,Nt,Bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Si),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ut),D.pixelStorei(D.UNPACK_SKIP_PIXELS,On),D.pixelStorei(D.UNPACK_SKIP_ROWS,rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Sn),k===0&&U.generateMipmaps&&D.generateMipmap(nt),pe.unbindTexture()},this.copyTextureToTexture3D=function(E,U,K=null,Y=null,k=0){return E.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],U=arguments[3],k=arguments[4]||0),ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,K,Y,k)},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){_=0,T=0,R=null,pe.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var Go=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zl,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new I,Js=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),i=Yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qi=class extends Hn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vr,ha=new I,yr=new I,_r=new I,Mr=new Me,ua=new Me,Vd=new gt,mo=new I,fa=new I,go=new I,Zf=new Me,rl=new Me,Qf=new Me,Ss=class extends Gt{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new Js(n,3,0,!1)),vr.setAttribute("uv",new Js(n,2,3,!1))}this.geometry=vr,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-_r.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;bo(mo.set(-.5,-.5,0),_r,a,yr,i,r),bo(fa.set(.5,-.5,0),_r,a,yr,i,r),bo(go.set(.5,.5,0),_r,a,yr,i,r),Zf.set(0,0),rl.set(1,0),Qf.set(1,1);let o=e.ray.intersectTriangle(mo,fa,go,!1,ha);if(o===null&&(bo(fa.set(-.5,.5,0),_r,a,yr,i,r),rl.set(0,1),o=e.ray.intersectTriangle(mo,go,fa,!1,ha),o===null))return;let c=e.ray.origin.distanceTo(ha);c<e.near||c>e.far||t.push({distance:c,point:ha.clone(),uv:xs.getInterpolation(ha,mo,fa,go,Zf,rl,Qf,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function bo(s,e,t,n,i,r){Mr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ua.x=r*Mr.x-i*Mr.y,ua.y=i*Mr.x+r*Mr.y):ua.copy(Mr),s.copy(e),s.x+=ua.x,s.y+=ua.y,s.applyMatrix4(Vd)}var $f=new I,ed=new Ht,td=new Ht,Nv=new I,nd=new gt,xo=new I,al=new Qn,id=new gt,ol=new Br,Wr=class extends Ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nf,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xo),this.boundingBox.expandByPoint(xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xo),this.boundingSphere.expandByPoint(xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(i),e.ray.intersectsSphere(al)!==!1&&(id.copy(i).invert(),ol.copy(e.ray).applyMatrix4(id),!(this.boundingBox!==null&&ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ol)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ed.fromBufferAttribute(i.attributes.skinIndex,e),td.fromBufferAttribute(i.attributes.skinWeight,e),$f.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=td.getComponent(r);if(a!==0){let o=ed.getComponent(r);nd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Nv.copy($f).applyMatrix4(nd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ca=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qr=class extends _n{constructor(e=null,t=1,n=1,i,r,a,o,c,l=In,h=In,u,p){super(null,a,o,c,l,h,i,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sd=new gt,Uv=new gt,Vo=class s{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Uv;sd.multiplyMatrices(o,t[r]),sd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qr(t,e,e,si,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ca),this.bones.push(a),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Zs=class extends sn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new gt,rd=new gt,vo=[],ad=new Dn,Fv=new gt,da=new Ie,pa=new Qn,Di=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),ad.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),pa.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Sr),rd.multiplyMatrices(n,Sr),da.matrixWorld=rd,da.raycast(e,vo);for(let a=0,o=vo.length;a<o;a++){let c=vo[a];c.instanceId=r,c.object=this,t.push(c)}vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(i*this.count),i,this.count,qh,mi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pa=class extends Hn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new I,qo=new I,od=new gt,ma=new Br,yo=new Qn,cl=new I,cd=new I,Xr=class extends Gt{constructor(e=new Jt,t=new Pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Wo.fromBufferAttribute(t,i-1),qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(qo);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=r,e.ray.intersectsSphere(yo)===!1)return;od.copy(i).invert(),ma.copy(e.ray).applyMatrix4(od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=m,f=g-1;x<f;x+=l){let d=h.getX(x),y=h.getX(x+1),v=_o(this,e,ma,c,d,y);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),f=h.getX(m),d=_o(this,e,ma,c,x,f);d&&t.push(d)}}else{let m=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=m,f=g-1;x<f;x+=l){let d=_o(this,e,ma,c,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=_o(this,e,ma,c,g-1,m);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _o(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(Wo.fromBufferAttribute(a,i),qo.fromBufferAttribute(a,r),t.distanceSqToSegment(Wo,qo,cl,cd)>n)return;cl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(cl);if(!(c<e.near||c>e.far))return{distance:c,point:cd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var ld=new I,hd=new I,Xo=class extends Xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ld.fromBufferAttribute(t,i),hd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ld.distanceTo(hd);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jo=class extends Xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qs=class extends Hn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ud=new gt,ph=new Br,Mo=new Qn,So=new I,jr=class extends Gt{constructor(e=new Jt,t=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;ud.copy(i).invert(),ph.copy(e.ray).applyMatrix4(ud);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=p,x=m;g<x;g++){let f=l.getX(g);So.fromBufferAttribute(u,f),fd(So,f,c,i,e,t,this)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=p,x=m;g<x;g++)So.fromBufferAttribute(u,g),fd(So,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fd(s,e,t,n,i,r,a){let o=ph.distanceSqToPoint(s);if(o<t){let c=new I;ph.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ln=class extends _n{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,m=(a-h)/p;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new Me:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],r=[],a=[],o=new I,c=new gt;for(let m=0;m<=e;m++){let g=m/e;i[m]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(dn(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(dn(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ia=class extends ri{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*h-m*u+this.aX,l=p*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mh=class extends Ia{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,m*=h,i(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var wo=new I,ll=new $h,hl=new $h,ul=new $h,gh=class extends ri{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(wo.subVectors(i[0],i[1]).add(i[0]),l=wo);let u=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(wo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),ll.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,x,f),hl.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,x,f),ul.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(ll.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),hl.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),ul.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(ll.calc(c),hl.calc(c),ul.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Ov(s,e){let t=1-s;return t*t*e}function Bv(s,e){return 2*(1-s)*s*e}function zv(s,e){return s*s*e}function Sa(s,e,t,n){return Ov(s,e)+Bv(s,t)+zv(s,n)}function Hv(s,e){let t=1-s;return t*t*t*e}function Gv(s,e){let t=1-s;return 3*t*t*s*e}function Vv(s,e){return 3*(1-s)*s*s*e}function Wv(s,e){return s*s*s*e}function wa(s,e,t,n,i){return Hv(s,e)+Gv(s,t)+Vv(s,n)+Wv(s,i)}var Yo=class extends ri{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,i.x,r.x,a.x,o.x),wa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bh=class extends ri{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,i.x,r.x,a.x,o.x),wa(e,i.y,r.y,a.y,o.y),wa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends ri{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends ri{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends ri{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Sa(e,i.x,r.x,a.x),Sa(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends ri{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Sa(e,i.x,r.x,a.x),Sa(e,i.y,r.y,a.y),Sa(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(dd(o,c.x,l.x,h.x,u.x),dd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},pd=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:gh,CubicBezierCurve:Yo,CubicBezierCurve3:bh,EllipseCurve:Ia,LineCurve:Ko,LineCurve3:xh,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:vh,SplineCurve:Zo}),yh=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new pd[i.type]().fromJSON(i))}return this}},_h=class extends yh{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ko(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Jo(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Yo(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new Ia(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mh=class s extends Jt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dn(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new I,p=new Me,m=new I,g=new I,x=new I,f=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,m.x=d*1,m.y=-f,m.z=d*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:f=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,m.x=d*1,m.y=-f,m.z=d*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*h*i,b=Math.sin(v),A=Math.cos(v);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*b,u.y=e[_].y,u.z=e[_].x*A,a.push(u.x,u.y,u.z),p.x=y/t,p.y=_/(e.length-1),o.push(p.x,p.y);let T=c[3*_+0]*b,R=c[3*_+1],M=c[3*_+0]*A;l.push(T,R,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,A=b,_=b+e.length,T=b+e.length+1,R=b+1;r.push(A,_,R),r.push(T,R,_)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ws=class s extends Mh{constructor(e=1,t=1,n=4,i=8){let r=new _h;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},$i=class s extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let m=n+u/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class s extends Jt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],m=[],g=0,x=[],f=n/2,d=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(p,3)),this.setAttribute("uv",new vt(m,2));function y(){let b=new I,A=new I,_=0,T=(t-e)/n;for(let R=0;R<=r;R++){let M=[],S=R/r,P=S*(t-e)+e;for(let B=0;B<=i;B++){let W=B/i,H=W*c+o,se=Math.sin(H),Z=Math.cos(H);A.x=P*se,A.y=-S*n+f,A.z=P*Z,u.push(A.x,A.y,A.z),b.set(se,T,Z).normalize(),p.push(b.x,b.y,b.z),m.push(W,1-S),M.push(g++)}x.push(M)}for(let R=0;R<i;R++)for(let M=0;M<r;M++){let S=x[M][R],P=x[M+1][R],B=x[M+1][R+1],W=x[M][R+1];(e>0||M!==0)&&(h.push(S,P,W),_+=3),(t>0||M!==r-1)&&(h.push(P,B,W),_+=3)}l.addGroup(d,_,0),d+=_}function v(b){let A=g,_=new Me,T=new I,R=0,M=b===!0?e:t,S=b===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,f*S,0),p.push(0,S,0),m.push(.5,.5),g++;let P=g;for(let B=0;B<=i;B++){let H=B/i*c+o,se=Math.cos(H),Z=Math.sin(H);T.x=M*Z,T.y=f*S,T.z=M*se,u.push(T.x,T.y,T.z),p.push(0,S,0),_.x=se*.5+.5,_.y=Z*.5*S+.5,m.push(_.x,_.y),g++}for(let B=0;B<i;B++){let W=A+B,H=P+B;b===!0?h.push(H,H+1,W):h.push(H+1,H,W),R+=3}l.addGroup(d,R,b===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vn=class s extends $n{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class s extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new I,b=new I,A=new I;for(let _=0;_<t.length;_+=3)m(t[_+0],v),m(t[_+1],b),m(t[_+2],A),c(v,b,A,y)}function c(y,v,b,A){let _=A+1,T=[];for(let R=0;R<=_;R++){T[R]=[];let M=y.clone().lerp(b,R/_),S=v.clone().lerp(b,R/_),P=_-R;for(let B=0;B<=P;B++)B===0&&R===_?T[R][B]=M:T[R][B]=M.clone().lerp(S,B/P)}for(let R=0;R<_;R++)for(let M=0;M<2*(_-R)-1;M++){let S=Math.floor(M/2);M%2===0?(p(T[R][S+1]),p(T[R+1][S]),p(T[R][S])):(p(T[R][S+1]),p(T[R+1][S+1]),p(T[R+1][S]))}}function l(y){let v=new I;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new I;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=f(y)/2/Math.PI+.5,A=d(y)/Math.PI+.5;a.push(b,1-A)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],b=a[y+2],A=a[y+4],_=Math.max(v,b,A),T=Math.min(v,b,A);_>.9&&T<.1&&(v<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function m(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let y=new I,v=new I,b=new I,A=new I,_=new Me,T=new Me,R=new Me;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),_.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),A.copy(y).add(v).add(b).divideScalar(3);let P=f(A);x(_,S+0,y,P),x(T,S+2,v,P),x(R,S+4,b,P)}}function x(y,v,b,A){A<0&&y.x===1&&(a[v]=y.x-1),b.x===0&&b.z===0&&(a[v]=A/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Yr=class s extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Es=class s extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},es=class s extends Da{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ts=class s extends Jt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,p=(t-e)/i,m=new I,g=new Me;for(let x=0;x<=i;x++){for(let f=0;f<=n;f++){let d=r+f/n*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=p}for(let x=0;x<i;x++){let f=x*(n+1);for(let d=0;d<n;d++){let y=d+f,v=y,b=y+n+1,A=y+n+2,_=y+1;o.push(v,b,_),o.push(b,A,_)}}this.setIndex(o),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var kn=class s extends Jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,p=new I,m=[],g=[],x=[],f=[];for(let d=0;d<=n;d++){let y=[],v=d/n,b=0;d===0&&a===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let _=A/t;u.x=-e*Math.cos(i+_*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+_*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),f.push(_+b,1-v),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let v=h[d][y+1],b=h[d][y],A=h[d+1][y],_=h[d+1][y+1];(d!==0||a>0)&&m.push(v,b,_),(d!==n-1||c<Math.PI)&&m.push(b,A,_)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gn=class s extends Jt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new I,u=new I,p=new I;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let x=g/i*r,f=m/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,f=(i+1)*(m-1)+g-1,d=(i+1)*(m-1)+g,y=(i+1)*m+g;a.push(x,f,y),a.push(f,d,y)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qo=class extends cn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Zt=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends Zt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var La=class extends Hn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Eo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function md(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Wd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ts=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sh=class extends Ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Er,endingEnd:Er}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tr:r=e,o=2*t-n;break;case Io:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tr:a=e,c=2*n-t;break;case Io:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),x=g*g,f=x*g,d=-p*f+2*p*x-p*g,y=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*g+1,v=(-1-m)*f+(1.5+m)*x+.5*g,b=m*f-m*x;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+y*a[l+A]+v*a[c+A]+b*a[u+A];return r}},$o=class extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*h;return r}},wh=class extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&qv(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,p=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[p+g]||x!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Fr;var As=class extends ai{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ur;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends ai{};ec.prototype.ValueTypeName="color";var ns=class extends ai{};ns.prototype.ValueTypeName="number";var Eh=class extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},is=class extends ai{InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ai{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ur;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends ai{};ss.prototype.ValueTypeName="vector";var Kr=class{constructor(e="",t=-1,n=[],i=Kh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=gi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Yv(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Xv(c);c=md(c,1,h),l=md(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ns(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],p=i[u];p||(i[u]=p=[]),p.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,p,m,g,x){if(m.length!==0){let f=[],d=[];Wd(m,f,d,g),f.length!==0&&x.push(new u(p,f,d))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let p=l[u].keys;if(!(!p||p.length===0))if(p[0].morphTargets){let m={},g;for(g=0;g<p.length;g++)if(p[g].morphTargets)for(let x=0;x<p[g].morphTargets.length;x++)m[p[g].morphTargets[x]]=-1;for(let x in m){let f=[],d=[];for(let y=0;y!==p[g].morphTargets.length;++y){let v=p[g];f.push(v.time),d.push(v.morphTarget===x?1:0)}i.push(new ns(".morphTargetInfluence["+x+"]",f,d))}c=m.length*a}else{let m=".bones["+t[u].name+"]";n(ss,m+".position",p,"pos",i),n(is,m+".quaternion",p,"rot",i),n(ss,m+".scale",p,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function jv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return ss;case"color":return ec;case"quaternion":return is;case"bool":case"boolean":return As;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Yv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jv(s.type);if(s.times===void 0){let t=[],n=[];Wd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var vs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Th=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Kv=new Th,rs=class{constructor(e){this.manager=e!==void 0?e:Kv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},Ah=class extends Error{constructor(e,t){super(e),this.response=t}},ka=class extends rs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:i});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Wi[e],u=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=p?parseInt(p):0,g=m!==0,x=0,f=new ReadableStream({start(d){y();function y(){u.read().then(({done:v,value:b})=>{if(v)d.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let _=0,T=h.length;_<T;_++){let R=h[_];R.onProgress&&R.onProgress(A)}d.enqueue(b),y()}},v=>{d.error(v)})}}});return new Response(f)}else throw new Ah(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),p=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(p);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{vs.add(e,l);let h=Wi[e];delete Wi[e];for(let u=0,p=h.length;u<p;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Wi[e];for(let u=0,p=h.length;u<p;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Rh=class extends rs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vs.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Aa("img");function c(){h(),vs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var tc=class extends rs{constructor(e){super(e)}load(e,t,n,i){let r=new _n,a=new Rh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Jr=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nc=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fl=new gt,gd=new I,bd=new I,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bd),t.updateMatrixWorld(),fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ch=class extends Na{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Or*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zr=class extends Jr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xd=new gt,ga=new I,dl=new I,Ph=class extends Na{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(ga),dl.copy(n.position),dl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dl),n.updateMatrixWorld(),i.makeTranslation(-ga.x,-ga.y,-ga.z),xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd)}},as=class extends Jr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ih=class extends Na{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Cs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ic=class extends rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=vs.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vs.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),vs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});vs.add(e,c),r.manager.itemStart(e)}};var sc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=vd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function vd(){return performance.now()}var Dh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){gn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;gn.multiplyQuaternionsFlat(e,a,e,t,e,n),gn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},eu="\\[\\]\\.:\\/",Jv=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",Zv="[^"+eu.replace("\\.","")+"]",Qv=/((?:WC+[\/:])*)/.source.replace("WC",tu),$v=/(WCOD+)?/.source.replace("WCOD",Zv),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),ny=new RegExp("^"+Qv+$v+ey+ty+"$"),iy=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let i=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jv,"")}static parseTrackName(e){let t=ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);iy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Lh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kh=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Er,endingEnd:Er};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=hm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case fm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Kh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===um;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===lm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Tr,i.endingEnd=Tr):(e?i.endingStart=this.zeroSlopeAtStart?Tr:Er:i.endingStart=Io,t?i.endingEnd=this.zeroSlopeAtEnd?Tr:Er:i.endingEnd=Io)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},sy=new Float32Array(1),Qr=class extends Zi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let p=i[u],m=p.name,g=h[m];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,m));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new Dh($t.create(n,m,x),p.ValueTypeName,p.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,m),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,p=(e._localRoot||this._root).uuid;delete u[p],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new $o(new Float32Array(2),new Float32Array(2),1,sy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Kr.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Kh),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new kh(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Kr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function nu(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Jt,l=0;for(let h=0;h<s.length;++h){let u=s[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let p=0;p<s.length;++p){let m=s[p].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=s[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=qd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let m=[];for(let x=0;x<a[h].length;++x)m.push(a[h][x][p]);let g=qd(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function qd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new sn(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let p=0,m=h.count;p<m;p++)for(let g=0;g<t;g++){let x=h.getComponent(p,g);o.setComponent(p+u,g,x)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function iu(s,e){if(e===Dd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fa||e===ac){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Fa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var lc=class extends rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Cs.extractUrlBase(e);a=Cs.resolveURL(l,this.path)}else a=Cs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ka(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Jd){try{a[Ct.KHR_BINARY_GLTF]=new Eu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Du(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],p=r.extensionsRequired||[];switch(u){case Ct.KHR_MATERIALS_UNLIT:a[u]=new cu;break;case Ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new Tu(r,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:a[u]=new Au;break;case Ct.KHR_MESH_QUANTIZATION:a[u]=new Ru;break;default:p.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ry(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ou=class{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Un);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $s(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new as(h),l.distance=u;break;case"spot":l=new Zr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,os(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},cu=class{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Un),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(i)}},lu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Un)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,en)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],Un),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],Un),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,en)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_u=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mu=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Su=class{constructor(e){this.name=Ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,p=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,p,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(m),h,u,p,i.mode,i.filter),m})})}else return null}},wu=class{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==oi.TRIANGLES&&l.mode!==oi.TRIANGLE_STRIP&&l.mode!==oi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],p=l[0].count,m=[];for(let g of u){let x=new gt,f=new I,d=new gn,y=new I(1,1,1),v=new Di(g.geometry,g.material,p);for(let b=0;b<p;b++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(f,d,y));for(let b in c)if(b==="_COLOR_0"){let A=c[b];v.instanceColor=new Zs(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);Gt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},Jd="glTF",Oa=12,Xd={JSON:1313821514,BIN:5130562},Eu=class{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Oa,r=new DataView(e,Oa),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Xd.JSON){let l=new Uint8Array(e,Oa+a,o);this.content=n.decode(l)}else if(c===Xd.BIN){let l=Oa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Pu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Pu[h]||h.toLowerCase();if(a[h]!==void 0){let p=n.accessors[e.attributes[h]],m=ea[p.componentType];l[u]=m.name,c[u]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,p){i.decodeDracoFile(h,function(m){for(let g in m.attributes){let x=m.attributes[g],f=c[g];f!==void 0&&(x.normalized=f)}u(m)},o,l,Un,p)})})}},Au=class{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ru=class{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}},hc=class extends Ts{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,p=u*u,m=p*u,g=e*l,x=g-l,f=-2*m+3*p,d=m-p,y=1-f,v=d-p+u;for(let b=0;b!==o;b++){let A=a[x+b+o],_=a[x+b+c]*h,T=a[g+b+o],R=a[g+b]*h;r[b]=y*A+v*_+f*T+d*R}return r}},ay=new gn,Cu=class extends hc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ay.fromArray(r).normalize().toArray(r),r}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jd={9728:In,9729:Pn,9984:Hh,9985:va,9986:wr,9987:Ai},Yd={33071:ji,33648:Ea,10497:Ys},su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oy={CUBICSPLINE:void 0,LINEAR:Fr,STEP:Ur},ru={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),s.DefaultMaterial}function er(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ly(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let p=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(p)}if(i){let p=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(p)}if(r){let p=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(p)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],p=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=p),s.morphTargetsRelative=!0,s})}function hy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uy(s){let e,t=s.extensions&&s.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+au(t.attributes):e=s.indices+":"+au(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+au(s.targets[n]);return e}function au(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Iu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dy=new gt,Du=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ry,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new tc(this.options.manager):this.textureLoader=new ic(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ka(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return er(r,o,i),os(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Cs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=su[i.type],o=ea[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new sn(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=su[i.type],l=ea[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,p=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,f;if(m&&m!==u){let d=Math.floor(p/m),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,v=t.cache.get(y);v||(x=new l(o,d*m,i.count*m/h),v=new Vr(x,m/h),t.cache.add(y,v)),f=new Js(v,c,p%m/h,g)}else o===null?x=new l(i.count*c):x=new l(o,p,i.count*c),f=new sn(x,c,g);if(i.sparse!==void 0){let d=su.SCALAR,y=ea[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,A=new y(a[1],v,i.sparse.count*d),_=new l(a[2],b,i.sparse.count*c);o!==null&&(f=new sn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let T=0,R=A.length;T<R;T++){let M=A[T];if(f.setX(M,_[T*c]),c>=2&&f.setY(M,_[T*c+1]),c>=3&&f.setZ(M,_[T*c+2]),c>=4&&f.setW(M,_[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let p=(r.samplers||{})[a.sampler]||{};return h.magFilter=jd[p.magFilter]||Pn,h.minFilter=jd[p.minFilter]||Ai,h.wrapS=Yd[p.wrapS]||Ys,h.wrapT=Yd[p.wrapT]||Ys,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==In&&h.minFilter!==Pn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let p=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(p,m){let g=p;t.isImageBitmapLoader===!0&&(g=function(x){let f=new _n(x);f.needsUpdate=!0,p(f)}),t.load(Cs.resolveURL(u,r.path),g,void 0,m)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),os(u,a),u.userData.mimeType=a.mimeType||fy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Qs,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Pa,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ct.KHR_MATERIALS_UNLIT]){let u=i[Ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let p=u.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],Un),o.opacity=p[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,en)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=tn);let h=r.alphaMode||ru.OPAQUE;if(h===ru.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ru.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Dt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Dt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Dt){let u=r.emissiveFactor;o.emissive=new Te().setRGB(u[0],u[1],u[2],Un)}return r.emissiveTexture!==void 0&&a!==Dt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,en)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),os(u,r),t.associations.set(u,{materials:e}),r.extensions&&er(i,u,r),u})}createUniqueName(e){let t=$t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Kd(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=uy(l),u=i[h];if(u)a.push(u.promise);else{let p;l.extensions&&l.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?p=r(l):p=Kd(new Jt,l,t),i[h]={primitive:l,promise:p},a.push(p)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?cy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let m=0,g=h.length;m<g;m++){let x=h[m],f=a[m],d,y=l[m];if(f.mode===oi.TRIANGLES||f.mode===oi.TRIANGLE_STRIP||f.mode===oi.TRIANGLE_FAN||f.mode===void 0)d=r.isSkinnedMesh===!0?new Wr(x,y):new Ie(x,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),f.mode===oi.TRIANGLE_STRIP?d.geometry=iu(d.geometry,ac):f.mode===oi.TRIANGLE_FAN&&(d.geometry=iu(d.geometry,Fa));else if(f.mode===oi.LINES)d=new Xo(x,y);else if(f.mode===oi.LINE_STRIP)d=new Xr(x,y);else if(f.mode===oi.LINE_LOOP)d=new jo(x,y);else if(f.mode===oi.POINTS)d=new jr(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(d.geometry.morphAttributes).length>0&&hy(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),os(d,r),f.extensions&&er(i,d,f),t.assignFinalMaterial(d),u.push(d)}for(let m=0,g=u.length;m<g;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&er(i,u[0],r),u[0];let p=new At;r.extensions&&er(i,p,r),t.associations.set(p,{meshes:e});for(let m=0,g=u.length;m<g;m++)p.add(u[m]);return p})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(kd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let p=new gt;r!==null&&p.fromArray(r.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vo(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,p=i.channels.length;u<p;u++){let m=i.channels[u],g=i.samplers[m.sampler],x=m.target,f=x.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let p=u[0],m=u[1],g=u[2],x=u[3],f=u[4],d=[];for(let y=0,v=p.length;y<v;y++){let b=p[y],A=m[y],_=g[y],T=x[y],R=f[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let M=n._createAnimationTracks(b,A,_,T,R);if(M)for(let S=0;S<M.length;S++)d.push(M[S])}return new Kr(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],p=l[2];p!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(p,dy)});for(let m=0,g=u.length;m<g;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ca:l.length>1?h=new At:l.length===1?h=l[0]:h=new Gt,h!==l[0])for(let u=0,p=l.length;u<p;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),os(h,r),r.extensions&&er(n,h,r),r.matrix!==void 0){let u=new gt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new At;n.name&&(r.name=i.createUniqueName(n.name)),os(r,n),n.extensions&&er(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[p,m]of i.associations)(p instanceof Hn||p instanceof _n)&&u.set(p,m);return h.traverse(p=>{let m=i.associations.get(p);m!=null&&u.set(p,m)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];Is[r.path]===Is.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(o);let l;switch(Is[r.path]){case Is.weights:l=ns;break;case Is.rotation:l=is;break;case Is.position:case Is.scale:l=ss;break;default:n.itemSize===1?l=ns:l=ss;break}let h=i.interpolation!==void 0?oy[i.interpolation]:Fr,u=this._getArrayFromAccessor(n);for(let p=0,m=c.length;p<m;p++){let g=new l(c[p]+"."+Is[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Iu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof is?Cu:hc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function py(s,e,t){let n=e.attributes,i=new Dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=Iu(ea[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let p=t.json.accessors[u.POSITION],m=p.min,g=p.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),p.normalized){let x=Iu(ea[p.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Qn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Kd(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=Pu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Tt.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),os(s,e),py(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ly(s,e.targets,t):s})}var Zd=(function(){"use strict";var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var y=new Uint8Array(d.length),v=0;v<d.length;++v){var b=d.charCodeAt(v);y[v]=b>96?b-97:b>64?b-39:b+4}for(var A=0,v=0;v<d.length;++v)y[A++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,A)}function c(d,y,v,b,A,_){var T=r.exports.sbrk,R=v+3&-4,M=T(R*b),S=T(A.length),P=new Uint8Array(r.exports.memory.buffer);P.set(A,S);var B=d(M,v,b,S,A.length);if(B==0&&_&&_(M,R,b),y.set(P.subarray(M,M+v*b)),T(M-T(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],p=0;function m(d){var y={object:new Worker(d),pending:0,requests:{}};return y.object.onmessage=function(v){var b=v.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function g(d){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+f.toString(),v=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(v),A=0;A<d;++A)u[A]=m(b);URL.revokeObjectURL(b)}function x(d,y,v,b,A){for(var _=u[0],T=1;T<u.length;++T)u[T].pending<_.pending&&(_=u[T]);return new Promise(function(R,M){var S=new Uint8Array(v),P=p++;_.pending+=d,_.requests[P]={resolve:R,reject:M},_.object.postMessage({id:P,count:d,size:y,source:S,mode:b,filter:A},[S.buffer])})}function f(d){a.then(function(){var y=d.data;try{var v=new Uint8Array(y.count*y.size);c(r.exports[y.mode],v,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,y,v,b,A){c(r.exports.meshopt_decodeVertexBuffer,d,y,v,b,r.exports[l[A]])},decodeIndexBuffer:function(d,y,v,b){c(r.exports.meshopt_decodeIndexBuffer,d,y,v,b)},decodeIndexSequence:function(d,y,v,b){c(r.exports.meshopt_decodeIndexSequence,d,y,v,b)},decodeGltfBuffer:function(d,y,v,b,A,_){c(r.exports[h[A]],d,y,v,b,r.exports[l[_]])},decodeGltfBufferAsync:function(d,y,v,b,A){return u.length>0?x(d,y,v,h[b],l[A]):a.then(function(){var _=new Uint8Array(d*y);return c(r.exports[h[b]],_,d,y,v,r.exports[l[A]]),_})}}})();function Qd(s){let e=d=>s.getObjectByName(d),t=["hair_01","hair_02","hair_03"].map(e),n=["eye_l","eye_r"].map(e),i=e("spine_02"),r=[];s.traverse(d=>{let y=d.morphTargetDictionary;y&&"Blink"in y&&!d.userData.outline&&r.push([d.morphTargetInfluences,y.Blink])});let a=[],o=(d,y)=>{d&&a.push([d,y,d[y]])},c=t.map(()=>({x:0,z:0,vx:0,vz:0})),l=0,h=2,u=0,p=[0,0],m=1,g=null,x=0,f=0;return{restore(){for(let[d,y,v]of a)d[y]=v;a.length=0},apply(d,y){if(!d)return;if(l+=d,g){let b=Math.hypot(y.position.x-g.x,y.position.z-g.z)/d,A=Math.atan2(Math.sin(y.rotation.y-g.r),Math.cos(y.rotation.y-g.r))/d;x+=(Math.min(9,b)-x)*Math.min(1,d*6),f+=(Math.max(-8,Math.min(8,A))-f)*Math.min(1,d*8)}g={x:y.position.x,z:y.position.z,r:y.rotation.y};let v=Math.sin(l*1.7)*.035+Math.sin(l*3.1)*.015;if(c.forEach((b,A)=>{let _=t[A];if(!_)return;let T=A+1,R=x*.028*T+v*T+Math.sin(l*9-A)*x*.006,M=f*.024*T+v*.6;for(let S=0;S<2;S++){let P=Math.min(d,.05)/2;b.vx+=((R-b.x)*(70-A*14)-b.vx*8)*P,b.vz+=((M-b.z)*(70-A*14)-b.vz*8)*P,b.x+=b.vx*P,b.z+=b.vz*P}o(_.rotation,"x"),o(_.rotation,"z"),_.rotation.x+=b.x,_.rotation.z+=b.z}),i){o(i.scale,"x"),o(i.scale,"z");let b=1+Math.sin(l*1.9)*.006;i.scale.x*=b,i.scale.z*=b}m-=d,m<=0&&(m=.6+Math.random()*2,p=[(Math.random()-.5)*.12,(Math.random()-.5)*.07]);for(let b of n)b&&(o(b.rotation,"y"),o(b.rotation,"x"),b.rotation.y+=p[0],b.rotation.x+=p[1]);if(h-=d,h<=0&&(u=.18,h=2+Math.random()*3.5),u>0){u-=d;let b=Math.sin(Math.max(0,u)/.18*Math.PI);for(let[A,_]of r)o(A,_),A[_]=Math.max(A[_],b)}}}}function $d(s,e,t){s.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 nV = normalize(vViewPosition);
      float edge = pow(1. - clamp(dot(normal, nV), 0., 1.), 3.);
      float dark = 1. - smoothstep(.15, .55, dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .08) * .5);
      outgoingLight *= mix(vec3(1.), ${t?"vec3(1.06,.9,.92)":"vec3(.9,.86,1.08)"}, dark);
      outgoingLight += ${e?"vec3(1.,.55,.82)":"vec3(.72,.88,1.)"} * smoothstep(.35, .75, edge) * ${e?".55":".4"} * (.35 + .65 * clamp(normal.y * .6 + normal.x * .6 + .4, 0., 1.));
      ${e?`vec3 wn = inverseTransformDirection(normal, viewMatrix); float band = smoothstep(.09, .02, abs(wn.y - .42 + sin(wn.x * 38.) * .035 + sin(wn.z * 31.) * .03));
      outgoingLight += mix(diffuseColor.rgb, vec3(1.), .55) * band * .5 * clamp(dot(normal, nV), 0., 1.);`:""}
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"aiko"+e+t}var uc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},my=new Ms(-1,1,1,-1,0,1),Lu=class extends Jt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},gy=new Lu,Ds=class{constructor(e){this._mesh=new Ie(gy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,my)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var tr=class extends ti{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Li.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ds(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ba=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},fc=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tr(uc),this.copyPass.material.blending=Ri,this.clock=new sc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ba!==void 0&&(a instanceof Ba?n=!0:a instanceof fc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pc=class extends ti{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Te}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var ep={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ta=class s extends ti{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new Te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(r,a,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Tn(r,a,{type:ei});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let m=new Tn(r,a,{type:ei});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=ep;this.highPassUniforms=Li.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=uc;this.copyUniforms=Li.clone(h.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Te,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new Ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new cn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};ta.BlurDirectionX=new Me(1,0);ta.BlurDirectionY=new Me(0,1);var tp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var mc=class extends ti{constructor(){super();let e=tp;this.uniforms=Li.clone(e.uniforms),this.material=new Qo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tt.getTransfer(this._outputColorSpace)===Wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var gc=(s,e)=>s+Math.random()*(e-s),Vn={value:0},np=s=>{let e=new qr(new Uint8Array(s.flatMap(t=>[t,t,t,255])),s.length,1);return e.needsUpdate=!0,e.minFilter=e.magFilter=Pn,e},ip=np([110,120,185,215,245,255]),by=np([175,180,195,240,255,255]);function xy(s,e,t,n=3){return s.onBeforeCompile=i=>{i.uniforms.rimColor={value:new Te(e)},i.fragmentShader=`uniform vec3 rimColor;
`+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += rimColor * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${n.toFixed(1)}) * ${t.toFixed(2)};
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"rim"+t+"_"+n,s}function Wn(s,e=!0,t=.22){let n=new La(Object.assign({gradientMap:ip},s));return n.flatShading=e,xy(n,"#cfe4ff",t)}function Nu(s=.0026){let e=new Dt({color:"#2a1426",side:mn});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    #ifdef USE_SKINNING
      vec3 oN = normalize(normalMatrix * objectNormal);
    #else
      vec3 oN = normalize(normalMatrix * normal);
    #endif
    gl_Position.xy += normalize((projectionMatrix * vec4(oN, 0.0)).xy + 1e-5) * ${s.toFixed(5)} * min(gl_Position.w, 9.0);`)},e.customProgramCacheKey=()=>"outline"+s,e}function Uu(s){let e=new Map,t=Nu(),n=[];s.traverse(i=>{i.isMesh&&n.push(i)});for(let i of n){let r=i.material,a=r.name||"";if(!e.has(r)){let o;if(/^Gold/.test(a))o=r,o.emissive=new Te("#ffb338"),o.emissiveIntensity=.25;else{let c=/Skin|Blush|Teeth|Tongue/.test(a);o=new La({name:a,color:r.color.clone(),map:r.map,normalMap:r.normalMap,normalScale:r.normalScale,gradientMap:c?by:ip,transparent:r.transparent,depthWrite:r.depthWrite,side:r.side,alphaTest:r.alphaTest,vertexColors:r.vertexColors}),o.map&&(o.map.anisotropy=8);let l=/Eyes/.test(a)?.5:c?.16:/Hair/.test(a)?.12:.1;o.emissive=new Te(o.map?"#ffffff":r.color),o.emissiveMap=o.map,o.emissiveIntensity=l,/Blush|Eyes|Lashes|Teeth|Tongue/.test(a)||$d(o,/Hair/.test(a),/Skin/.test(a))}e.set(r,o)}if(i.material=e.get(r),/Skin|Hair|Outfit|Trim/.test(a)&&i.visible){let o=i.isSkinnedMesh?new Wr(i.geometry,t):new Ie(i.geometry,t);i.isSkinnedMesh&&o.bind(i.skeleton,i.bindMatrix),i.morphTargetInfluences&&(o.morphTargetInfluences=i.morphTargetInfluences),o.position.copy(i.position),o.quaternion.copy(i.quaternion),o.scale.copy(i.scale),o.frustumCulled=!1,o.userData.outline=!0,i.parent.add(o)}}}function sp(s,e,t,n){let i={low:{value:s},high:{value:new Te(e)},sunColor:{value:new Te(t)},sunDir:{value:new I(-.35,.28,.9).normalize()},night:{value:n},time:Vn},r=new cn({side:mn,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 low, high, sunColor, sunDir; uniform float night, time; varying vec3 d;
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
    }`});return new Ie(new kn(300,32,20),r)}function Fu(s,e,t){let n=new cn({fog:!0,uniforms:Li.merge([Ue.fog,{deep:{value:new Te(e)},shallow:{value:new Te(t)},glint:{value:1},shore:{value:78}}]),vertexShader:`varying vec3 w; uniform float time;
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
    }`});n.uniforms.time=Vn;let i=new Ie(new $i(s,96),n);return i.rotation.x=-Math.PI/2,i}var ku;function vy(){if(ku)return ku;let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),ku=new Ln(s)}function rp({color:s,n:e,size:t,fall:n,sway:i,additive:r=!0,spread:a=26,high:o=11,bright:c=1}){let l=new Float32Array(e*3),h=new Float32Array(e);for(let g=0;g<e;g++)l.set([gc(-a,a),gc(0,o),gc(-a,a)],g*3),h[g]=gc(0,100);let u=new Jt;u.setAttribute("position",new sn(l,3));let p=new Qs({color:new Te(s).multiplyScalar(c),size:t,map:vy(),transparent:!0,depthWrite:!1,blending:r?Zn:ys}),m=new jr(u,p);return m.frustumCulled=!1,{points:m,material:p,step(g,x){for(let f=0;f<e;f++){let d=f*3,y=l[d],v=l[d+1]-n*g,b=l[d+2];y+=Math.sin(Vn.value*.9+h[f])*i*g,b+=Math.cos(Vn.value*.7+h[f])*i*g,v<0&&(v+=o),v>o&&(v-=o),y-x.x>a&&(y-=a*2),x.x-y>a&&(y+=a*2),b-x.z>a&&(b-=a*2),x.z-b>a&&(b+=a*2),l[d]=y,l[d+1]=v,l[d+2]=b}u.attributes.position.needsUpdate=!0}}}var ap={uniforms:{tDiffuse:{value:null},sat:{value:1.2},contrast:{value:1.06},tint:{value:new Te("#ffffff")},px:{value:new Me(1,1)},sharp:{value:.22}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat, contrast; uniform vec3 tint; varying vec2 v;
  uniform vec2 px; uniform float sharp;
  void main(){ vec3 c = texture2D(tDiffuse, v).rgb;
    vec3 nb = texture2D(tDiffuse, v + vec2(px.x, 0.)).rgb + texture2D(tDiffuse, v - vec2(px.x, 0.)).rgb + texture2D(tDiffuse, v + vec2(0., px.y)).rgb + texture2D(tDiffuse, v - vec2(0., px.y)).rgb;
    c = clamp(c + clamp(c * 4. - nb, -.25, .25) * sharp, 0., 1.);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c = (c - .5) * contrast + .5;
    c *= mix(vec3(1.), tint, smoothstep(.3, 1., l));
    vec2 q = v - .5; c *= 1. - dot(q, q) * .42;
    gl_FragColor = vec4(c, 1.); }`},yy={uniforms:{tDiffuse:{value:null},sun:{value:new Me(.5,1.2)},power:{value:0}},vertexShader:ap.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 sun; uniform float power; varying vec2 v;
  void main(){ vec3 c = texture2D(tDiffuse, v).rgb; vec2 p = v, step_ = (sun - v) / 36.; float w = 1.; vec3 acc = vec3(0.);
    for (int i = 0; i < 36; i++) { p += step_; vec3 s = texture2D(tDiffuse, p).rgb; acc += max(s - 1.05, 0.) * w; w *= .94; }
    gl_FragColor = vec4(c + min(acc / 12., vec3(.6)) * power, 1.); }`},nr=["ultra","high","lite"];function op(s,e,t,n,i){let r=null,a=null,o=null,c="lite",l=360,h=480,u=new I,p=new I,m=()=>{r&&(r.passes.forEach(x=>x.dispose&&x.dispose()),r.dispose(),r=null)};function g(x){c=x,m();let f=c==="ultra"?Math.min(Math.max(window.devicePixelRatio||1,1.5),2.5):Math.min(window.devicePixelRatio||1,c==="high"?1.5:1);s.setPixelRatio(f),s.setSize(l,h,!1);let d=c!=="lite",y=c==="ultra"?4096:2048;if(n.castShadow=d,n.shadow.mapSize.x!==y&&(n.shadow.mapSize.set(y,y),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),e.traverse(A=>{A.userData.outline&&(A.visible=d)}),c==="lite")return;let v=new Tn(l*f,h*f,{type:ei,samples:c==="ultra"?4:0});r=new dc(s,v),r.setPixelRatio(f),r.setSize(l,h),r.addPass(new pc(e,t)),r.addPass(new ta(new Me(l/2,h/2),i.bloom,.55,i.threshold)),a=null,i.shafts&&(a=new tr(yy),r.addPass(a)),r.addPass(new mc);let b=new tr(ap);b.uniforms.sat.value=i.sat,b.uniforms.tint.value.set(i.tint),r.addPass(b),o=b,o.uniforms.px.value.set(1/(l*f),1/(h*f))}return{set:g,get level(){return c},size(x,f){if(l=x,h=f,s.setSize(l,h,!1),r){r.setSize(l,h);let d=s.getPixelRatio();o.uniforms.px.value.set(1/(l*d),1/(h*d))}},render(){if(a){t.getWorldDirection(p),u.set(-.35,.28,.9).normalize();let x=Math.max(0,p.dot(u));u.multiplyScalar(200).add(t.position).project(t),a.uniforms.sun.value.set(u.x*.5+.5,u.y*.5+.5),a.uniforms.power.value=i.shafts*x,a.enabled=x>.05}r?r.render():s.render(e,t)},dispose:m}}var an=(s,e)=>s+Math.random()*(e-s),_y=`
float mkH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float mkN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mkH(i), mkH(i + vec2(1, 0)), f.x), mix(mkH(i + vec2(0, 1)), mkH(i + 1.), f.x), f.y); }
float mkF(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * mkN(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`;function zu(s,e,t,n){return s.onBeforeCompile=i=>{i.vertexShader=`varying vec3 mkW;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vec4 mkP = vec4(transformed, 1.);
 #ifdef USE_INSTANCING
 mkP = instanceMatrix * mkP;
 #endif
 mkW = (modelMatrix * mkP).xyz;`),i.fragmentShader=`varying vec3 mkW;
`+_y+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t),n&&(i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+n))},s.customProgramCacheKey=()=>"mkw-"+e,s}var My={meadow:`vec2 p = mkW.xz;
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
    diffuseColor.rgb *= .78 + mkF(p * .8) * .4; diffuseColor.rgb += vec3(.12,.5,.75) * line * (.25 + .3 * pow(.5 + .5 * sin(r * .55 - mkT * 2.4), 6.));`,night:"diffuseColor.rgb *= .75 + mkF(mkW.xz * .5) * .5;"};function xc(s,e){let n=e==="arena"||e==="night"?new Zt({color:s,roughness:e==="arena"?.32:.55,metalness:e==="arena"?.55:.2}):Wn({color:s},!1,.03);if(zu(n,e,My[e],e==="night"?"roughnessFactor = mix(.16, .85, smoothstep(.34, .58, mkF(mkW.xz * .11)));":null),e==="arena"){let i=n.onBeforeCompile;n.onBeforeCompile=r=>{i(r),r.uniforms.mkT=Vn,r.fragmentShader=`uniform float mkT;
`+r.fragmentShader}}return n}function Sy(){let s=[],e=[],t=[];for(let a=0;a<=4;a++){let o=a/4,c=.065*(1-o*o)+.004,l=o*.5,h=o*o*.2;s.push(-c,l,h,c,l,h);let u=.5+o*.85;if(e.push(u*.85,u,u*.7,u*.85,u,u*.7),a<4){let p=a*2;t.push(p,p+1,p+2,p+1,p+3,p+2)}}let i=new Jt;i.setAttribute("position",new vt(s,3)),i.setAttribute("color",new vt(e,3)),i.setIndex(t),i.computeVertexNormals();let r=i.attributes.normal;for(let a=0;a<r.count;a++)r.setXYZ(a,0,1,0);return i}var Hu={value:new I(999,0,999)};function cp(s,e,t=3){let n=Wn({color:"#8fd45a",vertexColors:!0,side:tn},!1,.04);n.onBeforeCompile=l=>{l.uniforms.time=Vn,l.uniforms.heroPos=Hu,l.vertexShader=`uniform float time; uniform vec3 heroPos;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz; float h = position.y / .5, k = h * h;
      float gust = sin(time * 1.6 + root.x * .22 + root.z * .17) * .5 + sin(time * 3.3 + root.x * .9 + root.z * .7) * .18;
      transformed.x += gust * k * .28; transformed.z += cos(time * 1.2 + root.z * .3) * k * .1;
      vec2 away = root.xz - heroPos.xz; float d = length(away);
      float push = smoothstep(1.3, 0., d) * step(heroPos.y, .8);
      vec2 dir = away / max(d, .05);
      mat2 inv = mat2(instanceMatrix[0].x, instanceMatrix[2].x, instanceMatrix[0].z, instanceMatrix[2].z);
      vec2 loc = inv * dir; transformed.xz += normalize(loc + 1e-4) * push * k * .5; transformed.y -= push * k * .28;`)},n.customProgramCacheKey=()=>"mkgrass";let i=5,r=new Di(Sy(),n,e*i),a=new Gt,o=new Te,c=0;for(let l=0;l<e;l++){let h=an(0,6.283),u=Math.sqrt(an(t*t,s*s)),p=Math.cos(h)*u,m=Math.sin(h)*u,g=Math.sin(p*.13)*Math.cos(m*.11);for(let x=0;x<i;x++)a.position.set(p+an(-.22,.22),0,m+an(-.22,.22)),a.rotation.set(an(-.18,.18),an(0,6.28),an(-.18,.18)),a.scale.set(1,an(.45,1)+g*.3,1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),o.setHSL(.25+g*.05+an(-.015,.015),.1,.5+an(-.05,.08)),o.offsetHSL(0,0,.42),r.setColorAt(c++,o)}return r.receiveShadow=!0,r.frustumCulled=!1,r.userData.grass=!0,r}function wy(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d");for(let n=0;n<90;n++){let i=an(0,6.28),r=Math.sqrt(Math.random())*98,a=128+Math.cos(i)*r,o=128+Math.sin(i)*r,c=an(17,30),l=62+Math.round((128-o)*.22+an(-8,12));e.save(),e.translate(a,o),e.rotate(i+an(-.6,.6)),e.fillStyle=`hsl(0,0%,${Math.min(100,l+12)}%)`,e.beginPath(),e.moveTo(-c,0),e.quadraticCurveTo(0,-c*.62,c,0),e.quadraticCurveTo(0,c*.62,-c,0),e.fill(),e.strokeStyle="rgba(0,0,0,.14)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-c,0),e.lineTo(c*.8,0),e.stroke(),e.restore()}let t=new Ln(s);return t.colorSpace=en,t.anisotropy=8,t}var bc;function Ey(){if(bc)return bc;let s=wy(),e=a=>{let o=Wn({color:a,map:s,alphaTest:.45,side:tn,vertexColors:!0},!1,.3),c=o.onBeforeCompile;return o.onBeforeCompile=l=>{c(l),l.uniforms.time=Vn,l.vertexShader=`uniform float time;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float ph = modelMatrix[3].x + modelMatrix[3].z;
        transformed.x += sin(time * 1.4 + ph + position.y * 1.7) * .07 * position.y * .4 + sin(time * 4.1 + position.z * 5.) * .025;
        transformed.y += sin(time * 3.2 + position.x * 4.) * .02;`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize(vNormal);`)},o.customProgramCacheKey=()=>"mkleaf",o},t=()=>{let a=[],o=[[0,3.7,0,1.5],[1.05,3.05,.3,1],[-.95,3.15,-.35,1.05],[.1,3.05,-1,.9],[-.15,2.95,1.05,.9],[.15,4.75,.1,.95]],c=new I,l=new Gt;for(let[h,u,p,m]of o)for(let g=0;g<Math.round(30*m);g++){let x=new Ii(.95,.95);c.randomDirection(),l.position.set(h+c.x*m*.82,u+c.y*m*.7,p+c.z*m*.82),l.rotation.set(an(-1,1),an(0,6.28),an(-1,1)),l.updateMatrix(),x.applyMatrix4(l.matrix);let f=x.attributes.position,d=x.attributes.normal,y=[],v=new I;for(let b=0;b<f.count;b++){v.set(f.getX(b)-h*.5,f.getY(b)-3.1,f.getZ(b)-p*.5).normalize(),d.setXYZ(b,v.x,v.y,v.z);let A=Math.min(1.15,Math.max(.5,.55+(f.getY(b)-2.2)*.24));y.push(A,A,A)}x.setAttribute("color",new vt(y,3)),a.push(x)}return nu(a)},n=(a,o,c,l,h,u,p,m)=>{let g=new $n(o,a,c,9,4);return g.translate(0,c/2,0),g.rotateX(p),g.rotateZ(m),g.translate(l,h,u),g},i=nu([n(.34,.17,3.2,0,0,0,0,0),n(.13,.05,1.5,0,1.8,0,.1,-.8),n(.12,.05,1.4,0,2.2,0,-.6,.7),n(.55,.2,.5,0,-.08,0,0,0)]),r=zu(Wn({color:"#8a5f43"},!1,.12),"bark","diffuseColor.rgb *= .72 + mkF(vec2((mkW.x + mkW.z) * 11., mkW.y * 2.2)) * .6;");return bc={canopies:[t(),t(),t()],trunk:i,bark:r,green:["#5fae45","#3f9457","#7fbb42"].map(e),pink:["#ff9ec4","#ffb8d2"].map(e)},bc}function lp(s){let e=Ey(),t=new At,n=a=>a[Math.floor(Math.random()*a.length)],i=new Ie(e.trunk,e.bark),r=new Ie(n(e.canopies),n(s?e.pink:e.green));return i.castShadow=i.receiveShadow=r.castShadow=r.receiveShadow=!0,t.add(i,r),t}var Ou;function za(s="#8f93a0",e=!0){Ou||(Ou=[0,1,2,3].map(()=>{let i=new Es(.55,12),r=i.attributes.position,a=new I,o=[an(0,9),an(0,9),an(0,9)];for(let c=0;c<r.count;c++){a.fromBufferAttribute(r,c);let l=a.clone().normalize(),h=Math.sin(l.x*2.6+o[0])*Math.sin(l.y*3.1+o[1])*Math.sin(l.z*2.2+o[2])*.28+Math.sin(l.x*7+o[1])*Math.sin(l.z*8+o[0])*.05;a.multiplyScalar(1+h),a.y=Math.max(a.y,-.3),r.setXYZ(c,a.x,a.y,a.z)}return i.computeVertexNormals(),i}));let t=zu(Wn({color:s},!0,.14),"rock"+(e?1:0),"diffuseColor.rgb *= .7 + mkF(mkW.xz * 2.6 + mkW.y * 3.) * .6;"+(e?" diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12,.3,.05), smoothstep(.55, .85, mkF(mkW.xz * 1.3) + mkW.y * .25) * .75);":"")),n=new Ie(Ou[Math.floor(Math.random()*4)],t);return n.castShadow=n.receiveShadow=!0,n}function hp(s){for(let[e,t,n,i]of[[150,26,"#4f6f8f",.72],[195,52,"#7d98bd",.55]]){let r=new $n(e,e,1,360,8,!0),a=r.attributes.position,o=[],c=new Te(n),l=new Te("#eef4ff"),h=new Te,u=an(0,9);for(let p=0;p<a.count;p++){let m=Math.atan2(a.getZ(p),a.getX(p)),g=a.getY(p)+.5,x=.35+Math.abs(Math.sin(m*5+u))*.3+Math.abs(Math.sin(m*11+u*2))*.22+Math.abs(Math.sin(m*29+u))*.1+Math.abs(Math.sin(m*61))*.04,f=g*x*t-4,d=1+g*.09;a.setXYZ(p,a.getX(p)*d,f,a.getZ(p)*d),h.copy(c).offsetHSL(0,0,(g-.5)*.12+Math.sin(m*47+g*9)*.025),f>t*i&&h.lerp(l,Math.min(1,(f-t*i)/6)),o.push(h.r,h.g,h.b)}r.setAttribute("color",new vt(o,3)),s.add(new Ie(r,new Dt({vertexColors:!0,side:tn,fog:!1,transparent:!1})))}}var Bu;function Gu(s){if(!Bu){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),i=n.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(0,0,0,.55)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,64,64),Bu=new Ln(t)}let e=new Ie(new Ii(s,s),new Dt({map:Bu,transparent:!0,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.y=.04,e}function up(){let e=new Float32Array(108),t=new Float32Array(108),n=[],i=[];for(let h=0;h<17;h++){let u=h*2;n.push(u,u+1,u+2,u+1,u+3,u+2)}let r=new Jt;r.setAttribute("position",new sn(e,3)),r.setAttribute("color",new sn(t,3)),r.setIndex(n);let a=new Ie(r,new Dt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Zn,side:tn}));a.frustumCulled=!1;let o=new I,c=new I,l=new Te;return{mesh:a,step(h,u,p,m){for(let g of i)g.life-=h*5.5;for(p&&(u.updateWorldMatrix(!0,!1),o.set(0,0,.25).applyMatrix4(u.matrixWorld),c.set(0,0,1.55).applyMatrix4(u.matrixWorld),i.unshift({a:o.clone(),b:c.clone(),life:1}));i.length&&(i.length>18||i[i.length-1].life<=0);)i.pop();a.visible=i.length>1,l.set(m);for(let g=0;g<18;g++){let x=i[Math.min(g,i.length-1)];if(!x)break;x.a.toArray(e,g*6),x.b.toArray(e,g*6+3);let f=Math.max(0,x.life)*2.2;t.set([l.r*f*.25,l.g*f*.25,l.b*f*.25,l.r*f,l.g*f,l.b*f],g*6)}r.attributes.position.needsUpdate=r.attributes.color.needsUpdate=!0}}}function fp(s){let e=[],t=new Map,n=(i,r)=>{let a=i+r;if(t.has(a))return t.get(a);let o=document.createElement("canvas");o.width=256,o.height=96;let c=o.getContext("2d");c.font="900 64px system-ui",c.textAlign="center",c.textBaseline="middle",c.lineWidth=10,c.strokeStyle="rgba(20,8,24,.85)",c.strokeText(i,128,48),c.fillStyle=r,c.fillText(i,128,48);let l=new Ln(o);if(l.colorSpace=en,t.size>80){for(let h of t.values())h.dispose();t.clear()}return t.set(a,l),l};return{add(i,r,a,o,c){let l=new Ss(new Qi({map:n(String(Math.round(o)),c),transparent:!0,depthTest:!1}));l.position.set(i+an(-.4,.4),r,a+an(-.4,.4)),s.add(l),e.push({s:l,t:0})},step(i){for(let r=e.length-1;r>=0;r--){let a=e[r];a.t+=i;let o=1+Math.max(0,.2-a.t)*3;a.s.scale.set(2*o,.75*o,1),a.s.position.y+=i*1.5,a.s.material.opacity=Math.min(1,(.85-a.t)*4),a.t>.85&&(s.remove(a.s),a.s.material.dispose(),e.splice(r,1))}}}}var dp="Elder Mira",bi="Aiko",ci="Radio",xi="Narrator",Ty={quest:{title:"The Silent Island",open:[[xi,"One night every signal on Marketerr Island went quiet."],[dp,"The Static did this. It feeds on anything that tries to be heard."],[bi,"Then we make some noise. Where do I start?"],[dp,"The slimes are what it leaves behind. Come and talk to me."]],chapters:[]},dungeon:{title:"Beneath the Tower",open:[[xi,"Under the old tower, the Static is rebuilding itself floor by floor."],[bi,"It hid down here? Cosy. Let us ruin it."],[ci,"Aiko, every fifth floor holds a Heart. Break them."]],chapters:[["The Upper Halls","Reach floor 3",s=>s.floor>=3,[[ci,"Signal is fading. You are deeper than any of us have been."]]],["The First Heart","Break the boss on floor 5",s=>s.floor>=6,[[bi,"One Heart down. It screamed in dial-up."],[ci,"There is another one below."]]],["Into the Deep","Clear floor 10",s=>s.floor>=11,[[xi,"The second Heart shattered and the tower above lit up for the first time in years."]]]],end:"The Hearts are broken. Go as deep as you dare."},survival:{title:"The Long Night",open:[[xi,"Your boat broke on an island the maps forgot."],[bi,"No signal. No bed. Plenty of trees."],[ci,"...if anyone hears this... light the old beacon... survive three nights..."],[bi,"Three nights. Better start chopping."]],chapters:[["Gather","Collect 15 wood",s=>s.woodTotal>=15,[[bi,"Enough to build something. The sun will not wait."]]],["First Dawn","Survive the first night",s=>s.nights>=1,[[ci,"You are still there? Good. They hate the firelight."]]],["Rescue Flare","Survive three nights",s=>s.nights>=3,[[xi,"The beacon caught. Far across the water, a ship turned toward you."]]]],end:"Rescue is coming. Keep surviving for score."},drive:{title:"The Last Courier",open:[[xi,"The city network is down. Messages now travel by car."],[ci,"Courier, the hospital, the school and the radio tower are waiting on you."],[bi,"Then nobody waits long. Light up the drop."]],chapters:[["Urgent Parcel","Make 1 delivery",s=>s.drops>=1,[[ci,"Hospital says thank you. The next one is bigger."]]],["Night Shift","Make 5 deliveries",s=>s.drops>=5,[[ci,"Whole districts are coming back online behind you."]]],["City Reconnected","Make 10 deliveries",s=>s.drops>=10,[[xi,"Window by window the city woke up, following a pink car through the rain."]]]],end:"The city is online. Drive on for the record."},arena:{title:"The Proving Ring",open:[[xi,"The Static built copies of every fighter it ever saw."],[ci,"Welcome to the Ring! Tonight: one challenger, endless rivals!"],[bi,"Endless? Fine. I have all evening."]],chapters:[["Qualifier","Win 2 rounds",s=>s.round>=3,[[ci,"The crowd has a new favourite!"]]],["Elements","Win 4 rounds",s=>s.round>=5,[[bi,"Fire and ice together. They never learn."]]],["Champion","Win 7 rounds",s=>s.round>=8,[[xi,"The copies stopped, bowed, and faded. The Ring had a champion."]]]],end:"Champion of the Ring."},city:{title:"Lights Back On",open:[[xi,"marketerr City runs on stars: small signals that carry good work."],[bi,"The storm scattered twenty of them. I will bring them home."],[ci,"Each building does a different job. Drop by and have a look."]],chapters:[["Street Lamps","Collect 5 stars",s=>s.stars>=5,[[ci,"The avenue lamps are back."]]],["Half the Sky","Collect 12 stars",s=>s.stars>=12,[[bi,"The fountain is running. Listen to that."]]],["Festival","Collect all 20 stars",s=>s.stars>=20,[[xi,"The whole town came out. Nothing was silent any more."]]]],end:"The city is shining."}},jn=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!=null&&(n.textContent=t),n};function pp(s,e,t,n){let i=Ty[s],r=jn("div","w3-bar-a"),a=jn("div","w3-bar-b"),o=jn("div","w3-talk"),c=jn("b"),l=jn("p"),h=jn("button","w3-next","Next \u25B8"),u=jn("button","w3-skip","Skip story"),p=jn("div","w3-track"),m=jn("div","w3-card");h.type=u.type="button",o.append(c,l,h),e.append(r,a,o,u,p,m);let g=jn("div","w3-picks");o.insertBefore(g,h);let x=!0,f=i.open.slice(),d=0,y=[],v=[],b=0,A=0,_=-1,T=0,R=!1,M=null,S=!1;function P(X){x=X,e.classList.toggle("w3-cine",X)}function B(){g.replaceChildren(),S=!1;let X=f.shift();if(!X){o.style.display="none";let he=M;M=null,x&&(P(!1),he||se("Story",i.title)),he&&he();return}c.textContent=X[0],o.dataset.who=X[0],y=X[1].split(" "),d=0,b=0,h.style.display="",o.style.display="",v=y.map(he=>jn("span","",he+" ")),l.replaceChildren(...v)}function W(X,he={}){f=X.slice(),M=he.done||null,he.scene&&P(!0),B()}function H(X,he,ue){f=[],M=null,P(!0),S=!0,c.textContent="Your choice",o.dataset.who="choice",l.textContent=X,v=[],h.style.display="none",o.style.display="",g.replaceChildren(...he.map((Fe,Xe)=>{let et=jn("button","w3-pick",Fe);return et.type="button",et.onclick=()=>{S=!1,g.replaceChildren(),o.style.display="none",P(!1),ue(Xe)},et}))}function se(X,he){m.replaceChildren(jn("small","",X),jn("strong","",he)),m.classList.remove("on"),m.offsetWidth,m.classList.add("on"),A=3.2}function Z(X){for(let he=0;he<v.length;he++)he<X&&v[he].classList.add("on")}function fe(){S||(d<v.length?(d=v.length,Z(d)):B())}return h.onclick=fe,u.onclick=()=>{S||(f=[],B())},e.classList.add("w3-cine"),B(),{cine:()=>x,time:()=>T,advance:fe,play:W,choose:H,banner:se,objective:X=>{p.textContent!==X&&(p.textContent=X)},busy:()=>o.style.display!=="none",step(X){if(T+=X,o.style.display!=="none"&&!S&&(d<v.length?(d=Math.min(v.length,d+X*10),Z(d)):(b+=X,b>(x?4.5:3.8)&&B())),A>0&&(A-=X,A<=0&&m.classList.remove("on")),x||R||!t)return;let he=t(),ue=0;for(;ue<i.chapters.length&&i.chapters[ue][2](he);)ue++;_===-1?(_=ue,ue<i.chapters.length&&se("Chapter "+(ue+1),i.chapters[ue][0])):ue>_&&(f=i.chapters[ue-1][3].slice(),B(),_=ue,ue<i.chapters.length?se("Chapter "+(ue+1),i.chapters[ue][0]):se("The End",i.end),n&&n(ue)),ue>=i.chapters.length?(R=!0,p.textContent="\u2605 "+i.end):p.textContent="Chapter "+(ue+1)+" \xB7 "+i.chapters[ue][1]}}}var vi=(s,e,t)=>new I(s,e,t),Vu=vi(0,1,0),Wu={rin:1.72,kael:1.86,vex:1.76,taro:1.84,nila:1.7,bram:1.95,sora:1.75,ashen:1.73,lumi:1.71,orin:1.9,zia:1.68};function Ha(s,e,t,n){!Wu[e]||!t||s.asked||(s.asked=!0,t("/models/cast/"+e+".glb",(i,r)=>{let a=new Dn().setFromObject(i),o=a.max.y-a.min.y;o>.01&&(i.scale.multiplyScalar(Wu[e]/o),i.position.y=-a.min.y*Wu[e]/o),n&&i.traverse(u=>{u.isMesh&&u.material&&/npc|top|coat|trim|cloth|fabric/i.test(u.material.name)&&(u.material=u.material.clone(),u.material.color.set(n))}),s.body.visible=!1,s.g.scale.setScalar(1),s.g.add(i);let c=new Qr(i),l={};for(let u of r)l[u.name]=c.clipAction(u);let h=l.Idle;h&&h.play(),s.m={model:i,step(u,p){let m=l[p]||l.Idle;m&&m!==h&&(m.reset().fadeIn(.2).play(),h&&h.fadeOut(.2),h=m),c.update(u)}}}))}function vc(s,e,t,n){let i=vi(0,0,0),r=vi(0,0,0),a=new gn,o=new gn,c=new gn,l=vi(0,0,0);s.updateWorldMatrix(!0,!0),s.getWorldPosition(l);let h=new gn;s.getWorldQuaternion(h);let u=vi(0,0,1).applyQuaternion(h).setY(0).normalize(),p=vi(u.z,0,-u.x),m=(g,x,f)=>{let d=s.getObjectByName(g),y=s.getObjectByName(x);!d||!y||(d.updateWorldMatrix(!0,!0),d.getWorldPosition(i),y.getWorldPosition(r),r.sub(i).normalize(),a.setFromUnitVectors(r,f.clone().normalize()),d.parent.getWorldQuaternion(o),d.getWorldQuaternion(c),c.premultiply(a),c.premultiply(o.invert()),d.quaternion.slerp(c,e))};for(let g of["l","r"]){let x=s.getObjectByName("upperarm_"+g);if(!x)return;x.getWorldPosition(i);let f=Math.sign(i.sub(l).dot(p))||1;m("upperarm_"+g,"lowerarm_"+g,u.clone().multiplyScalar(t?.55:.9).addScaledVector(p,f*.45).addScaledVector(Vu,t?-.7:-.12)),m("lowerarm_"+g,"hand_"+g,u.clone().multiplyScalar(.6).addScaledVector(p,-f*.85).addScaledVector(Vu,t?-.1:.05))}m("neck_01","head",Vu.clone().addScaledVector(u,t?.34:.16).addScaledVector(p,t?.12:.3)),n&&s.traverse(g=>{let x=g.morphTargetDictionary&&g.morphTargetDictionary.Blink;x!=null&&(g.morphTargetInfluences[x]=1)})}function Ga(s){let e=new At,t={},n=g=>t[g]||(t[g]=Wn({color:g})),i=(g,x,f,d,y,v=e)=>{let b=new Ie(g,n(x));return b.position.set(f,d,y),b.castShadow=b.receiveShadow=!0,v.add(b),b},r=(g,x)=>new ws(g,x,6,12),a=g=>new kn(g,28,20),o=new At;e.add(o);let c=[-1,1].map(g=>{let x=new At;return x.position.set(g*.11,.9,0),o.add(x),i(r(.085,.62),s.legs,0,-.4,0,x),i(r(.09,.1),s.boots,0,-.83,.04,x).rotation.x=Math.PI/2,x});i(r(.19,.36),s.top,0,1.2,0,o).scale.set(s.wide||1,1,.72),i(new Gn(.17,.035,8,24),s.trim,0,.98,0,o).rotation.x=Math.PI/2,s.skirt&&(i(new vn(.33,.5,24,1,!0),s.top,0,.86,0,o).material.side=tn),s.cape&&(i(new An(.42,.85,.04),s.cape,0,1,-.19,o).rotation.x=.14),i(r(.06,.06),s.skin,0,1.51,0,o);let h=new At;h.position.set(0,1.68,0),o.add(h),i(a(.165),s.skin,0,0,0,h).scale.set(.94,1.04,.94);let u=[-1,1].map(g=>{let x=i(a(.025),s.eye||"#2a2440",g*.058,.005,.15,h);return x.scale.set(1,1.45,.6),i(a(.008),"#ffffff",.008,.012,.022,x),x});i(new Gn(.028,.006,6,12,Math.PI),"#a94f5c",0,-.058,.152,h).rotation.z=Math.PI;let p=[-1,1].map(g=>{let x=i(a(.022),"#ff8fa3",g*.095,-.035,.13,h);return x.scale.set(1.3,.7,.4),x.visible=!1,x});i(new kn(.182,28,20,0,Math.PI*2,0,Math.PI*.46),s.hair,0,.012,-.008,h).rotation.x=-.34;for(let g=-2;g<=2;g++)i(new vn(.045,.12,8),s.hair,g*.055,.105,.135-Math.abs(g)*.014,h).rotation.z=Math.PI+g*.2;s.long?i(r(.12,.42),s.hair,0,-.22,-.11,h).scale.set(1.25,1,.55):i(a(.15),s.hair,0,-.04,-.07,h).scale.set(1.08,.9,.8),s.pony&&(i(r(.055,.3),s.hair,0,-.12,-.22,h).rotation.x=.5);let m=[-1,1].map(g=>{let x=new At;x.position.set(g*.245*(s.wide||1),1.4,0),o.add(x),i(r(.058,.22),s.top,0,-.15,0,x);let f=new At;return f.position.y=-.3,x.add(f),i(r(.048,.22),s.skin,0,-.14,0,f),i(a(.055),s.skin,0,-.31,0,f),{sh:x,el:f,s:g}});return e.scale.setScalar(s.size||1),{g:e,body:o,head:h,arms:m,legs:c,eyes:u,cheek:p,name:s.name,pose:"idle"}}var Ls={mira:{name:"Elder Mira",skin:"#e8bb9a",hair:"#d9d4e8",top:"#4a69bd",trim:"#ffd166",legs:"#32406e",boots:"#2b2440",skirt:!0,long:!0,cape:"#2f4a8c",size:.97},rin:{name:"Rin",skin:"#f1c7a5",hair:"#e2763a",top:"#2f9e8f",trim:"#ffd166",legs:"#33475b",boots:"#5b3a22",pony:!0,size:.98,eye:"#1f6f5c"},kael:{name:"Kael",skin:"#dca47e",hair:"#1d2338",top:"#2c3a63",trim:"#c9d4ff",legs:"#20263c",boots:"#3b2a1f",cape:"#8c2f45",wide:1.18,size:1.07,eye:"#27518f"},vex:{name:"Vex",skin:"#e9c1b0",hair:"#f4f0ff",top:"#2a1638",trim:"#ff3d9a",legs:"#160d22",boots:"#0d0814",cape:"#4b1d63",long:!0,size:1.02,eye:"#c0105f"}};function mp(s){let{scene:e,hero:t,foes:n,save:i,P:r,story:a}=s;i.love=i.love||0;let o={},c=[],l=0,h=0,u=null,p=0,m=!1,g=!1,x=null,f=0,d=!1,y=0;function v(z,ae,D,Ke=0){return o[z]||(o[z]=Ga(Ls[z]),e.add(o[z].g),Ha(o[z],z,s.load3d)),o[z].g.position.set(ae,0,D),o[z].g.rotation.y=Ke,o[z].home=[ae,D,Ke],o[z].g.visible=!0,o[z]}let b=z=>{o[z]&&(o[z].g.visible=!1)},A=z=>o[z]&&o[z].g.visible?o[z].g.position:null,_=z=>Math.hypot(t.position.x-z.x,t.position.z-z.z),T=(z,ae=2.6)=>{let D=A(z);return D&&_(D)<ae};function R(z,ae,D="#ffffff",Ke=1,Re=1.6){let Ve=document.createElement("canvas");Ve.width=512,Ve.height=128;let pe=Ve.getContext("2d");pe.font="800 72px system-ui",pe.textAlign="center",pe.textBaseline="middle",pe.lineWidth=12,pe.strokeStyle="rgba(20,10,30,.75)",pe.strokeText(z,256,68,500),pe.fillStyle=D,pe.fillText(z,256,68,500);let lt=new Ln(Ve);lt.colorSpace=en;let Ee=new Ss(new Qi({map:lt,transparent:!0,depthWrite:!1,depthTest:!1}));Ee.position.copy(ae),e.add(Ee),c.push({s:Ee,t:0,life:Re,size:Ke,sway:Math.random()*6})}let M=(z,ae,D)=>{let Ke=z==="aiko"?t.position:A(z);Ke&&R(ae,vi(Ke.x,Ke.y+2.25,Ke.z),D,.9)},P=[[30,24],[-42,8],[12,-52],[48,-14],[-18,40]].map(([z,ae],D)=>{let Ke=s.chest(z,ae);return Ke.id=D,i.chests.includes(D)&&(Ke.g.visible=!1),Ke}),B=[[28,-22],[41,-19],[25,-35]].map(([z,ae])=>{let D=new Ie(new Es(.4,0),new Zt({color:"#bfe8ff",emissive:"#7fc8ff",emissiveIntensity:2}));return D.position.set(z,.9,ae),D.visible=!1,e.add(D),D}),W=new Ie(new es(.42,0),new Dt({color:"#ffd166",depthTest:!1,transparent:!0,opacity:.92}));W.renderOrder=9,W.scale.y=1.5,e.add(W);let H=new At;{let z=(ae,D,Ke,Re,Ve)=>{let pe=new Ie(ae,Wn({color:D}));return pe.position.set(Ke,Re,Ve),pe.castShadow=!0,H.add(pe),pe};z(new ws(.16,.3,6,12),"#ff9a4d",0,.32,0).rotation.x=Math.PI/2,z(new kn(.17,20,14),"#ff9a4d",0,.5,.3),z(new vn(.06,.16,8),"#ff9a4d",-.09,.7,.28),z(new vn(.06,.16,8),"#ff9a4d",.09,.7,.28),z(new kn(.02,8,8),"#231a18",-.06,.53,.45),z(new kn(.02,8,8),"#231a18",.06,.53,.45),H.tail=z(new ws(.09,.32,6,10),"#fff3e2",0,.46,-.42),H.tail.rotation.x=-.9}H.position.set(1,0,2),e.add(H);function se(z,ae,D,Ke){let Re=typeof ae=="string"?o[ae]:ae,Ve=Re.g.position,pe=vi(t.position.x-Ve.x,0,t.position.z-Ve.z);pe.lengthSq()<.01&&pe.set(0,0,1),pe.normalize();let lt=z==="kiss"?.36:.46,Ee=(G,Q,ce,ee)=>Math.min(9,...(s.solids||[]).map(Oe=>{let we=Math.max(0,Math.min(2.8,(Oe.x-G)*ce+(Oe.z-Q)*ee));return Math.hypot(Oe.x-G-ce*we,Oe.z-Q-ee*we)-Oe.r-.9})),C=Math.atan2(pe.x,pe.z),w=null;for(let G=0;G<8&&(!w||w.open<.2);G++){let Q=C+Math.ceil(G/2)*(G%2?1:-1)*Math.PI/4,ce=Math.sin(Q),ee=Math.cos(Q),Oe=Ve.x+ce*lt/2,we=Ve.z+ee*lt/2;for(let Ce of[1,-1]){let ut=Ee(Oe,we,-ee*Ce,ce*Ce);(!w||ut>w.open)&&(w={open:ut,dx:ce,dz:ee,k:Ce})}}pe.set(w.dx,0,w.dz),t.position.set(Ve.x+pe.x*lt,0,Ve.z+pe.z*lt),r.vx=r.vz=0,r.vy=0,t.rotation.y=r.face=Math.atan2(-pe.x,-pe.z),Re.g.rotation.y=Math.atan2(pe.x,pe.z),Re.pose=z,Re.cheek.forEach(G=>{G.visible=!0}),h=0,u={kind:z,n:Re,mid:vi((Ve.x+t.position.x)/2,0,(Ve.z+t.position.z)/2),side:vi(-pe.z*w.k,0,pe.x*w.k)},s.aura.visible=!1,H.visible=!1,s.framed&&s.framed(!0),a.play(D,{scene:!0,done:()=>{let G=u;u=null,s.framed&&s.framed(!1),G.n.pose="idle",G.n.cheek.forEach(Q=>{Q.visible=!1}),s.aura.visible=!0,H.visible=!0,t.position.x+=pe.x*.6,t.position.z+=pe.z*.6,Ke&&Ke()}})}let Z=(z,ae,D)=>se("hug",z,ae,D),fe=(z,ae,D)=>se("kiss",z,ae,D),X=s.goal;function he(z){i.quest++,i.n=0,s.gain(150),s.addScore(500),m=g=!1,s.keep();let ae=ue[Math.min(ue.length-1,i.quest)];a.banner(i.quest>=ue.length-1?"Free roam":"Chapter "+(i.quest+1),ae.title),z&&z()}let ue=[{title:"First Spark",goal:()=>"Defeat Static slimes "+i.n+"/"+X,mark:()=>null},{title:"The Four Keys",goal:()=>"Open lost chests "+i.chests.length+"/4",mark:()=>P.filter(ae=>ae.g.visible).sort((ae,D)=>_(ae)-_(D))[0]},{title:"Titanfall",goal:()=>"Defeat the Violet Titan in the north",mark:()=>({x:0,z:-48})},{title:"A Missing Friend",goal:()=>"Meet Rin at the village",mark:()=>A("rin"),use:()=>T("rin")?(Z("rin",[["Rin","Aiko! You are alive! Come here, you reckless hero."],["Aiko","Missed you too. Why the worried face?"],["Rin","Kael went to the old ruins two nights ago. He never came back."],["Aiko","Then I am going to get him."]],()=>he()),!0):!1},{title:"The Ranger in the Ruins",goal:()=>"Free Kael at the western ruins "+(i.n?"("+i.n+"/5)":""),mark:()=>({x:-34,z:22}),update:()=>{if(!(m||_({x:-34,z:22})>15)){m=!0,M("kael","Behind you!","#9fd0ff"),a.play([["Kael","Aiko? Careful, the Static set a trap!"],["Aiko","Stay down. I have got this."]]);for(let z=i.n;z<5;z++){let ae=z/5*6.28;s.foe(z%2?"wisp":"slime",-34+Math.cos(ae)*7,22+Math.sin(ae)*7,1.2).tag="guard"}}},kill:z=>{z.tag==="guard"&&(i.n++,s.keep(),!(i.n<5)&&a.play([["Kael","You came for me."],["Aiko","Of course I did."]],{scene:!0,done:()=>a.choose("Kael is hurt and smiling at you.",["Hug him tight","Tease him first"],ae=>{i.love+=ae?1:2,Z("kael",ae?[["Aiko","So the great ranger needed rescuing?"],["Kael","Laugh all you like. Just stay a moment."]]:[["Aiko","I thought I had lost you."],["Kael","Not while you are still out there looking."]],()=>he())})}))}},{title:"Moon Blossoms",goal:()=>"Gather blossoms for Rin's charm "+i.n+"/3",mark:()=>B.filter(z=>z.visible).map(z=>z.position)[0],update:()=>{m||(m=!0,B.forEach((z,ae)=>{z.visible=ae>=i.n}));for(let z of B)z.visible&&_(z.position)<1.5&&(z.visible=!1,i.n++,s.burst(z.position.x,1,z.position.z,"#bfe8ff",18),M("aiko","Blossom "+i.n+"!","#bfe8ff"),s.keep(),i.n>=3&&he(()=>a.play([["Rin","The charm is ready. It will shield you from the Static."],["Rin","But someone at the tower has been asking for you. Vex."]])))}},{title:"The Rival",goal:()=>"Face Vex beside the old tower",mark:()=>({x:-18,z:-15}),update:()=>{g||(v("vex",-18,-15,.8),!(_({x:-18,z:-15})>8)&&(g=!0,a.play([["Vex","So this is the famous Aiko. The Queen promised me your Spark."],["Aiko","She promised you a leash. Come and see the difference."],["Vex","Show me, then!"]],{scene:!0,done:()=>{b("vex"),s.foe("rival",-18,-15,4).tag="vex"}})))},kill:z=>{z.tag==="vex"&&(v("vex",-18,-15,.8),a.play([["Vex","...Enough. You win."]],{scene:!0,done:()=>a.choose("Vex is on her knees.",["Offer your hand","Tell her to leave"],ae=>{i.vex=ae===0,s.keep(),a.play(ae?[["Vex","You will regret sending me away."],["Aiko","Prove me wrong some day."]]:[["Vex","Why would you help me?"],["Aiko","Because nobody should fight alone."],["Vex","...Fine. I know the way to the Queen."]],{done:()=>he()})})}))}},{title:"The Static Queen",goal:()=>"Defeat the Static Queen at the north edge",mark:()=>x?x.g.position:{x:0,z:-48},update:z=>{if(!x&&_({x:0,z:-48})<22&&(x=s.foe("queen",0,-50,s.bossHp),x.tag="queen",d=!1,v("kael",-5,-40,Math.PI),i.vex&&v("vex",5,-40,Math.PI),a.play([["Static Queen","Little Spark. All those messages nobody answers. Why keep sending them?"],["Aiko","Because somebody is waiting for every one."],["Kael","We are with you!"]],{scene:!0})),!!x){if(f-=z,!d&&x.hp<s.queenHp*.5){d=!0,a.play([["Static Queen","Enough! Drown in noise!"]]);for(let ae=0;ae<4;ae++){let D=ae*1.57;s.foe("wisp",x.g.position.x+Math.cos(D)*5,x.g.position.z+Math.sin(D)*5,1.3)}}if(f<=0){f=3.2;let ae=i.vex&&Math.random()<.5?"vex":"kael";M(ae,ae==="vex"?"Take that!":"Covering you!",ae==="vex"?"#ff7ac0":"#9fd0ff"),n.includes(x)&&s.hurt(x,14)}}},kill:z=>{z.tag==="queen"&&(x=null,a.play([["Static Queen","So many voices... it is almost beautiful."],["Kael","It is over. Meet me at the shrine gate, Aiko. There is something I want to say."]],{scene:!0,done:()=>he()}))}},{title:"Under the Shrine Gate",goal:()=>"Meet Kael at the shrine gate",mark:()=>A("kael"),use:()=>T("kael")?(a.play([["Kael","I rehearsed this in the ruins. Every word left me just now."],["Aiko","Take your time. I am not going anywhere."],["Kael","Stay with me. Not for a quest. Just because."]],{scene:!0,done:()=>a.choose("The lanterns are lit and Kael is waiting.",["Kiss him","Hold him close"],z=>{i.love+=3,(z?Z:fe)("kael",z?[["Aiko","Yes. Come here."],["Kael","Best answer I ever got."]]:[["Narrator","The island held its breath."],["Kael","I love you, Aiko."],["Aiko","I love you too."]],()=>he(()=>a.play([["Narrator","The Static is gone, and every message finds its way home."]])))})}),!0):!1},{title:"The Island Sings",goal:()=>"Free roam. Visit Kael, Rin, Mira and Miso",mark:()=>null}];function Fe(){let z=i.quest;if(o.mira||(v("mira",3,-5,-.4),s.solid(3,-5)),o.rin||v("rin",10.5,-8.5,-.8),z===4)o.kael||v("kael",-34,22,1.9);else if(z>=8){let ae=o.kael;(!ae||!ae.atGate)&&(v("kael",2.2,-23.6,.1).atGate=!0)}else z===7&&x||(z>=5?(!o.kael||o.kael.atGate!==!1)&&(v("kael",11,-3.5,-.9).atGate=!1):b("kael"));z>=8&&i.vex?(!o.vex||o.vex.home[0]!==-6)&&v("vex",-6,-8,.9):z>=8&&b("vex")}Fe(),a.objective("Chapter "+Math.min(i.quest+1,ue.length)+" \xB7 "+ue[Math.min(i.quest,ue.length-1)].title);let Xe=()=>ue[Math.min(i.quest,ue.length-1)],et=["Got one!","Too easy!","Spark!","Next!","Hah!"];function F(z){if(l-=z,l<=0&&n.length<(i.quest<8?6:4)&&i.quest!==6&&i.quest!==7){let ae=Math.random()*7,D=14+Math.random()*12,Ke=Math.max(-60,Math.min(60,t.position.x+Math.cos(ae)*D)),Re=Math.max(-60,Math.min(60,t.position.z+Math.sin(ae)*D));Math.hypot(Ke,Re)>14&&s.foe(i.level<2?"slime":["slime","slime","wisp","brute"][Math.floor(Math.random()*4)],Ke,Re,1+i.level*.08),l=2.4}!x&&i.quest===2&&t.position.z<-26&&(x=s.foe("boss",0,-50,s.bossHp),x.tag="titan",a.play([["Violet Titan","NO... MORE... VOICES."],["Aiko","Too bad. I talk a lot."]])),Xe().update&&Xe().update(z)}function J(z){s.gain(z.kind==="boss"||z.kind==="queen"?400:18),y-=1,y<=0&&(y=4,M("aiko",et[Math.floor(Math.random()*et.length)],"#ffd166")),z.tag==="titan"?(x=null,i.quest===2&&he(()=>a.play([["Elder Mira","The Titan was only her herald. Something colder rules it: the Static Queen."],["Elder Mira","First find Rin at the village. She has news."]]))):i.quest===0&&++i.n>=X&&he(()=>a.play([["Elder Mira","The air is humming again. The old chests hold the lighthouse keys."]])),Xe().kill&&Xe().kill(z),s.keep()}function re(){if(a.busy())return a.advance();if(!(Xe().use&&Xe().use())){for(let z of P)if(z.g.visible&&_(z)<2.4){z.g.visible=!1,i.chests.push(z.id),s.addScore(200),s.gain(60),s.burst(z.x,1,z.z,"#ffd166",18),M("aiko","Treasure!","#ffd166"),i.quest===1&&i.chests.length>=4&&he(()=>a.play([["Elder Mira","All four keys! But the north is shaking. The Violet Titan has woken."]])),s.keep();return}if(T("mira",3))return a.play([["Elder Mira",i.quest>=9?"You gave this island its voice. Rest a little, child of the Spark.":"Your task: "+Xe().goal()+". Follow the golden marker."]]);if(i.quest>=8&&T("kael"))return a.choose("Kael smiles. What do you do?",["Hug","Kiss","Talk"],z=>{z===0?Z("kael",[["Kael","There you are."],["Aiko","Five more minutes like this."]]):z===1?fe("kael",[["Kael","I will never get used to that."],["Aiko","Good."]]):a.play([["Kael","Patrol is quiet. I kept your seat by the fire."]])});if(i.quest>=4&&T("rin"))return a.choose("Rin waves you over.",["Hug","Talk"],z=>{z===0?Z("rin",[["Rin","Best friend hug. No escaping."],["Aiko","Wasn't planning to."]]):a.play([["Rin",i.quest>=8?"So... you and Kael. Tell me everything!":"Keep that charm close."]])});if(A("vex")&&T("vex"))return a.play([["Vex",i.quest>=8?"Do not look so pleased. ...Thank you.":"Well? Draw your sword."]]);if(T("kael"))return a.play([["Kael","I have your back."]]);_(H.position)<2&&(M("aiko","\u2665 Good fox","#ff8fa3"),s.burst(H.position.x,.6,H.position.z,"#ff8fa3",10))}}function de(z,ae){Fe(),h+=z;for(let Ee in o){let C=o[Ee];if(!C.g.visible)continue;let[w,G]=C.arms,Q=Math.sin(ae*2+C.g.id)*.012;C.body.position.y=Q;let ce=0,ee=0,Oe=0,we=0,Ce=Math.sin(ae*.9+C.g.id)*.04,ut=-.15,be=_(C.g.position)<6,Be=a.busy()&&be;if(C.pose==="idle"){if(be&&!u){let q=Math.atan2(t.position.x-C.g.position.x,t.position.z-C.g.position.z);C.g.rotation.y+=Math.atan2(Math.sin(q-C.g.rotation.y),Math.cos(q-C.g.rotation.y))*Math.min(1,z*4)}ce=Math.sin(ae*1.6+C.g.id)*.06,ee=-ce,Be&&(ee=-.7-Math.sin(ae*6)*.25,ut=-1.1,we=Math.sin(ae*7)*.04),C.arms.forEach(q=>{q.sh.rotation.set(q.s<0?ce:ee,0,q.s*.1),q.el.rotation.set(q.s>0?ut:-.15,0,0)}),C.eyes.forEach(q=>{q.scale.y=(ae*1.3+C.g.id)%4<.12?.15:1.45})}else{let q=Math.min(1,h*1.6),V=C.pose==="kiss"?-.75:-1.35;C.arms.forEach(De=>{De.sh.rotation.set(V*q,0,De.s*(.28-.12*q)),De.el.rotation.set(-.3*q,0,-De.s*1.15*q)}),we=C.pose==="kiss"?.24*q:.1,Ce=C.pose==="kiss"?.16*q:.22*q,Oe=.18,C.eyes.forEach(De=>{De.scale.y=h>.9?Oe:1.45})}C.head.rotation.set(we,0,Ce),C.m&&C.m.step(z,Be&&C.pose==="idle"?"Talk":"Idle")}u&&Math.floor(h*2.4)!==Math.floor((h-z)*2.4)&&h>1&&R("\u2665",vi(u.mid.x+(Math.random()-.5),1.9+Math.random()*.4,u.mid.z+(Math.random()-.5)),u.kind==="kiss"?"#ff5d86":"#ffb3c6",.45,2);for(let Ee=c.length-1;Ee>=0;Ee--){let C=c[Ee];C.t+=z;let w=C.t/C.life,G=Math.min(1,C.t*7);C.s.position.y+=z*.45,C.s.position.x+=Math.sin(ae*3+C.sway)*z*.15;let Q=C.size*G*(1+(1-G)*.4);C.s.scale.set(Q*2.2,Q*.55,1),C.s.material.opacity=Math.min(1,(1-w)*3),w>=1&&(e.remove(C.s),C.s.material.map.dispose(),C.s.material.dispose(),c.splice(Ee,1))}let D=t.position.x-Math.sin(t.rotation.y)*1.2+Math.cos(t.rotation.y)*.9,Ke=t.position.z-Math.cos(t.rotation.y)*1.2-Math.sin(t.rotation.y)*.9,Re=D-H.position.x,Ve=Ke-H.position.z,pe=Math.hypot(Re,Ve);if(pe>25)H.position.set(D,0,Ke);else if(pe>.4){let Ee=Math.min(pe,z*Math.min(9,pe*3));H.position.x+=Re/pe*Ee,H.position.z+=Ve/pe*Ee,H.rotation.y=Math.atan2(Re,Ve),H.position.y=Math.abs(Math.sin(ae*12))*.16}else H.position.y=0;H.tail.rotation.z=Math.sin(ae*5)*.35;for(let Ee of B)Ee.visible&&(Ee.rotation.y+=z*2,Ee.position.y=.9+Math.sin(ae*2+Ee.position.x)*.15);let lt=!u&&!a.cine()&&Xe().mark();if(W.visible=!!lt,lt&&(W.position.set(lt.x,3.4+Math.sin(ae*3)*.25+(x?3:0),lt.z),W.rotation.y+=z*2),s.paused&&s.paused()){W.visible=!1;return}p-=z,p<=0&&(p=.25,a.objective("Chapter "+Math.min(i.quest+1,ue.length)+" \xB7 "+Xe().title))}function ke(z){if(!u)return!1;let ae=u.kind==="kiss",D=Math.min(1,h/3),Ke=ae?2.3-1.55*D*D*(3-2*D):2.8-Math.min(.6,h*.12),Re=Math.sin(h*(ae?.18:.25))*(ae?.35:.5),Ve=u.side,pe=u.mid,lt=-Ve.z,Ee=Ve.x;return z.position.set(pe.x+(Ve.x*Math.cos(Re)+lt*Math.sin(Re))*Ke,ae?1.6:1.62,pe.z+(Ve.z*Math.cos(Re)+Ee*Math.sin(Re))*Ke),z.lookAt(pe.x,ae?1.42-.02*D:1.42,pe.z),!0}function Ye(){if(!u)return;let z=Math.min(1,h*1.6),ae=u.kind==="kiss";vc(t,z,ae,h>.9),u.n.m&&vc(u.n.g,z,ae,h>.9)}return{romance:(z,ae,D,Ke)=>se(z,ae,D,Ke),reset:()=>{x=null,m=g=!1},update:F,kill:J,use:re,tick:de,camera:ke,pose:Ye,title:()=>Xe().goal(),npc:o}}var ki=(s,e,t,n,i)=>({name:s,kind:e,rare:t,atk:n,text:i}),yc={sword:{range:2.6,mult:1,cd:.38},claymore:{range:3.1,mult:1.9,cd:.72},spear:{range:3.8,mult:.9,cd:.32},bow:{range:14,mult:.85,cd:.5,shot:!0},catalyst:{range:11,mult:.95,cd:.55,shot:!0,elemental:!0}},cs={starter:ki("Scout Blade","sword",3,0,"A plain, honest sword."),oakbow:ki("Oak Bow","bow",3,.03,"Arrows that find the nearest foe."),pike:ki("Harbor Pike","spear",4,.1,"Quick thrusts with a long reach."),cleaver:ki("Stonebreaker","claymore",4,.12,"Slow, wide and very heavy."),codex:ki("Tide Codex","catalyst",4,.1,"Every hit carries your element."),gale:ki("Gale Bow","bow",4,.11,"A light draw and a long flight."),dawn:ki("Dawnbreaker","sword",5,.25,"The first light, sharpened."),titan:ki("Titan Fall","claymore",5,.3,"Forged from the Violet Titan."),comet:ki("Comet Lance","spear",5,.24,"Strikes before you see it move."),chorus:ki("Island Chorus","catalyst",5,.24,"Sings in your element.")};function _c(s){let e=cs[s]||cs.starter,t=new At,n={3:"#bfe4ff",4:"#c58bff",5:"#ffd166"}[e.rare],i=new Zt({color:n,emissive:n,emissiveIntensity:1.5,metalness:.6,roughness:.3}),r=new Zt({color:"#4a3526",roughness:.7}),a=(c,l,h,u,p)=>{let m=new Ie(c,l);return m.position.set(h,u,p),m.castShadow=!0,t.add(m),m},o=(c,l,h)=>new An(c,l,h);return e.kind==="sword"&&(a(o(.08,.04,1.1),i,0,0,.68),a(o(.3,.08,.08),i,0,0,.1),a(o(.06,.06,.22),r,0,0,-.04)),e.kind==="claymore"&&(a(o(.26,.07,1.5),i,0,0,.95),a(o(.5,.1,.1),r,0,0,.18),a(o(.09,.09,.4),r,0,0,-.06)),e.kind==="spear"&&(a(o(.05,.05,1.9),r,0,0,.6),a(new vn(.1,.45,4),i,0,0,1.75).rotation.x=Math.PI/2),e.kind==="bow"&&(a(new Gn(.6,.035,8,32,Math.PI),i,0,0,.1).rotation.set(0,Math.PI/2,-Math.PI/2),a(o(.008,1.2,.008),r,0,0,.1)),e.kind==="catalyst"&&(a(o(.34,.06,.44),r,0,.1,.45),a(o(.3,.08,.4),i,0,.1,.45),a(new es(.13),i,0,.45,.45)),t}var qu={pity5:60,soft:45,rate5:.8,pity4:10,rate4:6,cost:160,featured:"",startDust:1600,dailyDust:160,chapterDust:320,resinMax:160,resinMinutes:8,resinCost:40,dropRate5:25,resetHour:4,bossDust:400,bossHp:1,enemyHp:1,rushReward:1600,maxLevel:90,bosses:{},off:[],chars:[]},it=Object.assign({},qu),Ay=(s,e,t,n)=>Number.isFinite(Number(s))&&s!==""&&s!==null?Math.min(t,Math.max(e,Number(s))):n,Ry={pity5:[1,200],soft:[1,200],rate5:[0,100],pity4:[1,50],rate4:[0,100],cost:[0,1e5],startDust:[0,1e7],dailyDust:[0,1e6],chapterDust:[0,1e6],resinMax:[10,2e3],resinMinutes:[.1,120],resinCost:[0,500],dropRate5:[0,100],resetHour:[0,23],bossDust:[0,1e6],bossHp:[.1,20],enemyHp:[.1,20],rushReward:[0,1e7],maxLevel:[20,90]};function gp(s){let e=s&&typeof s=="object"?s:{};Object.assign(it,qu);for(let[t,[n,i]]of Object.entries(Ry))it[t]=Ay(e[t],n,i,qu[t]);return it.featured=typeof e.featured=="string"?e.featured:"",it.off=Array.isArray(e.off)?e.off.map(String):[],it.bosses=e.bosses&&typeof e.bosses=="object"?e.bosses:{},it.chars=Array.isArray(e.chars)?e.chars.slice(0,40):[],it}var Xu=["Flower","Plume","Sands","Goblet","Circlet"],ks={star:{name:"Starfall Reverie",two:["+18% attack",{atk:.18}],four:["+35% burst damage",{burst:.35}]},tide:{name:"Tidebound Oath",two:["+20% max HP",{hp:.2}],four:["+30% skill damage",{skill:.3}]},ember:{name:"Ember Vanguard",two:["+15% elemental damage",{skill:.15}],four:["+20% crit chance",{crit:.2}]},moss:{name:"Mossheart Guard",two:["12% less damage taken",{guard:.12}],four:["skills recharge 20% faster",{cdr:.2}]}},ls={hp:["HP",.07,.04],atk:["Attack",.07,.04],guard:["Guard",.02,.012],crit:["Crit chance",.047,.027],critd:["Crit damage",.093,.054],skill:["Skill damage",.07,.04],burst:["Burst damage",.07,.04]},Cy=[["hp"],["atk"],["atk","hp","burst"],["skill","atk","hp"],["crit","critd","atk"]],bp=(s,e)=>s[Math.floor(e()*s.length)];function xp(s,e=Math.random){let t=Math.floor(e()*5),n=e()*100<it.dropRate5?5:4,i=bp(Cy[t],e),r={},a=Object.keys(ls).filter(o=>o!==i);for(let o=0;o<(n===5?3:2);o++){let c=a.splice(Math.floor(e()*a.length),1)[0];r[c]=+(ls[c][2]*(.8+e()*.4)).toFixed(4)}return{id:Date.now().toString(36)+Math.floor(e()*1e6).toString(36),set:s,slot:t,rare:n,lv:0,main:i,subs:r}}var Mc=s=>ls[s.main][1]*(s.rare===5?1:.75)*(1+s.lv*.2),Sc=s=>20+s.lv*8;function vp(s,e,t=Math.random){let n=Sc(e);if(e.lv>=(e.rare===5?20:16)||s.essence<n)return!1;if(s.essence-=n,e.lv++,e.lv%4===0){let i=bp(Object.keys(e.subs),t);e.subs[i]=+(e.subs[i]+ls[i][2]*(.8+t()*.4)).toFixed(4)}return!0}function yp(s){s.lv=s.lv||{},s.talent=s.talent||{},s.arts=s.arts||[],s.equip=s.equip||{},s.books=s.books==null?20:s.books,s.sigils=s.sigils==null?10:s.sigils,s.essence=s.essence==null?100:s.essence,s.resin==null&&(s.resin=it.resinMax,s.resinAt=Date.now())}function wc(s,e=Date.now()){let t=it.resinMinutes*6e4;if(s.resin>=it.resinMax)return s.resinAt=e,s.resin;let n=Math.floor((e-s.resinAt)/t);return n>0&&(s.resin=Math.min(it.resinMax,s.resin+n),s.resinAt+=n*t),s.resin}var _p=(s,e)=>wc(s)<e?!1:(s.resin-=e,!0),ir=(s,e)=>s.lv[e]||1,Ec=(s,e)=>1+Math.floor(ir(s,e)/10);function ju(s,e){let t=Ec(s,e);return ir(s,e)>=it.maxLevel||s.books<t?!1:(s.books-=t,s.lv[e]=ir(s,e)+1,!0)}var Ni=(s,e,t)=>s.talent[e]&&s.talent[e][t]||1,Tc=(s,e,t)=>Ni(s,e,t)*2;function Mp(s,e,t){let n=Tc(s,e,t);return Ni(s,e,t)>=10||s.sigils<n?!1:(s.sigils-=n,(s.talent[e]=s.talent[e]||{})[t]=Ni(s,e,t)+1,!0)}function Sp(s,e){let t={atk:0,hp:0,guard:0,crit:.05,critd:.5,skill:0,burst:0,cdr:0},n={},i=s.equip[e]||{},r=a=>{for(let o in a)t[o]+=a[o]};for(let a of Object.values(i)){let o=s.arts.find(c=>c.id===a);o&&(t[o.main]+=Mc(o),r(o.subs),n[o.set]=(n[o.set]||0)+1)}t.sets=[];for(let[a,o]of Object.entries(n))ks[a]&&(o>=2&&(r(ks[a].two[1]),t.sets.push(ks[a].name+" 2pc")),o>=4&&(r(ks[a].four[1]),t.sets.push(ks[a].name+" 4pc")));return t.atk+=(ir(s,e)-1)*.02,t.hp+=(ir(s,e)-1)*.012,t}function wp(s,e){let t=new Set(Object.entries(s.equip).filter(([r])=>r!==e).flatMap(([,r])=>Object.values(r))),n={},i=r=>Mc(r)/ls[r.main][1]*3+Object.entries(r.subs).reduce((a,[o,c])=>a+c/ls[o][2],0);for(let r=0;r<5;r++){let a=s.arts.filter(o=>o.slot===r&&!t.has(o.id)).sort((o,c)=>i(c)-i(o))[0];a&&(n[r]=a.id)}s.equip[e]=n}var $e=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!=null&&(n.textContent=t),n},hn=(s,e,t)=>{let n=$e("button",s,e);return n.type="button",n.onclick=t,n},Ns=[{n:"Fire",i:"\u{1F525}",c:"#ff6b35"},{n:"Ice",i:"\u2744\uFE0F",c:"#6ecbff"},{n:"Volt",i:"\u26A1",c:"#c58bff"},{n:"Water",i:"\u{1F4A7}",c:"#3f8cff"},{n:"Wind",i:"\u{1F32A}\uFE0F",c:"#5ff0c0"},{n:"Stone",i:"\u{1FAA8}",c:"#e0b04a"}],Yu=["Sunfall Requiem","Winter Cathedral","Heaven Splitter","Tidal Sovereign","Tempest Waltz","Mountain Verdict"],li=(s,e,t,n,i,r,a)=>({name:s,rare:e,elem:t,role:n,cd:i,skill:r,look:a}),Us=(s,e,t,n,i,r)=>Object.assign({skin:s,hair:e,top:t,trim:n,legs:i,boots:"#2b2440"},r),qt={kael:li("Kael",4,1,"shield",14,"Frost Guard: a shield worth 35% of max HP",Ls.kael),rin:li("Rin",4,0,"heal",12,"Warm Kit: restores 28% of max HP",Ls.rin),vex:li("Vex",4,2,"hit",8,"Static Cut: heavy damage around you",Ls.vex),mira:li("Elder Mira",4,3,"freeze",13,"Stillness: damages and slows every nearby enemy",Ls.mira),taro:li("Taro",4,5,"turret",15,"Lantern Post: burns enemies for 8 seconds",Us("#d9a37c","#2a1a10","#b5451f","#ffd166","#3d2b1f",{wide:1.1})),nila:li("Nila",4,3,"buff",16,"War Drum: +40% attack for 8 seconds",Us("#c98d6b","#14101f","#6d3fb8","#ffd166","#2a1d4a",{pony:!0,skirt:!0})),bram:li("Bram",4,5,"shield",15,"Ember Wall: a shield worth 30% of max HP",Us("#e0b08c","#7a3416","#5a4632","#ff9a4d","#33281c",{wide:1.3,size:1.1})),sora:li("Sora",5,1,"hit",9,"Comet Blade: enormous frost damage",Us("#f3cdb5","#bfe8ff","#1f4f99","#e8f6ff","#16284d",{cape:"#3f86d6",long:!0})),ashen:li("Ashen",5,0,"hit",10,"Sunfall: enormous fire damage in a wide ring",Us("#d59a74","#ff5a2e","#2b1a1a","#ffb347","#1c1212",{cape:"#a3231a",wide:1.15,size:1.05})),lumi:li("Lumi",5,4,"heal",14,"Aurora Hymn: restores 45% HP and +20% attack",Us("#f6d5c2","#f8f0ff","#e9dcff","#ffd166","#8a6fd6",{long:!0,skirt:!0,cape:"#b39bff"})),orin:li("Orin",5,3,"shield",16,"Glacier Oath: a shield worth 60% of max HP",Us("#b98160","#dfe8ef","#274b5e","#9fe0ff","#172e3a",{wide:1.25,size:1.12,cape:"#1d6b80"})),zia:li("Zia",5,2,"buff",16,"Overclock: +60% attack and resets ally skills",Us("#e8bb9a","#ff4fa0","#10131f","#6ef3d6","#1d2440",{pony:!0}))},qa=Object.keys(qt).filter(s=>qt[s].rare===5),Ep=Object.keys(qt).filter(s=>qt[s].rare===4),Tp=(s=Date.now())=>qa.includes(it.featured)?it.featured:qa[Math.floor(s/6048e5)%qa.length],Va={name:"Aiko",rare:5,elem:0,role:"hit",cd:3,skill:"Element Wave: hits everything around you with her current element"},Wa={hit:["Sharp Edge","+8% crit chance",{crit:.08}],heal:["Kind Heart","+10% max HP",{hp:.1}],shield:["Bulwark","8% less damage taken",{guard:.08}],buff:["Rally","+10% attack",{atk:.1}],freeze:["Deep Calm","+15% skill damage",{skill:.15}],turret:["Tinkerer","+15% skill damage",{skill:.15}]},Iy={hit:"starter",heal:"codex",shield:"cleaver",buff:"pike",freeze:"codex",turret:"oakbow"};function Ap(){for(let s of it.chars){if(!s||!/^[a-z0-9-]{2,24}$/.test(s.id||"")||qt[s.id])continue;let e=qt[s.body]?s.body:"sora",t=Number(s.rare)===5?5:4;qt[s.id]={name:String(s.name||s.id).slice(0,24),rare:t,elem:Math.max(0,Math.min(5,Number(s.elem)||0)),role:Wa[s.role]?s.role:"hit",cd:Math.max(3,Math.min(60,Number(s.cd)||12)),skill:String(s.skill||"A special technique").slice(0,90),power:Math.max(.2,Math.min(5,Number(s.power)||1)),look:qt[e].look,body:e,tint:/^#[0-9a-f]{6}$/i.test(s.tint||"")?s.tint:null},(t===5?qa:Ep).push(s.id)}}function Dy(s,e=Math.random){s.pity5=(s.pity5||0)+1,s.pity4=(s.pity4||0)+1;let t=s.pity5>=it.pity5||e()<it.rate5/100+Math.max(0,s.pity5-it.soft+1)*.07,n=i=>{let r=i.filter(a=>!it.off.includes(a));return r.length?r:i};if(t){s.pity5=0;let i=Tp(),r=i;if(!s.guar&&e()<.5){let a=n(qa.filter(o=>o!==i));r=a[Math.floor(e()*a.length)],s.guar=!0}else s.guar=!1;return{id:r,rare:5}}if(s.pity4>=it.pity4||e()<it.rate4/100){s.pity4=0;let i=n(Ep);return{id:i[Math.floor(e()*i.length)],rare:4}}return{id:null,rare:3}}function Rp(s){let{scene:e,hero:t,foes:n,foe:i,hurt:r,P:a,save:o,story:c,box:l,burst:h,say:u,gain:p,chest:m,keep:g,pause:x}=s,f=o.gacha||(o.gacha={});f.roster=f.roster||{},f.weapons=f.weapons||{starter:1,oakbow:1},f.wield=f.wield||{aiko:"starter"},f.team=f.team||[],yp(f),f.team=f.team.filter(N=>qt[N]),f.relic=f.relic||{atk:0,hp:0,guard:0},f.dust==null&&(f.dust=it.startDust+(o.quest||0)*it.chapterDust,f.quest=o.quest||0);let d=new Date().toDateString();f.day!==d&&(f.day&&(f.dust+=it.dailyDust),f.day=d);let y=N=>{f.roster[N]||(f.roster[N]=1,f.team.length<3&&f.team.push(N),u(qt[N].name+" joined your team!",3))},v=()=>{o.quest>=4&&y("rin"),o.quest>=5&&y("kael"),o.quest>=7&&o.vex&&y("vex")};y("mira"),v();let b=()=>100+((o.level||1)-1)*12,A=null,_={atk:0,cd:0},T=0,R=0,M=null,S=!1,P={};function B(){let N=f.team.map(xe=>qt[xe]),te=xe=>N.filter(ze=>ze.elem===xe).length,Ne=[];return te(0)>=2&&Ne.push({name:"Blaze Pact",text:"+20% attack",atk:.2}),te(1)>=2&&Ne.push({name:"Frost Pact",text:"15% less damage taken",guard:.15}),te(2)>=2&&Ne.push({name:"Storm Pact",text:"skills recharge 20% faster",cd:.2}),te(3)>=2&&Ne.push({name:"Tide Pact",text:"+10% max HP, +8% attack",hp:.1,atk:.08}),te(5)>=2&&Ne.push({name:"Stone Pact",text:"12% less damage taken",guard:.12}),N.length===3&&new Set(N.map(xe=>xe.elem)).size===3&&Ne.push({name:"Trinity",text:"+12% attack, burst charges faster",atk:.12,charge:.5}),N.some(xe=>xe.role==="heal")&&N.some(xe=>xe.role==="shield")&&Ne.push({name:"Guardians",text:"+15% max HP",hp:.15}),Ne}let W=N=>B().reduce((te,Ne)=>te+(Ne[N]||0),0),H="aiko",se=0,Z=0,fe=0,X=()=>H==="aiko"?Va:qt[H],he=(N=H)=>f.wield[N]||(N==="aiko"?"starter":Iy[qt[N].role]),ue=(N=H)=>{let te=Sp(f,N);if(N!=="aiko")for(let Ne in Wa[qt[N].role][2])te[Ne]+=Wa[qt[N].role][2][Ne];return te},Fe=ue();function Xe(){Fe=ue();let N=he(),te=f.weapons[N]||1,Ne=Math.round(b()*(1+W("hp")+f.relic.hp*.05+Fe.hp)),xe=a.hp>=a.max,ze=a.hp/a.max;a.max=Ne,a.hp=xe?Ne:Math.min(Ne,Ne*ze),a.mul=(1+W("atk")+f.relic.atk*.05+_.atk+R+Fe.atk)*(1+cs[N].atk+(te-1)*.03),a.guard=Math.min(.7,W("guard")+f.relic.guard*.03+Fe.guard),a.crit=Math.min(1,Fe.crit),a.critd=Fe.critd}let et={},F={},J={},re={},de=(N,te)=>{let Ne=he(N);if(re[N]&&re[N].w===Ne)return;re[N]&&te.g.remove(re[N].m);let xe=_c(Ne);xe.position.set(.42,.95,.05),xe.rotation.x=-.5,te.g.add(xe),re[N]={w:Ne,m:xe}},ke=N=>et[N]||(et[N]=(()=>{let te=qt[N],Ne=Ga(te.look);return Ne.g.position.copy(t.position),e.add(Ne.g),Ha(Ne,te.body||N,s.load3d,te.tint),Ne})()),Ye=N=>n.filter(te=>Math.hypot(te.g.position.x-t.position.x,te.g.position.z-t.position.z)<N),We=(N,te)=>{for(let Ne=0;Ne<18;Ne++){let xe=Ne/18*6.28;h(t.position.x+Math.sin(xe)*te,.5,t.position.z+Math.cos(xe)*te,N,1)}},Ae=N=>{a.hp=Math.min(a.max,a.hp+a.max*N),We("#7dffa8",1.4)},z=()=>["aiko",...f.team];function ae(N){let te=z()[N];if(!te||te===H||se>0||x()||S)return;let Ne=te==="aiko"?Va:qt[te];H=te,se=1,fe=.35,Xe(),We(Ns[Ne.elem].c,1.2),h(t.position.x,1,t.position.z,Ns[Ne.elem].c,16),u(Ne.name,1.2)}let D=N=>{let te=N==="aiko"?Va:qt[N];return a.atk*(1+((f.roster[N]||1)-1)*.12)*(te.power||1)};function Ke(){if(H==="aiko")return!1;if((F[H]||0)>0||x()||S)return!0;let N=qt[H],te=1+(Ni(f,H,"skill")-1)*.09,Ne=D(H)*te*(1+Fe.skill),xe=Ns[N.elem].c;if(F[H]=N.cd*(1-Math.min(.6,W("cd")+_.cd+Fe.cdr)),fe=.9,P[H]=Math.min(100,(P[H]||0)+25*(1+W("charge"))),u(N.name+" \xB7 "+N.skill.split(":")[0],1.4),N.role==="hit"){let ze=N.rare===5?8:6;We(xe,ze*.8),We(xe,ze*.4);for(let Ze of Ye(ze))r(Ze,Ne*(N.rare===5?4:2.6),N.elem)}if(N.role==="heal"&&(Ae(Math.min(.8,(N.rare===5?.45:.28)*te)),N.rare===5&&(R=.2,T=8)),N.role==="shield"){a.shield=a.max*Math.min(.9,({orin:.6,kael:.35}[H]||.3)*te),We(xe,1.6);for(let ze of Ye(4))r(ze,Ne*1.4,N.elem)}if(N.role==="buff"&&(R=(N.rare===5?.6:.4)*te,T=8,We(xe,2),H==="zia"&&f.team.forEach(ze=>{ze!==H&&(F[ze]=0)})),N.role==="freeze"){We(xe,6);for(let ze of Ye(10))r(ze,Ne*1.5,N.elem),ze.slow=6*te}return N.role==="turret"&&(M||(M={m:new Ie(new es(.45),new Zt({color:xe,emissive:xe,emissiveIntensity:1.6}))},e.add(M.m)),M.m.visible=!0,M.m.position.set(t.position.x,1.6,t.position.z),M.t=8,M.cd=0,M.dmg=Ne*.9),Xe(),!0}function Re(){if((P[H]||0)<100||x()||S)return;P[H]=0,fe=1.6;let N=X(),te=H==="aiko"?a.el:N.elem,Ne=1+(Ni(f,H,"burst")-1)*.09,xe=D(H)*Ne*(1+Fe.burst)*(N.rare===5?6:4.2);u(N.name+" \xB7 "+Yu[te],2.2),s.cinema&&s.cinema([Ns[te].c,"#ffffff",Ns[te].c],te,N.name,Yu[te]),s.note&&s.note("burst");for(let ze of Ye(14))r(ze,xe,te);if(N.role==="heal"&&Ae(.5),N.role==="shield"&&(a.shield=a.max*.5),N.role==="buff"&&(R=.5,T=10),N.role==="freeze")for(let ze of Ye(14))ze.slow=8;Xe()}function Ve(){Z=.3;let N=cs[he()],te=yc[N.kind];return{kind:te,mult:te.mult*(1+(Ni(f,H,"attack")-1)*.09),elem:H==="aiko"?null:te.elemental?X().elem:null,weapon:he()}}let pe=()=>{let N=Math.random()*6.28,te=14+Math.random()*40;return[Math.sin(N)*te,Math.cos(N)*te]},lt=[0,1,2,3,4].map(()=>{let N=m(...pe());N.g.scale.setScalar(.85);let te=new Ie(new es(.22),new Dt({color:"#8ff0ff"}));return te.position.y=1.5,N.g.add(te),N.gem=te,N.wait=0,N});function Ee(N){N.g.visible=!1,N.wait=90,s.note&&s.note("chests"),h(N.x,1,N.z,"#8ff0ff",20),p(30);let te=["atk","hp","guard"][Math.floor(Math.random()*3)],Ne={atk:"Blade Relic (+5% attack)",hp:"Heart Relic (+5% HP)",guard:"Ward Relic (+3% guard)"}[te],xe=60+10*Math.floor(Math.random()*7);c.choose("A loot chest! Take one.",["\u2726 "+xe+" Stardust",f.relic[te]<10?Ne:"\u2726 100 Stardust","Full heal + XP"],ze=>{ze===0?f.dust+=xe:ze===1?f.relic[te]<10?f.relic[te]++:f.dust+=100:(a.hp=a.max,p(120)),Xe(),g()})}function C(){if(A)return!0;let N=lt.find(te=>te.g.visible&&Math.hypot(te.x-t.position.x,te.z-t.position.z)<2.4);return!N||c.busy()?!1:(Ee(N),!0)}let w=new Ie(new $n(17,17,1.6,64,1,!0),new Dt({color:"#ff5dd1",transparent:!0,opacity:.25,side:tn,depthWrite:!1}));w.visible=!1,w.position.set(0,.8,30),e.add(w);let G=e.background.clone(),Q=e.fog.color.clone(),ce={raid:{name:"Tower Raid",need:3,color:"#1c1233",text:"Clear floors, pick a blessing after each, boss every 5th. Stardust per floor."},arena:{name:"Arena Battle",need:2,color:"#3a1538",text:"Endless waves against the clock. New best rounds pay extra."},rush:{name:"Abyss Boss Rush",need:8,color:"#2a0710",text:"Endgame: Titan, Queen, then both. A big Stardust reward once a week."},...Object.fromEntries(Object.entries(ks).map(([N,te])=>["set_"+N,{name:"Domain: "+te.name,need:2,set:N,color:"#102033",text:"Two waves, then claim artifacts with resin. 2pc "+te.two[0]+", 4pc "+te.four[0]+"."}])),books:{name:"Domain: Library of Deeds",need:2,color:"#16261a",text:"Claim level-up books with resin."},sigils:{name:"Domain: Hall of Talents",need:2,color:"#2a1f10",text:"Claim talent sigils with resin."}},ee=N=>ce[N].set||N==="books"||N==="sigils";function Oe(N){A.claimed=!0,c.choose("Domain clear! Spend "+it.resinCost+" resin to claim? (You have "+wc(f)+")",["Claim reward","Leave"],te=>{if(te!==0||!_p(f,it.resinCost))return ut(te===0?"Not enough resin yet.":"You left the domain.");let Ne;if(ce[N].set){let xe=1+(Math.random()<.5?1:0),ze=Array.from({length:xe},()=>xp(ce[N].set));for(f.arts.push(...ze);f.arts.length>80;){let Ze=new Set(Object.values(f.equip).flatMap(Object.values)),tt=f.arts.findIndex(ot=>!Ze.has(ot.id));f.arts.splice(tt,1),f.essence+=20}f.essence+=60,Ne=ze.map(Ze=>"\u2605"+Ze.rare+" "+Xu[Ze.slot]).join(", ")+" \xB7 +60 essence"}else N==="books"?(f.books+=24,Ne="+24 books"):(f.sigils+=12,Ne="+12 sigils");ut(Ne)})}let we=()=>{for(let N of n)e.remove(N.g);n.length=0};function Ce(N){(o.quest||0)<ce[N].need||c.busy()||(s.realm&&s.realm().zone()!=="home"&&s.realm().home(),Le(),we(),s.reset&&s.reset(),A={id:N,wave:0,wait:2,time:0},_={atk:0,cd:0},w.visible=!0,a.hp=a.max,t.position.set(0,0,36),ht.style.display="",e.background.set(ce[N].color),e.fog.color.set(ce[N].color),c.banner("Endgame",ce[N].name))}function ut(N){A&&(A=null,we(),_={atk:0,cd:0},w.visible=!1,ht.style.display="none",e.background.copy(G),e.fog.color.copy(Q),t.position.set(0,0,0),a.hp=a.max,Xe(),g(),N&&u(N,4))}let be=N=>{f.dust+=N,u("+"+N+" Stardust",2),g()},Be=(N,te)=>{let Ne=Math.random()*6.28;return i(N,Math.sin(Ne)*13,30+Math.cos(Ne)*13,te)};function q(N){let te=A,Ne=t.position.x,xe=t.position.z-30,ze=Math.hypot(Ne,xe);if(ze>16.5&&(t.position.x=Ne*16.5/ze,t.position.z=30+xe*16.5/ze),te.id==="arena"&&n.length&&(te.time-=N,te.time<=0))return ut("Time up at round "+te.wave+".");if(n.length||c.busy()||(te.wait-=N,te.wait>0))return;if(te.wait=1.5,te.wave){if(ee(te.id)&&te.wave>=2){te.claimed||Oe(te.id);return}if(te.id==="raid"&&(be(40+te.wave*10),f.floor=Math.max(f.floor||0,te.wave),!te.blessed))return te.blessed=!0,c.choose("Floor "+te.wave+" clear. Choose a blessing.",["+15% attack","Heal 50%","Faster skills"],tt=>{tt===0?_.atk+=.15:tt===1?Ae(.5):_.cd=Math.min(.4,_.cd+.1),Xe()});if(te.id==="arena"&&(te.wave>(f.arena||0)?(f.arena=te.wave,be(80)):be(20)),te.id==="rush"&&te.wave>=3){let tt=Math.floor(Date.now()/6048e5);return f.week!==tt?(f.week=tt,be(it.rushReward),ut("Abyss cleared! Weekly reward claimed.")):ut("Abyss cleared! Weekly reward already claimed.")}}te.wave++,te.blessed=!1;let Ze=1+te.wave*.16;if(te.id==="rush")te.wave!==2&&Be("boss",1.2),te.wave>=2&&Be("queen",1.1);else if(te.id==="raid"&&te.wave%5===0){Be(te.wave%10===0?"queen":"boss",Ze*.7);for(let tt=0;tt<3;tt++)Be("wisp",Ze)}else for(let tt=0;tt<Math.min(9,2+te.wave);tt++)Be(["slime","wisp","brute","rival"][Math.floor(Math.random()*Math.min(4,1+te.wave/(te.id==="arena"?1:2)))],Ze);te.time=45,c.banner(ce[te.id].name,(te.id==="raid"?"Floor ":"Round ")+te.wave)}function V(N){P[H]=Math.min(100,(P[H]||0)+9*(1+W("charge"))),f.books+=N.kind==="boss"||N.kind==="queen"?6:Math.random()<.25?1:0,f.essence+=2,f.dust+=N.kind==="boss"||N.kind==="queen"?120:3}let De=$e("div","w3-team"),yt=hn("w3-menu","\u2630 Party & Wishes",()=>S?Le():bt("team")),ht=hn("w3-leave","Leave arena",()=>ut("You left.")),Pt=$e("div","w3-panel"),O=[0,1,2,3].map(N=>hn("w3-ally","",()=>ae(N))),Pe=hn("w3-ally w3-skill","Skill",()=>{Ke()||s.press("skill")}),$=hn("w3-ally w3-ult","Burst",Re);De.append(...O,Pe,$),Pt.style.display=ht.style.display="none",l.append(De,yt,ht,Pt);let oe="team",ve="aiko",Le=()=>{S=!1,Pt.style.display="none",g()},dt=(N,te)=>{let Ne=qt[N],xe=$e("div","w3-unit r"+Ne.rare);return xe.style.setProperty("--el",Ns[Ne.elem].c),xe.append($e("strong","",Ns[Ne.elem].i+" "+Ne.name),$e("small","","\u2605".repeat(Ne.rare)+" \xB7 "+Ne.role+(f.roster[N]>1?" \xB7 rank "+f.roster[N]:"")),$e("span","",Ne.skill)),te&&xe.append(te),xe};function bt(N,te){if(c.busy()||c.cine())return;oe=N,S=!0,Pt.style.display="";let Ne=$e("div","w3-tabs");Ne.append(...[["team","Team"],["grow","Characters"],["wish","Wish"],["arms","Weapons"],["map","Map"],["end","Endgame"],["bag","Bag"]].map(([ze,Ze])=>hn(ze===oe?"on":"",Ze,()=>bt(ze))),$e("b","","\u2726 "+f.dust),hn("x","\u2715",Le));let xe=$e("div","w3-body");if(oe==="team"){let ze=B();xe.append($e("p","","Pick up to 3 allies, then switch with keys 1 to 4. "+(ze.length?"Active: "+ze.map(tt=>tt.name+" ("+tt.text+")").join(", "):"Match elements or pair a healer with a shield for bonuses.")));let Ze=$e("div","w3-roster");for(let tt of Object.keys(f.roster)){let ot=f.team.includes(tt);Ze.append(dt(tt,hn(ot?"on":"",ot?"In team":"Add",()=>{ot?f.team=f.team.filter(rt=>rt!==tt):(f.team.length>=3&&f.team.shift(),f.team.push(tt)),Xe(),bt("team")})))}xe.append(Ze)}if(oe==="grow"){let ze=["aiko",...Object.keys(f.roster).filter(k=>qt[k])];ze.includes(ve)||(ve="aiko");let Ze=ve==="aiko"?Va:qt[ve],tt=ue(ve),ot=k=>"+"+Math.round(k*100)+"%",rt=()=>{Xe(),g(),bt("grow")},mt=$e("div","w3-row w3-chips");mt.append(...ze.map(k=>hn(k===ve?"on":"",k==="aiko"?"Aiko":qt[k].name,()=>{ve=k,bt("grow")}))),xe.append(mt,$e("h4","",Ze.name+" "+"\u2605".repeat(Ze.rare)+" \xB7 Level "+ir(f,ve)+" / "+it.maxLevel),$e("p","fine","Books "+f.books+" \xB7 Sigils "+f.sigils+" \xB7 Essence "+f.essence+" \xB7 Resin "+wc(f)+"/"+it.resinMax));let Ot=$e("div","w3-row"),E=hn("pull","Level up \xB7 "+Ec(f,ve)+" books",()=>{ju(f,ve),rt()});E.disabled=f.books<Ec(f,ve),Ot.append(E,hn("","Level \xD710",()=>{for(let k=0;k<10&&ju(f,ve);k++);rt()})),xe.append(Ot);let U=$e("div","w3-roster");for(let[k,_e]of[["attack","Normal attack"],["skill",Ze.skill.split(":")[0]],["burst",ve==="aiko"?"Burst":Yu[Ze.elem]]]){let ye=$e("div","w3-unit"),je=hn("",Ni(f,ve,k)>=10?"Max":"Train \xB7 "+Tc(f,ve,k)+" sigils",()=>{Mp(f,ve,k),rt()});je.disabled=Ni(f,ve,k)>=10||f.sigils<Tc(f,ve,k),ye.append($e("strong","",_e),$e("small","","Talent "+Ni(f,ve,k)+"/10"),$e("span","","+9% per level"),je),U.append(ye)}xe.append(U),ve!=="aiko"&&xe.append($e("p","","Passive \xB7 "+Wa[Ze.role][0]+": "+Wa[Ze.role][1])),xe.append($e("p","","Attack "+ot(tt.atk)+" \xB7 HP "+ot(tt.hp)+" \xB7 Crit "+Math.round(tt.crit*100)+"% / "+ot(tt.critd)+" \xB7 Skill "+ot(tt.skill)+" \xB7 Burst "+ot(tt.burst)+(tt.sets.length?" \xB7 "+tt.sets.join(", "):"")));let K=f.equip[ve]||{};xe.append(hn("","Equip best artifacts",()=>{wp(f,ve),rt()}));let Y=$e("div","w3-roster");Xu.forEach((k,_e)=>{let ye=f.arts.find(He=>He.id===K[_e]),je=$e("div","w3-unit"+(ye?" r"+ye.rare:""));if(!ye)je.append($e("strong","",k),$e("span","","Empty. Domains drop artifacts."));else{let He=hn("","Upgrade \xB7 "+Sc(ye)+" essence",()=>{vp(f,ye),rt()});He.disabled=f.essence<Sc(ye)||ye.lv>=(ye.rare===5?20:16),je.append($e("strong","",ks[ye.set].name+" "+k),$e("small","","\u2605".repeat(ye.rare)+" +"+ye.lv),$e("span","",ls[ye.main][0]+" "+ot(Mc(ye))),$e("span","fine",Object.entries(ye.subs).map(([st,ct])=>ls[st][0]+" "+ot(ct)).join(", ")),He,hn("","Change \u25B8",()=>{let st=f.arts.filter(Ge=>Ge.slot===_e),ct=st[(st.indexOf(ye)+1)%st.length];for(let Ge in f.equip)f.equip[Ge][_e]===ct.id&&delete f.equip[Ge][_e];(f.equip[ve]=f.equip[ve]||{})[_e]=ct.id,rt()}))}Y.append(je)}),xe.append(Y)}if(oe==="wish"){let ze=Tp();xe.append($e("p","","Featured this week: "+qt[ze].name+" \u26055. Guaranteed \u26055 within "+Math.max(1,it.pity5-(f.pity5||0))+" wishes, \u26054 or better within "+Math.max(1,it.pity4-(f.pity4||0))+". "+(f.guar?"Your next \u26055 is the featured one.":"A \u26055 has a 50% chance to be featured.")),$e("p","fine","Stardust comes only from playing. Nothing here costs real money. Base odds: \u26055 "+it.rate5+"%, rising from wish "+it.soft+"; \u26054 "+it.rate4+"%."));let Ze=mt=>hn("pull","Wish \xD7"+mt+" \xB7 \u2726"+mt*it.cost,()=>{if(f.dust<mt*it.cost)return;f.dust-=mt*it.cost;let Ot=[];for(let E=0;E<mt;E++){let U=Dy(f);U.id?f.roster[U.id]?f.roster[U.id]<6?f.roster[U.id]++:f.dust+=U.rare===5?320:80:(f.roster[U.id]=1,f.team.length<3&&f.team.push(U.id),U.fresh=!0):f.dust+=20,Ot.push(U)}Xe(),g(),bt("wish",Ot)}),tt=$e("div","w3-row"),ot=Ze(1),rt=Ze(10);if(ot.disabled=f.dust<it.cost,rt.disabled=f.dust<it.cost*10,tt.append(ot,rt),xe.append(tt),te){let mt=$e("div","w3-roster w3-got");te.forEach((Ot,E)=>{let U=Ot.id?dt(Ot.id,Ot.fresh?$e("em","","NEW"):null):$e("div","w3-unit r3");Ot.id||U.append($e("strong","","Shard"),$e("small","","\u2605\u2605\u2605"),$e("span","","+20 Stardust")),U.style.animationDelay=E*.09+"s",mt.append(U)}),xe.append(mt)}}if(oe==="arms"){xe.append($e("p","","Weapon wish \u2726"+it.cost+". A \u26055 weapon is guaranteed within 50 ("+(50-(f.wpity||0))+" left). Base odds: \u26055 1%, \u26054 10%."));let ze=hn("pull","Weapon wish \xB7 \u2726"+it.cost,()=>{if(f.dust<it.cost)return;f.dust-=it.cost,f.wpity=(f.wpity||0)+1;let ot=Math.random(),rt=f.wpity>=50||ot<.01?5:ot<.11?4:3;rt===5&&(f.wpity=0);let mt=Object.keys(cs).filter(E=>cs[E].rare===rt&&E!=="starter"),Ot=mt[Math.floor(Math.random()*mt.length)];f.weapons[Ot]=Math.min(5,(f.weapons[Ot]||0)+1),u(cs[Ot].name+" "+"\u2605".repeat(rt),2),g(),bt("arms")});ze.disabled=f.dust<it.cost,xe.append(ze);let Ze=$e("div","w3-roster"),tt=["aiko",...Object.keys(f.roster)];for(let ot of Object.keys(f.weapons)){let rt=cs[ot],mt=$e("div","w3-unit r"+rt.rare),Ot=tt.find(E=>f.wield[E]===ot);mt.append($e("strong","",rt.name),$e("small","","\u2605".repeat(rt.rare)+" \xB7 "+rt.kind+" \xB7 rank "+f.weapons[ot]),$e("span","",rt.text+" +"+Math.round(rt.atk*100)+"% attack"),hn(f.wield.aiko===ot?"on":"",f.wield.aiko===ot?"Aiko has it":"Give to Aiko",()=>{for(let E in f.wield)f.wield[E]===ot&&delete f.wield[E];f.wield.aiko=ot,Xe(),g(),bt("arms")}),hn("",Ot&&Ot!=="aiko"?"With "+qt[Ot].name+" \u25B8":"Give to ally \u25B8",()=>{if(f.wield.aiko===ot)return;let E=tt.slice(1),U=E.indexOf(Ot);Ot&&delete f.wield[Ot];let K=E[U+1];K&&(f.wield[K]=ot),g(),bt("arms")})),Ze.append(mt)}xe.append(Ze)}if(oe==="map"&&s.realm){let ze=s.realm(),Ze=ze.status();xe.append($e("p","","Daily reset in "+Ze.reset+". World bosses and commissions return then; the Abyss reward returns weekly."));let tt=$e("div","w3-roster");for(let[ot,rt]of Object.entries(s.zones)){let mt=$e("div","w3-unit");mt.append($e("strong","","\u{1F4CD} "+rt.name),$e("span","",rt.text),$e("small","",rt.boss?Ze.beat[ot]?"Boss defeated today":"Boss is waiting":"Safe haven"),hn(ze.zone()===ot?"on":"",ze.zone()===ot?"You are here":"Teleport",()=>{A||(Le(),ze.travel(ot))})),tt.append(mt)}xe.append(tt),xe.append($e("p","","Daily commissions (+100 \u2726 each, +200 for all three)"),...Ze.tasks.map(([ot,rt,mt,Ot])=>$e("p","fine",(Ot?"\u2705 ":"\u25AB\uFE0F ")+ot+" \xB7 "+rt+"/"+mt)))}if(oe==="end")for(let[ze,Ze]of Object.entries(ce)){let tt=(o.quest||0)>=Ze.need,ot=$e("div","w3-unit"),rt=hn("",tt?"Enter":"Unlocks at chapter "+(Ze.need+1),()=>Ce(ze));rt.disabled=!tt,ot.append($e("strong","",Ze.name),$e("span","",Ze.text),$e("small","",ze==="raid"?"Best floor "+(f.floor||0):ze==="arena"?"Best round "+(f.arena||0):""),rt),xe.append(ot)}oe==="bag"&&xe.append($e("p","","Stardust: "+f.dust),$e("p","","Blade relics "+f.relic.atk+"/10 \xB7 +"+f.relic.atk*5+"% attack"),$e("p","","Heart relics "+f.relic.hp+"/10 \xB7 +"+f.relic.hp*5+"% max HP"),$e("p","","Ward relics "+f.relic.guard+"/10 \xB7 "+f.relic.guard*3+"% less damage"),$e("p","fine","Earn Stardust from chapters (320), loot chests, enemies, bosses, endgame modes and a daily visit (160).")),Pt.replaceChildren(Ne,xe)}let Xt=N=>{/^Digit[1-4]$/.test(N)?ae(Number(N[5])-1):N==="KeyK"?Ke():N==="KeyR"?Re():N==="KeyP"?yt.click():N==="Escape"&&S&&Le()},Rt=5,on=0,Qt=t.position.x,Oi=t.position.z;function Mi(N,te,Ne){if((o.quest||0)>(f.quest||0)&&(be(it.chapterDust*(o.quest-f.quest)),f.quest=o.quest,v()),on-=N,on<=0){on=.2,v(),Xe(),O.forEach((ze,Ze)=>{let tt=z()[Ze];if(ze.style.display=tt?"":"none",!tt)return;let ot=tt==="aiko"?Va:qt[tt];ze.textContent=Ze+1+" "+(tt==="aiko"?"\u{1F338}":Ns[ot.elem].i)+" "+ot.name+((P[tt]||0)>=100?" \u2726":""),ze.classList.toggle("on",tt===H)});let xe=Math.ceil(F[H]||0);Pe.textContent="K Skill"+(H!=="aiko"&&xe>0?" "+xe+"s":""),Pe.disabled=H!=="aiko"&&xe>0,$.textContent="R Burst "+Math.floor(P[H]||0)+"%",$.disabled=(P[H]||0)<100}if(!Ne&&!S){se-=N,Z-=N,fe-=N;for(let xe in F)F[xe]>0&&(F[xe]-=N);if(T>0&&(T-=N,T<=0&&(R=0,Xe())),M&&M.t>0){if(M.t-=N,M.cd-=N,M.m.rotation.y+=N*3,M.cd<=0){M.cd=.9;let xe=n.find(ze=>ze.g.position.distanceTo(M.m.position)<11);xe&&r(xe,M.dmg,0)}M.t<=0&&(M.m.visible=!1)}for(let xe of lt)if(!xe.g.visible&&(xe.wait-=N,xe.wait<=0)){let[ze,Ze]=pe();xe.x=ze,xe.z=Ze,xe.g.position.set(ze,0,Ze),xe.g.visible=!0}A&&q(N),Rt-=N,Rt<=0&&(Rt=5,g())}for(let xe of lt)xe.gem.rotation.y=te*2,xe.gem.position.y=1.5+Math.sin(te*3+xe.x)*.15;H!=="aiko"&&!f.team.includes(H)&&(H="aiko",Xe())}function Yn(N,te){let Ne=Math.hypot(t.position.x-Qt,t.position.z-Oi);Qt=t.position.x,Oi=t.position.z;let xe=c.cine(),ze=xe?"aiko":H;s.showAiko&&s.showAiko(ze==="aiko");for(let mt in et)et[mt].g.visible=mt===ze;if(ze==="aiko")return;let Ze=ke(ze);de(ze,Ze),Ze.g.visible=!0,Ze.g.position.copy(t.position),Ze.g.rotation.y=t.rotation.y;let tt=Ne>N*.8,ot=tt?Math.sin(te*10)*.6:0,rt=fe>0?Math.sin(Math.min(1,fe)*Math.PI):0;if(Ze.g.position.y+=rt*.35,Ze.legs.forEach((mt,Ot)=>{mt.rotation.x=Ot?ot:-ot}),Ze.m){if(Ze.m.step(N,tt?"Walk":fe>0?"Wave_Hello":"Idle"),Z>0){let mt=1-Z/.3,Ot=Ze.g.getObjectByName("upperarm_r");Ot&&(Ot.rotation.x-=Math.sin(mt*Math.PI)*1.5),Ze.g.rotation.y+=Math.sin(mt*Math.PI)*.5}fe>.6&&vc(Ze.g,Math.min(1,(fe-.6)*2),!1,!1)}else Ze.arms.forEach(mt=>{mt.sh.rotation.set(Z>0||fe>0?-2:mt.s<0?ot:-ot,0,mt.s*.12),mt.el.rotation.set(-.2,0,0)})}return Xe(),{data:f,tick:Mi,pose:Yn,skill:Ke,attack:Ve,weapon:()=>he(),field:()=>H,stats:ue,claim:Oe,kill:V,interact:C,onKey:Xt,exit:ut,refresh:Xe,enter:Ce,open:()=>S,active:()=>!!A,title:()=>ce[A.id].name+" \xB7 "+(A.id==="raid"?"Floor ":"Round ")+A.wave+(A.id==="arena"?" \xB7 "+Math.max(0,Math.ceil(A.time))+"s":"")}}var Ku={kael:[["I mapped a new trail this morning. Come see it sometime.","You look like you have been fighting. Sit, rest."],"So, ranger, do you track everyone this closely?","Only the ones I would hate to lose.","Come here. I have been patient all day.","That was worth every ruin I slept in."],rin:[["I patched three scouts before breakfast. Your turn?","The bakery saved you a bun. I saved it from me."],"You always patch me up so gently.","Keep getting hurt and I will run out of excuses to hold your hand.","Stop talking, hero.","Right. I have forgotten what I was doing."],vex:[["Do not stare. I am guarding, not sulking.","Your left side was open yesterday. Fix it."],"Admit it. You like having me around.","Tolerate. ...Fine. Very much tolerate.","If you tell anyone about this, we duel.","...You may tell one person."],taro:[["I lit every lantern on the east road.","Long day. The tea is still warm."],"Do you keep a lantern lit just for me?","Two, actually. In case one goes out.","May I?","I will be smiling at lanterns all night."],nila:[["New rhythm! Clap on three.","My drum says you need a break."],"Play me something slow.","Careful. Slow songs make me honest.","This one has no drum in it.","My heart is keeping terrible time."],bram:[["Fixed your gate. It was not yours. It is now.","Eat something. You are all elbows."],"Those arms could hold up a whole wall.","They would rather hold something that laughs back.","Gently, then.","Huh. I forgot to be tough."],sora:[["The sea froze for a moment when you walked by.","I sharpen the blade so I do not have to use it."],"Is it cold up there on your comet?","Not lately.","Hold still. Some things should not be rushed.","Even the frost is blushing."],ashen:[["I burned dinner. Gloriously.","Spar with me. Loser cooks."],"You run hot, do you know that?","Come closer and check.","No more teasing.","Now that is a fire I will not put out."],lumi:[["I wrote four lines about the dawn. Three are good.","The lights in the sky asked about you."],"Sing something about me.","I already have. I was too shy to perform it.","This is the last verse.","I shall need a longer song."],orin:[["The harbour is calm. So am I, mostly.","Stand behind me if the wind picks up."],"Do you ever let your guard down?","I am doing it right now.","Only if you are certain.","I have kept many oaths. This one is new."],zia:[["I overclocked the kettle. Do not ask.","Beep. That means hello."],"What would you do if I short-circuited your heart?","Already happened. Running on backup.","Running a very important test.","Test passed. Repeat for accuracy?"]},Cp=[[-7,3],[-11,-2],[13,1],[15,-12],[-6,-13],[6,13],[-14,9],[16,9],[-3,16],[10,-17],[-17,-8]],Pp=s=>s[Math.floor(Math.random()*s.length)];function Ip(s){let{scene:e,hero:t,save:n,story:i,say:r,keep:a,saga:o,party:c}=s,l=n.lovers||(n.lovers={});l.kael==null&&n.quest>=9&&(l.kael=60);let h={},u={},p=b=>!!c.data.roster[b],m=(b,A)=>{l[b]=Math.max(0,Math.min(100,(l[b]||0)+A)),a(),r("\u2665 "+qt[b].name+" "+l[b]+"/100"+(A>0?" (+"+A+")":""),2.2)},g=b=>{let A=o.npc[b];return A&&A.g.visible?A:null},x=b=>g(b)||(h[b]&&h[b].g.visible?h[b]:null);function f(b,A){Object.keys(Ku).forEach((_,T)=>{if(!p(_)||g(_)){h[_]&&(h[_].g.visible=!1);return}let R=h[_];if(R||(R=h[_]=Ga(qt[_].look||Ls[_]),R.g.position.set(Cp[T][0],0,Cp[T][1]),e.add(R.g),Ha(R,_,s.load3d)),R.g.visible=!c.active(),!R.g.visible||R.pose!=="idle"){R.m&&R.m.step(b,"Idle");return}let M=R.g.position.distanceTo(t.position);if(M<7){let S=Math.atan2(t.position.x-R.g.position.x,t.position.z-R.g.position.z);R.g.rotation.y+=Math.atan2(Math.sin(S-R.g.rotation.y),Math.cos(S-R.g.rotation.y))*Math.min(1,b*4)}R.m&&R.m.step(b,M<3.5&&Math.sin(A*.7+T)>.6?"Wave_Hello":"Idle")})}function d(b,A,_,T){o.romance(_,A,T,()=>{m(b,_==="kiss"?6:4)})}function y(b,A){let[_,T,R,M,S]=Ku[b],P=qt[b].name,B=l[b]||0,W="\u2665".repeat(Math.round(B/20))+"\u2661".repeat(5-Math.round(B/20)),H=[["Talk",()=>{i.play([[P,Pp(_)],["Aiko",Pp(["I like hearing that.","Tell me more later.","You always make me smile."])]]),(!u[b]||Date.now()-u[b]>2e4)&&(u[b]=Date.now(),m(b,4))}],["Flirt",()=>i.choose("How do you flirt with "+P+"?",["Bold","Sweet","Playful"],se=>{let Z=[T,"I was hoping I would find you here.","Bet you cannot go a whole minute without smiling at me."][se];i.play([["Aiko",Z],[P,se===0?R:se===1?"Then I am glad I stayed.":"Unfair. You know I will lose."]]),(!u["f"+b]||Date.now()-u["f"+b]>2e4)&&(u["f"+b]=Date.now(),m(b,8))})],["Gift \u272650",()=>{if(c.data.dust<50)return r("You need 50 Stardust for a gift.",2);c.data.dust-=50,m(b,12),i.play([[P,"For me? I will keep it close."]])}],[B>=20?"Hug":"Hug \u{1F512}20",()=>{if(B<20)return r("Grow closer first. Hugs open at 20 affection.",2.5);d(b,A,"hug",[[P,"There you are. Stay a moment."],["Aiko","As long as you like."]])}],[B>=50?"Kiss":"Kiss \u{1F512}50",()=>{if(B<50)return r("Not yet. A kiss opens at 50 affection.",2.5);d(b,A,"kiss",[[P,M],["Narrator","For a moment the whole island stood still."],[P,S]])}]];B>=90&&H.push(["Forehead kiss",()=>d(b,A,"kiss",[["Aiko","Close your eyes."],[P,"Now I am never opening them."]])]),i.choose(P+"  "+W+"  "+B+"/100",H.map(se=>se[0]),se=>H[se][1]())}function v(){if(i.busy()||c.active())return!1;for(let b in Ku){let A=p(b)&&x(b);if(!(!A||A.g.position.distanceTo(t.position)>2.6))return n.quest===3&&b==="rin"||n.quest===8&&b==="kael"||n.quest<3?!1:(y(b,A),!0)}return!1}return{tick:f,interact:v,love:l}}var Ly=(s=new Date)=>new Date(s-it.resetHour*36e5).toDateString();function ky(s=new Date){let e=new Date(s);e.setHours(it.resetHour,0,0,0),e<=s&&e.setDate(e.getDate()+1);let t=Math.ceil((e-s)/6e4);return Math.floor(t/60)+"h "+t%60+"m"}var Ui={home:{name:"Marketerr Village",x:0,z:0,text:"Friends, quests and the lighthouse."},sand:{name:"Sandhaven City",x:600,z:0,ground:"#e2bc74",sky:"#f3b46a",boss:["Dune Colossus","#b9772f",1400],text:"A walled desert city. World boss: Dune Colossus."},frost:{name:"Frostpeak Town",x:-600,z:0,ground:"#dfeaf4",sky:"#9fc4e8",boss:["Rime Wyrm","#59a9e0",1800],text:"Snow roofs and ice spires. World boss: Rime Wyrm."},neon:{name:"Neon Harbor",x:0,z:600,ground:"#2a2f4a",sky:"#171033",boss:["Signal Eater","#ff3d9a",2200],text:"A night city of glowing towers. World boss: Signal Eater."},ember:{name:"Ember Caldera",x:0,z:-600,ground:"#3a2320",sky:"#57170f",boss:["Cinder Tyrant","#ff5a1f",2800],text:"Lava fields. The hardest world boss: Cinder Tyrant."}},Ac=[["kills","Defeat 12 enemies",12],["chests","Open 2 loot chests",2],["boss","Beat a world boss",1],["burst","Use a burst 2 times",2],["love","Spend time with a companion",1]];function Dp(s){let{scene:e,hero:t,foes:n,foe:i,P:r,save:a,story:o,say:c,keep:l,party:h,damage:u,burst:p,solids:m}=s,g=a.realm||(a.realm={});for(let[F,J]of Object.entries(it.bosses)){let re=Ui[F];if(!re||!re.boss||!J)continue;let[de,ke,Ye]=re.base||(re.base=re.boss.slice());re.boss=[String(J.name||de).slice(0,30),/^#[0-9a-f]{6}$/i.test(J.color||"")?J.color:ke,Math.max(100,Math.min(1e6,Number(J.hp)||Ye))],re.text=re.text.replace(de,re.boss[0])}let x=()=>{let F=Ly();if(g.day!==F){let J=new Date(Date.now()-it.resetHour*36e5).getDate();g.day=F,g.tasks=[0,1,2].map(re=>Ac[(J+re)%Ac.length][0]),g.count={},g.paid={},g.beat={},l()}};x();let f="home",d=null,y=0,v=null,b=0,A={},_=e.background.clone(),T=e.fog.color.clone(),R=(F,J)=>J?new Zt({color:F,emissive:F,emissiveIntensity:J}):Wn({color:F}),M=new An(1,1,1),S=new vn(.5,1,6),P=new kn(.5,20,14),B=new Yr(.5),W=(F,J,re,de,ke,Ye,We,Ae,z,ae=0)=>{let D=new Ie(J,re);return D.scale.set(de,ke,Ye),D.position.set(We,Ae,z),D.rotation.y=ae,D.castShadow=D.receiveShadow=!0,F.add(D),D};function H(F){if(A[F])return;let J=Ui[F],re=A[F]=new At;re.position.set(J.x,0,J.z),e.add(re);let de=F.length*977,ke=()=>(de=de*16807%2147483647)/2147483647,Ye=new Ie(new $i(52,64),R(J.ground));Ye.rotation.x=-Math.PI/2,Ye.position.y=.01,Ye.receiveShadow=!0,re.add(Ye);let We=(Ae,z,ae)=>m.push({x:J.x+Ae,z:J.z+z,r:ae,h:8});for(let Ae=0;Ae<26;Ae++){let z=Ae%2?1:-1,ae=z*(9+(Ae%4>1?9:0)+ke()*2),D=30-Math.floor(Ae/4)*8+ke()*2,Ke=4+ke()*2,Re=3+ke()*(F==="neon"?12:4),Ve={sand:["#d9a15b","#c98b4a","#eccb8e"],frost:["#7a5a44","#8d6a4f","#5f7894"],neon:["#1b2140","#232a52","#151a33"],ember:["#2a1a18","#40231d","#1d1210"]}[F][Ae%3];if(W(re,M,R(Ve),Ke,Re,Ke,ae,Re/2,D),F==="sand"&&W(re,P,R(Ae%3?"#2f9e8f":"#ffd166"),Ke*.7,Ke*.6,Ke*.7,ae,Re,D),F==="frost"&&W(re,S,R("#f4faff"),Ke*1.7,2.4,Ke*1.7,ae,Re+1.2,D,Math.PI/6),F==="neon")for(let pe=1;pe<Re;pe+=1.6)W(re,M,R(["#ff3d9a","#4ff0ff","#ffd166"][(Ae+(pe|0))%3],1.8),Ke+.08,.18,Ke+.08,ae,pe,D);F==="ember"&&W(re,S,R("#ff5a1f",1.4),1,2+ke()*2,1,ae,Re+1,D),We(ae,D,Ke*.62)}for(let Ae=0;Ae<40;Ae++){let z=ke()*6.28,ae=40+ke()*10,D=Math.sin(z)*ae,Ke=Math.cos(z)*ae,Re=1+ke()*2.5;F==="frost"||F==="ember"?W(re,S,R(F==="frost"?"#bfe6ff":"#1c1010"),Re,Re*3,Re,D,Re*1.5,Ke):F==="sand"?W(re,B,R("#b98a4c"),Re*1.6,Re,Re*1.6,D,Re*.3,Ke):W(re,M,R("#4ff0ff",1.2),.25,Re*2.5,.25,D,Re*1.25,Ke)}if(F==="ember")for(let Ae=0;Ae<12;Ae++){let z=W(re,P,R("#ff6a1f",2),3+ke()*4,.1,2+ke()*3,(ke()-.5)*60,.03,-34+ke()*14);z.castShadow=!1}for(let Ae of[-1,1])W(re,M,R("#ffd166",.7),.5,5,.5,Ae*4,2.5,-14);W(re,M,R("#ffd166",.7),9,.5,.6,0,5,-14),W(re,B,R("#6ef3d6",2),1.2,2,1.2,7,2.2,33)}function se(F){if(o.busy()||h.active()||!Ui[F])return!1;fe(),f=F;let J=Ui[F];if(F!=="home"){H(F);for(let re of n)e.remove(re.g);n.length=0,s.reset&&s.reset()}return t.position.set(J.x,0,J.z+(F==="home"?0:34)),s.snap&&s.snap(),r.zone=F==="home"?null:{x:J.x,z:J.z,r:48},e.background.copy(F==="home"?_:new Te(J.sky)),e.fog.color.copy(F==="home"?T:new Te(J.sky)),o.banner("Waypoint",J.name),!0}let Z=()=>{fe(),f="home",r.zone=null,t.position.set(0,0,0),s.snap&&s.snap(),e.background.copy(_),e.fog.color.copy(T),r.hp=r.max};function fe(){if(d){let F=n.indexOf(d);F>=0&&n.splice(F,1),e.remove(d.g),d=null}for(let F of n.slice())F.zone&&(e.remove(F.g),n.splice(n.indexOf(F),1));v&&(v.visible=!1),b=0}function X(F,J,re){F.clear();let de=R(re),ke=R("#fff6a8",2),Ye=R("#2a2030"),We=(Ae,z,ae,D,Ke,Re,Ve,pe)=>W(F,Ae,z,ae,D,Ke,Re,Ve,pe);if(J==="sand"){We(B,de,3.6,4,2.8,0,3,0),We(B,de,1.8,1.8,1.8,0,5.6,.2);for(let Ae of[-1,1])We(B,de,1.7,3,1.7,Ae*2.6,2.4,.3),We(B,Ye,1.3,1.4,1.8,Ae*.9,.7,0)}else if(J==="frost"){for(let Ae=0;Ae<7;Ae++){let z=2.6-Ae*.28;We(P,de,z,z,z,Math.sin(Ae*.8)*1.4,3.6-Ae*.42,-Ae*1.1),We(S,R("#dff6ff",.5),z*.25,z*.8,z*.25,Math.sin(Ae*.8)*1.4,3.6-Ae*.42+z*.6,-Ae*1.1)}for(let Ae of[-1,1])We(S,de,3.4,.2,1.8,Ae*2.6,3.6,-.8)}else if(J==="neon"){We(B,R("#1b1030"),3,3,3,0,3.6,0);for(let Ae=0;Ae<10;Ae++){let z=Ae/10*6.28;We(M,R(Ae%2?"#ff3d9a":"#4ff0ff",2),.35,1.6,.35,Math.sin(z)*2.6,3.6+Math.cos(z)*2.6,0)}}else{We(M,de,2.6,3,1.8,0,3,0),We(P,de,1.8,1.7,1.7,0,5.3,.2);for(let Ae of[-1,1])We(S,Ye,.6,2,.6,Ae*.9,6.4,0),We(M,de,.9,3,.9,Ae*2,2.8,0),We(M,Ye,1,1.6,1.1,Ae*.8,.8,0),We(S,R("#ff8a1f",1.6),1.2,2.6,1.2,Ae*1.6,4.9,-.6)}for(let Ae of[-1,1])We(P,ke,.34,.34,.2,Ae*.42,J==="sand"?5.8:J==="neon"?3.8:J==="frost"?3.9:5.5,J==="neon"?1.45:J==="frost"?1.2:1.1)}function he(){let F=Ui[f],[J,re,de]=F.boss;d=i("boss",F.x,F.z-26,de*it.bossHp/420),d.zone=f,d.r=2.6,d.v=1.6,X(d.g,f,re),y=3.5,o.banner("World Boss",J)}function ue(F,J=1){x(),g.count[F]=(g.count[F]||0)+J;for(let re of g.tasks){let de=Ac.find(ke=>ke[0]===re);!g.paid[re]&&(g.count[re]||0)>=de[2]&&(g.paid[re]=1,h.data.dust+=100,c("Commission done: "+de[1]+" \xB7 +100 Stardust",3),g.tasks.every(ke=>g.paid[ke])&&(h.data.dust+=200,c("All commissions done! +200 Stardust",3)),l())}}function Fe(F){ue("kills"),F===d&&(d=null,g.beat[F.zone]=1,h.data.dust+=it.bossDust,h.data.books+=12,h.data.sigils+=6,h.data.essence+=80,ue("boss"),v&&(v.visible=!1),b=0,o.banner("World Boss defeated","+"+it.bossDust+" Stardust and materials"),l())}function Xe(F){if(x(),f==="home")return;let J=Ui[f];if(!d&&!g.beat[f]&&!o.busy()&&t.position.z-J.z<2&&he(),!!d&&(d.g.position.y=f==="neon"?Math.sin(performance.now()/500)*.6:d.g.position.y,y-=F,y<=0&&!b&&(v||(v=new Ie(new $i(4.2,48),new Dt({color:"#ff2d3d",transparent:!0,opacity:.4,depthWrite:!1})),v.rotation.x=-Math.PI/2,e.add(v)),v.position.set(t.position.x,.08,t.position.z),v.visible=!0,b=1.3,y=d.hp<400?2.6:4.2),b&&(b-=F,v.material.opacity=.25+.35*Math.abs(Math.sin(b*9)),b<=0))){b=0,v.visible=!1;for(let re=0;re<24;re++){let de=re/24*6.28;p(v.position.x+Math.sin(de)*3.6,.5,v.position.z+Math.cos(de)*3.6,J.boss[1],1)}Math.hypot(t.position.x-v.position.x,t.position.z-v.position.z)<4.2&&t.position.y<1&&u(d?d.dmg*1.4:20)}}return{tick:Xe,kill:Fe,note:ue,travel:se,home:Z,status:()=>(x(),{tasks:g.tasks.map(F=>{let J=Ac.find(re=>re[0]===F);return[J[1],Math.min(J[2],g.count[F]||0),J[2],!!g.paid[F]]}),beat:g.beat,reset:ky()}),zone:()=>f,title:()=>Ui[f].name+(d?" \xB7 "+Ui[f].boss[0]+" "+Math.max(0,Math.round(d.hp)):"")}}var Xa=new I;function hi(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Xa.copy(e),Xa[n]=0,Xa.normalize();let l=.5*a/(a+o),h=1-Xa.angleTo(s)/c;return Math.sign(Xa[t])===1?h*l:o/(a+o)+l+l*(1-h)}var sr=class extends An{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,g=new I,x=.5/i;for(let f=0,d=0;f<h.length;f+=3,d+=2)switch(o.fromArray(h,f),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[f+0]=l.x*Math.sign(o.x)+c.x*r,h[f+1]=l.y*Math.sign(o.y)+c.y*r,h[f+2]=l.z*Math.sign(o.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/m)){case 0:g.set(1,0,0),p[d+0]=hi(g,c,"z","y",r,n),p[d+1]=1-hi(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),p[d+0]=1-hi(g,c,"z","y",r,n),p[d+1]=1-hi(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),p[d+0]=1-hi(g,c,"x","z",r,e),p[d+1]=hi(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),p[d+0]=1-hi(g,c,"x","z",r,e),p[d+1]=1-hi(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),p[d+0]=1-hi(g,c,"x","y",r,e),p[d+1]=1-hi(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),p[d+0]=hi(g,c,"x","y",r,e),p[d+1]=1-hi(g,c,"y","x",r,t);break}}};var nn=(s,e)=>s+Math.random()*(e-s);function Lp(s,e,t,n){let i=[],r={},a=d=>r[d]||(r[d]=Wn({color:d})),o=(d,y=1.6)=>r[d+y]||(r[d+y]=new Zt({color:d,emissive:d,emissiveIntensity:y})),c=(d,y)=>new Dt({color:d,transparent:!0,opacity:y,depthWrite:!1,blending:Zn,side:tn}),l={box:new sr(1,1,1,2,.06),cyl:new $n(.5,.5,1,20),cone:new vn(.5,1,20),ball:new kn(.5,20,14),roof:new vn(.72,1,4),ico:new Es(.5,0)},h=(d,y,v,b,A,_,T,R,M=e)=>{let S=new Ie(l[d]||d,typeof y=="string"?a(y):y);return S.scale.set(v,b,A),S.position.set(_,T,R),S.castShadow=!n,S.receiveShadow=!0,M.add(S),S},u=(d,y,v=0)=>{let b=new At;return b.position.set(d,0,y),b.rotation.y=v,e.add(b),b},p=(d,y,v,b)=>t.push({x:d,z:y,r:v,h:b});function m(d,y,v,b,A){let _=u(d,y,v);h("box",b,4.2,2.6,3.4,0,1.3,0,_),h("roof",A,4.6,1.9,4,0,3.55,0,_).rotation.y=Math.PI/4,h("box","#6b4a34",.9,1.5,.12,0,.75,1.72,_);for(let T of[-1.3,1.3])h("box",o("#ffd27a",1.1),.7,.7,.1,T,1.5,1.72,_);h("box","#8d7864",.5,1.4,.5,1.2,3.6,-.6,_),p(d,y,2.4,4)}function g(d,y,v,b=1){let A=u(d,y);for(let _=0;_<4;_++)h("ico",o(v,1.3),nn(.3,.7)*b,nn(1.1,2.4)*b,nn(.3,.7)*b,nn(-.6,.6)*b,nn(.4,.9)*b,nn(-.6,.6)*b,A).rotation.set(nn(-.35,.35),nn(0,6),nn(-.35,.35));return p(d,y,.8*b),A}function x(d,y,v,b){let A=[];for(let _=0;_<d;_++){let T=new At,R=h("box",b,.8,.03,.22,-.4,0,0,T),M=h("box",b,.8,.03,.22,.4,0,0,T);R.castShadow=M.castShadow=!1,e.add(T),A.push({g:T,l:R,rr:M,a:nn(0,6),r:y+nn(-8,8),h:v+nn(-2,3),v:nn(.12,.2),p:nn(0,6)})}i.push((_,T)=>{for(let R of A){R.a+=_*R.v,R.g.position.set(Math.cos(R.a)*R.r,R.h+Math.sin(T+R.p),Math.sin(R.a)*R.r),R.g.rotation.y=-R.a;let M=Math.sin(T*7+R.p)*.55;R.l.rotation.z=-M,R.rr.rotation.z=M}})}function f(d,y=3.4){for(let[v,b,A]of d){h("cyl","#5b4636",.14,y,.14,v,y/2,b);let _=h(new Ii(1.1,1.8,8,1),new Zt({color:A,side:tn,roughness:.8}),1,1,1,v+.65,y-1,b),T=Float32Array.from(_.geometry.attributes.position.array);i.push((R,M)=>{let S=_.geometry.attributes.position;for(let P=0;P<S.count;P++){let B=(T[P*3]+.55)/1.1;S.setZ(P,Math.sin(M*3+B*4+v)*.16*B)}S.needsUpdate=!0})}}if(s==="quest"){m(17,-9,-1.1,"#f2e3c4","#c8553d"),m(-16,13,2.3,"#e9efe2","#3f6f8f"),m(14,18,-2.5,"#f6dcc8","#7a5ea8");let d=u(0,-26);for(let b of[-2.6,2.6])h("cyl","#c0392b",.55,5.4,.55,b,2.7,0,d),p(b,-26,.45);h("box","#c0392b",7.4,.45,.7,0,5.3,0,d),h("box","#2d2a32",8.2,.3,.9,0,5.75,0,d),h("box","#c0392b",5.8,.25,.4,0,4.4,0,d);let y=u(34,-28);h("cyl","#6d4c35",2.6,8,2.6,0,4,0,y);for(let[b,A,_,T]of[[0,10,0,8],[3,8.6,1,5],[-3,8.8,-1,5.4],[0,12.4,-1,5]])h("ico","#ff9ec4",T,T*.75,T,b,A,_,y);p(34,-28,1.6,8);let v=[];for(let b=0;b<14;b++){let A=b/14*6.28;v.push(h("ball",o("#fff0a8",2),.28,.36,.28,Math.cos(A)*3.4,nn(5,7.4),Math.sin(A)*3.4,y))}i.push((b,A)=>v.forEach((_,T)=>{_.position.y+=Math.sin(A*1.5+T)*.003}));for(let b=0;b<9;b++){let A=b/9*6.28,_=-38+Math.cos(A)*7,T=26+Math.sin(A)*7,R=b%3===0?1.4:nn(3,5.2);h("cyl","#d8cdb4",1.1,R,1.1,_,R/2,T),h("box","#c4b798",1.5,.3,1.5,_,R+.1,T),p(_,T,.7,R)}g(-38,26,"#6ecbff",1.4),f([[5,-9,"#e5484d"],[-5,-9,"#5b4be0"],[13,-5,"#22a06b"]]),x(n?5:11,36,17,"#ffffff")}if(s==="survival"){let d=u(26,30,.7);h("box","#7b5335",7,1.8,2.8,0,.7,0,d).rotation.z=.16,h("cone","#7b5335",2.6,3,2.6,4.6,1.4,0,d).rotation.z=-1.4,h("cyl","#5b3d28",.3,6,.3,-.5,3.8,0,d).rotation.z=.35,h("box","#e9e2d0",.06,2.6,2.4,-1.4,4,0,d).rotation.z=.35,p(26,30,3.2,3);let y=u(-30,-26);h("cyl","#e9e2d0",3.4,9,3.4,0,4.5,0,y),h("cyl","#c0392b",3.5,1.4,3.5,0,4,0,y),h("cyl",o("#ffd166",2.4),2.2,1.3,2.2,0,9.7,0,y),h("cone","#c0392b",3.4,1.6,3.4,0,11.2,0,y),p(-30,-26,1.9,10);let v=new At;v.position.set(0,9.7,0),y.add(v);let b=new Ie(new vn(2.6,26,24,1,!0),c("#ffe9a8",.1));b.rotation.z=Math.PI/2,b.position.x=13,v.add(b),i.push(A=>{v.rotation.y+=A*.6});for(let[A,_,T]of[[-9,-7,"#c8553d"],[-12,-2,"#3f6f8f"]])h("roof",T,3,2,3,A,1,_).rotation.y=.5,p(A,_,1.4,2);f([[-7,-3,"#ffd166"]]),x(n?4:8,30,14,"#f4f1ea")}if(s==="dungeon"){for(let v=0;v<6;v++){let b=v/6*6.28+.5,A=Math.sin(b)*12,_=Math.cos(b)*12;h("box","#4a3f70",2,.6,2,A,.3,_),h("cyl","#5a4d86",1.2,6,1.2,A,3,_),h("box","#4a3f70",1.8,.5,1.8,A,6.1,_),h("ico",o(v%2?"#8b6cff":"#ff6fa8",2.2),.7,.9,.7,A,7,_),p(A,_,.9,6)}g(-15,-4,"#8b6cff"),g(15,5,"#44e0ff"),g(3,16,"#ff5dd1",.8);let d=h("ico",o("#c58bff",2),2.6,3.4,2.6,0,9,-22),y=h(new Gn(2.6,.09,8,48),o("#8b6cff",2),1,1,1,0,9,-22);i.push((v,b)=>{d.rotation.y+=v*.5,d.scale.setScalar(2.6+Math.sin(b*2.4)*.18),y.rotation.x+=v*.7,y.rotation.y+=v*.4})}if(s==="arena"){let d=new Di(new ws(.35,.5,4,8),a("#ffffff"),n?90:260),y=new Gt,v=["#ff6fd8","#6ef3d6","#ffd166","#8b6cff","#ff8a5c"].map(_=>new Te(_)),b=[];for(let _=0;_<d.count;_++){let T=_%3,R=_/d.count*6.283*3+T*.03,M=30+T*2.2;b.push({x:Math.sin(R)*M,y:3+T*1.6,z:Math.cos(R)*M,p:nn(0,6)}),d.setColorAt(_,v[_%5])}e.add(d),i.push((_,T)=>{b.forEach((R,M)=>{y.position.set(R.x,R.y+Math.max(0,Math.sin(T*4+R.p))*.4,R.z),y.updateMatrix(),d.setMatrixAt(M,y.matrix)}),d.instanceMatrix.needsUpdate=!0});for(let _ of[30,32.2,34.4])h(new Gn(_,.5,6,90),"#2e2350",1,1,1,0,2+(_-30)/2.2*1.6,0).rotation.x=Math.PI/2;let A=[[11,"#6ef3d6",11],[15,"#ff5dd1",13]].map(([_,T,R])=>{let M=h(new Gn(_,.12,8,100),o(T,2),1,1,1,0,R,0);return M.castShadow=!1,M});i.push((_,T)=>A.forEach((R,M)=>{R.rotation.x=Math.PI/2+Math.sin(T*.4+M*2)*.14,R.rotation.y=Math.cos(T*.3+M)*.14}));for(let _=0;_<4;_++){let T=u(Math.sin(_*1.57+.78)*24,Math.cos(_*1.57+.78)*24),R=new Ie(new vn(2.4,16,20,1,!0),c(_%2?"#ff5dd1":"#6ef3d6",.07));R.position.y=8,T.add(R),i.push((M,S)=>{T.rotation.z=Math.sin(S*.8+_)*.22,T.rotation.x=Math.cos(S*.6+_)*.22})}}if(s==="city"){let d=u(0,-11);h("cyl","#d9d2c5",7,.8,7,0,.4,0,d),h("cyl",o("#59c9ff",.7),6.2,.1,6.2,0,.82,0,d),h("cyl","#c9c0ae",1.1,2.6,1.1,0,1.8,0,d),h("cyl","#d9d2c5",2.8,.35,2.8,0,3.1,0,d),p(0,-11,3.7,2);let y=[];for(let v=0;v<(n?30:70);v++)y.push({m:h("ball",o("#bfeaff",1.2),.13,.13,.13,0,3,0,d),a:nn(0,6.28),p:nn(0,1),r:nn(1.4,2.8)});i.push(v=>{for(let b of y)b.p=(b.p+v*.8)%1,b.m.position.set(Math.cos(b.a)*b.r*b.p,3.3+Math.sin(b.p*3.14)*1.5-b.p*2.4,Math.sin(b.a)*b.r*b.p)});for(let[v,b]of[[7,7],[-7,7],[7,-7],[-7,-7],[18,7],[-18,7],[7,18],[7,-20]])h("cyl","#3d4352",.18,3.6,.18,v,1.8,b),h("ball",o("#ffe2a0",1.8),.55,.55,.55,v,3.8,b),p(v,b,.25);for(let[v,b,A]of[[-6,-15,.5],[6,-15,-.5],[0,9,0]]){let _=u(v,b,A);h("box","#9a6b42",2.6,.18,.8,0,.6,0,_),h("box","#9a6b42",2.6,.7,.14,0,1.05,-.36,_);for(let T of[-1.1,1.1])h("box","#3d4352",.14,.6,.7,T,.3,0,_);p(v,b,1.1,.8)}for(let v=0;v<9;v++){let b=["#e5484d","#5b4be0","#e2a400","#22a06b"][v%4],A=nn(-34,34),_=nn(-34,34),T=u(A,_),R=h("ball",b,1.5,1.8,1.5,0,9,0,T),M=h("cyl","#666666",.03,3,.03,0,6.8,0,T);R.castShadow=M.castShadow=!1,i.push((S,P)=>{T.position.y=Math.sin(P*.7+v)*.8})}x(n?4:9,34,16,"#4a5066")}if(s==="drive"){let d=[];for(let v=0;v<(n?14:30);v++){let b=v%11-5,A=v%2===0,_=v%4<2?1:-1,T=new At;h("box",["#3b82f6","#f59e0b","#10b981","#8b5cf6","#e5e7eb"][v%5],1.7,.6,3.2,0,.65,0,T),h("box","#10162a",1.45,.5,1.5,0,1.15,-.2,T),h("box",o("#fff1b8",2),1.3,.14,.08,0,.7,1.62,T),h("box",o("#ff1f4f",2),1.3,.12,.08,0,.72,-1.62,T),T.rotation.y=A?_>0?0:Math.PI:_>0?Math.PI/2:-Math.PI/2,e.add(T),d.push({g:T,along:A,dir:_,at:nn(-110,110),v:nn(7,13),off:b*22-_*(A?2:-2)})}i.push(v=>{for(let b of d)b.at+=b.dir*b.v*v,b.at>115&&(b.at=-115),b.at<-115&&(b.at=115),b.g.position.set(b.along?b.off:b.at,0,b.along?b.at:b.off)});let y=(v,b)=>{let A=document.createElement("canvas");A.width=512,A.height=256;let _=A.getContext("2d");_.fillStyle="#0b0f24",_.fillRect(0,0,512,256),_.strokeStyle=b,_.lineWidth=12,_.strokeRect(14,14,484,228),_.fillStyle=b,_.font="700 76px system-ui",_.textAlign="center",_.textBaseline="middle",_.fillText(v,256,130,440);let T=new Ln(A);return T.colorSpace=en,new Dt({map:T,side:tn})};[["MARKETERR","#6ef3d6"],["OPEN 24/7","#ff5dd1"],["SEO DINER","#ffd166"],["AUTOMATE","#8b9dff"],["AIKO \u2665","#ff6b8a"],["NOVA FM","#7ce38b"]].forEach(([v,b],A)=>{let _=y(v,b);for(let T=0;T<3;T++){let R=new Ie(new Ii(7,3.5),_);R.position.set(((A+T*2)%9-4)*22+5.4,6.5,((A*2+T*3)%9-4)*22+11),R.rotation.y=-Math.PI/2,e.add(R)}});for(let v=0;v<4;v++){let b=u((v%2?1:-1)*55,(v<2?1:-1)*55),A=new Ie(new vn(5,70,20,1,!0),c("#9db4ff",.05));A.position.y=35,A.rotation.x=Math.PI,b.add(A),i.push((_,T)=>{b.rotation.z=Math.sin(T*.35+v*1.7)*.5,b.rotation.x=Math.cos(T*.28+v)*.4})}}for(let d=0;d<18&&(s==="quest"||s==="survival");d++){let y=nn(0,6.28),v=nn(12,s==="quest"?64:46),b=za();b.position.set(Math.cos(y)*v,.1,Math.sin(y)*v),b.scale.setScalar(nn(.3,.7)),e.add(b)}return{step(d,y){for(let v of i)v(d,y)}}}var Rc=class extends Gr{constructor(){super();let e=new An;e.deleteAttribute("uv");let t=new Zt({side:mn}),n=new Zt,i=new as(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ie(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ie(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ie(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Ie(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Ie(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Ie(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ie(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let p=new Ie(e,na(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let m=new Ie(e,na(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new Ie(e,na(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ie(e,na(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let f=new Ie(e,na(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ie(e,na(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function na(s){let e=new Dt;return e.color.setScalar(s),e}var Lt=(s,e)=>s+Math.random()*(e-s),yi=(s,e,t)=>Math.max(e,Math.min(t,s)),Fs=(s,e,t)=>new I(s,e,t),Fi={get(s){try{return JSON.parse(localStorage.getItem(s))}catch{return null}},set(s,e){try{localStorage.setItem(s,JSON.stringify(e))}catch{}}},qn=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!=null&&(n.textContent=t),n},Cc={},kp,Np=()=>kp||(kp=new sr(1,1,1,4,.12)),ja=s=>Cc[s]||(Cc[s]=Wn({color:s})),Fn=(s,e=1.4)=>Cc["g"+s+e]||(Cc["g"+s+e]=new Zt({color:s,emissive:s,emissiveIntensity:e})),ia={box:new An(1,1,1),ball:new kn(.5,40,28),cone:new vn(.5,1,32),cyl:new $n(.5,.5,1,36),rock:new Yr(.5)};function at(s,e,t,n,i,r=0,a=0,o=0,c){let l=new Ie(ia[s],ja(e));return l.scale.set(t,n,i),l.position.set(r,a,o),l.castShadow=l.receiveShadow=!0,c&&c.add(l),l}var _i=[{name:"Fire",c:"#ff6b35",i:"\u{1F525}"},{name:"Ice",c:"#6ecbff",i:"\u2744\uFE0F"},{name:"Lightning",c:"#c58bff",i:"\u26A1"},{name:"Water",c:"#3f8cff",i:"\u{1F4A7}"},{name:"Wind",c:"#5ff0c0",i:"\u{1F32A}\uFE0F"},{name:"Stone",c:"#e0b04a",i:"\u{1FAA8}"}],Ny={"Fire+Ice":["Melt",2.2],"Fire+Lightning":["Overload",1.9],"Ice+Lightning":["Shatter",1.7],"Fire+Water":["Vaporize",2],"Ice+Water":["Freeze",1.4],"Lightning+Water":["Electro-charge",1.8],"Fire+Wind":["Swirl",1.6],"Ice+Wind":["Swirl",1.6],"Lightning+Wind":["Swirl",1.6],"Water+Wind":["Swirl",1.6],"Fire+Stone":["Crystallize",1.3],"Ice+Stone":["Crystallize",1.3],"Lightning+Stone":["Crystallize",1.3],"Water+Stone":["Crystallize",1.3]};function Uy(s,e,t){let n=t.config||{};gp(n.quest),Ap();let i=yi(Number(n.difficulty)||1,.5,3),r=t.speed||1,a=qn("div","w3"),o=qn("div","w3-hud"),c=qn("div","w3-hp"),l=qn("i"),h=qn("div","w3-note","Loading\u2026"),u=qn("div","w3-stick"),p=qn("i"),m=qn("div","w3-pad");c.appendChild(l),u.appendChild(p);let g;try{g=new Ho({antialias:!0,powerPreference:"high-performance"})}catch{return e.appendChild(qn("p","g-info","This game needs 3D graphics (WebGL), which this browser has switched off.")),()=>{}}g.shadowMap.enabled=!0,g.shadowMap.type=Nh,g.toneMapping=Ua,g.toneMappingExposure=1.05,g.domElement.className="w3-canvas",g.domElement.tabIndex=0,a.append(g.domElement,o,c,h,u,m),e.appendChild(a);let x=new Gr,f=new pn(60,1,.1,400),d={quest:"#9fd3ff",survival:"#9fd3ff",dungeon:"#17132b",drive:"#141a35",arena:"#2a1b3d",city:"#bfe3ff"}[s];x.background=new Te(d),x.fog=new Go(d,50,170);let y={quest:{high:"#2a63e0",sun:"#ffe2a8",night:0,shafts:.8,bloom:.42,threshold:.92,sat:1.24,tint:"#fff3e6"},survival:{high:"#2a63e0",sun:"#ffe2a8",night:0,shafts:.8,bloom:.45,threshold:.92,sat:1.2,tint:"#fff3e6"},dungeon:{high:"#05030c",sun:"#8b6cff",night:.4,bloom:.85,threshold:.72,sat:1.18,tint:"#f1e6ff"},drive:{high:"#03040d",sun:"#c9d6ff",night:1,bloom:.3,threshold:.92,sat:1.25,tint:"#e8f0ff"},arena:{high:"#0b0518",sun:"#ff7ad9",night:.8,bloom:.45,threshold:.85,sat:1.22,tint:"#ffeafc"},city:{high:"#2f7ae0",sun:"#fff0c0",night:0,shafts:.7,bloom:.4,threshold:.93,sat:1.24,tint:"#fff6ea"}}[s],v=new Hr(g),b=v.fromScene(new Rc,.04);v.dispose(),x.environment=b.texture,x.environmentIntensity=s==="drive"?.08:.3;let A=sp(x.fog.color,y.high,y.sun,y.night);x.add(A);let _=new nc("#dbeaff","#6a5578",1.45),T=new $s("#ffedc8",2.3);T.position.set(18,30,12),x.add(_,T,T.target);let R=new $s({dungeon:"#7a5cff",arena:"#ff5dd1",drive:"#4f8cff"}[s]||"#9cc8ff",.7);R.position.set(-14,12,-18),x.add(R,R.target),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),Object.assign(T.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:90}),T.shadow.radius=2.5,T.shadow.bias=-4e-4,T.shadow.normalBias=.03;function M(L,ie,j,le,ne){let me=new Di(typeof L=="string"?ia[L]:L,ne||ja(ie),j),Se=new Gt;for(let ge=0;ge<j;ge++)le(Se,ge),Se.updateMatrix(),me.setMatrixAt(ge,Se.matrix);return me.receiveShadow=!0,x.add(me),me}let S=(L,ie)=>{let j=Lt(0,6.283),le=Math.sqrt(Lt(L*L,ie*ie));return[Math.cos(j)*le,Math.sin(j)*le]};function P(L){x.add(cp(L,B.level==="lite"?1800:H?3600:11e3,3));for(let ie of["#ffe066","#ff8fb1","#ffffff"])M("ball",ie,70,j=>{let[le,ne]=S(5,L);j.position.set(le,.22,ne),j.scale.setScalar(Lt(.16,.26)),j.rotation.set(0,0,0)});hp(x)}let B=op(g,x,f,T,y),W=Fi.get("mk:w3:gfx"),H=matchMedia("(pointer:coarse)").matches,se=!nr.includes(W),Z=()=>{let L=a.clientWidth||360,ie=a.clientHeight||480;B.size(L,ie),f.aspect=L/ie,f.updateProjectionMatrix()},fe=new ResizeObserver(Z);fe.observe(a),Z(),B.set(se?H?"high":"ultra":W);let X=qn("button","w3-gfx");X.type="button";let he=()=>{X.textContent="Graphics: "+B.level[0].toUpperCase()+B.level.slice(1)};X.onclick=()=>{se=!1,B.set(nr[(nr.indexOf(B.level)+1)%nr.length]),Fi.set("mk:w3:gfx",B.level),he()},he(),a.appendChild(X);let ue=0,Fe=0,Xe=L=>{!se||B.level==="lite"||document.hidden||L>.5||(ue++,Fe+=L,!(Fe<3)&&(ue/Fe<34&&(B.set(nr[nr.indexOf(B.level)+1]),he()),ue=Fe=0))},et={},F={x:0,y:0},J={},re=0,de=.38,ke=null,Ye=null,We=0,Ae=0,z=!1,ae=L=>{J[L]=!0},D={KeyJ:"attack",KeyK:"skill",KeyL:"dodge",KeyE:"use",KeyQ:"swap",Space:"jump"},Ke=L=>{L.target.tagName!=="INPUT"&&(/^(Arrow|Space)/.test(L.code)&&L.preventDefault(),et[L.code]=!0,!L.repeat&&wt&&wt.onKey(L.code),!L.repeat&&D[L.code]&&ae(D[L.code]))},Re=L=>{et[L.code]=!1};addEventListener("keydown",Ke),addEventListener("keyup",Re);let Ve=g.domElement,pe=L=>{let ie=u.getBoundingClientRect(),j=(L.clientX-ie.left-ie.width/2)/(ie.width/2),le=(L.clientY-ie.top-ie.height/2)/(ie.height/2),ne=Math.hypot(j,le);ne>1&&(j/=ne,le/=ne),F.x=j,F.y=le,p.style.transform=`translate(${j*30}px,${le*30}px)`};u.onpointerdown=L=>{ke=L.pointerId,u.setPointerCapture(L.pointerId),pe(L),L.preventDefault()},u.onpointermove=L=>{L.pointerId===ke&&pe(L)},u.onpointerup=u.onpointercancel=()=>{ke=null,F.x=F.y=0,p.style.transform=""},Ve.onpointerdown=L=>{Ye=L.pointerId,We=L.clientX,Ae=L.clientY,Ve.setPointerCapture(L.pointerId),Ve.focus(),L.preventDefault()},Ve.onpointermove=L=>{L.pointerId===Ye&&(re-=(L.clientX-We)*.008,de=yi(de+(L.clientY-Ae)*.004,.1,1.1),We=L.clientX,Ae=L.clientY)},Ve.onpointerup=Ve.onpointercancel=()=>{Ye=null};let lt={};function Ee(L,ie){let j=qn("button","w3-btn",ie);return j.type="button",j.onpointerdown=le=>{le.preventDefault(),ae(L),L==="jump"&&(z=!0)},j.onpointerup=j.onpointerleave=j.onpointercancel=()=>{L==="jump"&&(z=!1)},m.appendChild(j),lt[L]=j,j}let C=qn("button","w3-full","\u26F6");C.type="button",C.setAttribute("aria-label","Full screen"),C.onclick=()=>{document.fullscreenElement?document.exitFullscreen():a.requestFullscreen&&a.requestFullscreen()},a.appendChild(C);let w=0,G=(L,ie=2.5)=>{h.textContent=L,h.style.display=L?"":"none",w=ie},Q=[],ce=[];function ee(L,ie){let j={quest:"meadow",survival:"meadow",dungeon:"stone",arena:"arena",city:"paving",drive:"night"}[s],le=new Ie(new $i(ie,128),xc(L,j));return le.rotation.x=-Math.PI/2,le.receiveShadow=!0,x.add(le),le}function Oe(L,ie){let j=lp(s==="quest"&&Math.random()<.18);j.scale.setScalar(Lt(.85,1.3)),j.rotation.y=Lt(0,6),j.position.set(L,0,ie),x.add(j);let le={x:L,z:ie,r:.5,obj:j,kind:"wood",hp:3};return Q.push(le),le}function we(L,ie){let j=za();j.scale.set(Lt(1.2,2.2),Lt(1,1.6),Lt(1.2,2.2)),j.rotation.y=Lt(0,6),j.position.set(L,.3,ie),x.add(j);let le={x:L,z:ie,r:.8,obj:j,kind:"stone",hp:3};return Q.push(le),le}function Ce(L,ie,j,le){for(let ne=0;ne<L;ne++){let me=Lt(0,7),Se=Lt(j,le);ie(Math.cos(me)*Se,Math.sin(me)*Se)}}function ut(L){x.remove(L.obj);let ie=Q.indexOf(L);ie>-1&&Q.splice(ie,1)}function be(L,ie){for(let j of Q){let le=L.x-j.x,ne=L.z-j.z,me=Math.hypot(le,ne),Se=ie+j.r;me<Se&&me>.001&&L.y<(j.h||2.5)&&(L.x=j.x+le/me*Se,L.z=j.z+ne/me*Se)}}function Be(L,ie,j){let le=document.createElement("canvas");le.width=le.height=128;let ne=le.getContext("2d");ne.fillStyle=L,ne.fillRect(0,0,128,128);let me=document.createElement("canvas");me.width=me.height=128;let Se=me.getContext("2d");Se.fillStyle="#000",Se.fillRect(0,0,128,128);for(let qe=8;qe<120;qe+=20)for(let It=8;It<120;It+=20){let pt=Math.random()<(j?.45:.2);ne.fillStyle=pt?"#ffe7a8":j?"#141830":"#cfe8ff",ne.fillRect(It,qe,12,13),pt&&(Se.fillStyle="#ffd27a",Se.fillRect(It,qe,12,13))}let ge=new Ln(le),Je=new Ln(me);return ge.colorSpace=Je.colorSpace=en,new Zt({map:ge,emissiveMap:Je,emissive:"#ffffff",emissiveIntensity:j?1.2:.25,roughness:.7})}let q=new At;x.add(q);let V={hp:100,max:100,atk:10,vy:0,y:0,cd:0,skillCd:0,dodge:0,inv:0,el:0,face:0,swing:0},De=null,yt={},ht=null,Pt=(L,ie)=>new Dt({color:new Te(L).multiplyScalar(2),transparent:!0,opacity:ie,depthWrite:!1,blending:Zn,side:tn}),O=new Ie(new ts(.55,.72,40),Pt(_i[0].c,.5));O.rotation.x=-Math.PI/2,O.position.y=.05;let Pe=new Ie(new ts(.9,1.9,32,1,0,2.3),Pt("#bfe4ff",0));Pe.rotation.x=-Math.PI/2,Pe.position.y=1;let $=new Ie(new ts(.82,1,64),Pt("#ff6b35",0));$.rotation.x=-Math.PI/2;let oe=1;s!=="drive"&&q.add(O,Pe),x.add($);let ve=Gu(1.5);s!=="drive"&&q.add(ve);let Le=up();x.add(Le.mesh);let dt=fp(x),bt=null,Xt=0,Rt=0,on=new At;at("cyl","#7c6cff",.6,.9,.6,0,.75,0,on),at("ball","#ffd9c4",.55,.55,.55,0,1.45,0,on),at("ball","#3b2a66",.6,.4,.6,0,1.65,-.04,on),q.add(on);let Qt=new At;at("box","#e9f1ff",.08,.06,1.1,0,0,.65,Qt).material=Fn("#bfe4ff",1.6),at("box","#ffd166",.3,.08,.08,0,0,.08,Qt),Qt.position.set(.45,1,.1),q.add(Qt),Qt.visible=!1;function Oi(L){let ie=yt[L];!ie||ie===ht||(ie.reset().fadeIn(.18).play(),ht&&ht.fadeOut(.18),ht=ie)}let Mi=!1,Yn=null,N=Fi.get("mk:w3:"+s)||{},te=[["casual",1],["biker",2],["office",3],["saree",4],["boss",5],["gown",6],["kimono",7],["lehenga",8],["active",1],["tracksuit",2],["surf",3],["jumpsuit",4],["succubus",6]],Ne=(Fi.get("mk:w3:quest")||{}).level||1,xe=Fi.get("mk:w3:outfit")||"casual";te.some(L=>L[0]===xe&&L[1]<=Ne)||(xe="casual");let ze=new lc;ze.setMeshoptDecoder(Zd);let Ze="/models/aiko/"+xe+".glb";s!=="drive"&&ze.load(t.files&&t.files[Ze]||Ze,L=>{if(Mi)return;let ie=L.scene;ie.traverse(ne=>{/^HAIR_/.test(ne.name)&&!/^HAIR_long/.test(ne.name)&&(ne.visible=!1),ne.isMesh&&(ne.frustumCulled=!1,ne.castShadow=!0)}),Uu(ie),B.level==="lite"&&ie.traverse(ne=>{ne.userData.outline&&(ne.visible=!1)}),ie.updateMatrixWorld(!0);let j=new Dn().setFromObject(ie),le=j.max.y-j.min.y;le>.01&&(ie.scale.multiplyScalar(1.75/le),ie.position.y=-j.min.y*1.75/le),q.remove(on),q.add(ie),Yn=ie,De=new Qr(ie);for(let ne of L.animations)yt[ne.name]=De.clipAction(ne);Oi("Idle"),bt=Qd(ie),G(_t,6)},L=>{L.total&&G("Loading Aiko\u2026 "+Math.round(L.loaded/L.total*100)+"%",9)},()=>G(_t,6));let tt=(L,ie)=>ze.load(L+"?v=2",j=>{if(Mi)return;let le=j.scene;le.traverse(ne=>{ne.isMesh&&(ne.frustumCulled=!1,ne.castShadow=!0)}),Uu(le),B.level==="lite"&&le.traverse(ne=>{ne.userData.outline&&(ne.visible=!1)}),le.updateMatrixWorld(!0),ie(le,j.animations)},void 0,()=>{}),ot=Nu(.003),rt=[],mt=[],Ot=0,E=0,U={slime:{hp:22,v:2.2,dmg:6,c:"#58d68d"},wisp:{hp:16,v:3.6,dmg:5,c:"#ffb347"},brute:{hp:60,v:1.7,dmg:14,c:"#e5626f"},boss:{hp:420,v:2,dmg:22,c:"#8e44ec"},queen:{hp:650,v:2.3,dmg:20,c:"#ff3d9a"},rival:{hp:70,v:3.4,dmg:9,c:"#ff5dd1"}};function K(L,ie,j,le=1){let ne=U[L],me=new At;if(s==="quest"&&(le*=it.enemyHp),L==="slime")at("ball",ne.c,1.2,.9,1.2,0,.45,0,me);else if(L==="wisp")at("ball",ne.c,.7,.7,.7,0,1.3,0,me),at("cone","#ffd166",.5,.8,.5,0,1.9,0,me);else if(L==="rival")at("cyl",ne.c,.6,.9,.6,0,.75,0,me),at("ball","#ffd9c4",.55,.55,.55,0,1.45,0,me),at("box","#e9f1ff",.08,.08,1,.45,1,.4,me);else{let qe=L==="boss"||L==="queen"?2.4:1.3;at("box",ne.c,qe,qe*1.1,qe*.8,0,qe*.65,0,me),at("ball",ne.c,qe*.7,qe*.7,qe*.7,0,qe*1.45,0,me),at("cone","#ffd166",qe*.2,qe*.5,qe*.2,-qe*.25,qe*1.95,0,me),at("cone","#ffd166",qe*.2,qe*.5,qe*.2,qe*.25,qe*1.95,0,me)}let Se=L==="boss"||L==="queen"?2.4:L==="brute"?1.3:1;at("ball","#111111",.17,.17,.1,-.18*Se,L==="slime"?.6:L==="wisp"?1.35:1.45*Se,.5*Se*(L==="rival"||L==="wisp"?.55:.75),me),at("ball","#111111",.17,.17,.1,.18*Se,L==="slime"?.6:L==="wisp"?1.35:1.45*Se,.5*Se*(L==="rival"||L==="wisp"?.55:.75),me);for(let qe of me.children.slice()){if(qe.geometry&&qe.geometry.type==="PlaneGeometry")continue;if(qe.material===ja("#111111")){let pt=new Ie(ia.ball,Fn("#ffffff",1.3));pt.scale.set(.3,.3,.3),pt.position.set(.22,.22,.5),qe.add(pt);continue}let It=new Ie(qe.geometry,ot);It.userData.outline=!0,It.visible=B.level!=="lite",qe.add(It)}if(me.position.set(ie,0,j),x.add(me),me.add(Gu(L==="boss"?4.4:L==="brute"?2.4:1.6)),L==="boss"){let qe=new Ie(new Gn(2.2,.14,8,40),Fn("#c58bff",2));qe.rotation.x=Math.PI/2,qe.position.y=.15,me.add(qe)}let ge=at("ball","#fff",.25,.25,.25,0,L==="boss"?6:2.6,0,me);ge.visible=!1;let Je={kind:L,g:me,hp:ne.hp*le*i,v:ne.v*r,dmg:ne.dmg*i,r:L==="boss"?1.6:.6,hit:0,el:null,mark:ge,slow:0};return rt.push(Je),Je}function Y(L,ie,j,le,ne=8){for(let me=0;me<ne;me++){let Se=at("ball",le,.2,.2,.2,L,ie,j);Se.material=Fn(le,1.8),Se.castShadow=!1,x.add(Se),mt.push({m:Se,v:Fs(Lt(-4,4),Lt(1,5),Lt(-4,4)),t:.45})}}function k(L,ie,j){if(ie*=V.mul||1,Math.random()<(V.crit||0)&&(ie*=1+(V.critd||.5)),j!=null){if(L.el!=null&&L.el!==j){let le=Ny[[L.el,j].sort().map(ne=>_i[ne].name).join("+")];if(le){if(ie*=le[1],le[0]==="Freeze"&&(L.slow=5),le[0]==="Crystallize"&&(V.shield=Math.max(V.shield||0,V.max*.12)),le[0]==="Swirl")for(let ne of rt)ne!==L&&ne.g.position.distanceTo(L.g.position)<5&&(ne.hp=Math.max(1,ne.hp-ie*.5),ne.hit=.15);G(le[0]+"!",1),Y(L.g.position.x,1.5,L.g.position.z,"#ffffff",14)}L.el=null,L.mark.visible=!1}else L.el=j,L.mark.material=ja(_i[j].c),L.mark.visible=!0;j===1&&(L.slow=2.5)}dt.add(L.g.position.x,L.kind==="boss"?5:2.1,L.g.position.z,ie,j!=null?_i[j].c:"#ffffff"),Rt=.045,Xt=Math.max(Xt,.12),L.hp-=ie,L.hit=.15,Y(L.g.position.x,1,L.g.position.z,U[L.kind].c,4),L.hp<=0&&(mt.push({m:L.g,v:Fs(0,1.5,0),t:.32,die:.32,s:L.g.scale.x}),Y(L.g.position.x,1.2,L.g.position.z,"#ffffff",10),rt.splice(rt.indexOf(L),1),Ot++,E+=L.kind==="queen"?2500:L.kind==="boss"?1e3:L.kind==="brute"?60:L.kind==="rival"?150:25,st(L))}function _e(L){if(!(V.inv>0||ye)){if(L*=1-(V.guard||0),V.shield>0){let ie=Math.min(V.shield,L);V.shield-=ie,L-=ie}if(V.hp-=L,V.inv=.7,Xt=.35,Y(q.position.x,1.2,q.position.z,"#ff3355"),V.hp<=0){if(wt&&wt.active())return wt.exit("You fell. Rest up and try again.");if(jt&&jt.zone()!=="home")return jt.home(),G("You fell. A waypoint brought you home.",4);V.hp=0,je("You fell.")}}}let ye=!1;function je(L){ye||(ye=!0,G(L,99),t.over(Math.round(E)))}let He=()=>{},st=()=>{},ct=()=>{},Ge=()=>"",_t="",kt=60,Bt=!1,Mn=!1,Nt=!1,nt=(L,ie)=>{let j=new At;return at("box","#b9792f",1.2,.7,.8,0,.35,0,j),at("box","#ffd166",1.25,.15,.85,0,.75,0,j),j.position.set(L,0,ie),x.add(j),{g:j,x:L,z:ie}},Si=(L,ie,j)=>{let le=new At;return at("cyl",j,.7,1.1,.7,0,.9,0,le),at("ball","#f1c7a5",.6,.6,.6,0,1.75,0,le),at("cone","#ffd166",.35,.6,.35,0,3,0,le).rotation.x=Math.PI,le.position.set(L,0,ie),x.add(le),Q.push({x:L,z:ie,r:.5}),{g:le,x:L,z:ie}},Ut=(L,ie=2.4)=>Math.hypot(q.position.x-L.x,q.position.z-L.z)<ie,On=L=>{for(N.xp=(N.xp||0)+L,N.level=N.level||1;N.xp>=N.level*100;)N.xp-=N.level*100,N.level++,V.max+=12,V.hp=V.max,V.atk+=2,G("Level "+N.level+"! New power.",2.5)},rn=null,Sn=null,wt=null,zt=null,jt=null,Xn=0,wn=[];if(s==="quest"){kt=70,Nt=!0,ee("#86d86a",74);let L=Fu(240,"#1666c4","#43d6d0");L.position.y=-.4,x.add(L),P(70);let ie=new Ie(new ts(72,78,64),ja("#ffe3a3"));ie.rotation.x=-Math.PI/2,ie.position.y=-.15,x.add(ie);for(let[me,Se]of[[9,9],[-9,7],[7,-14]])at("cyl","#6b5a4a",.2,2.4,.2,me,1.2,Se,x),at("box","#ffd166",.5,.6,.5,me,2.6,Se,x).material=Fn("#ffc44d",1.6);Ce(60,Oe,10,68),Ce(30,we,8,68);let j=at("cyl","#c9b8a0",5,9,5,-24,4.5,-20);x.add(j),Q.push({x:-24,z:-20,r:2.6,h:9}),at("cyl","#b39c7d",6,.6,6,-24,9.2,-20,x),N.level=N.level||1,N.quest=N.quest||0,N.n=N.n||0,N.chests=N.chests||[],V.max=100+(N.level-1)*12,V.hp=V.max,V.atk=10+(N.level-1)*2;let le=Math.max(1,Number(n.quest_kills)||6),ne=yi(Number(n.boss_hp)||1,.5,4);Sn=()=>{rn=mp({solids:Q,load3d:tt,scene:x,hero:q,foes:rt,foe:K,hurt:k,save:N,P:V,story:En,chest:nt,burst:Y,gain:On,goal:le,bossHp:ne,queenHp:U.queen.hp*ne*i,aura:O,paused:()=>!!(wt&&wt.active())||!!(jt&&jt.zone()!=="home"),framed:me=>a.classList.toggle("w3-kiss",me),keep:()=>Fi.set("mk:w3:quest",N),addScore:me=>{E+=me},solid:(me,Se)=>Q.push({x:me,z:Se,r:.5})}),He=rn.update,st=rn.kill,ct=rn.use,Ge=()=>"Lv "+N.level+" \xB7 "+rn.title()+" \xB7 Score "+Math.round(E)}}if(s==="dungeon"){kt=17,ee("#3a3357",19),_.intensity=1.2,T.intensity=1.3;for(let ne=0;ne<8;ne++){let me=ne/8*6.283,Se=Math.sin(me)*17.4,ge=Math.cos(me)*17.4;if(at("cyl","#2b2444",.35,2.6,.35,Se,1.3,ge,x),at("cone","#ff9a3c",.6,1,.6,Se,3,ge,x).material=Fn("#ff8a2a",2.2),ne%2===0){let Je=new as("#ff8a3c",40,16);Je.position.set(Se*.9,3,ge*.9),x.add(Je)}}let L=new Ie(new ts(6,6.4,48),Fn("#8b6cff",1.6));L.rotation.x=-Math.PI/2,L.position.y=.03,x.add(L);for(let ne=0;ne<70;ne++){let[me,Se]=S(3,18),ge=za("#6a5f95",!1);ge.position.set(me,.03,Se),ge.scale.setScalar(Lt(.12,.42)),ge.rotation.y=Lt(0,6),x.add(ge)}let ie=xc("#6a5c96","stone");for(let ne=0;ne<34;ne++){let me=ne/34*Math.PI*2,Se=at("box","#554b7d",3.6,Lt(2.5,4),1.4,Math.sin(me)*19,1.5,Math.cos(me)*19,x);Se.geometry=Np(),Se.material=ie,Se.rotation.y=me}let j=0,le=2;He=ne=>{if(rt.length||(le-=ne,le>0))return;le=2.5,j&&(V.hp=Math.min(V.max,V.hp+V.max*.3),V.atk+=1.5,E+=j*100),j++;let me=1+j*.14;if(j%5===0)K("boss",0,-12,j/8);else for(let Se=0;Se<Math.min(12,2+j);Se++){let ge=Lt(0,7);K(["slime","wisp","brute"][Math.floor(Lt(0,Math.min(3,1+j/2)))],Math.cos(ge)*14,Math.sin(ge)*14,me)}G(j%5===0?"Floor "+j+": boss":"Floor "+j,2)},Ge=()=>"Floor "+j+" \xB7 Enemies "+rt.length+" \xB7 Score "+Math.round(E),_t="Clear each floor. Every 5th floor has a boss.",V.stat=()=>({floor:j})}if(s==="survival"){kt=50,Mn=!0,ee("#86c06c",54),P(52);let L=Fu(240,"#14589e","#3cc4c4");L.position.y=-.4,x.add(L),Ce(55,Oe,6,50),Ce(28,we,8,50);let ie=0,j=0,le=0,ne=0,me=!1,Se=0,ge=[],Je=[],qe=45,It=35,pt=Mt=>{Mt.kind==="wood"?(ie+=3,V.woodTotal=(V.woodTotal||0)+3):j+=2,E+=5,ut(Mt),G("+"+(Mt.kind==="wood"?"3 wood":"2 stone"),1),setTimeout(()=>{Mi||Ce(1,Mt.kind==="wood"?Oe:we,16,48)},15e3)};V.chop=()=>{let Mt=Fs(Math.sin(V.face),0,Math.cos(V.face));for(let Qe of Q.slice()){if(!Qe.kind)continue;let ft=Qe.x-q.position.x,Ft=Qe.z-q.position.z,Vt=Math.hypot(ft,Ft);if(Vt<2.6&&(ft*Mt.x+Ft*Mt.z)/(Vt||1)>.2){Qe.hp--,Y(Qe.x,1,Qe.z,Qe.kind==="wood"?"#8a5a34":"#8d91a3",6),Qe.hp<=0&&pt(Qe);return}}};let Kt=()=>[q.position.x+Math.sin(V.face)*2.2,q.position.z+Math.cos(V.face)*2.2],un={wall:()=>{if(ie<5)return G("A wall needs 5 wood");ie-=5;let[Mt,Qe]=Kt(),ft=at("box","#a9743f",1.8,1.8,1.8,Mt,.9,Qe,x);ft.geometry=Np(),Q.push({x:Mt,z:Qe,r:1,obj:ft})},fire:()=>{if(ie<8)return G("A campfire needs 8 wood");ie-=8;let[Mt,Qe]=Kt();at("cyl","#5b3a22",1.2,.3,1.2,Mt,.15,Qe,x),at("cone","#ff8c2a",.8,1.2,.8,Mt,.8,Qe,x);let ft=new as("#ff9a3c",20,14);ft.position.set(Mt,2,Qe),x.add(ft),Je.push({x:Mt,z:Qe})},turret:()=>{if(ie<10||j<8)return G("A turret needs 10 wood and 8 stone");ie-=10,j-=8;let[Mt,Qe]=Kt();at("cyl","#6b708a",1.2,1.4,1.2,Mt,.7,Qe,x),at("ball","#6ef3d6",.7,.7,.7,Mt,1.7,Qe,x),Q.push({x:Mt,z:Qe,r:.7}),ge.push({x:Mt,z:Qe,cd:0})}};V.builds=un,He=Mt=>{le+=Mt;let Qe=le%(qe+It),ft=Qe>qe;if(ft!==me)if(me=ft,me)G("Night falls. Defend yourself!",3);else{ne++,E+=1e3,G("Sunrise. You survived night "+ne+".",3);for(let Et of rt.splice(0))x.remove(Et.g)}let Ft=me?.25:1;_.intensity+=(1.7*Ft-_.intensity)*Mt,T.intensity+=(1.4*Ft-T.intensity)*Mt,x.background.lerp(new Te(me?"#0c1230":"#9fd3ff"),Mt),x.fog.color.copy(x.background);let Vt=A.material.uniforms;if(Vt.night.value+=((me?1:0)-Vt.night.value)*Mt,Vt.high.value.lerp(new Te(me?"#02030d":"#2a63e0"),Mt),L.material.uniforms.glint.value=me?.35:1,me&&(Se-=Mt,Se<=0&&rt.length<6+ne*2)){let Et=Lt(0,7);K(["slime","slime","wisp","brute"][Math.floor(Lt(0,Math.min(4,2+ne)))],yi(q.position.x+Math.cos(Et)*18,-48,48),yi(q.position.z+Math.sin(Et)*18,-48,48),1+ne*.15),Se=Math.max(1,3-ne*.3)}for(let Et of ge){if(Et.cd-=Mt,Et.cd>0)continue;let ln=rt.find(hs=>Math.hypot(hs.g.position.x-Et.x,hs.g.position.z-Et.z)<12);ln&&(Et.cd=1,Y(ln.g.position.x,1.5,ln.g.position.z,"#6ef3d6",5),k(ln,9))}for(let Et of Je)Ut(Et,3.5)&&(V.hp=Math.min(V.max,V.hp+4*Mt))},Ge=()=>(me?"\u{1F319} Night ":"\u2600\uFE0F Day ")+(ne+1)+" \xB7 Wood "+ie+" \xB7 Stone "+j+" \xB7 Score "+Math.round(E),_t="Attack trees and rocks to gather. Build before night.",V.stat=()=>({woodTotal:V.woodTotal||0,nights:ne})}if(s==="arena"){kt=20,ee("#4b3a6b",22);let L=new Ie(new Gn(21,.3,8,80),Fn("#ff5dd1",1.8));L.rotation.x=Math.PI/2,L.position.y=.5,x.add(L);for(let[le,ne]of[[6,"#6ef3d6"],[13,"#8b6cff"]]){let me=new Ie(new ts(le,le+.25,64),Fn(ne,1.5));me.rotation.x=-Math.PI/2,me.position.y=.03,x.add(me)}for(let le=0;le<16;le++){let ne=le/16*6.283,me=Math.sin(ne)*26,Se=Math.cos(ne)*26;at("box","#2e2350",4,5,4,me,2.5,Se,x),at("box","#6ef3d6",.4,6,.4,me*.9,3,Se*.9,x).material=Fn(["#6ef3d6","#ff5dd1","#ffd166"][le%3],2)}for(let[le,ne]of[[8,8],[-8,8],[8,-8],[-8,-8]])at("cyl","#8173ab",2,3.5,2,le,1.75,ne,x),Q.push({x:le,z:ne,r:1.1});let ie=0,j=2;He=le=>{if(rt.length||(j-=le,j>0))return;j=3,ie&&(E+=500,V.hp=V.max),ie++;let ne=Math.min(6,1+Math.ceil(ie/2));for(let me=0;me<ne;me++){let Se=me/ne*6.28+3.14;K("rival",Math.sin(Se)*16,Math.cos(Se)*16,1+ie*.12)}G("Round "+ie,2)},Ge=()=>"Round "+ie+" \xB7 Rivals "+rt.length+" \xB7 Score "+Math.round(E),_t="Beat the rival bots. Mix elements for big damage.",V.stat=()=>({round:ie})}if(s==="city"){kt=46,Bt=!0,ee("#b9c4cf",52),Ce(36,Oe,38,50);for(let Se=-40;Se<=40;Se+=40)at("box","#5c6470",100,.05,6,0,.03,Se,x),at("box","#5c6470",6,.06,100,Se,.03,0,x);let L=(Se,ge,Je,qe)=>{let It=document.createElement("canvas");It.width=512,It.height=96;let pt=It.getContext("2d");pt.fillStyle="#17130f",pt.fillRect(0,0,512,96),pt.fillStyle="#fff",pt.font="600 44px system-ui",pt.textAlign="center",pt.textBaseline="middle",pt.fillText(Se,256,50,490);let Kt=new Ss(new Qi({map:new Ln(It)}));Kt.scale.set(8,1.5,1),Kt.position.set(ge,Je,qe),x.add(Kt)},j=[["Websites","/studio","#5b4be0"],["SEO","/landing-pages/seo","#22a06b"],["Automation","/landing-pages/automation","#e2a400"],["E-commerce","/landing-pages/ecommerce-operations","#e5484d"],["Projects","/work","#3b82f6"],["Start a project","/start-a-project","#d946a6"],["All games","/play","#0ea5a5"],["About","/about","#8a5a34"]].map(([Se,ge,Je],qe)=>{let It=qe/8*6.283+.39,pt=Math.sin(It)*30,Kt=Math.cos(It)*30,un=7+qe%3*2;return at("box",Je,7,un,7,pt,un/2,Kt,x).material=Be(Je,un),at("box","#f4f1ea",7.6,.4,7.6,pt,un+.2,Kt,x),Q.push({x:pt,z:Kt,r:4.2,h:un}),L(Se,pt,un+1.4,Kt),{name:Se,url:ge,x:pt*.82,z:Kt*.82}}),le=[];Ce(20,(Se,ge)=>{let Je=at("rock","#ffd166",.8,.8,.8,Se,1,ge,x);le.push(Je)},5,24);let ne=0,me=null;He=Se=>{ne+=Se;for(let Je of le)Je.rotation.y+=Se*2,Je.visible&&Ut(Je.position,1.3)&&(Je.visible=!1,E+=100,Y(Je.position.x,1,Je.position.z,"#ffd166"),t.score(E),le.every(qe=>!qe.visible)&&(E+=Math.max(0,Math.round(3e3-ne*10)),je("All stars collected!")));let ge=j.find(Je=>Ut(Je,3.5));ge!==me&&(me=ge,ge&&G("Press Use to visit "+ge.name,3))},ct=()=>{me&&location.assign(me.url)},Ge=()=>"Stars "+le.filter(Se=>!Se.visible).length+"/20 \xB7 Score "+Math.round(E),_t="Explore marketerr City. Collect stars and visit the buildings.",V.stat=()=>({stars:le.filter(Se=>!Se.visible).length})}if(s==="drive"){Bt=!0,kt=118,ee("#232844",175);let L=xc("#2b3150","night");for(let Qe=-5;Qe<=5;Qe++)at("box","#3a4160",240,.05,8,0,.03,Qe*22,x).material=L,at("box","#3a4160",8,.06,240,Qe*22,.03,0,x).material=L;let ie=["#6c5ce7","#00b894","#e17055","#0984e3","#fd79a8"],j=["#2a2f55","#33294f","#1f3352"].map(Qe=>Be(Qe,10,!0));_.intensity=1.1,T.intensity=.9,M("box","",520,(Qe,ft)=>{let Ft=ft%10-5,Vt=-115+Math.floor(ft/20)*9;Qe.rotation.set(0,ft%20<10?0:Math.PI/2,0),Qe.position.set(ft%20<10?Ft*22:Vt,.07,ft%20<10?Vt:Ft*22),Qe.scale.set(.25,.02,3)},Fn("#ffe9a3",.9)),M("ball","",100,(Qe,ft)=>{Qe.position.set((ft%10-5)*22+4.3,4.2,(Math.floor(ft/10)-5)*22+4.3),Qe.rotation.set(0,0,0),Qe.scale.setScalar(.8)},Fn("#ffd28a",2.5)),M("cyl","#3a3f5c",100,(Qe,ft)=>{Qe.position.set((ft%10-5)*22+4.3,2.1,(Math.floor(ft/10)-5)*22+4.3),Qe.rotation.set(0,0,0),Qe.scale.set(.18,4.2,.18)});for(let Qe=-5;Qe<5;Qe++)for(let ft=-5;ft<5;ft++){let Ft=Qe*22+11,Vt=ft*22+11,Et=Lt(5,18);at("box","#222744",11,Et,11,Ft,Et/2,Vt,x).material=j[Math.floor(Lt(0,j.length))],at("box",ie[Math.floor(Lt(0,5))],11.3,.25,11.3,Ft,Et,Vt,x).material=Fn(ie[Math.floor(Lt(0,5))],1.6),Q.push({x:Ft,z:Vt,r:6.4,h:Et})}q.remove(on);let le=new Nn({color:"#e81e5a",metalness:.65,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMap:b.texture,envMapIntensity:.7}),ne=new Nn({color:"#0a1020",metalness:.9,roughness:.04,envMap:b.texture,envMapIntensity:.45}),me=(Qe,ft,Ft,Vt,Et,ln,hs)=>{let ra=new Ie(new sr(ft,Ft,Vt,6,hs),Qe);return ra.position.set(0,Et,ln),ra.castShadow=ra.receiveShadow=!0,q.add(ra),ra};me(le,1.85,.55,3.5,.66,0,.24),me(le,1.7,.3,1.3,.9,1,.14),me(ne,1.45,.55,1.65,1.12,-.25,.26),me(le,1.3,.12,1,1.42,-.35,.05);let Se=[],ge=new Zt({color:"#0b0b0f",roughness:.85}),Je=new Zt({color:"#cfd6e6",metalness:1,roughness:.2});for(let[Qe,ft]of[[-1,1.15],[1,1.15],[-1,-1.15],[1,-1.15]]){let Ft=new At,Vt=new At;Ft.position.set(Qe*.93,.42,ft),Ft.add(Vt),q.add(Ft);let Et=new Ie(new Gn(.3,.13,14,32),ge);Et.rotation.y=Math.PI/2,Vt.add(Et);for(let ln=0;ln<5;ln++){let hs=new Ie(ia.box,Je);hs.scale.set(.1,.52,.07),hs.rotation.x=ln/5*Math.PI,Vt.add(hs)}Se.push({steer:Ft,spin:Vt,front:ft>0})}at("box","#fff6c2",1.4,.2,.1,0,.75,1.72,q).material=Fn("#fff1b8",1.6),at("box","#ff2050",1.5,.16,.1,0,.78,-1.72,q).material=Fn("#ff1f4f",1.5),at("box","#6ef3d6",1.9,.06,3.1,0,.36,0,q).material=Fn("#38ffd2",.8),at("box","#ff3b6b",1.9,.1,.5,0,1.15,-1.55,q);let qe=new Zr("#fff1c4",30,40,.55,.6);qe.position.set(0,1.2,1.6),qe.target.position.set(0,0,14),q.add(qe,qe.target);let It=at("cyl","#6ef3d6",4,30,4,0,15,0,x);It.material=new Dt({color:"#6ef3d6",transparent:!0,opacity:.35});let pt=0,Kt=60,un=0,Mt=()=>{It.position.set(Math.round(Lt(-4,4))*22,15,Math.round(Lt(-4,4))*22)};Mt(),V.drive=Qe=>{let ft=(et.KeyW||et.ArrowUp?1:0)-(et.KeyS||et.ArrowDown?1:0)-F.y,Ft=(et.KeyD||et.ArrowRight?1:0)-(et.KeyA||et.ArrowLeft?1:0)+F.x;pt+=yi(ft,-1,1)*24*Qe,pt*=Math.pow(.45,Qe),pt=yi(pt,-10,32*r),V.face-=yi(Ft,-1,1)*Qe*2.2*yi(pt/8,-1,1),q.rotation.y=V.face;let Vt=q.position.x+Math.sin(V.face)*pt*Qe,Et=q.position.z+Math.cos(V.face)*pt*Qe;q.position.x=Vt,q.position.z=Et,be(q.position,1.2),Math.hypot(q.position.x-Vt,q.position.z-Et)>.01&&(pt*=.9);for(let ln of Se)ln.spin.rotation.x+=pt*Qe/.4,ln.front&&(ln.steer.rotation.y=-yi(Ft,-1,1)*.45);V.speed=Math.abs(pt),re+=Math.atan2(Math.sin(V.face-re),Math.cos(V.face-re))*Math.min(1,Qe*3)},He=Qe=>{Kt-=Qe,Math.hypot(q.position.x-It.position.x,q.position.z-It.position.z)<4&&(un++,E+=300+Math.round(Kt)*5,Kt=Math.min(60,Kt+18-Math.min(10,un*i*.6)),G("Delivered! Next drop is lit.",2),Mt()),Kt<=0&&(Kt=0,je("Out of time."))},Ge=()=>{let Qe=Math.round(Math.hypot(q.position.x-It.position.x,q.position.z-It.position.z));return"\u23F1 "+Math.ceil(Kt)+"s \xB7 Drops "+un+" \xB7 "+Qe+" m \xB7 "+Math.round(Math.abs(pt)*4)+" km/h"},_t="Drive to the glowing beacon before time runs out.",V.stat=()=>({drops:un})}let wi={quest:[{color:"#ffb3d1",n:260,size:.2,fall:.55,sway:1.4,additive:!1},{color:"#fff2a8",n:120,size:.16,fall:-.2,sway:.8,high:5,bright:1.6}],survival:[{color:"#d8ff7a",n:170,size:.2,fall:-.1,sway:1.2,high:5,bright:2}],dungeon:[{color:"#ff8a3a",n:260,size:.17,fall:-1.1,sway:.9,spread:18,high:8,bright:2.2},{color:"#9d7bff",n:90,size:.24,fall:-.3,sway:.6,spread:18,bright:1.6}],arena:[{color:"#ff6fd8",n:180,size:.2,fall:-.9,sway:.5,bright:2},{color:"#6ef3d6",n:180,size:.2,fall:-.6,sway:.5,bright:2}],city:[{color:"#fff3b0",n:160,size:.18,fall:.25,sway:1,bright:1.6}],drive:[{color:"#8fb4ff",n:900,size:.13,fall:17,sway:.2,spread:30,high:16}]}[s].map(L=>{let ie=rp(L);return x.add(ie.points),ie});if(s!=="drive"?(Bt||(Ee("attack","\u2694\uFE0F"),Ee("skill","\u{1F525}"),Ee("swap","Fire"),Ee("dodge","Dodge")),Ee("jump","Jump"),(s==="quest"||s==="city")&&Ee("use","Use"),s==="survival"&&(Ee("wall","Wall 5\u{1FAB5}"),Ee("fire","Fire 8\u{1FAB5}"),Ee("turret","Turret"))):u.title="Up to accelerate, left and right to steer",s==="quest"){let L=qn("select","w3-outfit");L.setAttribute("aria-label","Outfit");for(let[j,le]of te){let ne=qn("option","",j+(le>Ne?" (level "+le+")":""));ne.value=j,ne.disabled=le>Ne,L.appendChild(ne)}L.value=xe,L.onchange=()=>{Fi.set("mk:w3:outfit",L.value),G("Outfit saved. It shows when you next start.",3)},a.appendChild(L);let ie=qn("button","w3-bank","Finish & save score");ie.type="button",ie.onclick=()=>je("Run finished. Your progress is saved."),a.appendChild(ie)}let Ei=Lp(s,x,Q,B.level==="lite"),En=pp(s,a,V.stat,()=>{E+=250});if(Sn){Sn(),wt=Rp({load3d:tt,scene:x,hero:q,foes:rt,foe:K,hurt:k,P:V,save:N,story:En,box:a,burst:Y,say:G,gain:On,chest:nt,keep:()=>Fi.set("mk:w3:quest",N),pause:()=>En.cine()||ye,reset:rn.reset,npc:()=>rn.npc,zones:Ui,realm:()=>jt,note:ne=>jt&&jt.note(ne),press:ae,showAiko:ne=>{bt&&bt.root?bt.root.visible=ne:Yn&&(Yn.visible=ne)},cinema:(ne,me,Se,ge)=>{Xn=2.4,En.banner(Se,ge),a.classList.add("w3-ulting"),ne.forEach((Je,qe)=>{let It=new Ie(new $n(1,1,1,48,1,!0),new Dt({color:Je,transparent:!0,opacity:.3,side:tn,depthWrite:!1,blending:Zn}));It.position.copy(q.position),x.add(It),wn.push({m:It,t:-qe*.35})})}}),zt=Ip({load3d:tt,scene:x,hero:q,save:N,story:En,say:G,saga:rn,party:wt,keep:()=>Fi.set("mk:w3:quest",N)}),jt=Dp({scene:x,hero:q,foes:rt,foe:K,P:V,save:N,story:En,say:G,party:wt,damage:_e,burst:Y,solids:Q,reset:rn.reset,snap:()=>{ni.set(q.position.x,q.position.y+1.3,q.position.z),re=Os=Math.PI},keep:()=>Fi.set("mk:w3:quest",N)});let[L,ie,j,le]=[He,st,ct,Ge];He=ne=>{jt.zone()!=="home"?jt.tick(ne):wt.active()||L(ne)},st=ne=>{wt.kill(ne),jt.kill(ne),!wt.active()&&jt.zone()==="home"?ie(ne):On(ne.kind==="boss"?400:18)},ct=()=>{if(En.busy())return En.advance();if(!wt.interact()){if(zt.interact())return jt.note("love");jt.zone()==="home"&&j()}},Ge=()=>(wt.active()?"Lv "+N.level+" \xB7 "+wt.title()+" \xB7 Score "+Math.round(E):jt.zone()!=="home"?"Lv "+N.level+" \xB7 "+jt.title():le())+(V.shield>1?" \xB7 \u{1F6E1} "+Math.round(V.shield):"")}let Pc=0,Ju=performance.now(),Ic=0,Os=re,sa=de,ni=Fs(0,1.3,0);function Zu(L){if(Mi)return;Pc=requestAnimationFrame(Zu);let ie=(L-Ju)/1e3,j=yi(ie,0,.05);Ju=L,Rt>0&&(Rt-=j,j*=.15),(De||s==="drive")&&Xe(ie),Vn.value+=j,En.step(j),Ei.step(j,Vn.value);let le=En.cine();if(le&&(J.jump||J.use||J.attack)&&En.advance(),rn&&rn.tick(j,Vn.value),wt&&wt.tick(j,Vn.value,le||ye),zt&&zt.tick(j,Vn.value),w>0&&(w-=j,w<=0&&!ye&&(h.style.display="none")),le&&Oi("Idle"),!ye&&!le&&!(wt&&wt.open())){V.inv-=j,V.cd-=j,V.skillCd-=j,V.dodge-=j,V.swing-=j,s==="drive"?V.drive(j):Up(j),He(j);for(let ge of rt.slice()){let Je=q.position.x-ge.g.position.x,qe=q.position.z-ge.g.position.z,It=Math.hypot(Je,qe)||1;if(ge.hit-=j,ge.slow-=j,ge.g.rotation.y=Math.atan2(Je,qe),It>ge.r+.6){let Mt=ge.v*(ge.slow>0?.5:1)*j;ge.g.position.x+=Je/It*Mt,ge.g.position.z+=qe/It*Mt,ge.kind!=="wisp"&&be(ge.g.position,ge.r*.7)}else q.position.y<1.5&&_e(ge.dmg);let pt=Math.sin(L/220+ge.g.id),Kt=ge.hit>0?1+ge.hit:1;ge.g.position.y=ge.kind==="slime"?Math.abs(pt)*.4:ge.kind==="wisp"?Math.sin(L/300+ge.g.id)*.18:Math.abs(Math.sin(L/140+ge.g.id))*.07;let un=ge.kind==="slime"?(Math.abs(pt)-.5)*.26:Math.sin(L/280+ge.g.id)*.02;ge.g.scale.set(Kt*(1-un*.6),Kt*(1+un),Kt*(1-un*.6)),ge.g.rotation.z=ge.kind==="slime"||ge.kind==="wisp"?0:Math.sin(L/140+ge.g.id)*.05}}for(let ge=mt.length-1;ge>=0;ge--){let Je=mt[ge];Je.t-=j,Je.v.y-=12*j,Je.m.position.addScaledVector(Je.v,j),Je.die&&Je.m.scale.setScalar(Math.max(.01,Je.s*Je.t/Je.die)),Je.t<=0&&(x.remove(Je.m),mt.splice(ge,1))}bt&&bt.restore(),De&&De.update(j),bt&&bt.apply(j,q),rn&&rn.pose(),wt&&wt.pose(j,Vn.value),Hu.value.copy(q.position),dt.step(ie>0?Math.min(ie,.05):0),ve.position.y=.04-q.position.y,s!=="drive"&&Le.step(j,Qt,V.swing>0,_i[V.el].c),T.position.set(q.position.x+18,30,q.position.z+12),T.target.position.copy(q.position),A.position.copy(q.position);for(let ge of wi)ge.step(j,q.position);R.position.set(q.position.x-14,12,q.position.z-18),R.target.position.copy(q.position),O.position.y=.05-q.position.y,O.rotation.z+=j*1.5,O.material.opacity=.35+Math.sin(L/300)*.15,Pe.material.opacity=V.swing>0?V.swing/.2*.8:0,Pe.rotation.z=-Math.PI/2-1.15+(1-Math.max(0,V.swing)/.2)*1.4,oe<1&&(oe+=j*2.6,$.scale.setScalar(.5+oe*5),$.material.opacity=Math.max(0,1-oe));let ne=1-Math.exp(-j*11);Os+=Math.atan2(Math.sin(re-Os),Math.cos(re-Os))*ne,sa+=(de-sa)*ne,ni.lerp(Fs(q.position.x,q.position.y*.7+1.3,q.position.z),1-Math.exp(-j*14));let me=s==="drive"?10:6.2;if(f.position.set(ni.x-Math.sin(Os)*Math.cos(sa)*me,ni.y+Math.sin(sa)*me,ni.z-Math.cos(Os)*Math.cos(sa)*me),f.lookAt(ni),le&&!(rn&&rn.camera(f))&&En.time()<30){let ge=En.time(),Je=re+2.6-ge*.16,qe=me+13-Math.min(9,ge*.8);f.position.set(ni.x-Math.sin(Je)*qe,ni.y+7-Math.min(5,ge*.45),ni.z-Math.cos(Je)*qe),f.lookAt(ni.x,ni.y+.6,ni.z)}if(le&&Xn>0&&(Xn=0,a.classList.remove("w3-ulting")),Xn>0){Xn-=j;let ge=Math.sin(Math.PI*Math.min(1,Math.max(0,1-Xn/2.4))),Je=Os+(2.4-Xn)*1.1,qe=me+12*ge;f.position.set(q.position.x-Math.sin(Je)*qe,2.5+8*ge,q.position.z-Math.cos(Je)*qe),f.lookAt(q.position.x,1.4,q.position.z),Xn<=0&&a.classList.remove("w3-ulting")}for(let ge=wn.length-1;ge>=0;ge--){let Je=wn[ge];Je.t+=j;let qe=Math.max(0,Je.t);Je.m.scale.set(1+qe*9,.25+1.5*Math.max(0,1-qe),1+qe*9),Je.m.material.opacity=Je.t<0?0:Math.max(0,.3-qe*.2),qe>1.5&&(x.remove(Je.m),Je.m.geometry.dispose(),Je.m.material.dispose(),wn.splice(ge,1))}Xt>0&&(Xt=Math.max(0,Xt-j*1.4),f.position.x+=Lt(-Xt,Xt)*.5,f.position.y+=Lt(-Xt,Xt)*.5);let Se=58+(s==="drive"?(V.speed||0)*.5:V.dodge>.5?10:0);Math.abs(f.fov-Se)>.05&&(f.fov+=(Se-f.fov)*ne,f.updateProjectionMatrix()),Ic-=j,Ic<=0&&(Ic=.15,o.textContent=Ge(),l.style.width=V.hp/V.max*100+"%",c.style.display=Bt?"none":"",s!=="city"&&t.score(Math.round(E)));for(let ge in J)delete J[ge];B.render()}function Up(L){let ie=F.x+(et.KeyD||et.ArrowRight?1:0)-(et.KeyA||et.ArrowLeft?1:0),j=-F.y+(et.KeyW||et.ArrowUp?1:0)-(et.KeyS||et.ArrowDown?1:0),le=Math.hypot(ie,j);le>1&&(ie/=le,j/=le);let ne=Fs(Math.sin(re),0,Math.cos(re)),me=Fs(-ne.z,0,ne.x),Se=ne.multiplyScalar(j).addScaledVector(me,ie),ge=Se.lengthSq()>.02;ge&&(V.face=Math.atan2(Se.x,Se.z));let Je=1-Math.exp(-L*13);V.vx=(V.vx||0)+((ge?Se.x:0)-(V.vx||0))*Je,V.vz=(V.vz||0)+((ge?Se.z:0)-(V.vz||0))*Je,J.dodge&&V.dodge<=0&&(V.dodge=.8,V.inv=.45,Y(q.position.x,.5,q.position.z,"#ffffff"));let qe=V.dodge>.55?3:1,It=5.6*L*qe;q.position.x+=(qe>1&&!ge?Math.sin(V.face):V.vx)*It,q.position.z+=(qe>1&&!ge?Math.cos(V.face):V.vz)*It,V.stepT=(V.stepT||0)-L,ge&&q.position.y===0&&V.stepT<=0&&(V.stepT=.26,Op(q.position.x,q.position.z)),be(q.position,.45);let pt=V.zone||{x:0,z:0,r:kt},Kt=q.position.x-pt.x,un=q.position.z-pt.z,Mt=Math.hypot(Kt,un);if(Mt>pt.r&&(q.position.x=pt.x+Kt*pt.r/Mt,q.position.z=pt.z+un*pt.r/Mt),J.jump&&q.position.y<=0&&(V.vy=Nt?9:7),V.vy-=18*L,Nt&&V.vy<0&&q.position.y>.3&&(z||et.Space)&&(V.vy=Math.max(V.vy,-1.6)),q.position.y=Math.max(0,q.position.y+V.vy*L),q.position.y===0&&(V.vy=0),q.rotation.y+=Math.atan2(Math.sin(V.face-q.rotation.y),Math.cos(V.face-q.rotation.y))*(1-Math.exp(-L*16)),Oi(q.position.y>.1?"Jump":ge?"Walk":"Idle"),J.swap&&(V.el=(V.el+1)%_i.length,O.material.color.set(_i[V.el].c).multiplyScalar(2),lt.swap&&(lt.swap.textContent=_i[V.el].name,lt.skill.textContent=_i[V.el].i)),J.attack&&V.cd<=0&&!Bt){let ft=wt?wt.attack():{kind:yc.sword,mult:1,elem:null},Ft=ft.kind;if(V.cd=Ft.cd,V.swing=.2,Mn&&V.chop(),!Ft.shot)Qu(Ft.range,V.atk*ft.mult,ft.elem,!0);else{let Vt=rt.map(Et=>[Et,Math.hypot(Et.g.position.x-q.position.x,Et.g.position.z-q.position.z)]).filter(Et=>Et[1]<Ft.range).sort((Et,ln)=>Et[1]-ln[1])[0];if(Vt){let Et=Vt[0].g.position;V.face=Math.atan2(Et.x-q.position.x,Et.z-q.position.z);for(let ln=1;ln<9;ln++)Y(q.position.x+(Et.x-q.position.x)*ln/9,1.1,q.position.z+(Et.z-q.position.z)*ln/9,Ft.elemental?_i[ft.elem==null?V.el:ft.elem].c:"#ffe9a8",1);k(Vt[0],V.atk*ft.mult,Ft.elemental?ft.elem==null?V.el:ft.elem:null)}}}if(J.skill&&V.skillCd<=0&&!Bt&&!(wt&&wt.field()!=="aiko"&&wt.skill())){V.skillCd=3;let ft=_i[V.el].c;oe=0,$.position.set(q.position.x,.2,q.position.z),$.material.color.set(ft).multiplyScalar(2.4);for(let Ft=0;Ft<26;Ft++){let Vt=Ft/26*6.28;Y(q.position.x+Math.sin(Vt)*3.5,.6,q.position.z+Math.cos(Vt)*3.5,ft,1)}Qu(5,V.atk*1.6,V.el,!1)}if(lt.skill&&(lt.skill.style.opacity=V.skillCd>0?.4:1),wt&&Qt.userData.id!==wt.weapon()&&(Qt.userData.id=wt.weapon(),Qt.clear(),Qt.add(..._c(Qt.userData.id).children)),Qt.visible=V.swing>0&&!(wt&&wt.field()!=="aiko"),Qt.visible&&(Qt.rotation.y=V.swing/.2*2.4-1.2),J.use&&ct(),V.builds)for(let ft in V.builds)J[ft]&&V.builds[ft]()}let Fp=new Dt({color:"#d9cdb4",transparent:!0,opacity:.4,depthWrite:!1});function Op(L,ie){for(let j=0;j<2;j++){let le=new Ie(ia.ball,Fp);le.scale.setScalar(Lt(.07,.13)),le.position.set(L+Lt(-.2,.2),.08,ie+Lt(-.2,.2)),x.add(le),mt.push({m:le,v:Fs(Lt(-.6,.6),Lt(1.4,2.4),Lt(-.6,.6)),t:.3})}}function Qu(L,ie,j,le){for(let ne of rt.slice()){let me=ne.g.position.x-q.position.x,Se=ne.g.position.z-q.position.z,ge=Math.hypot(me,Se);ge>L+ne.r||le&&ge>1.2&&(me*Math.sin(V.face)+Se*Math.cos(V.face))/ge<.25||k(ne,ie,j)}}return G(s==="drive"?"":"Loading\u2026",30),Pc=requestAnimationFrame(Zu),window.__MK_TEST&&(window.__mk3={get saga(){return rn},get romance(){return zt},get realm(){return jt},get party(){return wt},save:N,story:En,hero:q,foes:rt,P:V,press:ae,cam:f,scene:x,pipe:B}),()=>{Mi=!0,cancelAnimationFrame(Pc),fe.disconnect(),removeEventListener("keydown",Ke),removeEventListener("keyup",Re),document.fullscreenElement===a&&document.exitFullscreen(),x.traverse(L=>{L.isMesh&&!Object.values(ia).includes(L.geometry)&&L.geometry.dispose()}),b.dispose(),B.dispose(),g.dispose(),g.forceContextLoss()}}window.MKGames=window.MKGames||{};for(let[s,e]of[["aikos-quest","quest"],["dungeon-raider","dungeon"],["survival-island","survival"],["city-drive","drive"],["arena-battle","arena"],["marketerr-city","city"]])window.MKGames[s]=(t,n)=>Uy(e,t,n);})();
