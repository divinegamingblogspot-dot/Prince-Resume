(()=>{var Dp=0,Pu=1,Fp=2;var Yf=1,uh=2,Ei=3,mi=0,sn=1,cn=2,Yi=0,bs=1,qc=2,Iu=3,Lu=4,Np=5,ms=100,Up=101,Op=102,Bp=103,zp=104,Hp=200,Vp=201,Gp=202,Wp=203,Xc=204,jc=205,qp=206,Xp=207,jp=208,Yp=209,Kp=210,Zp=211,Jp=212,$p=213,Qp=214,Yc=0,Kc=1,Zc=2,sr=3,Jc=4,$c=5,Qc=6,el=7,Kf=0,em=1,tm=2,Ki=0,nm=1,im=2,sm=3,Lo=4,rm=5,Zf=6,Jf=7,Du="attached",am="detached",$f=300,rr=301,ar=302,tl=303,nl=304,Do=306,Hn=1e3,kn=1001,$r=1002,ln=1003,fh=1004;var Js=1005;var Xt=1006,Xr=1007;var ii=1008;var ki=1009,Qf=1010,ed=1011,Qr=1012,dh=1013,Zi=1014,zn=1015,Ni=1016,ph=1017,mh=1018,or=1020,td=35902,nd=1021,id=1022,_n=1023,sd=1024,rd=1025,tr=1026,cr=1027,Fo=1028,gh=1029,ad=1030,xh=1031;var bh=1033,$a=33776,Qa=33777,eo=33778,to=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,cl=37492,ll=37496,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,bl=37816,vl=37817,_l=37818,yl=37819,Ml=37820,wl=37821,no=36492,Sl=36494,El=36495,od=36283,Tl=36284,Al=36285,Rl=36286,om=2200,cm=2201,lm=2202,lr=2300,hr=2301,hc=2302,$s=2400,Qs=2401,io=2402,vh=2500,hm=2501,cd=0,No=1,da=2,um=3200,_h=3201;var yh=0,fm=1,pi="",Vt="srgb",mn="srgb-linear",Uo="linear",Ct="srgb";var Ns=7680;var Fu=519,dm=512,pm=513,mm=514,ld=515,gm=516,xm=517,bm=518,vm=519,Cl=35044;var Nu="300 es",Ri=2e3,so=2001,Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,jr=Math.PI/180,ur=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Yt(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function _m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ym(i,e,t){return i!==e?(t-i)/(e-i):0}function Yr(i,e,t){return(1-t)*i+t*e}function Mm(i,e,t,n){return Yr(i,e,1-Math.exp(-t*n))}function wm(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Am(i,e){return i+Math.random()*(e-i)}function Rm(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(Uu=i);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function km(i){return i*jr}function Pm(i){return i*ur}function Im(i){return(i&i-1)===0&&i!==0}function Lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oo={DEG2RAD:jr,RAD2DEG:ur,generateUUID:si,clamp:Yt,euclideanModulo:Mh,mapLinear:_m,inverseLerp:ym,lerp:Yr,damp:Mm,pingpong:wm,smoothstep:Sm,smootherstep:Em,randInt:Tm,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:km,radToDeg:Pm,isPowerOfTwo:Im,ceilPowerOfTwo:Lm,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:Fm,normalize:Tt,denormalize:ni},Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],g=s[0],m=s[3],f=s[6],_=s[1],b=s[4],v=s[7],T=s[2],S=s[5],w=s[8];return r[0]=a*g+o*_+c*T,r[3]=a*m+o*b+c*S,r[6]=a*f+o*v+c*w,r[1]=l*g+h*_+u*T,r[4]=l*m+h*b+u*S,r[7]=l*f+h*v+u*w,r[2]=d*g+p*_+x*T,r[5]=d*m+p*b+x*S,r[8]=d*f+p*v+x*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,x=t*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*l-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=d*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uc.makeScale(e,t)),this}rotate(e){return this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new rt;function hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){let i=ea("canvas");return i.style.display="block",i}var Ou={};function Wr(i){i in Ou||(Ou[i]=!0,console.warn(i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Om(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var bt={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Uo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bu=[.64,.33,.3,.6,.15,.06],zu=[.2126,.7152,.0722],Hu=[.3127,.329],Vu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);bt.define({[mn]:{primaries:Bu,whitePoint:Hu,transfer:Uo,toXYZ:Vu,fromXYZ:Gu,luminanceCoefficients:zu,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:Bu,whitePoint:Hu,transfer:Ct,toXYZ:Vu,fromXYZ:Gu,luminanceCoefficients:zu,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});var Us,kl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Us===void 0&&(Us=ea("canvas")),Us.width=e.width,Us.height=e.height;let n=Us.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hm=0,rn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=Xt,a=ii,o=_n,c=ki,l=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=si(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=$f;rn.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],x=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(p+1)/2,T=(f+1)/2,S=(h+d)/4,w=(u+g)/4,E=(x+m)/4;return b>v&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=w/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=E/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ro(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==p||h!==x){let m=1-o,f=c*d+l*p+h*x+u*g,_=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,f*_);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let v=o*_;if(c=c*m+d*v,l=l*m+p*v,h=h*m+x*v,u=u*m+g*v,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*p-l*d,e[t+1]=c*x+h*d+l*u-o*p,e[t+2]=l*x+h*p+o*d-c*u,e[t+3]=h*x-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"YZX":this._x=d*h*u+l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u-d*p*x;break;case"XZY":this._x=d*h*u-l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new I,Wu=new Pt,dn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Ea.subVectors(this.max,Nr),Os.subVectors(e.a,Nr),Bs.subVectors(e.b,Nr),zs.subVectors(e.c,Nr),Hi.subVectors(Bs,Os),Vi.subVectors(zs,Bs),cs.subVectors(Os,zs);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return!pc(t,Os,Bs,zs,Ea)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,Os,Bs,zs,Ea))?!1:(Ta.crossVectors(Hi,Vi),t=[Ta.x,Ta.y,Ta.z],pc(t,Os,Bs,zs,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new I,new I,new I,new I,new I,new I,new I,new I],Qn=new I,Sa=new dn,Os=new I,Bs=new I,zs=new I,Hi=new I,Vi=new I,cs=new I,Nr=new I,Ea=new I,Ta=new I,ls=new I;function pc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=e.dot(ls),l=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Vm=new dn,Ur=new I,mc=new I,Pn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(mc)),this.expandByPoint(Ur.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new I,gc=new I,Aa=new I,Gi=new I,xc=new I,Ra=new I,bc=new I,fr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gc.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Aa),o=Gi.dot(this.direction),c=-Gi.dot(Aa),l=Gi.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gc).addScaledVector(Aa,d),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){xc.subVectors(t,e),Ra.subVectors(n,e),bc.crossVectors(xc,Ra);let a=this.direction.dot(bc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);let c=o*this.direction.dot(Ra.crossVectors(Gi,Ra));if(c<0)return null;let l=o*this.direction.dot(xc.cross(Gi));if(l<0||c+l>a)return null;let h=-o*Gi.dot(bc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,p,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,p,x,g,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,p,x,g,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,x=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+x*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,x=l*h,g=l*u;t[0]=d+g*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,x=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,x=o*h,g=o*u;t[0]=c*h,t[4]=x*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Wm)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Wi.crossVectors(n,Rn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Wi.crossVectors(n,Rn)),Wi.normalize(),Ca.crossVectors(Rn,Wi),s[0]=Wi.x,s[4]=Ca.x,s[8]=Rn.x,s[1]=Wi.y,s[5]=Ca.y,s[9]=Rn.y,s[2]=Wi.z,s[6]=Ca.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],g=n[6],m=n[10],f=n[14],_=n[3],b=n[7],v=n[11],T=n[15],S=s[0],w=s[4],E=s[8],y=s[12],M=s[1],A=s[5],k=s[9],C=s[13],D=s[2],U=s[6],L=s[10],O=s[14],N=s[3],Z=s[7],$=s[11],X=s[15];return r[0]=a*S+o*M+c*D+l*N,r[4]=a*w+o*A+c*U+l*Z,r[8]=a*E+o*k+c*L+l*$,r[12]=a*y+o*C+c*O+l*X,r[1]=h*S+u*M+d*D+p*N,r[5]=h*w+u*A+d*U+p*Z,r[9]=h*E+u*k+d*L+p*$,r[13]=h*y+u*C+d*O+p*X,r[2]=x*S+g*M+m*D+f*N,r[6]=x*w+g*A+m*U+f*Z,r[10]=x*E+g*k+m*L+f*$,r[14]=x*y+g*C+m*O+f*X,r[3]=_*S+b*M+v*D+T*N,r[7]=_*w+b*A+v*U+T*Z,r[11]=_*E+b*k+v*L+T*$,r[15]=_*y+b*C+v*O+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],x=e[3],g=e[7],m=e[11],f=e[15];return x*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+g*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],x=e[12],g=e[13],m=e[14],f=e[15],_=u*m*l-g*d*l+g*c*p-o*m*p-u*c*f+o*d*f,b=x*d*l-h*m*l-x*c*p+a*m*p+h*c*f-a*d*f,v=h*g*l-x*u*l+x*o*p-a*g*p-h*o*f+a*u*f,T=x*u*c-h*g*c-x*o*d+a*g*d+h*o*m-a*u*m,S=t*_+n*b+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=_*w,e[1]=(g*d*r-u*m*r-g*s*p+n*m*p+u*s*f-n*d*f)*w,e[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*f+n*c*f)*w,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*w,e[4]=b*w,e[5]=(h*m*r-x*d*r+x*s*p-t*m*p-h*s*f+t*d*f)*w,e[6]=(x*c*r-a*m*r-x*s*l+t*m*l+a*s*f-t*c*f)*w,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*w,e[8]=v*w,e[9]=(x*u*r-h*g*r-x*n*p+t*g*p+h*n*f-t*u*f)*w,e[10]=(a*g*r-x*o*r+x*n*l-t*g*l-a*n*f+t*o*f)*w,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*w,e[12]=T*w,e[13]=(h*g*s-x*u*s+x*n*d-t*g*d-h*n*m+t*u*m)*w,e[14]=(x*o*s-a*g*s-x*n*c+t*g*c+a*n*m-t*o*m)*w,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,x=r*u,g=a*h,m=a*u,f=o*u,_=c*l,b=c*h,v=c*u,T=n.x,S=n.y,w=n.z;return s[0]=(1-(g+f))*T,s[1]=(p+v)*T,s[2]=(x-b)*T,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+f))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(x+b)*w,s[9]=(m-_)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,h=1/a,u=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ri){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(o===Ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===so)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ri){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,p=(n+s)*h,x,g;if(o===Ri)x=(a+r)*u,g=-2*u;else if(o===so)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new I,ei=new Ke,Gm=new I(0,0,0),Wm=new I(1,1,1),Wi=new I,Ca=new I,Rn=new I,qu=new Ke,Xu=new Pt,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,ju=new I,Vs=new Pt,yi=new Ke,ka=new I,Or=new I,Xm=new I,jm=new Pt,Yu=new I(1,0,0),Ku=new I(0,1,0),Zu=new I(0,0,1),Ju={type:"added"},Ym={type:"removed"},Gs={type:"childadded",child:null},vc={type:"childremoved",child:null},Ht=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Gn,n=new Pt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new rt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Yu,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yu,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Or,ka,this.up):yi.lookAt(ka,Or,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(yi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new I(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new I,Mi=new I,_c=new I,wi=new I,Ws=new I,qs=new I,$u=new I,yc=new I,Mc=new I,wc=new I,Sc=new ot,Ec=new ot,Tc=new ot,gs=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Mi.subVectors(n,t),_c.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Mi),c=ti.dot(_c),l=Mi.dot(Mi),h=Mi.dot(_c),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Sc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Mi.subVectors(e,t),ti.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ti.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),qs.subVectors(r,n),yc.subVectors(e,n);let c=Ws.dot(yc),l=qs.dot(yc);if(c<=0&&l<=0)return t.copy(n);Mc.subVectors(e,s);let h=Ws.dot(Mc),u=qs.dot(Mc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ws,a);wc.subVectors(e,r);let p=Ws.dot(wc),x=qs.dot(wc);if(x>=0&&p<=x)return t.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(qs,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return $u.subVectors(r,s),o=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector($u,o);let f=1/(m+g+d);return a=g*f,o=d*f,t.copy(n).addScaledVector(Ws,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Mh(e,1),t=Yt(t,0,1),n=Yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ac(a,r,e+1/3),this.g=Ac(a,r,e),this.b=Ac(a,r,e-1/3)}return bt.toWorkingColorSpace(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return bt.fromWorkingColorSpace(fn.copy(this),e),Math.round(Yt(fn.r*255,0,255))*65536+Math.round(Yt(fn.g*255,0,255))*256+Math.round(Yt(fn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Vt){bt.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Pa);let n=Yr(qi.h,Pa.h,t),s=Yr(qi.s,Pa.s,t),r=Yr(qi.l,Pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ce;Ce.NAMES=ud;var Km=0,yn=class extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=si(),this.name="",this.blending=bs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=jc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xc&&(n.blendSrc=this.blendSrc),this.blendDst!==jc&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pn=class extends yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ai=Zm();function Zm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Jm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Yt(i,-65504,65504),Ai.floatView[0]=i;let e=Ai.uint32View[0],t=e>>23&511;return Ai.baseTable[t]+((e&8388607)>>Ai.shiftTable[t])}function $m(i){let e=i>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[e]+(i&1023)]+Ai.exponentTable[e],Ai.floatView[0]}var fd={toHalfFloat:Jm,fromHalfFloat:$m},qt=new I,Ia=new Ne,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var dr=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qm=0,Bn=new Ke,Rc=new Ht,Xs=new I,Cn=new dn,Br=new dn,nn=new I,It=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?lo:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Cn.min,Br.min),Cn.expandByPoint(nn),nn.addVectors(Cn.max,Br.max),Cn.expandByPoint(nn)):(Cn.expandByPoint(Br.min),Cn.expandByPoint(Br.max))}Cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)nn.fromBufferAttribute(o,l),c&&(Xs.fromBufferAttribute(e,l),nn.add(Xs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new I,c[E]=new I;let l=new I,h=new I,u=new I,d=new Ne,p=new Ne,x=new Ne,g=new I,m=new I;function f(E,y,M){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),x.sub(d);let A=1/(p.x*x.y-x.x*p.y);isFinite(A)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(A),o[E].add(g),o[y].add(g),o[M].add(g),c[E].add(m),c[y].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,y=_.length;E<y;++E){let M=_[E],A=M.start,k=M.count;for(let C=A,D=A+k;C<D;C+=3)f(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new I,v=new I,T=new I,S=new I;function w(E){T.fromBufferAttribute(s,E),S.copy(T);let y=o[E];b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(S,y);let A=v.dot(c[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,A)}for(let E=0,y=_.length;E<y;++E){let M=_[E],A=M.start,k=M.count;for(let C=A,D=A+k;C<D;C+=3)w(e.getX(C+0)),w(e.getX(C+1)),w(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let f=0;f<h;f++)d[x++]=l[p++]}return new ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qu=new Ke,hs=new fr,La=new Pn,ef=new I,Da=new I,Fa=new I,Na=new I,Cc=new I,Ua=new I,tf=new I,Oa=new I,mt=class extends Ht{constructor(e=new It,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Cc.fromBufferAttribute(u,e),a?Ua.addScaledVector(Cc,h):Ua.addScaledVector(Cc.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(La.containsPoint(hs.origin)===!1&&(hs.intersectSphere(La,ef)===null||hs.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,T=b;v<T;v+=3){let S=o.getX(v),w=o.getX(v+1),E=o.getX(v+2);s=Ba(this,f,e,n,l,h,u,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let _=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=Ba(this,a,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,T=b;v<T;v+=3){let S=v,w=v+1,E=v+2;s=Ba(this,f,e,n,l,h,u,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let _=m,b=m+1,v=m+2;s=Ba(this,a,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(i,e,t,n,s,r,a,o){let c;if(e.side===sn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===mi,o),c===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Oa);return l<t.near||l>t.far?null:{distance:l,point:Oa.clone(),object:i}}function Ba(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Da),i.getVertexPosition(c,Fa),i.getVertexPosition(l,Na);let h=e0(i,e,t,n,Da,Fa,Na,tf);if(h){let u=new I;gs.getBarycoord(tf,Da,Fa,Na,u),s&&(h.uv=gs.getInterpolatedAttribute(s,o,c,l,u,new Ne)),r&&(h.uv1=gs.getInterpolatedAttribute(r,o,c,l,u,new Ne)),a&&(h.normal=gs.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};gs.getNormal(Da,Fa,Na,d.normal),h.face=d,h.barycoord=u}return h}var Zt=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function x(g,m,f,_,b,v,T,S,w,E,y){let M=v/w,A=T/E,k=v/2,C=T/2,D=S/2,U=w+1,L=E+1,O=0,N=0,Z=new I;for(let $=0;$<L;$++){let X=$*A-C;for(let se=0;se<U;se++){let pe=se*M-k;Z[g]=pe*_,Z[m]=X*b,Z[f]=D,l.push(Z.x,Z.y,Z.z),Z[g]=0,Z[m]=0,Z[f]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(se/w),u.push(1-$/E),O+=1}}for(let $=0;$<E;$++)for(let X=0;X<w;X++){let se=d+X+U*$,pe=d+X+U*($+1),z=d+(X+1)+U*($+1),te=d+(X+1)+U*$;c.push(se,pe,te),c.push(pe,z,te),N+=6}o.addGroup(p,N,y),p+=N,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let s in n)e[s]=n[s]}return e}function t0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var pd={clone:pr,merge:vn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ho=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new I,nf=new Ne,sf=new Ne,Kt=class extends ho{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Ys=1,Il=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(js,Ys,e,t);s.layers=this.layers,this.add(s);let r=new Kt(js,Ys,e,t);r.layers=this.layers,this.add(r);let a=new Kt(js,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Kt(js,Ys,e,t);o.layers=this.layers,this.add(o);let c=new Kt(js,Ys,e,t);c.layers=this.layers,this.add(c);let l=new Kt(js,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},uo=class extends rn{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:rr,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Yi});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Xt),new Il(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},kc=new I,s0=new I,r0=new rt,Ti=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kc.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),s=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Pn,za=new I,ta=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],f=s[12],_=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-p,v-f).normalize(),n[1].setComponents(c+r,d+l,m+p,v+f).normalize(),n[2].setComponents(c+a,d+h,m+x,v+_).normalize(),n[3].setComponents(c-a,d-h,m-x,v-_).normalize(),n[4].setComponents(c-o,d-u,m-g,v-b).normalize(),t===Ri)n[5].setComponents(c+o,d+u,m+g,v+b).normalize();else if(t===so)n[5].setComponents(o,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function md(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a0(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var na=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],x=[],g=[],m=[];for(let f=0;f<h;f++){let _=f*d-a;for(let b=0;b<l;b++){let v=b*u-r;x.push(v,-_,0),g.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let b=_+l*f,v=_+l*(f+1),T=_+1+l*(f+1),S=_+1+l*f;p.push(b,v,S),p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:o0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:b0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:k0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:F0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:H0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:q0,fog_fragment:X0,fog_pars_fragment:j0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:K0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:$0,lights_toon_fragment:eg,lights_toon_pars_fragment:tg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:cg,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:fg,map_fragment:dg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:bg,morphinstance_vertex:vg,morphcolor_vertex:_g,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:wg,normal_fragment_begin:Sg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Fg,premultiplied_alpha_fragment:Ng,project_vertex:Ug,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Wg,shadowmask_pars_fragment:qg,skinbase_vertex:Xg,skinning_pars_vertex:jg,skinning_vertex:Yg,skinnormal_vertex:Kg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:$g,tonemapping_pars_fragment:Qg,transmission_fragment:ex,transmission_pars_fragment:tx,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:cx,backgroundCube_frag:lx,cube_vert:hx,cube_frag:ux,depth_vert:fx,depth_frag:dx,distanceRGBA_vert:px,distanceRGBA_frag:mx,equirect_vert:gx,equirect_frag:xx,linedashed_vert:bx,linedashed_frag:vx,meshbasic_vert:_x,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:wx,meshmatcap_vert:Sx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:kx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Dx,points_frag:Fx,shadow_vert:Nx,shadow_frag:Ux,sprite_vert:Ox,sprite_frag:Bx},Re={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},di={basic:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:vn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:vn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ce(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:vn([Re.points,Re.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:vn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:vn([Re.common,Re.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:vn([Re.sprite,Re.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:vn([Re.common,Re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:vn([Re.lights,Re.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};di.physical={uniforms:vn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ha={r:0,b:0,g:0},fs=new Gn,zx=new Ke;function Hx(i,e,t,n,s,r,a){let o=new Ce(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function x(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function g(_){let b=!1,v=x(_);v===null?f(o,c):v&&v.isColor&&(f(v,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,b){let v=x(b);v&&(v.isCubeTexture||v.mapping===Do)?(h===void 0&&(h=new mt(new Zt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:pr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fs.copy(b.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(fs)),h.material.toneMapped=bt.getTransfer(v.colorSpace)!==Ct,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new mt(new na(2,2),new In({name:"BackgroundMaterial",uniforms:pr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=bt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,b){_.getRGB(Ha,dd(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(o,c)},render:g,addToRenderList:m}}function Vx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,A,k,C,D){let U=!1,L=u(C,k,A);r!==L&&(r=L,l(r.object)),U=p(M,C,k,D),U&&x(M,C,k,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(M,A,k,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,A,k){let C=k.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let U=D[A.id];U===void 0&&(U={},D[A.id]=U);let L=U[C];return L===void 0&&(L=d(c()),U[C]=L),L}function d(M){let A=[],k=[],C=[];for(let D=0;D<t;D++)A[D]=0,k[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:k,attributeDivisors:C,object:M,attributes:{},index:null}}function p(M,A,k,C){let D=r.attributes,U=A.attributes,L=0,O=k.getAttributes();for(let N in O)if(O[N].location>=0){let $=D[N],X=U[N];if(X===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),$===void 0||$.attribute!==X||X&&$.data!==X.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function x(M,A,k,C){let D={},U=A.attributes,L=0,O=k.getAttributes();for(let N in O)if(O[N].location>=0){let $=U[N];$===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let X={};X.attribute=$,$&&$.data&&(X.data=$.data),D[N]=X,L++}r.attributes=D,r.attributesNum=L,r.index=C}function g(){let M=r.newAttributes;for(let A=0,k=M.length;A<k;A++)M[A]=0}function m(M){f(M,0)}function f(M,A){let k=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;k[M]=1,C[M]===0&&(i.enableVertexAttribArray(M),C[M]=1),D[M]!==A&&(i.vertexAttribDivisor(M,A),D[M]=A)}function _(){let M=r.newAttributes,A=r.enabledAttributes;for(let k=0,C=A.length;k<C;k++)A[k]!==M[k]&&(i.disableVertexAttribArray(k),A[k]=0)}function b(M,A,k,C,D,U,L){L===!0?i.vertexAttribIPointer(M,A,k,D,U):i.vertexAttribPointer(M,A,k,C,D,U)}function v(M,A,k,C){g();let D=C.attributes,U=k.getAttributes(),L=A.defaultAttributeValues;for(let O in U){let N=U[O];if(N.location>=0){let Z=D[O];if(Z===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let $=Z.normalized,X=Z.itemSize,se=e.get(Z);if(se===void 0)continue;let pe=se.buffer,z=se.type,te=se.bytesPerElement,G=z===i.INT||z===i.UNSIGNED_INT||Z.gpuType===dh;if(Z.isInterleavedBufferAttribute){let J=Z.data,be=J.stride,Ee=Z.offset;if(J.isInstancedInterleavedBuffer){for(let K=0;K<N.locationSize;K++)f(N.location+K,J.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<N.locationSize;K++)m(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let K=0;K<N.locationSize;K++)b(N.location+K,X/N.locationSize,z,$,be*te,(Ee+X/N.locationSize*K)*te,G)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)f(N.location+J,Z.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let J=0;J<N.locationSize;J++)b(N.location+J,X/N.locationSize,z,$,X*te,X/N.locationSize*J*te,G)}}else if(L!==void 0){let $=L[O];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(N.location,$);break;case 3:i.vertexAttrib3fv(N.location,$);break;case 4:i.vertexAttrib4fv(N.location,$);break;default:i.vertexAttrib1fv(N.location,$)}}}}_()}function T(){E();for(let M in n){let A=n[M];for(let k in A){let C=A[k];for(let D in C)h(C[D].object),delete C[D];delete A[k]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let k in A){let C=A[k];for(let D in C)h(C[D].object),delete C[D];delete A[k]}delete n[M.id]}function w(M){for(let A in n){let k=n[A];if(k[M.id]===void 0)continue;let C=k[M.id];for(let D in C)h(C[D].object),delete C[D];delete k[M.id]}}function E(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Gx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Wx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==_n&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let E=w===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ki&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function qx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ti,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,b=_*4,v=f.clippingState||null;c.value=v,v=h(x,d,b,p);for(let T=0;T!==b;++T)v[T]=t[T];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let f=p+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==g;++b,v+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Xx(i){let e=new WeakMap;function t(a,o){return o===tl?a.mapping=rr:o===nl&&(a.mapping=ar),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===tl||o===nl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ll(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vs=class extends ho{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},er=4,rf=[.125,.215,.35,.446,.526,.582],xs=20,Pc=new vs,af=new Ce,Ic=null,Lc=0,Dc=0,Fc=!1,ps=(1+Math.sqrt(5))/2,Ks=1/ps,of=[new I(-ps,Ks,0),new I(ps,Ks,0),new I(-Ks,0,ps),new I(Ks,0,ps),new I(0,ps,-Ks),new I(0,ps,Ks),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Lc,Dc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Ni,format:_n,colorSpace:mn,depthBuffer:!1},s=cf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jx(r)),this._blurMaterial=Yx(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Pc)}_sceneToCubeUV(e,t,n,s){let o=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(af),h.toneMapping=Ki,h.autoClear=!1;let p=new pn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),x=new mt(new Zt,p),g=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(af),g=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):_===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;Va(s,_*b,f>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===rr||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Va(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Pc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=of[(s-r-1)%of.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xs-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let f=[],_=0;for(let w=0;w<xs;++w){let E=w/g,y=Math.exp(-E*E/2);f.push(y),w===0?_+=y:w<m&&(_+=2*y)}for(let w=0;w<f.length;w++)f[w]=f[w]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-n;let v=this._sizeLods[s],T=3*v*(s>b-er?s-b+er:0),S=4*(this._cubeSize-v);Va(t,T,S,3*v,2*v),c.setRenderTarget(t),c.render(u,Pc)}};function jx(i){let e=[],t=[],n=[],s=i,r=i-er+1+rf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-er?c=rf[a-i+er-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,f=1,_=new Float32Array(g*x*p),b=new Float32Array(m*x*p),v=new Float32Array(f*x*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,E=S>2?0:-1,y=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];_.set(y,g*x*S),b.set(d,m*x*S);let M=[S,S,S,S,S,S];v.set(M,f*x*S)}let T=new It;T.setAttribute("position",new ut(_,g)),T.setAttribute("uv",new ut(b,m)),T.setAttribute("faceIndex",new ut(v,f)),e.push(T),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cf(i,e,t){let n=new Vn(i,e,t);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Yx(i,e,t){let n=new Float32Array(xs),s=new I(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function lf(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function hf(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function Kx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===tl||c===nl,h=c===rr||c===ar;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new mr(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new mr(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jx(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,f=g.length;m<f;m++)e.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let m=0,f=g.length;m<f;m++)e.update(g[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let b=0,v=_.length;b<v;b+=3){let T=_[b+0],S=_[b+1],w=_[b+2];d.push(T,S,S,w,w,T)}}else if(x!==void 0){let _=x.array;g=x.version;for(let b=0,v=_.length/3-1;b<v;b+=3){let T=b+0,S=b+1,w=b+2;d.push(T,S,S,w,w,T)}}else return;let m=new(hd(d)?lo:dr)(d,1);m.version=g;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function $x(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,d*a,x),t.update(p,n,x))}function h(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,n,1)}function u(d,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,g,0,x);let f=0;for(let _=0;_<x;_++)f+=p[_]*g[_];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function e1(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let y=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let v=o.attributes.position.count*b,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*u),w=new ao(S,v,T,u);w.type=zn,w.needsUpdate=!0;let E=b*4;for(let M=0;M<u;M++){let A=m[M],k=f[M],C=_[M],D=v*T*4*M;for(let U=0;U<A.count;U++){let L=U*E;p===!0&&(s.fromBufferAttribute(A,U),S[D+L+0]=s.x,S[D+L+1]=s.y,S[D+L+2]=s.z,S[D+L+3]=0),x===!0&&(s.fromBufferAttribute(k,U),S[D+L+4]=s.x,S[D+L+5]=s.y,S[D+L+6]=s.z,S[D+L+7]=0),g===!0&&(s.fromBufferAttribute(C,U),S[D+L+8]=s.x,S[D+L+9]=s.y,S[D+L+10]=s.z,S[D+L+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new Ne(v,T)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function t1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var ia=class extends rn{constructor(e,t,n,s,r,a,o,c,l,h=tr){if(h!==tr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===tr&&(n=Zi),n===void 0&&h===cr&&(n=or),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gd=new rn,uf=new ia(1,1),xd=new ao,bd=new oo,vd=new uo,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bo(i,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function a1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),$t(t,n)}}function o1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),$t(t,n)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),$t(t,n)}}function l1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function d1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function x1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uf.compareFunction=ld,r=uf):r=gd,t.setTexture2D(e||r,s)}function b1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bd,s)}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vd,s)}function _1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function y1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return a1;case 35675:return o1;case 35676:return c1;case 5124:case 35670:return l1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return _1}}function M1(i,e){i.uniform1fv(this.addr,e)}function w1(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function S1(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function E1(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function T1(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A1(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R1(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C1(i,e){i.uniform1iv(this.addr,e)}function k1(i,e){i.uniform2iv(this.addr,e)}function P1(i,e){i.uniform3iv(this.addr,e)}function I1(i,e){i.uniform4iv(this.addr,e)}function L1(i,e){i.uniform1uiv(this.addr,e)}function D1(i,e){i.uniform2uiv(this.addr,e)}function F1(i,e){i.uniform3uiv(this.addr,e)}function N1(i,e){i.uniform4uiv(this.addr,e)}function U1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||gd,r[a])}function O1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bd,r[a])}function B1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||vd,r[a])}function z1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xd,r[a])}function H1(i){switch(i){case 5126:return M1;case 35664:return w1;case 35665:return S1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return k1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return F1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}},Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H1(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function xf(i,e){i.seq.push(e),i.map[e.id]=e}function V1(i,e,t){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){xf(t,l===void 0?new Dl(o,i,e):new Fl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Nl(o),xf(t,u)),t=u}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);V1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var G1=37297,W1=0;function q1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vf=new rt;function X1(i){bt._getMatrix(vf,bt.workingColorSpace,i);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+q1(i.getShaderSource(e),a)}else return s}function j1(i,e){let t=X1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y1(i,e){let t;switch(e){case nm:t="Linear";break;case im:t="Reinhard";break;case sm:t="Cineon";break;case Lo:t="ACESFilmic";break;case Zf:t="AgX";break;case Jf:t="Neutral";break;case rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ga=new I;function K1(){bt.getLuminanceCoefficients(Ga);let i=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function J1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qr(i){return i!==""}function yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(Q1,tb)}var eb=new Map;function tb(i,e){let t=st[e];if(t===void 0){let n=eb.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}var nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(nb,ib)}function ib(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function rb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case ar:e="ENVMAP_TYPE_CUBE";break;case Do:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ab(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function ob(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kf:e="ENVMAP_BLENDING_MULTIPLY";break;case em:e="ENVMAP_BLENDING_MIX";break;case tm:e="ENVMAP_BLENDING_ADD";break}return e}function cb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sb(t),l=rb(t),h=ab(t),u=ob(t),d=cb(t),p=Z1(t),x=J1(r),g=s.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),f.length>0&&(f+=`
`)):(m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),f=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?st.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,j1("linearToOutputTexel",t.outputColorSpace),K1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=Ul(a),a=yf(a,t),a=Mf(a,t),o=Ul(o),o=yf(o,t),o=Mf(o,t),a=wf(a),o=wf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=_+m+a,v=_+f+o,T=bf(s,s.VERTEX_SHADER,b),S=bf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,T),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(g).trim(),C=s.getShaderInfoLog(T).trim(),D=s.getShaderInfoLog(S).trim(),U=!0,L=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,S);else{let O=_f(s,T,"vertex"),N=_f(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+O+`
`+N)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(C===""||D==="")&&(L=!1);L&&(A.diagnostics={runnable:U,programLog:k,vertexShader:{log:C,prefix:m},fragmentShader:{log:D,prefix:f}})}s.deleteShader(T),s.deleteShader(S),E=new ir(s,g),y=$1(s,g)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,G1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var hb=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bl(e),t.set(e,n)),n}},Bl=class{constructor(e){this.id=hb++,this.code=e,this.usedTimes=0}};function ub(i,e,t,n,s,r,a){let o=new co,c=new Ol,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,A,k,C){let D=k.fog,U=C.geometry,L=y.isMeshStandardMaterial?k.environment:null,O=(y.isMeshStandardMaterial?t:e).get(y.envMap||L),N=O&&O.mapping===Do?O.image.height:null,Z=x[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,X=$!==void 0?$.length:0,se=0;U.morphAttributes.position!==void 0&&(se=1),U.morphAttributes.normal!==void 0&&(se=2),U.morphAttributes.color!==void 0&&(se=3);let pe,z,te,G;if(Z){let _t=di[Z];pe=_t.vertexShader,z=_t.fragmentShader}else pe=y.vertexShader,z=y.fragmentShader,c.update(y),te=c.getVertexShaderID(y),G=c.getFragmentShaderID(y);let J=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ee=C.isInstancedMesh===!0,K=C.isBatchedMesh===!0,Le=!!y.map,Pe=!!y.matcap,et=!!O,V=!!y.aoMap,lt=!!y.lightMap,ke=!!y.bumpMap,Ye=!!y.normalMap,Ge=!!y.displacementMap,ct=!!y.emissiveMap,Ue=!!y.metalnessMap,F=!!y.roughnessMap,R=y.anisotropy>0,j=y.clearcoat>0,Q=y.dispersion>0,ie=y.iridescence>0,re=y.sheen>0,Ie=y.transmission>0,ge=R&&!!y.anisotropyMap,ne=j&&!!y.clearcoatMap,ve=j&&!!y.clearcoatNormalMap,me=j&&!!y.clearcoatRoughnessMap,ue=ie&&!!y.iridescenceMap,xe=ie&&!!y.iridescenceThicknessMap,Te=re&&!!y.sheenColorMap,we=re&&!!y.sheenRoughnessMap,$e=!!y.specularMap,Oe=!!y.specularColorMap,qe=!!y.specularIntensityMap,H=Ie&&!!y.transmissionMap,_e=Ie&&!!y.thicknessMap,ee=!!y.gradientMap,ae=!!y.alphaMap,Se=y.alphaTest>0,ye=!!y.alphaHash,Ze=!!y.extensions,St=Ki;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(St=i.toneMapping);let Ot={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:pe,fragmentShader:z,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:G,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:K,batchingColor:K&&C._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&C.instanceColor!==null,instancingMorph:Ee&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:mn,alphaToCoverage:!!y.alphaToCoverage,map:Le,matcap:Pe,envMap:et,envMapMode:et&&O.mapping,envMapCubeUVHeight:N,aoMap:V,lightMap:lt,bumpMap:ke,normalMap:Ye,displacementMap:d&&Ge,emissiveMap:ct,normalMapObjectSpace:Ye&&y.normalMapType===fm,normalMapTangentSpace:Ye&&y.normalMapType===yh,metalnessMap:Ue,roughnessMap:F,anisotropy:R,anisotropyMap:ge,clearcoat:j,clearcoatMap:ne,clearcoatNormalMap:ve,clearcoatRoughnessMap:me,dispersion:Q,iridescence:ie,iridescenceMap:ue,iridescenceThicknessMap:xe,sheen:re,sheenColorMap:Te,sheenRoughnessMap:we,specularMap:$e,specularColorMap:Oe,specularIntensityMap:qe,transmission:Ie,transmissionMap:H,thicknessMap:_e,gradientMap:ee,opaque:y.transparent===!1&&y.blending===bs&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:Se,alphaHash:ye,combine:y.combine,mapUv:Le&&g(y.map.channel),aoMapUv:V&&g(y.aoMap.channel),lightMapUv:lt&&g(y.lightMap.channel),bumpMapUv:ke&&g(y.bumpMap.channel),normalMapUv:Ye&&g(y.normalMap.channel),displacementMapUv:Ge&&g(y.displacementMap.channel),emissiveMapUv:ct&&g(y.emissiveMap.channel),metalnessMapUv:Ue&&g(y.metalnessMap.channel),roughnessMapUv:F&&g(y.roughnessMap.channel),anisotropyMapUv:ge&&g(y.anisotropyMap.channel),clearcoatMapUv:ne&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(y.sheenRoughnessMap.channel),specularMapUv:$e&&g(y.specularMap.channel),specularColorMapUv:Oe&&g(y.specularColorMap.channel),specularIntensityMapUv:qe&&g(y.specularIntensityMap.channel),transmissionMapUv:H&&g(y.transmissionMap.channel),thicknessMapUv:_e&&g(y.thicknessMap.channel),alphaMapUv:ae&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ye||R),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Le||ae),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:Le&&y.map.isVideoTexture===!0&&bt.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:ct&&y.emissiveMap.isVideoTexture===!0&&bt.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ze&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&y.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function f(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(_(M,y),b(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){let M=x[y.type],A;if(M){let k=di[M];A=pd.clone(k.uniforms)}else A=y.uniforms;return A}function T(y,M){let A;for(let k=0,C=h.length;k<C;k++){let D=h[k];if(D.cacheKey===M){A=D,++A.usedTimes;break}}return A===void 0&&(A=new lb(i,M,y,r),h.push(A)),A}function S(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function w(y){c.remove(y)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:E}}function fb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function db(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,x,g,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),e++,f}function o(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||db),n.length>1&&n.sort(d||Ef),s.length>1&&s.sort(d||Ef)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function pb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Tf,i.set(n,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function gb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xb=0;function bb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vb(i){let e=new mb,t=gb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Ke,a=new Ke;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,x=0,g=0,m=0,f=0,_=0,b=0,v=0,T=0,S=0,w=0;l.sort(bb);for(let y=0,M=l.length;y<M;y++){let A=l[y],k=A.color,C=A.intensity,D=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=k.r*C,u+=k.g*C,d+=k.b*C;else if(A.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(A.sh.coefficients[L],C);w++}else if(A.isDirectionalLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,N=t.get(A);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=A.shadow.matrix,_++}n.directional[p]=L,p++}else if(A.isSpotLight){let L=e.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(k).multiplyScalar(C),L.distance=D,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,n.spot[g]=L;let O=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,O.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[g]=O.matrix,A.castShadow){let N=t.get(A);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=U,v++}g++}else if(A.isRectAreaLight){let L=e.get(A);L.color.copy(k).multiplyScalar(C),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=L,m++}else if(A.isPointLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let O=A.shadow,N=t.get(A);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,n.pointShadow[x]=N,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=A.shadow.matrix,b++}n.point[x]=L,x++}else if(A.isHemisphereLight){let L=e.get(A);L.skyColor.copy(A.color).multiplyScalar(C),L.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[f]=L,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==p||E.pointLength!==x||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==_||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,E.directionalLength=p,E.pointLength=x,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=_,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=w,n.version=xb++)}function c(l,h){let u=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let b=l[f];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Af(i){let e=new vb(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function _b(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Af(i),e.set(s,[o])):r>=a.length?(o=new Af(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sa=class extends yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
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
}`;function wb(i,e,t){let n=new ta,s=new Ne,r=new Ne,a=new ot,o=new sa({depthPacking:_h}),c=new zl,l={},h=t.maxTextureSize,u={[mi]:sn,[sn]:mi,[cn]:cn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:yb,fragmentShader:Mb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new It;x.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let f=this.type;this.render=function(S,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Yi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let C=f!==Ei&&this.type===Ei,D=f===Ei&&this.type!==Ei;for(let U=0,L=S.length;U<L;U++){let O=S[U],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Z=N.getFrameExtents();if(s.multiply(Z),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,N.mapSize.y=r.y)),N.map===null||C===!0||D===!0){let X=this.type!==Ei?{minFilter:ln,magFilter:ln}:{};N.map!==null&&N.map.dispose(),N.map=new Vn(s.x,s.y,X),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let $=N.getViewportCount();for(let X=0;X<$;X++){let se=N.getViewport(X);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),k.viewport(a),N.updateMatrices(O,X),n=N.getFrustum(),v(w,E,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===Ei&&_(N,E),N.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,A)};function _(S,w){let E=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,E,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,E,p,g,null)}function b(S,w,E,y){let M=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=E.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let k=M.uuid,C=w.uuid,D=l[k];D===void 0&&(D={},l[k]=D);let U=D[C];U===void 0&&(U=M.clone(),D[C]=U,w.addEventListener("dispose",T)),M=U}if(M.visible=w.visible,M.wireframe=w.wireframe,y===Ei?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=E}return M}function v(S,w,E,y,M){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ei)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let C=e.update(S),D=S.material;if(Array.isArray(D)){let U=C.groups;for(let L=0,O=U.length;L<O;L++){let N=U[L],Z=D[N.materialIndex];if(Z&&Z.visible){let $=b(S,Z,y,M);S.onBeforeShadow(i,S,w,E,C,$,N),i.renderBufferDirect(E,null,C,$,S,N),S.onAfterShadow(i,S,w,E,C,$,N)}}}else if(D.visible){let U=b(S,D,y,M);S.onBeforeShadow(i,S,w,E,C,U,null),i.renderBufferDirect(E,null,C,U,S,null),S.onAfterShadow(i,S,w,E,C,U,null)}}let k=S.children;for(let C=0,D=k.length;C<D;C++)v(k[C],w,E,y,M)}function T(S){S.target.removeEventListener("dispose",T);for(let E in l){let y=l[E],M=S.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var Sb={[Yc]:Kc,[Zc]:Qc,[Jc]:el,[sr]:$c,[Kc]:Yc,[Qc]:Zc,[el]:Jc,[$c]:sr};function Eb(i,e){function t(){let H=!1,_e=new ot,ee=null,ae=new ot(0,0,0,0);return{setMask:function(Se){ee!==Se&&!H&&(i.colorMask(Se,Se,Se,Se),ee=Se)},setLocked:function(Se){H=Se},setClear:function(Se,ye,Ze,St,Ot){Ot===!0&&(Se*=St,ye*=St,Ze*=St),_e.set(Se,ye,Ze,St),ae.equals(_e)===!1&&(i.clearColor(Se,ye,Ze,St),ae.copy(_e))},reset:function(){H=!1,ee=null,ae.set(-1,0,0,0)}}}function n(){let H=!1,_e=!1,ee=null,ae=null,Se=null;return{setReversed:function(ye){if(_e!==ye){let Ze=e.get("EXT_clip_control");_e?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let St=Se;Se=null,this.setClear(St)}_e=ye},getReversed:function(){return _e},setTest:function(ye){ye?J(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ye){ee!==ye&&!H&&(i.depthMask(ye),ee=ye)},setFunc:function(ye){if(_e&&(ye=Sb[ye]),ae!==ye){switch(ye){case Yc:i.depthFunc(i.NEVER);break;case Kc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Jc:i.depthFunc(i.EQUAL);break;case $c:i.depthFunc(i.GEQUAL);break;case Qc:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ye}},setLocked:function(ye){H=ye},setClear:function(ye){Se!==ye&&(_e&&(ye=1-ye),i.clearDepth(ye),Se=ye)},reset:function(){H=!1,ee=null,ae=null,Se=null,_e=!1}}}function s(){let H=!1,_e=null,ee=null,ae=null,Se=null,ye=null,Ze=null,St=null,Ot=null;return{setTest:function(_t){H||(_t?J(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(_t){_e!==_t&&!H&&(i.stencilMask(_t),_e=_t)},setFunc:function(_t,en,Un){(ee!==_t||ae!==en||Se!==Un)&&(i.stencilFunc(_t,en,Un),ee=_t,ae=en,Se=Un)},setOp:function(_t,en,Un){(ye!==_t||Ze!==en||St!==Un)&&(i.stencilOp(_t,en,Un),ye=_t,Ze=en,St=Un)},setLocked:function(_t){H=_t},setClear:function(_t){Ot!==_t&&(i.clearStencil(_t),Ot=_t)},reset:function(){H=!1,_e=null,ee=null,ae=null,Se=null,ye=null,Ze=null,St=null,Ot=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,_=null,b=null,v=null,T=null,S=null,w=new Ce(0,0,0),E=0,y=!1,M=null,A=null,k=null,C=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,O=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),L=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),L=O>=2);let Z=null,$={},X=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),pe=new ot().fromArray(X),z=new ot().fromArray(se);function te(H,_e,ee,ae){let Se=new Uint8Array(4),ye=i.createTexture();i.bindTexture(H,ye),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ee;Ze++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(_e+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return ye}let G={};G[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(sr),ke(!1),Ye(Pu),J(i.CULL_FACE),V(Yi);function J(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function be(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Ee(H,_e){return u[H]!==_e?(i.bindFramebuffer(H,_e),u[H]=_e,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function K(H,_e){let ee=p,ae=!1;if(H){ee=d.get(_e),ee===void 0&&(ee=[],d.set(_e,ee));let Se=H.textures;if(ee.length!==Se.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ze=Se.length;ye<Ze;ye++)ee[ye]=i.COLOR_ATTACHMENT0+ye;ee.length=Se.length,ae=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ee)}function Le(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let Pe={[ms]:i.FUNC_ADD,[Up]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};Pe[Bp]=i.MIN,Pe[zp]=i.MAX;let et={[Hp]:i.ZERO,[Vp]:i.ONE,[Gp]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[Kp]:i.SRC_ALPHA_SATURATE,[jp]:i.DST_COLOR,[qp]:i.DST_ALPHA,[Wp]:i.ONE_MINUS_SRC_COLOR,[jc]:i.ONE_MINUS_SRC_ALPHA,[Yp]:i.ONE_MINUS_DST_COLOR,[Xp]:i.ONE_MINUS_DST_ALPHA,[Zp]:i.CONSTANT_COLOR,[Jp]:i.ONE_MINUS_CONSTANT_COLOR,[$p]:i.CONSTANT_ALPHA,[Qp]:i.ONE_MINUS_CONSTANT_ALPHA};function V(H,_e,ee,ae,Se,ye,Ze,St,Ot,_t){if(H===Yi){g===!0&&(be(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),H!==Np){if(H!==m||_t!==y){if((f!==ms||v!==ms)&&(i.blendEquation(i.FUNC_ADD),f=ms,v=ms),_t)switch(H){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,b=null,T=null,S=null,w.set(0,0,0),E=0,m=H,y=_t}return}Se=Se||_e,ye=ye||ee,Ze=Ze||ae,(_e!==f||Se!==v)&&(i.blendEquationSeparate(Pe[_e],Pe[Se]),f=_e,v=Se),(ee!==_||ae!==b||ye!==T||Ze!==S)&&(i.blendFuncSeparate(et[ee],et[ae],et[ye],et[Ze]),_=ee,b=ae,T=ye,S=Ze),(St.equals(w)===!1||Ot!==E)&&(i.blendColor(St.r,St.g,St.b,Ot),w.copy(St),E=Ot),m=H,y=!1}function lt(H,_e){H.side===cn?be(i.CULL_FACE):J(i.CULL_FACE);let ee=H.side===sn;_e&&(ee=!ee),ke(ee),H.blending===bs&&H.transparent===!1?V(Yi):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let ae=H.stencilWrite;o.setTest(ae),ae&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function Ye(H){H!==Dp?(J(i.CULL_FACE),H!==A&&(H===Pu?i.cullFace(i.BACK):H===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),A=H}function Ge(H){H!==k&&(L&&i.lineWidth(H),k=H)}function ct(H,_e,ee){H?(J(i.POLYGON_OFFSET_FILL),(C!==_e||D!==ee)&&(i.polygonOffset(_e,ee),C=_e,D=ee)):be(i.POLYGON_OFFSET_FILL)}function Ue(H){H?J(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function F(H){H===void 0&&(H=i.TEXTURE0+U-1),Z!==H&&(i.activeTexture(H),Z=H)}function R(H,_e,ee){ee===void 0&&(Z===null?ee=i.TEXTURE0+U-1:ee=Z);let ae=$[ee];ae===void 0&&(ae={type:void 0,texture:void 0},$[ee]=ae),(ae.type!==H||ae.texture!==_e)&&(Z!==ee&&(i.activeTexture(ee),Z=ee),i.bindTexture(H,_e||G[H]),ae.type=H,ae.texture=_e)}function j(){let H=$[Z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(H){pe.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),pe.copy(H))}function we(H){z.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),z.copy(H))}function $e(H,_e){let ee=l.get(_e);ee===void 0&&(ee=new WeakMap,l.set(_e,ee));let ae=ee.get(H);ae===void 0&&(ae=i.getUniformBlockIndex(_e,H.name),ee.set(H,ae))}function Oe(H,_e){let ae=l.get(_e).get(H);c.get(_e)!==ae&&(i.uniformBlockBinding(_e,ae,H.__bindingPointIndex),c.set(_e,ae))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,$={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,_=null,b=null,v=null,T=null,S=null,w=new Ce(0,0,0),E=0,y=!1,M=null,A=null,k=null,C=null,D=null,pe.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:be,bindFramebuffer:Ee,drawBuffers:K,useProgram:Le,setBlending:V,setMaterial:lt,setFlipSided:ke,setCullFace:Ye,setLineWidth:Ge,setPolygonOffset:ct,setScissorTest:Ue,activeTexture:F,bindTexture:R,unbindTexture:j,compressedTexImage2D:Q,compressedTexImage3D:ie,texImage2D:ue,texImage3D:xe,updateUBOMapping:$e,uniformBlockBinding:Oe,texStorage2D:ve,texStorage3D:me,texSubImage2D:re,texSubImage3D:Ie,compressedTexSubImage2D:ge,compressedTexSubImage3D:ne,scissor:Te,viewport:we,reset:qe}}function Rf(i,e,t,n){let s=Tb(n);switch(t){case nd:return i*e;case sd:return i*e;case rd:return i*e*2;case Fo:return i*e/s.components*s.byteLength;case gh:return i*e/s.components*s.byteLength;case ad:return i*e*2/s.components*s.byteLength;case xh:return i*e*2/s.components*s.byteLength;case id:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case bh:return i*e*4/s.components*s.byteLength;case $a:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(e,8)/4;case il:case rl:return Math.max(i,8)*Math.max(e,8)/2;case ol:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case no:case Sl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case od:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tb(i){switch(i){case ki:case Qf:return{byteLength:1,components:1};case Qr:case ed:case Ni:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case Zi:case dh:case zn:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ab(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,R){return p?new OffscreenCanvas(F,R):ea("canvas")}function g(F,R,j){let Q=1,ie=Ue(F);if((ie.width>j||ie.height>j)&&(Q=j/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let re=Math.floor(Q*ie.width),Ie=Math.floor(Q*ie.height);u===void 0&&(u=x(re,Ie));let ge=R?x(re,Ie):u;return ge.width=re,ge.height=Ie,ge.getContext("2d").drawImage(F,0,0,re,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+re+"x"+Ie+")."),ge}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),F;return F}function m(F){return F.generateMipmaps}function f(F){i.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(F,R,j,Q,ie=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let re=R;if(R===i.RED&&(j===i.FLOAT&&(re=i.R32F),j===i.HALF_FLOAT&&(re=i.R16F),j===i.UNSIGNED_BYTE&&(re=i.R8)),R===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.R8UI),j===i.UNSIGNED_SHORT&&(re=i.R16UI),j===i.UNSIGNED_INT&&(re=i.R32UI),j===i.BYTE&&(re=i.R8I),j===i.SHORT&&(re=i.R16I),j===i.INT&&(re=i.R32I)),R===i.RG&&(j===i.FLOAT&&(re=i.RG32F),j===i.HALF_FLOAT&&(re=i.RG16F),j===i.UNSIGNED_BYTE&&(re=i.RG8)),R===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RG8UI),j===i.UNSIGNED_SHORT&&(re=i.RG16UI),j===i.UNSIGNED_INT&&(re=i.RG32UI),j===i.BYTE&&(re=i.RG8I),j===i.SHORT&&(re=i.RG16I),j===i.INT&&(re=i.RG32I)),R===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RGB8UI),j===i.UNSIGNED_SHORT&&(re=i.RGB16UI),j===i.UNSIGNED_INT&&(re=i.RGB32UI),j===i.BYTE&&(re=i.RGB8I),j===i.SHORT&&(re=i.RGB16I),j===i.INT&&(re=i.RGB32I)),R===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),j===i.UNSIGNED_INT&&(re=i.RGBA32UI),j===i.BYTE&&(re=i.RGBA8I),j===i.SHORT&&(re=i.RGBA16I),j===i.INT&&(re=i.RGBA32I)),R===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),R===i.RGBA){let Ie=ie?Uo:bt.getTransfer(Q);j===i.FLOAT&&(re=i.RGBA32F),j===i.HALF_FLOAT&&(re=i.RGBA16F),j===i.UNSIGNED_BYTE&&(re=Ie===Ct?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(F,R){let j;return F?R===null||R===Zi||R===or?j=i.DEPTH24_STENCIL8:R===zn?j=i.DEPTH32F_STENCIL8:R===Qr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zi||R===or?j=i.DEPTH_COMPONENT24:R===zn?j=i.DEPTH_COMPONENT32F:R===Qr&&(j=i.DEPTH_COMPONENT16),j}function T(F,R){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==ln&&F.minFilter!==Xt?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function S(F){let R=F.target;R.removeEventListener("dispose",S),E(R),R.isVideoTexture&&h.delete(R)}function w(F){let R=F.target;R.removeEventListener("dispose",w),M(R)}function E(F){let R=n.get(F);if(R.__webglInit===void 0)return;let j=F.source,Q=d.get(j);if(Q){let ie=Q[R.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(F),Object.keys(Q).length===0&&d.delete(j)}n.remove(F)}function y(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let j=F.source,Q=d.get(j);delete Q[R.__cacheKey],a.memory.textures--}function M(F){let R=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(R.__webglFramebuffer[Q]))for(let ie=0;ie<R.__webglFramebuffer[Q].length;ie++)i.deleteFramebuffer(R.__webglFramebuffer[Q][ie]);else i.deleteFramebuffer(R.__webglFramebuffer[Q]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Q])}else{if(Array.isArray(R.__webglFramebuffer))for(let Q=0;Q<R.__webglFramebuffer.length;Q++)i.deleteFramebuffer(R.__webglFramebuffer[Q]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Q=0;Q<R.__webglColorRenderbuffer.length;Q++)R.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Q]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=F.textures;for(let Q=0,ie=j.length;Q<ie;Q++){let re=n.get(j[Q]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(j[Q])}n.remove(F)}let A=0;function k(){A=0}function C(){let F=A;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function D(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function U(F,R){let j=n.get(F);if(F.isVideoTexture&&Ge(F),F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){let Q=F.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(j,F,R);return}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+R)}function L(F,R){let j=n.get(F);if(F.version>0&&j.__version!==F.version){z(j,F,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+R)}function O(F,R){let j=n.get(F);if(F.version>0&&j.__version!==F.version){z(j,F,R);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+R)}function N(F,R){let j=n.get(F);if(F.version>0&&j.__version!==F.version){te(j,F,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+R)}let Z={[Hn]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},$={[ln]:i.NEAREST,[fh]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Xr]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},X={[dm]:i.NEVER,[vm]:i.ALWAYS,[pm]:i.LESS,[ld]:i.LEQUAL,[mm]:i.EQUAL,[bm]:i.GEQUAL,[gm]:i.GREATER,[xm]:i.NOTEQUAL};function se(F,R){if(R.type===zn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Xt||R.magFilter===Xr||R.magFilter===Js||R.magFilter===ii||R.minFilter===Xt||R.minFilter===Xr||R.minFilter===Js||R.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Z[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Z[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Z[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,$[R.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,$[R.minFilter]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,X[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ln||R.minFilter!==Js&&R.minFilter!==ii||R.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function pe(F,R){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",S));let Q=R.source,ie=d.get(Q);ie===void 0&&(ie={},d.set(Q,ie));let re=D(R);if(re!==F.__cacheKey){ie[re]===void 0&&(ie[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ie[re].usedTimes++;let Ie=ie[F.__cacheKey];Ie!==void 0&&(ie[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&y(R)),F.__cacheKey=re,F.__webglTexture=ie[re].texture}return j}function z(F,R,j){let Q=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Q=i.TEXTURE_3D);let ie=pe(F,R),re=R.source;t.bindTexture(Q,F.__webglTexture,i.TEXTURE0+j);let Ie=n.get(re);if(re.version!==Ie.__version||ie===!0){t.activeTexture(i.TEXTURE0+j);let ge=bt.getPrimaries(bt.workingColorSpace),ne=R.colorSpace===pi?null:bt.getPrimaries(R.colorSpace),ve=R.colorSpace===pi||ge===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let me=g(R.image,!1,s.maxTextureSize);me=ct(R,me);let ue=r.convert(R.format,R.colorSpace),xe=r.convert(R.type),Te=b(R.internalFormat,ue,xe,R.colorSpace,R.isVideoTexture);se(Q,R);let we,$e=R.mipmaps,Oe=R.isVideoTexture!==!0,qe=Ie.__version===void 0||ie===!0,H=re.dataReady,_e=T(R,me);if(R.isDepthTexture)Te=v(R.format===cr,R.type),qe&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Te,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Te,me.width,me.height,0,ue,xe,null));else if(R.isDataTexture)if($e.length>0){Oe&&qe&&t.texStorage2D(i.TEXTURE_2D,_e,Te,$e[0].width,$e[0].height);for(let ee=0,ae=$e.length;ee<ae;ee++)we=$e[ee],Oe?H&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,we.width,we.height,ue,xe,we.data):t.texImage2D(i.TEXTURE_2D,ee,Te,we.width,we.height,0,ue,xe,we.data);R.generateMipmaps=!1}else Oe?(qe&&t.texStorage2D(i.TEXTURE_2D,_e,Te,me.width,me.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,ue,xe,me.data)):t.texImage2D(i.TEXTURE_2D,0,Te,me.width,me.height,0,ue,xe,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Oe&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Te,$e[0].width,$e[0].height,me.depth);for(let ee=0,ae=$e.length;ee<ae;ee++)if(we=$e[ee],R.format!==_n)if(ue!==null)if(Oe){if(H)if(R.layerUpdates.size>0){let Se=Rf(we.width,we.height,R.format,R.type);for(let ye of R.layerUpdates){let Ze=we.data.subarray(ye*Se/we.data.BYTES_PER_ELEMENT,(ye+1)*Se/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ye,we.width,we.height,1,ue,Ze)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,me.depth,ue,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Te,we.width,we.height,me.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,me.depth,ue,xe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Te,we.width,we.height,me.depth,0,ue,xe,we.data)}else{Oe&&qe&&t.texStorage2D(i.TEXTURE_2D,_e,Te,$e[0].width,$e[0].height);for(let ee=0,ae=$e.length;ee<ae;ee++)we=$e[ee],R.format!==_n?ue!==null?Oe?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,we.width,we.height,ue,we.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Te,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?H&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,we.width,we.height,ue,xe,we.data):t.texImage2D(i.TEXTURE_2D,ee,Te,we.width,we.height,0,ue,xe,we.data)}else if(R.isDataArrayTexture)if(Oe){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Te,me.width,me.height,me.depth),H)if(R.layerUpdates.size>0){let ee=Rf(me.width,me.height,R.format,R.type);for(let ae of R.layerUpdates){let Se=me.data.subarray(ae*ee/me.data.BYTES_PER_ELEMENT,(ae+1)*ee/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,me.width,me.height,1,ue,xe,Se)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,ue,xe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,me.width,me.height,me.depth,0,ue,xe,me.data);else if(R.isData3DTexture)Oe?(qe&&t.texStorage3D(i.TEXTURE_3D,_e,Te,me.width,me.height,me.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,ue,xe,me.data)):t.texImage3D(i.TEXTURE_3D,0,Te,me.width,me.height,me.depth,0,ue,xe,me.data);else if(R.isFramebufferTexture){if(qe)if(Oe)t.texStorage2D(i.TEXTURE_2D,_e,Te,me.width,me.height);else{let ee=me.width,ae=me.height;for(let Se=0;Se<_e;Se++)t.texImage2D(i.TEXTURE_2D,Se,Te,ee,ae,0,ue,xe,null),ee>>=1,ae>>=1}}else if($e.length>0){if(Oe&&qe){let ee=Ue($e[0]);t.texStorage2D(i.TEXTURE_2D,_e,Te,ee.width,ee.height)}for(let ee=0,ae=$e.length;ee<ae;ee++)we=$e[ee],Oe?H&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue,xe,we):t.texImage2D(i.TEXTURE_2D,ee,Te,ue,xe,we);R.generateMipmaps=!1}else if(Oe){if(qe){let ee=Ue(me);t.texStorage2D(i.TEXTURE_2D,_e,Te,ee.width,ee.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,xe,me)}else t.texImage2D(i.TEXTURE_2D,0,Te,ue,xe,me);m(R)&&f(Q),Ie.__version=re.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function te(F,R,j){if(R.image.length!==6)return;let Q=pe(F,R),ie=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+j);let re=n.get(ie);if(ie.version!==re.__version||Q===!0){t.activeTexture(i.TEXTURE0+j);let Ie=bt.getPrimaries(bt.workingColorSpace),ge=R.colorSpace===pi?null:bt.getPrimaries(R.colorSpace),ne=R.colorSpace===pi||Ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ve=R.isCompressedTexture||R.image[0].isCompressedTexture,me=R.image[0]&&R.image[0].isDataTexture,ue=[];for(let ae=0;ae<6;ae++)!ve&&!me?ue[ae]=g(R.image[ae],!0,s.maxCubemapSize):ue[ae]=me?R.image[ae].image:R.image[ae],ue[ae]=ct(R,ue[ae]);let xe=ue[0],Te=r.convert(R.format,R.colorSpace),we=r.convert(R.type),$e=b(R.internalFormat,Te,we,R.colorSpace),Oe=R.isVideoTexture!==!0,qe=re.__version===void 0||Q===!0,H=ie.dataReady,_e=T(R,xe);se(i.TEXTURE_CUBE_MAP,R);let ee;if(ve){Oe&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,xe.width,xe.height);for(let ae=0;ae<6;ae++){ee=ue[ae].mipmaps;for(let Se=0;Se<ee.length;Se++){let ye=ee[Se];R.format!==_n?Te!==null?Oe?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,0,0,ye.width,ye.height,Te,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,$e,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,0,0,ye.width,ye.height,Te,we,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se,$e,ye.width,ye.height,0,Te,we,ye.data)}}}else{if(ee=R.mipmaps,Oe&&qe){ee.length>0&&_e++;let ae=Ue(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(me){Oe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ue[ae].width,ue[ae].height,Te,we,ue[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,ue[ae].width,ue[ae].height,0,Te,we,ue[ae].data);for(let Se=0;Se<ee.length;Se++){let Ze=ee[Se].image[ae].image;Oe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,0,0,Ze.width,Ze.height,Te,we,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,$e,Ze.width,Ze.height,0,Te,we,Ze.data)}}else{Oe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te,we,ue[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,Te,we,ue[ae]);for(let Se=0;Se<ee.length;Se++){let ye=ee[Se];Oe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,0,0,Te,we,ye.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se+1,$e,Te,we,ye.image[ae])}}}m(R)&&f(i.TEXTURE_CUBE_MAP),re.__version=ie.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function G(F,R,j,Q,ie,re){let Ie=r.convert(j.format,j.colorSpace),ge=r.convert(j.type),ne=b(j.internalFormat,Ie,ge,j.colorSpace),ve=n.get(R),me=n.get(j);if(me.__renderTarget=R,!ve.__hasExternalTextures){let ue=Math.max(1,R.width>>re),xe=Math.max(1,R.height>>re);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,re,ne,ue,xe,R.depth,0,Ie,ge,null):t.texImage2D(ie,re,ne,ue,xe,0,Ie,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ye(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ie,me.__webglTexture,0,ke(R)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ie,me.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(F,R,j){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){let Q=R.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,re=v(R.stencilBuffer,ie),Ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=ke(R);Ye(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,re,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,re,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,F)}else{let Q=R.textures;for(let ie=0;ie<Q.length;ie++){let re=Q[ie],Ie=r.convert(re.format,re.colorSpace),ge=r.convert(re.type),ne=b(re.internalFormat,Ie,ge,re.colorSpace),ve=ke(R);j&&Ye(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ne,R.width,R.height):Ye(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ne,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ne,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(R.depthTexture);Q.__renderTarget=R,(!Q.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let ie=Q.__webglTexture,re=ke(R);if(R.depthTexture.format===tr)Ye(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(R.depthTexture.format===cr)Ye(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ee(F){let R=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let Q=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Q){let ie=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),R.__depthDisposeCallback=ie}R.__boundDepthTexture=Q}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");be(R.__webglFramebuffer,F)}else if(j){R.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Q]),R.__webglDepthbuffer[Q]===void 0)R.__webglDepthbuffer[Q]=i.createRenderbuffer(),J(R.__webglDepthbuffer[Q],F,!1);else{let ie=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=R.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),J(R.__webglDepthbuffer,F,!1);else{let Q=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(F,R,j){let Q=n.get(F);R!==void 0&&G(Q.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ee(F)}function Le(F){let R=F.texture,j=n.get(F),Q=n.get(R);F.addEventListener("dispose",w);let ie=F.textures,re=F.isWebGLCubeRenderTarget===!0,Ie=ie.length>1;if(Ie||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=R.version,a.memory.textures++),re){j.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[ge]=[];for(let ne=0;ne<R.mipmaps.length;ne++)j.__webglFramebuffer[ge][ne]=i.createFramebuffer()}else j.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let ge=0;ge<R.mipmaps.length;ge++)j.__webglFramebuffer[ge]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ge=0,ne=ie.length;ge<ne;ge++){let ve=n.get(ie[ge]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ye(F)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ge=0;ge<ie.length;ge++){let ne=ie[ge];j.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ge]);let ve=r.convert(ne.format,ne.colorSpace),me=r.convert(ne.type),ue=b(ne.internalFormat,ve,me,ne.colorSpace,F.isXRRenderTarget===!0),xe=ke(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ue,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,j.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),J(j.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),se(i.TEXTURE_CUBE_MAP,R);for(let ge=0;ge<6;ge++)if(R.mipmaps&&R.mipmaps.length>0)for(let ne=0;ne<R.mipmaps.length;ne++)G(j.__webglFramebuffer[ge][ne],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ne);else G(j.__webglFramebuffer[ge],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(R)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ge=0,ne=ie.length;ge<ne;ge++){let ve=ie[ge],me=n.get(ve);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),se(i.TEXTURE_2D,ve),G(j.__webglFramebuffer,F,ve,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),m(ve)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ge=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Q.__webglTexture),se(ge,R),R.mipmaps&&R.mipmaps.length>0)for(let ne=0;ne<R.mipmaps.length;ne++)G(j.__webglFramebuffer[ne],F,R,i.COLOR_ATTACHMENT0,ge,ne);else G(j.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,ge,0);m(R)&&f(ge),t.unbindTexture()}F.depthBuffer&&Ee(F)}function Pe(F){let R=F.textures;for(let j=0,Q=R.length;j<Q;j++){let ie=R[j];if(m(ie)){let re=_(F),Ie=n.get(ie).__webglTexture;t.bindTexture(re,Ie),f(re),t.unbindTexture()}}}let et=[],V=[];function lt(F){if(F.samples>0){if(Ye(F)===!1){let R=F.textures,j=F.width,Q=F.height,ie=i.COLOR_BUFFER_BIT,re=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(F),ge=R.length>1;if(ge)for(let ne=0;ne<R.length;ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ne=0;ne<R.length;ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ne]);let ve=n.get(R[ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,j,Q,0,0,j,Q,ie,i.NEAREST),c===!0&&(et.length=0,V.length=0,et.push(i.COLOR_ATTACHMENT0+ne),F.depthBuffer&&F.resolveDepthBuffer===!1&&(et.push(re),V.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let ne=0;ne<R.length;ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ne]);let ve=n.get(R[ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ke(F){return Math.min(s.maxSamples,F.samples)}function Ye(F){let R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ge(F){let R=a.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function ct(F,R){let j=F.colorSpace,Q=F.format,ie=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==mn&&j!==pi&&(bt.getTransfer(j)===Ct?(Q!==_n||ie!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function Ue(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=k,this.setTexture2D=U,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=K,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=G,this.useMultisampledRTT=Ye}function Rb(i,e){function t(n,s=pi){let r,a=bt.getTransfer(s);if(n===ki)return i.UNSIGNED_BYTE;if(n===ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qf)return i.BYTE;if(n===ed)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===dh)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===_n)return i.RGBA;if(n===sd)return i.LUMINANCE;if(n===rd)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===ad)return i.RG;if(n===xh)return i.RG_INTEGER;if(n===bh)return i.RGBA_INTEGER;if(n===$a||n===Qa||n===eo||n===to)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===cl||n===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===cl)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===bl||n===vl||n===_l||n===yl||n===Ml||n===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===Sl||n===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===Tl||n===Al||n===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Sn=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cb={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pb=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:kb,fragmentShader:Pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,x=null,g=new Vl,m=t.getContextAttributes(),f=null,_=null,b=[],v=[],T=new Ne,S=null,w=new Kt;w.viewport=new ot;let E=new Kt;E.viewport=new ot;let y=[w,E],M=new Hl,A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let te=b[z];return te===void 0&&(te=new Kr,b[z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(z){let te=b[z];return te===void 0&&(te=new Kr,b[z]=te),te.getGripSpace()},this.getHand=function(z){let te=b[z];return te===void 0&&(te=new Kr,b[z]=te),te.getHandSpace()};function C(z){let te=v.indexOf(z.inputSource);if(te===-1)return;let G=b[te];G!==void 0&&(G.update(z.inputSource,z.frame,l||a),G.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let z=0;z<b.length;z++){let te=v[z];te!==null&&(v[z]=null,b[z].disconnect(te))}A=null,k=null,g.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,_=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Vn(p.framebufferWidth,p.framebufferHeight,{format:_n,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,G=null,J=null;m.depth&&(J=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?cr:tr,G=m.stencil?or:Zi);let be={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Vn(d.textureWidth,d.textureHeight,{format:_n,type:ki,depthTexture:new ia(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(z){for(let te=0;te<z.removed.length;te++){let G=z.removed[te],J=v.indexOf(G);J>=0&&(v[J]=null,b[J].disconnect(G))}for(let te=0;te<z.added.length;te++){let G=z.added[te],J=v.indexOf(G);if(J===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=v.length){v.push(G),J=Ee;break}else if(v[Ee]===null){v[Ee]=G,J=Ee;break}if(J===-1)break}let be=b[J];be&&be.connect(G)}}let L=new I,O=new I;function N(z,te,G){L.setFromMatrixPosition(te.matrixWorld),O.setFromMatrixPosition(G.matrixWorld);let J=L.distanceTo(O),be=te.projectionMatrix.elements,Ee=G.projectionMatrix.elements,K=be[14]/(be[10]-1),Le=be[14]/(be[10]+1),Pe=(be[9]+1)/be[5],et=(be[9]-1)/be[5],V=(be[8]-1)/be[0],lt=(Ee[8]+1)/Ee[0],ke=K*V,Ye=K*lt,Ge=J/(-V+lt),ct=Ge*-V;if(te.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ct),z.translateZ(Ge),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),be[10]===-1)z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ue=K+Ge,F=Le+Ge,R=ke-ct,j=Ye+(J-ct),Q=Pe*Le/F*Ue,ie=et*Le/F*Ue;z.projectionMatrix.makePerspective(R,j,Q,ie,Ue,F),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Z(z,te){te===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(te.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let te=z.near,G=z.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(G=g.depthFar)),M.near=E.near=w.near=te,M.far=E.far=w.far=G,(A!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,k=M.far),w.layers.mask=z.layers.mask|2,E.layers.mask=z.layers.mask|4,M.layers.mask=w.layers.mask|E.layers.mask;let J=z.parent,be=M.cameras;Z(M,J);for(let Ee=0;Ee<be.length;Ee++)Z(be[Ee],J);be.length===2?N(M,w,E):M.projectionMatrix.copy(w.projectionMatrix),$(z,M,J)};function $(z,te,G){G===null?z.matrix.copy(te.matrixWorld):(z.matrix.copy(G.matrixWorld),z.matrix.invert(),z.matrix.multiply(te.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ur*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let X=null;function se(z,te){if(h=te.getViewerPose(l||a),x=te,h!==null){let G=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let J=!1;G.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let Ee=0;Ee<G.length;Ee++){let K=G[Ee],Le=null;if(p!==null)Le=p.getViewport(K);else{let et=u.getViewSubImage(d,K);Le=et.viewport,Ee===0&&(e.setRenderTargetTextures(_,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),e.setRenderTarget(_))}let Pe=y[Ee];Pe===void 0&&(Pe=new Kt,Pe.layers.enable(Ee),Pe.viewport=new ot,y[Ee]=Pe),Pe.matrix.fromArray(K.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(K.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ee===0&&(M.matrix.copy(Pe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(Pe)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){let Ee=u.getDepthInformation(G[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(e,Ee,s.renderState)}}for(let G=0;G<b.length;G++){let J=v[G],be=b[G];J!==null&&be!==void 0&&be.update(J,te,l||a)}X&&X(z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let pe=new md;pe.setAnimationLoop(se),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}},ds=new Gn,Ib=new Ke;function Lb(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,dd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,_,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,ds.copy(v),ds.x*=-1,ds.y*=-1,ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),m.envMapRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(ds)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Db(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let v=b.program;n.uniformBlockBinding(_,v)}function l(_,b){let v=s[_.id];v===void 0&&(x(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let b=u();_.__bindingPointIndex=b;let v=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,w=v.length;S<w;S++){let E=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,M=E.length;y<M;y++){let A=E[y];if(p(A,S,y,T)===!0){let k=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],D=0;for(let U=0;U<C.length;U++){let L=C[U],O=g(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,k+D,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,D),D+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,b,v,T){let S=_.value,w=b+"_"+v;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let E=T[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return T[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function x(_){let b=_.uniforms,v=0,T=16;for(let w=0,E=b.length;w<E;w++){let y=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,A=y.length;M<A;M++){let k=y[M],C=Array.isArray(k.value)?k.value:[k.value];for(let D=0,U=C.length;D<U;D++){let L=C[D],O=g(L),N=v%T,Z=N%O.boundary,$=N+Z;v+=Z,$!==0&&T-$<O.storage&&(v+=T-$),k.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=O.storage}}}let S=v%T;return S>0&&(v+=T-S),_.__size=v,_.__cache={},this}function g(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){let b=_.target;b.removeEventListener("dispose",m);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var fo=class{constructor(e={}){let{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=Ki,this.toneMappingExposure=1;let v=this,T=!1,S=0,w=0,E=null,y=-1,M=null,A=new ot,k=new ot,C=null,D=new Ce(0),U=0,L=t.width,O=t.height,N=1,Z=null,$=null,X=new ot(0,0,L,O),se=new ot(0,0,L,O),pe=!1,z=new ta,te=!1,G=!1,J=new Ke,be=new Ke,Ee=new I,K=new ot,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function et(){return E===null?N:1}let V=n;function lt(P,B){return t.getContext(P,B)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){let B="webgl2";if(V=lt(B,P),V===null)throw lt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ke,Ye,Ge,ct,Ue,F,R,j,Q,ie,re,Ie,ge,ne,ve,me,ue,xe,Te,we,$e,Oe,qe,H;function _e(){ke=new Zx(V),ke.init(),Oe=new Rb(V,ke),Ye=new Wx(V,ke,e,Oe),Ge=new Eb(V,ke),Ye.reverseDepthBuffer&&d&&Ge.buffers.depth.setReversed(!0),ct=new Qx(V),Ue=new fb,F=new Ab(V,ke,Ge,Ue,Ye,Oe,ct),R=new Xx(v),j=new Kx(v),Q=new a0(V),qe=new Vx(V,Q),ie=new Jx(V,Q,ct,qe),re=new t1(V,ie,Q,ct),Te=new e1(V,Ye,F),me=new qx(Ue),Ie=new ub(v,R,j,ke,Ye,qe,me),ge=new Lb(v,Ue),ne=new pb,ve=new _b(ke),xe=new Hx(v,R,j,Ge,re,p,c),ue=new wb(v,re,Ye),H=new Db(V,ct,Ye,Ge),we=new Gx(V,ke,ct),$e=new $x(V,ke,ct),ct.programs=Ie.programs,v.capabilities=Ye,v.extensions=ke,v.properties=Ue,v.renderLists=ne,v.shadowMap=ue,v.state=Ge,v.info=ct}_e();let ee=new Gl(v,V);this.xr=ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=ke.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ke.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(P){P!==void 0&&(N=P,this.setSize(L,O,!1))},this.getSize=function(P){return P.set(L,O)},this.setSize=function(P,B,Y=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=P,O=B,t.width=Math.floor(P*N),t.height=Math.floor(B*N),Y===!0&&(t.style.width=P+"px",t.style.height=B+"px"),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(L*N,O*N).floor()},this.setDrawingBufferSize=function(P,B,Y){L=P,O=B,N=Y,t.width=Math.floor(P*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,P,B)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,B,Y,q){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,B,Y,q),Ge.viewport(A.copy(X).multiplyScalar(N).round())},this.getScissor=function(P){return P.copy(se)},this.setScissor=function(P,B,Y,q){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,B,Y,q),Ge.scissor(k.copy(se).multiplyScalar(N).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(P){Ge.setScissorTest(pe=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(P=!0,B=!0,Y=!0){let q=0;if(P){let W=!1;if(E!==null){let le=E.texture.format;W=le===bh||le===xh||le===gh}if(W){let le=E.texture.type,de=le===ki||le===Zi||le===Qr||le===or||le===ph||le===mh,Me=xe.getClearColor(),oe=xe.getClearAlpha(),We=Me.r,Je=Me.g,He=Me.b;de?(x[0]=We,x[1]=Je,x[2]=He,x[3]=oe,V.clearBufferuiv(V.COLOR,0,x)):(g[0]=We,g[1]=Je,g[2]=He,g[3]=oe,V.clearBufferiv(V.COLOR,0,g))}else q|=V.COLOR_BUFFER_BIT}B&&(q|=V.DEPTH_BUFFER_BIT),Y&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ne.dispose(),ve.dispose(),Ue.dispose(),R.dispose(),j.dispose(),re.dispose(),qe.dispose(),H.dispose(),Ie.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Lr),ee.removeEventListener("sessionend",ui),Tn.stop()};function ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=ct.autoReset,B=ue.enabled,Y=ue.autoUpdate,q=ue.needsUpdate,W=ue.type;_e(),ct.autoReset=P,ue.enabled=B,ue.autoUpdate=Y,ue.needsUpdate=q,ue.type=W}function ye(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ze(P){let B=P.target;B.removeEventListener("dispose",Ze),St(B)}function St(P){Ot(P),Ue.remove(P)}function Ot(P){let B=Ue.get(P).programs;B!==void 0&&(B.forEach(function(Y){Ie.releaseProgram(Y)}),P.isShaderMaterial&&Ie.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,Y,q,W,le){B===null&&(B=Le);let de=W.isMesh&&W.matrixWorld.determinant()<0,Me=dt(P,B,Y,q,W);Ge.setMaterial(q,de);let oe=Y.index,We=1;if(q.wireframe===!0){if(oe=ie.getWireframeAttribute(Y),oe===void 0)return;We=2}let Je=Y.drawRange,He=Y.attributes.position,ht=Je.start*We,wt=(Je.start+Je.count)*We;le!==null&&(ht=Math.max(ht,le.start*We),wt=Math.min(wt,(le.start+le.count)*We)),oe!==null?(ht=Math.max(ht,0),wt=Math.min(wt,oe.count)):He!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,He.count));let je=wt-ht;if(je<0||je===1/0)return;qe.setup(W,q,Me,Y,oe);let tn,pt=we;if(oe!==null&&(tn=Q.get(oe),pt=$e,pt.setIndex(tn)),W.isMesh)q.wireframe===!0?(Ge.setLineWidth(q.wireframeLinewidth*et()),pt.setMode(V.LINES)):pt.setMode(V.TRIANGLES);else if(W.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),Ge.setLineWidth(Fe*et()),W.isLineSegments?pt.setMode(V.LINES):W.isLineLoop?pt.setMode(V.LINE_LOOP):pt.setMode(V.LINE_STRIP)}else W.isPoints?pt.setMode(V.POINTS):W.isSprite&&pt.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)pt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))pt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Fe=W._multiDrawStarts,Kn=W._multiDrawCounts,yt=W._multiDrawCount,an=oe?Q.get(oe).bytesPerElement:1,On=Ue.get(q).currentProgram.getUniforms();for(let gn=0;gn<yt;gn++)On.setValue(V,"_gl_DrawID",gn),pt.render(Fe[gn]/an,Kn[gn])}else if(W.isInstancedMesh)pt.renderInstances(ht,je,W.count);else if(Y.isInstancedBufferGeometry){let Fe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Kn=Math.min(Y.instanceCount,Fe);pt.renderInstances(ht,je,Kn)}else pt.render(ht,je)};function _t(P,B,Y){P.transparent===!0&&P.side===cn&&P.forceSinglePass===!1?(P.side=sn,P.needsUpdate=!0,Ae(P,B,Y),P.side=mi,P.needsUpdate=!0,Ae(P,B,Y),P.side=cn):Ae(P,B,Y)}this.compile=function(P,B,Y=null){Y===null&&(Y=P),f=ve.get(Y),f.init(B),b.push(f),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),P!==Y&&P.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let q=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let le=W.material;if(le)if(Array.isArray(le))for(let de=0;de<le.length;de++){let Me=le[de];_t(Me,Y,W),q.add(Me)}else _t(le,Y,W),q.add(le)}),b.pop(),f=null,q},this.compileAsync=function(P,B,Y=null){let q=this.compile(P,B,Y);return new Promise(W=>{function le(){if(q.forEach(function(de){Ue.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){W(P);return}setTimeout(le,10)}ke.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let en=null;function Un(P){en&&en(P)}function Lr(){Tn.stop()}function ui(){Tn.start()}let Tn=new md;Tn.setAnimationLoop(Un),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(P){en=P,ee.setAnimationLoop(P),P===null?Tn.stop():Tn.start()},ee.addEventListener("sessionstart",Lr),ee.addEventListener("sessionend",ui),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(B),B=ee.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,B,E),f=ve.get(P,b.length),f.init(B),b.push(f),be.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),z.setFromProjectionMatrix(be),G=this.localClippingEnabled,te=me.init(this.clippingPlanes,G),m=ne.get(P,_.length),m.init(),_.push(m),ee.enabled===!0&&ee.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&as(le,B,-1/0,v.sortObjects)}as(P,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Z,$),Pe=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Pe&&xe.addToRenderList(m,P),this.info.render.frame++,te===!0&&me.beginShadows();let Y=f.state.shadowsArray;ue.render(Y,P,B),te===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,W=m.transmissive;if(f.setupLights(),B.isArrayCamera){let le=B.cameras;if(W.length>0)for(let de=0,Me=le.length;de<Me;de++){let oe=le[de];he(q,W,P,oe)}Pe&&xe.render(P);for(let de=0,Me=le.length;de<Me;de++){let oe=le[de];ya(m,P,oe,oe.viewport)}}else W.length>0&&he(q,W,P,B),Pe&&xe.render(P),ya(m,P,B);E!==null&&(F.updateMultisampleRenderTarget(E),F.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(v,P,B),qe.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],te===!0&&me.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function as(P,B,Y,q){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||z.intersectsSprite(P)){q&&K.setFromMatrixPosition(P.matrixWorld).applyMatrix4(be);let de=re.update(P),Me=P.material;Me.visible&&m.push(P,de,Me,Y,K.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||z.intersectsObject(P))){let de=re.update(P),Me=P.material;if(q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),K.copy(P.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),K.copy(de.boundingSphere.center)),K.applyMatrix4(P.matrixWorld).applyMatrix4(be)),Array.isArray(Me)){let oe=de.groups;for(let We=0,Je=oe.length;We<Je;We++){let He=oe[We],ht=Me[He.materialIndex];ht&&ht.visible&&m.push(P,de,ht,Y,K.z,He)}}else Me.visible&&m.push(P,de,Me,Y,K.z,null)}}let le=P.children;for(let de=0,Me=le.length;de<Me;de++)as(le[de],B,Y,q)}function ya(P,B,Y,q){let W=P.opaque,le=P.transmissive,de=P.transparent;f.setupLightsView(Y),te===!0&&me.setGlobalState(v.clippingPlanes,Y),q&&Ge.viewport(A.copy(q)),W.length>0&&ce(W,B,Y),le.length>0&&ce(le,B,Y),de.length>0&&ce(de,B,Y),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function he(P,B,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Vn(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Ni:ki,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let le=f.state.transmissionRenderTarget[q.id],de=q.viewport||A;le.setSize(de.z,de.w);let Me=v.getRenderTarget();v.setRenderTarget(le),v.getClearColor(D),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&xe.render(Y);let oe=v.toneMapping;v.toneMapping=Ki;let We=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),te===!0&&me.setGlobalState(v.clippingPlanes,q),ce(P,Y,q),F.updateMultisampleRenderTarget(le),F.updateRenderTargetMipmap(le),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let He=0,ht=B.length;He<ht;He++){let wt=B[He],je=wt.object,tn=wt.geometry,pt=wt.material,Fe=wt.group;if(pt.side===cn&&je.layers.test(q.layers)){let Kn=pt.side;pt.side=sn,pt.needsUpdate=!0,Ve(je,Y,q,tn,pt,Fe),pt.side=Kn,pt.needsUpdate=!0,Je=!0}}Je===!0&&(F.updateMultisampleRenderTarget(le),F.updateRenderTargetMipmap(le))}v.setRenderTarget(Me),v.setClearColor(D,U),We!==void 0&&(q.viewport=We),v.toneMapping=oe}function ce(P,B,Y){let q=B.isScene===!0?B.overrideMaterial:null;for(let W=0,le=P.length;W<le;W++){let de=P[W],Me=de.object,oe=de.geometry,We=q===null?de.material:q,Je=de.group;Me.layers.test(Y.layers)&&Ve(Me,B,Y,oe,We,Je)}}function Ve(P,B,Y,q,W,le){P.onBeforeRender(v,B,Y,q,W,le),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(v,B,Y,q,P,le),W.transparent===!0&&W.side===cn&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,v.renderBufferDirect(Y,B,q,W,P,le),W.side=mi,W.needsUpdate=!0,v.renderBufferDirect(Y,B,q,W,P,le),W.side=cn):v.renderBufferDirect(Y,B,q,W,P,le),P.onAfterRender(v,B,Y,q,W,le)}function Ae(P,B,Y){B.isScene!==!0&&(B=Le);let q=Ue.get(P),W=f.state.lights,le=f.state.shadowsArray,de=W.state.version,Me=Ie.getParameters(P,W.state,le,B,Y),oe=Ie.getProgramCacheKey(Me),We=q.programs;q.environment=P.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(P.isMeshStandardMaterial?j:R).get(P.envMap||q.environment),q.envMapRotation=q.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,We===void 0&&(P.addEventListener("dispose",Ze),We=new Map,q.programs=We);let Je=We.get(oe);if(Je!==void 0){if(q.currentProgram===Je&&q.lightsStateVersion===de)return Xe(P,Me),Je}else Me.uniforms=Ie.getUniforms(P),P.onBeforeCompile(Me,v),Je=Ie.acquireProgram(Me,oe),We.set(oe,Je),q.uniforms=Me.uniforms;let He=q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(He.clippingPlanes=me.uniform),Xe(P,Me),q.needsLights=vt(P),q.lightsStateVersion=de,q.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=Je,q.uniformsList=null,Je}function ze(P){if(P.uniformsList===null){let B=P.currentProgram.getUniforms();P.uniformsList=ir.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function Xe(P,B){let Y=Ue.get(P);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function dt(P,B,Y,q,W){B.isScene!==!0&&(B=Le),F.resetTextureUnits();let le=B.fog,de=q.isMeshStandardMaterial?B.environment:null,Me=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:mn,oe=(q.isMeshStandardMaterial?j:R).get(q.envMap||de),We=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Je=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color,je=Ki;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(je=v.toneMapping);let tn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pt=tn!==void 0?tn.length:0,Fe=Ue.get(q),Kn=f.state.lights;if(te===!0&&(G===!0||P!==M)){let xn=P===M&&q.id===y;me.setState(q,P,xn)}let yt=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Kn.state.version||Fe.outputColorSpace!==Me||W.isBatchedMesh&&Fe.batching===!1||!W.isBatchedMesh&&Fe.batching===!0||W.isBatchedMesh&&Fe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Fe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Fe.instancing===!1||!W.isInstancedMesh&&Fe.instancing===!0||W.isSkinnedMesh&&Fe.skinning===!1||!W.isSkinnedMesh&&Fe.skinning===!0||W.isInstancedMesh&&Fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Fe.instancingMorph===!1&&W.morphTexture!==null||Fe.envMap!==oe||q.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==me.numPlanes||Fe.numIntersection!==me.numIntersection)||Fe.vertexAlphas!==We||Fe.vertexTangents!==Je||Fe.morphTargets!==He||Fe.morphNormals!==ht||Fe.morphColors!==wt||Fe.toneMapping!==je||Fe.morphTargetsCount!==pt)&&(yt=!0):(yt=!0,Fe.__version=q.version);let an=Fe.currentProgram;yt===!0&&(an=Ae(q,B,W));let On=!1,gn=!1,zi=!1,Rt=an.getUniforms(),An=Fe.uniforms;if(Ge.useProgram(an.program)&&(On=!0,gn=!0,zi=!0),q.id!==y&&(y=q.id,gn=!0),On||M!==P){Ge.buffers.depth.getReversed()?(J.copy(P.projectionMatrix),Om(J),Bm(J),Rt.setValue(V,"projectionMatrix",J)):Rt.setValue(V,"projectionMatrix",P.projectionMatrix),Rt.setValue(V,"viewMatrix",P.matrixWorldInverse);let Zn=Rt.map.cameraPosition;Zn!==void 0&&Zn.setValue(V,Ee.setFromMatrixPosition(P.matrixWorld)),Ye.logarithmicDepthBuffer&&Rt.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Rt.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,gn=!0,zi=!0)}if(W.isSkinnedMesh){Rt.setOptional(V,W,"bindMatrix"),Rt.setOptional(V,W,"bindMatrixInverse");let xn=W.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Rt.setValue(V,"boneTexture",xn.boneTexture,F))}W.isBatchedMesh&&(Rt.setOptional(V,W,"batchingTexture"),Rt.setValue(V,"batchingTexture",W._matricesTexture,F),Rt.setOptional(V,W,"batchingIdTexture"),Rt.setValue(V,"batchingIdTexture",W._indirectTexture,F),Rt.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(V,"batchingColorTexture",W._colorsTexture,F));let os=Y.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&Te.update(W,Y,an),(gn||Fe.receiveShadow!==W.receiveShadow)&&(Fe.receiveShadow=W.receiveShadow,Rt.setValue(V,"receiveShadow",W.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(An.envMap.value=oe,An.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),gn&&(Rt.setValue(V,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&at(An,zi),le&&q.fog===!0&&ge.refreshFogUniforms(An,le),ge.refreshMaterialUniforms(An,q,N,O,f.state.transmissionRenderTarget[P.id]),ir.upload(V,ze(Fe),An,F)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ir.upload(V,ze(Fe),An,F),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Rt.setValue(V,"center",W.center),Rt.setValue(V,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(V,"normalMatrix",W.normalMatrix),Rt.setValue(V,"modelMatrix",W.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let xn=q.uniformsGroups;for(let Zn=0,Jn=xn.length;Zn<Jn;Zn++){let Dr=xn[Zn];H.update(Dr,an),H.bind(Dr,an)}}return an}function at(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function vt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,B,Y){Ue.get(P.texture).__webglTexture=B,Ue.get(P.depthTexture).__webglTexture=Y;let q=Ue.get(P);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,B){let Y=Ue.get(P);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,Y=0){E=P,S=B,w=Y;let q=!0,W=null,le=!1,de=!1;if(P){let oe=Ue.get(P);if(oe.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(V.FRAMEBUFFER,null),q=!1;else if(oe.__webglFramebuffer===void 0)F.setupRenderTarget(P);else if(oe.__hasExternalTextures)F.rebindTextures(P,Ue.get(P.texture).__webglTexture,Ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let He=P.depthTexture;if(oe.__boundDepthTexture!==He){if(He!==null&&Ue.has(He)&&(P.width!==He.image.width||P.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(P)}}let We=P.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(de=!0);let Je=Ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[B])?W=Je[B][Y]:W=Je[B],le=!0):P.samples>0&&F.useMultisampledRTT(P)===!1?W=Ue.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?W=Je[Y]:W=Je,A.copy(P.viewport),k.copy(P.scissor),C=P.scissorTest}else A.copy(X).multiplyScalar(N).floor(),k.copy(se).multiplyScalar(N).floor(),C=pe;if(Ge.bindFramebuffer(V.FRAMEBUFFER,W)&&q&&Ge.drawBuffers(P,W),Ge.viewport(A),Ge.scissor(k),Ge.setScissorTest(C),le){let oe=Ue.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,oe.__webglTexture,Y)}else if(de){let oe=Ue.get(P.texture),We=B||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.__webglTexture,Y||0,We)}y=-1},this.readRenderTargetPixels=function(P,B,Y,q,W,le,de){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Me){Ge.bindFramebuffer(V.FRAMEBUFFER,Me);try{let oe=P.texture,We=oe.format,Je=oe.type;if(!Ye.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-q&&Y>=0&&Y<=P.height-W&&V.readPixels(B,Y,q,W,Oe.convert(We),Oe.convert(Je),le)}finally{let oe=E!==null?Ue.get(E).__webglFramebuffer:null;Ge.bindFramebuffer(V.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(P,B,Y,q,W,le,de){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Me){let oe=P.texture,We=oe.format,Je=oe.type;if(!Ye.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=P.width-q&&Y>=0&&Y<=P.height-W){Ge.bindFramebuffer(V.FRAMEBUFFER,Me);let He=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,He),V.bufferData(V.PIXEL_PACK_BUFFER,le.byteLength,V.STREAM_READ),V.readPixels(B,Y,q,W,Oe.convert(We),Oe.convert(Je),0);let ht=E!==null?Ue.get(E).__webglFramebuffer:null;Ge.bindFramebuffer(V.FRAMEBUFFER,ht);let wt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Um(V,wt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,He),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,le),V.deleteBuffer(He),V.deleteSync(wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,B=null,Y=0){P.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,P=arguments[1]);let q=Math.pow(2,-Y),W=Math.floor(P.image.width*q),le=Math.floor(P.image.height*q),de=B!==null?B.x:0,Me=B!==null?B.y:0;F.setTexture2D(P,0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,de,Me,W,le),Ge.unbindTexture()},this.copyTextureToTexture=function(P,B,Y=null,q=null,W=0){P.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1],B=arguments[2],W=arguments[3]||0,Y=null);let le,de,Me,oe,We,Je,He,ht,wt,je=P.isCompressedTexture?P.mipmaps[W]:P.image;Y!==null?(le=Y.max.x-Y.min.x,de=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,oe=Y.min.x,We=Y.min.y,Je=Y.isBox3?Y.min.z:0):(le=je.width,de=je.height,Me=je.depth||1,oe=0,We=0,Je=0),q!==null?(He=q.x,ht=q.y,wt=q.z):(He=0,ht=0,wt=0);let tn=Oe.convert(B.format),pt=Oe.convert(B.type),Fe;B.isData3DTexture?(F.setTexture3D(B,0),Fe=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(F.setTexture2DArray(B,0),Fe=V.TEXTURE_2D_ARRAY):(F.setTexture2D(B,0),Fe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let Kn=V.getParameter(V.UNPACK_ROW_LENGTH),yt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),an=V.getParameter(V.UNPACK_SKIP_PIXELS),On=V.getParameter(V.UNPACK_SKIP_ROWS),gn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,je.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,je.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,oe),V.pixelStorei(V.UNPACK_SKIP_ROWS,We),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Je);let zi=P.isDataArrayTexture||P.isData3DTexture,Rt=B.isDataArrayTexture||B.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let An=Ue.get(P),os=Ue.get(B),xn=Ue.get(An.__renderTarget),Zn=Ue.get(os.__renderTarget);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Jn=0;Jn<Me;Jn++)zi&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,W,Je+Jn),P.isDepthTexture?(Rt&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,W,wt+Jn),V.blitFramebuffer(oe,We,le,de,He,ht,le,de,V.DEPTH_BUFFER_BIT,V.NEAREST)):Rt?V.copyTexSubImage3D(Fe,W,He,ht,wt+Jn,oe,We,le,de):V.copyTexSubImage2D(Fe,W,He,ht,wt+Jn,oe,We,le,de);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Rt?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Fe,W,He,ht,wt,le,de,Me,tn,pt,je.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Fe,W,He,ht,wt,le,de,Me,tn,je.data):V.texSubImage3D(Fe,W,He,ht,wt,le,de,Me,tn,pt,je):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,He,ht,le,de,tn,pt,je.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,He,ht,je.width,je.height,tn,je.data):V.texSubImage2D(V.TEXTURE_2D,W,He,ht,le,de,tn,pt,je);V.pixelStorei(V.UNPACK_ROW_LENGTH,Kn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,an),V.pixelStorei(V.UNPACK_SKIP_ROWS,On),V.pixelStorei(V.UNPACK_SKIP_IMAGES,gn),W===0&&B.generateMipmaps&&V.generateMipmap(Fe),Ge.unbindTexture()},this.copyTextureToTexture3D=function(P,B,Y=null,q=null,W=0){return P.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,P=arguments[2],B=arguments[3],W=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,B,Y,q,W)},this.initRenderTarget=function(P){Ue.get(P).__webglFramebuffer===void 0&&F.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?F.setTextureCube(P,0):P.isData3DTexture?F.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?F.setTexture2DArray(P,0):F.setTexture2D(P,0),Ge.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,Ge.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var _s=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new I,aa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cf=new I,kf=new ot,Pf=new ot,Fb=new I,If=new Ke,Wa=new I,Uc=new Pn,Lf=new Ke,Oc=new fr,En=class extends mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(s),e.ray.intersectsSphere(Uc)!==!1&&(Lf.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(Lf),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kf.fromBufferAttribute(s.attributes.skinIndex,e),Pf.fromBufferAttribute(s.attributes.skinWeight,e),Cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Pf.getComponent(r);if(a!==0){let o=kf.getComponent(r);If.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Fb.copy(Cf).applyMatrix4(If),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},oa=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends rn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=ln,h=ln,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Df=new Ke,Nb=new Ke,po=class i{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Nb;Df.multiplyMatrices(o,t[r]),Df.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ri(t,e,e,_n,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new oa),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ys=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Ke,Ff=new Ke,qa=[],Nf=new dn,Ub=new Ke,zr=new mt,Hr=new Pn,mo=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ub)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Nf.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Hr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Ff.multiplyMatrices(n,Zs),zr.matrixWorld=Ff,zr.raycast(e,qa);for(let a=0,o=qa.length;a<o;a++){let c=qa[a];c.instanceId=r,c.object=this,t.push(c)}qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,Fo,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ca=class extends yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},go=new I,xo=new I,Uf=new Ke,Vr=new fr,Xa=new Pn,Bc=new I,Of=new I,gr=class extends Ht{constructor(e=new It,t=new ca){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)go.fromBufferAttribute(t,s-1),xo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=go.distanceTo(xo);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Uf.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(Uf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=l){let f=h.getX(g),_=h.getX(g+1),b=ja(this,e,Vr,c,f,_);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(p),f=ja(this,e,Vr,c,g,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=l){let f=ja(this,e,Vr,c,g,g+1);f&&t.push(f)}if(this.isLineLoop){let g=ja(this,e,Vr,c,x-1,p);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ja(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(go.fromBufferAttribute(a,s),xo.fromBufferAttribute(a,r),t.distanceSqToSegment(go,xo,Bc,Of)>n)return;Bc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bc);if(!(c<e.near||c>e.far))return{distance:c,point:Of.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Bf=new I,zf=new I,bo=class extends gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bf.fromBufferAttribute(t,s),zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bf.distanceTo(zf);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vo=class extends gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hf=new Ke,Wl=new fr,Ya=new Pn,Ka=new I,la=class extends Ht{constructor(e=new It,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Hf.copy(s).invert(),Wl.copy(e.ray).applyMatrix4(Hf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=d,g=p;x<g;x++){let m=l.getX(x);Ka.fromBufferAttribute(u,m),Vf(Ka,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p;x<g;x++)Ka.fromBufferAttribute(u,x),Vf(Ka,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vf(i,e,t,n,s,r,a){let o=Wl.distanceSqToPoint(i);if(o<t){let c=new I;Wl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var br=class extends rn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ne:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],a=[],o=new I,c=new Ke;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Yt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_o=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends _o{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Za=new I,zc=new Sh,Hc=new Sh,Vc=new Sh,Ms=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Za.subVectors(s[0],s[1]).add(s[0]),l=Za);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),zc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),Hc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),Vc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Hc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Vc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(zc.calc(c),Hc.calc(c),Vc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ob(i,e){let t=1-i;return t*t*e}function Bb(i,e){return 2*(1-i)*i*e}function zb(i,e){return i*i*e}function Zr(i,e,t,n){return Ob(i,e)+Bb(i,t)+zb(i,n)}function Hb(i,e){let t=1-i;return t*t*t*e}function Vb(i,e){let t=1-i;return 3*t*t*i*e}function Gb(i,e){return 3*(1-i)*i*i*e}function Wb(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return Hb(i,e)+Vb(i,t)+Gb(i,n)+Wb(i,s)}var Xl=class extends ai{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends ai{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y),Jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends ai{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends ai{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends ai{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends ai{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y),Zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Gf(o,c.x,l.x,h.x,u.x),Gf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},qb=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Ms,CubicBezierCurve:Xl,CubicBezierCurve3:jl,EllipseCurve:_o,LineCurve:Yl,LineCurve3:Kl,QuadraticBezierCurve:Zl,QuadraticBezierCurve3:yo,SplineCurve:Jl});var ha=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,g=[],m=n/2,f=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function _(){let v=new I,T=new I,S=0,w=(t-e)/n;for(let E=0;E<=r;E++){let y=[],M=E/r,A=M*(t-e)+e;for(let k=0;k<=s;k++){let C=k/s,D=C*c+o,U=Math.sin(D),L=Math.cos(D);T.x=A*U,T.y=-M*n+m,T.z=A*L,u.push(T.x,T.y,T.z),v.set(U,w,L).normalize(),d.push(v.x,v.y,v.z),p.push(C,1-M),y.push(x++)}g.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let M=g[y][E],A=g[y+1][E],k=g[y+1][E+1],C=g[y][E+1];(e>0||y!==0)&&(h.push(M,A,C),S+=3),(t>0||y!==r-1)&&(h.push(A,k,C),S+=3)}l.addGroup(f,S,0),f+=S}function b(v){let T=x,S=new Ne,w=new I,E=0,y=v===!0?e:t,M=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),x++;let A=x;for(let k=0;k<=s;k++){let D=k/s*c+o,U=Math.cos(D),L=Math.sin(D);w.x=y*L,w.y=m*M,w.z=y*U,u.push(w.x,w.y,w.z),d.push(0,M,0),S.x=U*.5+.5,S.y=L*.5*M+.5,p.push(S.x,S.y),x++}for(let k=0;k<s;k++){let C=T+k,D=A+k;v===!0?h.push(D,D+1,C):h.push(D+1,D,C),E+=3}l.addGroup(f,E,v===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mo=class i extends oi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$l=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new I,v=new I,T=new I;for(let S=0;S<t.length;S+=3)p(t[S+0],b),p(t[S+1],v),p(t[S+2],T),c(b,v,T,_)}function c(_,b,v,T){let S=T+1,w=[];for(let E=0;E<=S;E++){w[E]=[];let y=_.clone().lerp(v,E/S),M=b.clone().lerp(v,E/S),A=S-E;for(let k=0;k<=A;k++)k===0&&E===S?w[E][k]=y:w[E][k]=y.clone().lerp(M,k/A)}for(let E=0;E<S;E++)for(let y=0;y<2*(S-E)-1;y++){let M=Math.floor(y/2);y%2===0?(d(w[E][M+1]),d(w[E+1][M]),d(w[E][M])):(d(w[E][M+1]),d(w[E+1][M+1]),d(w[E+1][M]))}}function l(_){let b=new I;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let _=new I;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=m(_)/2/Math.PI+.5,T=f(_)/Math.PI+.5;a.push(v,1-T)}x(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],v=a[_+2],T=a[_+4],S=Math.max(b,v,T),w=Math.min(b,v,T);S>.9&&w<.1&&(b<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,b){let v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function x(){let _=new I,b=new I,v=new I,T=new I,S=new Ne,w=new Ne,E=new Ne;for(let y=0,M=0;y<r.length;y+=9,M+=6){_.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),S.set(a[M+0],a[M+1]),w.set(a[M+2],a[M+3]),E.set(a[M+4],a[M+5]),T.copy(_).add(b).add(v).divideScalar(3);let A=m(T);g(S,M+0,_,A),g(w,M+2,b,A),g(E,M+4,v,A)}}function g(_,b,v,T){T<0&&_.x===1&&(a[b]=_.x-1),v.x===0&&v.z===0&&(a[b]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var wo=class i extends $l{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var gi=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,d=new I,p=[],x=[],g=[],m=[];for(let f=0;f<=n;f++){let _=[],b=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let S=T/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+b*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(S+v,1-b),_.push(l++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let b=h[f][_+1],v=h[f][_],T=h[f+1][_],S=h[f+1][_+1];(f!==0||a>0)&&p.push(b,v,S),(f!==n-1||c<Math.PI)&&p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vr=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let g=x/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,_=(s+1)*p+x;a.push(g,m,_),a.push(m,f,_)}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var So=class i extends It{constructor(e=new yo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new Ne,h=new I,u=[],d=[],p=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function g(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),_(),f()}function m(b){h=e.getPointAt(b/t,h);let v=a.normals[b],T=a.binormals[b];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,E=Math.sin(w),y=-Math.cos(w);c.x=y*v.x+E*T.x,c.y=y*v.y+E*T.y,c.z=y*v.z+E*T.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let b=1;b<=t;b++)for(let v=1;v<=s;v++){let T=(s+1)*(b-1)+(v-1),S=(s+1)*b+(v-1),w=(s+1)*b+v,E=(s+1)*(b-1)+v;x.push(T,S,E),x.push(S,w,E)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=s;v++)l.x=b/t,l.y=v/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new qb[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Eo=class extends yn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Ce(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ln=class extends yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends Ln{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ws=class extends yn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Ja(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function _d(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$s,endingEnd:$s}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qs:r=e,o=2*t-n;break;case io:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qs:a=e,c=2*n-t;break;case io:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,b=(-1-p)*m+(1.5+p)*g+.5*x,v=p*m-p*g;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+_*a[l+T]+b*a[c+T]+v*a[u+T];return r}},To=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},eh=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xb(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=hr;var $i=class extends Wn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=lr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Wn{};Ao.prototype.ValueTypeName="color";var Ii=class extends Wn{};Ii.prototype.ValueTypeName="number";var th=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Li=class extends Wn{InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Wn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=lr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Wn{};Di.prototype.ValueTypeName="vector";var _r=class{constructor(e="",t=-1,n=[],s=vh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=si(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Kb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=jb(c);c=Wf(c,1,h),l=Wf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ii(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,x,g){if(p.length!==0){let m=[],f=[];_d(p,m,f,x),m.length!==0&&g.push(new u(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)p[d[x].morphTargets[g]]=-1;for(let g in p){let m=[],f=[];for(let _=0;_!==d[x].morphTargets.length;++_){let b=d[x];m.push(b.time),f.push(b.morphTarget===g?1:0)}s.push(new Ii(".morphTargetInfluence["+g+"]",m,f))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(Di,p+".position",d,"pos",s),n(Li,p+".quaternion",d,"rot",s),n(Di,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Yb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return Ao;case"quaternion":return Li;case"bool":case"boolean":return $i;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Kb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yb(i.type);if(i.times===void 0){let t=[],n=[];_d(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},Zb=new nh,Fi=class{constructor(e){this.manager=e!==void 0?e:Zb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},ih=class extends Error{constructor(e,t){super(e),this.response=t}},ua=class extends Fi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ji.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,x=p!==0,g=0,m=new ReadableStream({start(f){_();function _(){u.read().then(({done:b,value:v})=>{if(b)f.close();else{g+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:p});for(let S=0,w=h.length;S<w;S++){let E=h[S];E.onProgress&&E.onProgress(T)}f.enqueue(v),_()}},b=>{f.error(b)})}}});return new Response(m)}else throw new ih(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{ji.add(e,l);let h=Si[e];delete Si[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),l;delete Si[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var sh=class extends Fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ea("img");function c(){h(),ji.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ro=class extends Fi{constructor(e){super(e)}load(e,t,n,s){let r=new rn,a=new sh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Co=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gc=new Ke,qf=new I,Xf=new I,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(qf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=class extends fa{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ko=class extends yr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jf=new Ke,Gr=new I,Wc=new I,ah=class extends fa{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gr),Wc.copy(n.position),Wc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wc),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf)}},Mr=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},oh=class extends fa{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ts=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Po=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ji.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ji.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(e,c),r.manager.itemStart(e)}};var ch=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Pt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Pt.multiplyQuaternionsFlat(e,a,e,t,e,n),Pt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Eh="\\[\\]\\.:\\/",Jb=new RegExp("["+Eh+"]","g"),Th="[^"+Eh+"]",$b="[^"+Eh.replace("\\.","")+"]",Qb=/((?:WC+[\/:])*)/.source.replace("WC",Th),ev=/(WCOD+)?/.source.replace("WCOD",$b),tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),iv=new RegExp("^"+Qb+ev+tv+nv+"$"),sv=["material","materials","bones","map"],lh=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jb,"")}static parseTrackName(e){let t=iv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=lh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:$s,endingEnd:$s};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=cm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case hm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case vh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===lm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===om){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Qs,s.endingEnd=Qs):(e?s.endingStart=this.zeroSlopeAtStart?Qs:$s:s.endingStart=io,t?s.endingEnd=this.zeroSlopeAtEnd?Qs:$s:s.endingEnd=io)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},rv=new Float32Array(1),Io=class extends Pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=s[u],p=d.name,x=h[p];if(x!==void 0)++x.referenceCount,a[u]=x;else{if(x=a[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,p));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;x=new ch(kt.create(n,p,g),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,p),a[u]=x}o[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new To(new Float32Array(2),new Float32Array(2),1,rv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?_r.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=vh),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new hh(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?_r.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function zo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new It,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=yd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][d]);let x=yd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function yd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ut(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let x=0;x<t;x++){let g=h.getComponent(d,x);o.setComponent(d+u,x,g)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Ah(i,e){if(e===cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===da||e===No){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===da)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ho=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Yh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ts.extractUrlBase(e);a=ts.resolveURL(l,this.path)}else a=ts.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ua(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Td){try{a[gt.KHR_BINARY_GLTF]=new Kh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new nu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case gt.KHR_MATERIALS_UNLIT:a[u]=new Ih;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Zh(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[u]=new Jh;break;case gt.KHR_MESH_QUANTIZATION:a[u]=new $h;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function av(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ph=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ce(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],mn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mr(h),l.distance=u;break;case"spot":l=new ko(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ih=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],mn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Uh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],mn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Vt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(o[0],o[1],o[2],mn),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(o[0],o[1],o[2],mn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Vt)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},qh=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xh=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},jh=class{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},Yh=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let x of u){let g=new Ke,m=new I,f=new Pt,_=new I(1,1,1),b=new mo(x.geometry,x.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,g.compose(m,f,_));for(let v in c)if(v==="_COLOR_0"){let T=c[v];b.instanceColor=new ys(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);Ht.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Td="glTF",pa=12,Md={JSON:1313821514,BIN:5130562},Kh=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Td)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-pa,r=new DataView(e,pa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Md.JSON){let l=new Uint8Array(e,pa+a,o);this.content=n.decode(l)}else if(c===Md.BIN){let l=pa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=eu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=eu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Sr[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let x in p.attributes){let g=p.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(p)},o,l,mn,d)})})}},Jh=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},$h=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Vo=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,x=e*l,g=x-l,m=-2*p+3*d,f=p-d,_=1-m,b=f-d+u;for(let v=0;v!==o;v++){let T=a[g+v+o],S=a[g+v+c]*h,w=a[x+v+o],E=a[x+v]*h;r[v]=_*T+b*S+m*w+f*E}return r}},ov=new Pt,Qh=class extends Vo{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ov.fromArray(r).normalize().toArray(r),r}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wd={9728:ln,9729:Xt,9984:fh,9985:Xr,9986:Js,9987:ii},Sd={33071:kn,33648:$r,10497:Hn},Rh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cv={CUBICSPLINE:void 0,LINEAR:hr,STEP:lr},Ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function Ss(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function uv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fv(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kh(t.attributes):e=i.indices+":"+kh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+kh(i.targets[n]);return e}function kh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function tu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pv=new Ke,nu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new av,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ro(this.options.manager):this.textureLoader=new Po(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ua(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ss(r,o,s),Ui(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ts.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Rh[s.type],o=Sr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ut(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Rh[s.type],l=Sr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,g,m;if(p&&p!==u){let f=Math.floor(d/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,b=t.cache.get(_);b||(g=new l(o,f*p,s.count*p/h),b=new ra(g,p/h),t.cache.add(_,b)),m=new aa(b,c,d%p/h,x)}else o===null?g=new l(s.count*c):g=new l(o,d,s.count*c),m=new ut(g,c,x);if(s.sparse!==void 0){let f=Rh.SCALAR,_=Sr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new _(a[1],b,s.sparse.count*f),S=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,E=T.length;w<E;w++){let y=T[w];if(m.setX(y,S[w*c]),c>=2&&m.setY(y,S[w*c+1]),c>=3&&m.setZ(y,S[w*c+2]),c>=4&&m.setW(y,S[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=wd[d.magFilter]||Xt,h.minFilter=wd[d.minFilter]||ii,h.wrapS=Sd[d.wrapS]||Hn,h.wrapT=Sd[d.wrapT]||Hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ln&&h.minFilter!==Xt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new rn(g);m.needsUpdate=!0,d(m)}),t.load(ts.resolveURL(u,r.path),x,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Ui(u,a),u.userData.mimeType=a.mimeType||dv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new xr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ca,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ln}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[gt.KHR_MATERIALS_UNLIT]){let u=s[gt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=cn);let h=r.alphaMode||Ch.OPAQUE;if(h===Ch.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ch.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==pn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==pn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==pn){let u=r.emissiveFactor;o.emissive=new Ce().setRGB(u[0],u[1],u[2],mn)}return r.emissiveTexture!==void 0&&a!==pn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ui(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ss(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ed(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=fv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ed(new It,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?lv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[p],f,_=l[p];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new En(g,_):new mt(g,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===qn.TRIANGLE_STRIP?f.geometry=Ah(f.geometry,No):m.mode===qn.TRIANGLE_FAN&&(f.geometry=Ah(f.geometry,da));else if(m.mode===qn.LINES)f=new bo(g,_);else if(m.mode===qn.LINE_STRIP)f=new gr(g,_);else if(m.mode===qn.LINE_LOOP)f=new vo(g,_);else if(m.mode===qn.POINTS)f=new la(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&uv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ui(f,r),m.extensions&&Ss(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,x=u.length;p<x;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Ss(s,u[0],r),u[0];let d=new Sn;r.extensions&&Ss(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,x=u.length;p<x;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Oo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ke;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new po(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],x=s.samplers[p.sampler],g=p.target,m=g.node,f=s.parameters!==void 0?s.parameters[x.input]:x.input,_=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",_)),l.push(x),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],x=u[2],g=u[3],m=u[4],f=[];for(let _=0,b=d.length;_<b;_++){let v=d[_],T=p[_],S=x[_],w=g[_],E=m[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let y=n._createAnimationTracks(v,T,S,w,E);if(y)for(let M=0;M<y.length;M++)f.push(y[M])}return new _r(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,pv)});for(let p=0,x=u.length;p<x;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new oa:l.length>1?h=new Sn:l.length===1?h=l[0]:h=new Ht,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ui(h,r),r.extensions&&Ss(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Sn;n.name&&(r.name=s.createUniqueName(n.name)),Ui(r,n),n.extensions&&Ss(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof yn||d instanceof rn)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];ns[r.path]===ns.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(ns[r.path]){case ns.weights:l=Ii;break;case ns.rotation:l=Li;break;case ns.position:case ns.scale:l=Di;break;default:switch(n.itemSize){case 1:l=Ii;break;case 2:case 3:default:l=Di;break}break}let h=s.interpolation!==void 0?cv[s.interpolation]:hr,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let x=new l(c[d]+"."+ns[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=tu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Li?Qh:Vo;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mv(i,e,t){let n=e.attributes,s=new dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=tu(Sr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,x=d.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),d.normalized){let g=tu(Sr[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Pn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ed(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=eu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return bt.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ui(i,e),mv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hv(i,e.targets,t):i})}var Ad=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var _=new Uint8Array(f.length),b=0;b<f.length;++b){var v=f.charCodeAt(b);_[b]=v>96?v-97:v>64?v-39:v+4}for(var T=0,b=0;b<f.length;++b)_[T++]=_[b]<60?n[_[b]]:(_[b]-60)*64+_[++b];return _.buffer.slice(0,T)}function c(f,_,b,v,T,S){var w=r.exports.sbrk,E=b+3&-4,y=w(E*v),M=w(T.length),A=new Uint8Array(r.exports.memory.buffer);A.set(T,M);var k=f(y,b,v,M,T.length);if(k==0&&S&&S(y,E,v),_.set(A.subarray(y,y+b*v)),w(y-w(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var _={object:new Worker(f),pending:0,requests:{}};return _.object.onmessage=function(b){var v=b.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function x(f){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),b=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(b),T=0;T<f;++T)u[T]=p(v);URL.revokeObjectURL(v)}function g(f,_,b,v,T){for(var S=u[0],w=1;w<u.length;++w)u[w].pending<S.pending&&(S=u[w]);return new Promise(function(E,y){var M=new Uint8Array(b),A=d++;S.pending+=f,S.requests[A]={resolve:E,reject:y},S.object.postMessage({id:A,count:f,size:_,source:M,mode:v,filter:T},[M.buffer])})}function m(f){a.then(function(){var _=f.data;try{var b=new Uint8Array(_.count*_.size);c(r.exports[_.mode],b,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:b},[b.buffer])}catch(v){self.postMessage({id:_.id,count:_.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(f){x(f)},decodeVertexBuffer:function(f,_,b,v,T){c(r.exports.meshopt_decodeVertexBuffer,f,_,b,v,r.exports[l[T]])},decodeIndexBuffer:function(f,_,b,v){c(r.exports.meshopt_decodeIndexBuffer,f,_,b,v)},decodeIndexSequence:function(f,_,b,v){c(r.exports.meshopt_decodeIndexSequence,f,_,b,v)},decodeGltfBuffer:function(f,_,b,v,T,S){c(r.exports[h[T]],f,_,b,v,r.exports[l[S]])},decodeGltfBufferAsync:function(f,_,b,v,T){return u.length>0?g(f,_,b,h[v],l[T]):a.then(function(){var S=new Uint8Array(f*_);return c(r.exports[h[v]],S,f,_,b,r.exports[l[T]]),S})}}})();var Go=class extends _s{constructor(){super();let e=new Zt;e.deleteAttribute("uv");let t=new Ln({side:sn}),n=new Ln,s=new Mr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new mt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new mt(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new mt(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new mt(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new mt(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new mt(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new mt(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new mt(e,Er(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new mt(e,Er(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let x=new mt(e,Er(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);let g=new mt(e,Er(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new mt(e,Er(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new mt(e,Er(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Er(i){let e=new pn;return e.color.setScalar(i),e}var gv="mk:w3:fx",Rd={style:["anime","mix","real"],smooth:["msaa","fxaa","taa","off"],tone:["filmic","agx","neutral"],lut:["natural","cinema","golden","moonlit","film","vivid","noir"],camera:["third","shoulder","first"],weather:["auto","clear","rain","snow","petals","fireflies"]},iu={style:"real",smooth:"msaa",tone:"filmic",lut:"natural",camera:"third",weather:"auto",light:!0,fog:!0,mirror:!0,expo:!0,flare:!0,lens:!0,grain:!0,blur:!1,upscale:!0,strands:!0,physics:!0,body:!0,rails:!0,mocap:!0,detail:!0,relief:!0,glass:!0},ma=null;function Tr(){if(ma)return ma;let i={};try{i=JSON.parse(localStorage.getItem(gv))||{}}catch{}ma={};for(let e in iu)ma[e]=Rd[e]?Rd[e].includes(i[e])?i[e]:iu[e]:typeof i[e]=="boolean"?i[e]:iu[e];return ma}var Es=(()=>{let i=new ri(new Uint8Array([255,128,128,160]),1,1);return i.needsUpdate=!0,i})(),Wo={on:{value:0},deep:{value:0},steps:{value:0},hole:{value:new ot(0,0,0,0)},stone:{value:Es},path:{value:Es},turf:{value:Es},rock:{value:Es},wood:{value:Es},zone:{value:Es},spare:{value:Es},trail:{value:(()=>{let i=new ri(new Uint8Array(4),1,1);return i.needsUpdate=!0,i})()},trailAt:{value:new ot(0,0,14,0)}};var kd={value:1},su={value:1},Pd={value:0};var Id={value:0},ru={value:0},xv={value:0},bv={value:0},qo={value:new Ce("#9fd3ff")},Xo={value:new Ce("#2a63e0")},vv={value:0};var au=`
  float pdH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float pdN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(pdH(i), pdH(i + vec2(1., 0.)), f.x), mix(pdH(i + vec2(0., 1.)), pdH(i + 1.), f.x), f.y); }
  float mkPuddle(vec2 p, float w){ float n = pdN(p * .33 + 7.) * .62 + pdN(p * .95 + 3.) * .27 + pdN(p * 3.1) * .11, e = .8 - w * .24; return smoothstep(e, e + .035, n) * smoothstep(.12, .4, w); }
  vec2 mkDrops(vec2 p, float t){ vec2 sum = vec2(0.); for (int i = 0; i < 2; i++) { vec2 q = p * (1.7 + float(i) * .9) + float(i) * 5.3, id = floor(q); float n = pdH(id + float(i) * 3.), k = fract(t * (.7 + n * .5) + n * 9.); vec2 c = vec2(pdH(id + 1.7), pdH(id + 4.1)) * .5 + .25, d = fract(q) - c; float l = length(d), r = k * .46; sum += d / max(l, 1e-3) * sin((l - r) * 60.) * smoothstep(.07, 0., abs(l - r)) * (1. - k); } return sum; }
`;var Cd=`varying vec3 sfW, sfO, sfA;
`,_v=`#include <project_vertex>
  { vec4 sfP = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
    sfP = instanceMatrix * sfP;
  #endif
  sfW = (modelMatrix * sfP).xyz; vec3 sfS = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)); sfO = position * sfS; sfA = sfS.x > sfS.y * 1.2 && sfS.x >= sfS.z ? vec3(1., 0., 0.) : sfS.z > sfS.y * 1.2 ? vec3(0., 0., 1.) : vec3(0., 1., 0.); }`,yv=`uniform sampler2D mkRock, mkWood; uniform float sfTex; uniform float mkReal, mkFine, mkWet, mkRain, mkClock, mkSweat, mkInside, sfK; uniform vec3 mkLow, mkHigh; uniform float mkCaus; float sfR = .75, sfNear = 0., sfPd = 0., sfMetal = 0., sfUp = 0.;
  float sfH3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float sfN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(sfH3(i), sfH3(i + vec3(1,0,0)), f.x), mix(sfH3(i + vec3(0,1,0)), sfH3(i + vec3(1,1,0)), f.x), f.y), mix(mix(sfH3(i + vec3(0,0,1)), sfH3(i + vec3(1,0,1)), f.x), mix(sfH3(i + vec3(0,1,1)), sfH3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  /* light that water has bent into a moving net */
  float sfCaus(vec2 p, float t){ mat2 r = mat2(.8, .6, -.6, .8); float c = 0., a = 1.; p *= 1.15; for (int i = 0; i < 3; i++) { p = r * p + vec2(t * .13, t * .09); vec2 q = p + .55 * vec2(sin(p.y * 1.7 + t * .9), cos(p.x * 1.5 - t * .7)); c += a * pow(1. - abs(sin(q.x) * cos(q.y * 1.1)), 7.); a *= .72; p *= 1.35; } return c * .62; }
  vec3 sfBend(vec3 n, float h, float amp){ vec3 vp = -vViewPosition, sx = dFdx(vp), sy = dFdy(vp), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1), dx = dFdx(h) * amp, dy = dFdy(h) * amp; vec3 g = sign(det) * (dx * r1 + dy * r2), o = abs(det) * n - g; float l = length(o); return l > 1e-12 ? mix(n, o / l, .999) : n; }
`+au,Mv=(i,e,t)=>`struct ToonMaterial { vec3 diffuseColor; };
  float sfGgx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (3.14159 * d * d + 1e-5); }
  void RE_Direct_Toon(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight) {
    vec3 cel = getGradientIrradiance(geometryNormal, directLight.direction) * directLight.color; float nl = dot(geometryNormal, directLight.direction);
    if (mkReal > 0.) { vec3 w = ${i}, soft = clamp((${t?"max(nl, .5 - nl * .35)":"nl"} + w) / ((1. + w) * (1. + w * .5)), 0., 1.); cel = mix(cel, soft * directLight.color * 1.08, mkReal);
      float l = clamp(nl, 0., 1.); if (l > 0.) { vec3 h = normalize(directLight.direction + geometryViewDir); float nh = clamp(dot(geometryNormal, h), 0., 1.), vh = clamp(dot(geometryViewDir, h), 0., 1.), nv = clamp(dot(geometryNormal, geometryViewDir), .04, 1.), a = max(sfR * sfR, .004), k = (sfR + 1.) * (sfR + 1.) * .125; vec3 f0 = mix(vec3(.04), material.diffuseColor, sfMetal), f = f0 + (1. - f0) * pow(1. - vh, 5.); float g = 1. / (4. * (l * (1. - k) + k) * (nv * (1. - k) + k)), d = ${e?"mix(sfGgx(nh, a), sfGgx(nh, min(1., a * 2.6)), .6)":"sfGgx(nh, a)"}; reflectedLight.directSpecular += min(f * d * g, vec3(16.)) * l * directLight.color * mkReal; } }
    reflectedLight.directDiffuse += cel * BRDF_Lambert(material.diffuseColor) * (1. - sfMetal * .6 * mkReal);
  }
  void RE_IndirectDiffuse_Toon(const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight) {
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
    if (mkReal > 0.) { vec3 r = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix), sky = mix(mkLow, mkHigh, smoothstep(-.05, .6, r.y)) * smoothstep(-.35, .15, r.y); sky = mix(sky, mkLow * .35, mkInside); float nv = abs(dot(geometryNormal, geometryViewDir)); vec4 q = sfR * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; vec3 f0 = mix(vec3(.04), material.diffuseColor, sfMetal); reflectedLight.indirectSpecular += sky * (f0 * (-1.04 * a + q.z) + max(1.04 * a + q.w, 0.)) * mkReal * .85; }
  }
  #define RE_Direct RE_Direct_Toon
  #define RE_IndirectDiffuse RE_IndirectDiffuse_Toon
`,wv=`{ float far = length(vViewPosition); sfNear = smoothstep(24., 5., far) * mkReal * mkFine; sfR = sfK < .5 ? .55 : sfK < 1.5 ? .64 : sfK < 2.5 ? .84 : sfK < 3.5 ? .9 : .3; sfMetal = sfK > 3.5 ? .85 : 0.; sfUp = clamp(inverseTransformDirection(normal, viewMatrix).y, -1., 1.);
    if (sfNear > .01) { vec3 o = sfO; float h, amp, shade = 0.;
    #ifndef SF_GROUND
      /* painted wood and rock (relief.js) where there are pictures of it, seen from the side the surface faces */
      if (sfTex > .5 && sfK > .5 && sfK < 2.5) { vec3 dx = dFdx(o), dy = dFdy(o), g = abs(cross(dx, dy)); g /= max(g.x + g.y + g.z, 1e-12); vec4 tx;
        if (sfK < 1.5) { vec3 ax = g.x > g.y && g.x > g.z ? vec3(1., 0., 0.) : g.y > g.z ? vec3(0., 1., 0.) : vec3(0., 0., 1.), al = dot(ax, sfA) > .5 ? ax.yzx : sfA, ac = cross(ax, al); tx = textureGrad(mkWood, vec2(dot(o, ac) + dot(o, ax) * 3.7, dot(o, al)) * .85, vec2(dot(dx, ac), dot(dx, al)) * .85, vec2(dot(dy, ac), dot(dy, al)) * .85); amp = .006; shade = (tx.a - .5) * .6; }
        else { vec3 w = g * g * g; w /= w.x + w.y + w.z; tx = textureGrad(mkRock, o.zy * .42, dx.zy * .42, dy.zy * .42) * w.x + textureGrad(mkRock, o.xz * .42, dx.xz * .42, dy.xz * .42) * w.y + textureGrad(mkRock, o.xy * .42 + .3, dx.xy * .42, dy.xy * .42) * w.z; amp = .026; shade = (tx.a - .5) * .8; }
        h = tx.r; } else
    #else
      if (sfTex > .5) { h = sfN(o * 38.); amp = .0016; } else
    #endif
      if (sfK < .5) { h = sfN(o * 62.) * .3 + sfN(o * 13.) * .7; amp = .0012; } else if (sfK < 1.5) { vec3 g = o - sfA * dot(o, sfA) * .93; float ring = sfN(g * 9.); h = sfN(g * 46.) * .55 + sfN(g * 120.) * .2 + abs(fract(ring * 5.) - .5) * .5; amp = .0036; } else if (sfK < 2.5) { h = sfN(o * 5.) * .5 + sfN(o * 17.) * .3 + sfN(o * 52.) * .2; amp = .011; } else if (sfK < 3.5) { h = sfN(o * 11.) * .5 + sfN(o * 48.) * .5; amp = .0034; } else { h = sfN(o * vec3(9., 90., 9.)) * .6 + sfN(o * 30.) * .4; amp = .0006; }
      normal = sfBend(normal, h, amp * sfNear); float deep = sfK > .5 && sfK < 1.5 ? .5 : sfK < .5 || sfK > 3.5 ? .1 : .3; diffuseColor.rgb *= 1. + (h - .5) * deep * sfNear + shade * sfNear; sfR = clamp(sfR + (h - .5) * .22 * sfNear, .08, 1.); }
    /* dust and splashes gather on the lowest half metre of walls, posts and boxes */
    float low = smoothstep(.55, .0, sfW.y) * step(-.02, sfW.y) * (1. - smoothstep(.55, .9, abs(sfUp))) * mkReal; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .54, .46), low * (.3 + .6 * pdN(sfW.xz * 3. + sfW.y * 5.)));
    if (mkWet > .01 && mkInside < .5) { float soak = mkWet * (.45 + .55 * max(sfUp, 0.)); diffuseColor.rgb *= 1. - .36 * soak * (1. - sfMetal); sfR = mix(sfR, .24, soak * .8); if (abs(sfW.y) < .12 && sfUp > .85) { sfPd = mkPuddle(sfW.xz, mkWet); diffuseColor.rgb *= 1. - .5 * sfPd; sfR = mix(sfR, .06, sfPd); vec2 d = mkDrops(sfW.xz, mkClock) * mkRain * .3; normal = normalize(mix(normal, normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz), sfPd)); } } }
`,Sv=`{ float far = length(vViewPosition), px = length(fwidth(vBind)); sfNear = mkReal * mkFine * smoothstep(.0014, .0004, px); float oil = kFaceS * (exp(-pow(kFX.x / .02, 2.)) * .11 + smoothstep(1.51, 1.54, kFX.y) * .05); sfR = .5 - oil + (sfN(vBind * 120.) - .5) * .12; sfR = mix(sfR, .3, kLipS * .6);
    if (sfNear > .01) { float a = sfN(vBind * 1250.), b = sfN(vBind * 2600.), pore = smoothstep(.62, .3, a) * .7 + b * .3; normal = sfBend(normal, 1. - pore, .00011 * sfNear * (1. - kLipS)); if (kLipS > .1) normal = sfBend(normal, sfN(vec3(vBind.x * 900., vBind.y * 160., 1.)), .00016 * sfNear * kLipS); diffuseColor.rgb *= 1. - pore * .035 * sfNear; }
    /* small uneven colour: a little redder on nose, cheeks, knuckles and ears, as in life */
    diffuseColor.rgb *= mix(vec3(1.), vec3(1.035, .965, .95), mkReal * (sfN(vBind * 34.) * .8));
    /* folds that come and go with the face: smile lines, frown, raised brows */
    if (kFaceS > .01 && mkReal > 0.) { vec2 q = vec2(abs(vBind.x), vBind.y); float sm = uFold.x, fr = uFold.y, br = uFold.z, ln = 0.; vec2 e = q - vec2(.0285, 1.4365); float bow = abs(e.x - (.0035 - e.y * .42) ); ln += sm * exp(-pow(bow / .0016, 2.)) * smoothstep(.024, .008, abs(e.y)); ln += sm * .6 * exp(-pow((q.y - 1.4915 - sin((q.x - .056) * 420.) * .0005 + abs(q.x - .06) * .12) / .0009, 2.)) * smoothstep(.0535, .0565, q.x) * smoothstep(.067, .06, q.x);
      ln += fr * exp(-pow((q.x - .0052) / .0011, 2.)) * smoothstep(1.505, 1.511, q.y) * smoothstep(1.53, 1.522, q.y); for (int i = 0; i < 3; i++) ln += br * .7 * exp(-pow((q.y - 1.5405 - float(i) * .0085 + q.x * q.x * 1.6) / .0011, 2.)) * smoothstep(.042, .025, q.x); ln = min(ln, 1.) * kFaceS * mkReal; normal = sfBend(normal, -ln, .0006); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .62, .58), ln * .5); }
    float damp = max(mkSweat * uDamp, mkWet * (1. - mkInside) * .75) * mkReal; if (damp > .02) { float bead = smoothstep(.72, .8, sfN(vBind * 330.)) * smoothstep(.0011, .0004, px); normal = sfBend(normal, bead, .0007 * damp); sfR = mix(sfR, .2, damp * (.45 + .55 * bead)); diffuseColor.rgb *= 1. - .07 * damp; } }
`,Ev=`{ float px = length(fwidth(vBind)); sfNear = mkReal * mkFine * smoothstep(.0011, .00035, px); sfR = uFinish < .5 ? .86 : uFinish < 1.5 ? .4 : uFinish < 2.5 ? .92 : uFinish < 3.5 ? .44 : .5; sfMetal = uFinish > 4.5 ? .7 : 0.;
    float ckFar = mkReal * mkFine * smoothstep(.0075, .0022, px), ckSoft = uFinish < .5 ? 1. : uFinish < 1.5 ? .8 : uFinish < 2.5 ? .55 : uFinish < 3.5 ? .75 : uFinish < 4.5 ? .3 : 0.;
    if (ckFar * ckSoft > .01) { vec3 q = vec3(abs(vBind.x), vBind.yz); float n0 = sfN(vBind * vec3(31., 23., 31.)), n1 = sfN(vBind * vec3(9., 7., 9.) + 4.), h = 0., k = 0.;
    #ifdef LK_HANGS
      { float t = clamp((1.02 - q.y) / .8, 0., 1.), a = atan(vBind.x, vBind.z); h += (sin(a * 23. + n1 * 9. + q.y * 1.5) * .6 + sin(a * 41. + n1 * 14.) * .3) * smoothstep(.02, .5, t) * .55; }
    #else
      vec4 u = vec4(0.);
      #ifdef LK_FLEX
        u = vBind.x > 0. ? vec4(uFlexA.xz, uFlexB.xz) : vec4(uFlexA.yw, uFlexB.yw);
      #endif
      { vec3 e = q - vec3(.309, 1.094, .024); float t = dot(e, vec3(.68, -.733, .017)), g = exp(-t * t / .0036) * step(.19, q.x); k = g * (.22 + .95 * u.x) * mix(.5, 1., smoothstep(-.03, .04, e.z)); h += sin((t + (n0 - .5) * .016) * 235.) * k; }
      { vec2 e = q.xy - vec2(.168, 1.215); float d = length(e), g = exp(-d * d / .0062); h += sin(atan(e.y, e.x) * 8. + n0 * 3.) * g * (.62 - .42 * u.z); }
      { float t = q.y - 1.035; h += sin((q.y + sin(vBind.x * 17. + 1.) * .007 + (n0 - .5) * .018) * 175.) * exp(-t * t / .0022) * step(q.x, .19) * .34; }
      { float t = q.y - .498, g = exp(-t * t / .005) * step(q.x, .27); h += sin((t + (n0 - .5) * .02) * 185.) * g * (.18 + .95 * u.y); }
      { float t = q.y - .125; h += sin((q.y + (n0 - .5) * .014) * 250.) * exp(-t * t / .0016) * step(q.x, .27) * .45; }
      { float t = q.y - .86; h += sin((q.x * .8 + abs(q.y - .82) + (n0 - .5) * .02) * 150.) * exp(-t * t / .0026) * step(q.x, .2) * .2; }
    #endif
      h += (n1 - .5) * .9 + (n0 - .5) * .35; float w = ckFar * ckSoft; normal = sfBend(normal, h, .0029 * w); diffuseColor.rgb *= 1. + clamp(h, -1., 1.) * .11 * w; }
    if (sfNear > .01) { float h, amp = .00012, tint = .1; vec3 o = vBind;
      if (uFinish > 2.5 && uFinish < 3.5) { /* leather: pebbles, and fine cracks where it creases */ float a = sfN(o * 390.), b = sfN(o * 820.), c = abs(sfN(o * 130. + 7.) - .5); h = smoothstep(.2, .8, a) * .6 + b * .25 + smoothstep(.0, .07, c) * .3; amp = .00021; sfR += (sfN(o * 21.) - .5) * .22; tint = .16; }
      else if (uFinish > .15 && uFinish < .25) { /* wool: matted, a few loose fibres */ h = sfN(o * vec3(700., 260., 700.)) * .55 + sfN(o * vec3(260., 900., 260.)) * .45; amp = .00026; tint = .2; }
      else if (uFinish > .25 && uFinish < .35) { /* knit: rows of little Vs */ float a = atan(o.x, o.z + .01) * .16 * 1450., y = o.y * 1150.; h = pow(abs(sin(a + abs(sin(y * .5)) * 1.3)), .7) * (.65 + .35 * abs(sin(y * .5))); amp = .0003; tint = .22; }
      else if (uFinish > .35 && uFinish < .45) { /* denim: diagonal twill with pale threads */ float d = (o.y + (abs(o.x) + o.z) * .8) * 3300.; h = sin(d) * .5 + .5; amp = .00016; float pale = smoothstep(.55, .95, sfN(o * vec3(900., 240., 900.))); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.5 + .05, pale * .35 * sfNear); tint = .22; }
      else if (uFinish > .5 && uFinish < 1.5) { /* satin: long smooth threads */ h = sin(o.x * 5200. + sin(o.y * 900.) * .4) * .5 + .5; amp = .000035; tint = .05; }
      else if (uFinish > 1.5 && uFinish < 2.5) { /* velvet: a pile that has been stroked this way and that */ float s = sfN(o * vec3(26., 14., 26.)); h = sfN(o * 1500.); amp = .00012; diffuseColor.rgb *= .84 + .32 * smoothstep(.35, .7, s); tint = .12; }
      else if (uFinish > 4.5) { /* worn metal: brushed, with small dents and scratches */ h = sfN(o * vec3(60., 1500., 60.)) * .5 + smoothstep(.0, .012, abs(sfN(o * vec3(170., 40., 90.)) - .5)) * .6 + sfN(o * 34.) * 2.; amp = .00012; sfR = clamp(.34 + (sfN(o * 27.) - .5) * .4, .16, .7); tint = .1; }
      else { float th = 2850.; h = sin(o.x * th) * sin(o.y * th + 1.57 * step(0., sin(o.x * th * .5))) * .5 + .5; }
      normal = sfBend(normal, h, amp * sfNear); diffuseColor.rgb *= 1. + (min(h, 1.) - .5) * tint * sfNear; }
    if (mkWet > .01 && mkInside < .5) { diffuseColor.rgb *= 1. - .34 * mkWet; sfR = mix(sfR, .34, mkWet * .7); } }
`,Tv=`sfR = .62; if (mkWet > .01 && mkInside < .5) { diffuseColor.rgb *= 1. - .35 * mkWet; sfR = .4; }
`,Av=`sfR = .07;
`,Rv={world:["vec3(.06)",wv],leaf:["vec3(.35, .5, .2)",`sfR = .6; if (mkWet > .01) { diffuseColor.rgb *= 1. - .22 * mkWet; sfR = .3; }
`],skin:["vec3(.5, .23, .14)",Sv,!0],cloth:["vec3(.14)",Ev],hair:["vec3(.35)",Tv],eye:["vec3(.3)",Av],plain:["vec3(.1)",`sfR = .6;
`]};function jo(i,e="world",t=0,n={}){let[s,r,a]=Rv[e];return Object.assign(i.uniforms,{mkReal:kd,mkFine:su,mkWet:Pd,mkRain:Id,mkClock:ru,mkSweat:xv,mkCaus:bv,mkInside:vv,mkLow:qo,mkHigh:Xo,sfK:{value:t},sfTex:Wo.on,mkRock:Wo.rock,mkWood:Wo.wood},n),i.vertexShader=Cd+i.vertexShader.replace("#include <project_vertex>",_v),i.fragmentShader=Cd+i.fragmentShader.replace("#include <lights_toon_pars_fragment>",()=>`varying vec3 vViewPosition;
`+yv+Mv(s,a,e==="leaf")),e==="skin"&&(i.fragmentShader=i.fragmentShader.replace("#include <lights_toon_fragment>",()=>`#define kFaceS kFace
#define kLipS kLip
vec2 kFX = vec2(vBind.x, vBind.y);
#include <lights_toon_fragment>`)),i.fragmentShader=i.fragmentShader.replace("#include <lights_toon_fragment>",()=>r+"#include <lights_toon_fragment>").replace("#include <opaque_fragment>",()=>`outgoingLight += (reflectedLight.directSpecular + reflectedLight.indirectSpecular);
if (mkCaus > .01) { float cu = clamp(inverseTransformDirection(normal, viewMatrix).y * .6 + .5, .12, 1.); outgoingLight += diffuseColor.rgb * vec3(.72, 1., .94) * sfCaus(sfW.xz + sfW.y * .45, mkClock) * cu * mkCaus; }
#include <opaque_fragment>`),i}var Nn=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),De=(i,e,t)=>(t=Nn((t-i)/(e-i)),t*t*(3-2*t)),Be=(i,e,t)=>i+(e-i)*t,Nt=i=>i.isSkinnedMesh?i.skeleton.bones[0].matrixWorld.clone().multiply(i.skeleton.boneInverses[0]):i.matrixWorld.clone(),Ar=i=>{let e={};return i.skeleton.bones.forEach((t,n)=>{e[t.name]=n}),e},hn={trench:["office",{coat:"trench",tone:{office:"#f3ede2"}}],winter:["office",{coat:"winter",tone:{office:"#f3ede2"},scarf:"#a8323e",boots:["#3a2418","#1a100a"]}],cocktail:["party",{bare:!0,gown:"cocktail"}],bridal:["lehenga",{tone:{"choli|blouse":"#6d0d1a","":"#a3121f"},print:1,trim:"#f2c25a",veil:"#b3202c",jewels:["jhumka","choker","necklace","tikka","bangles"]}],armour:["jumpsuit",{tone:{"":"#1c2030"},plate:"#a9b3c6",trim:"#e0b04a",boots:["#aab3c4","#3a4152"],finish:3}],newyear:["gown",{tone:{"":"#141a4a"},print:3,trim:"#ffe6a8",finish:4,jewels:["drops","necklace"]}],sleepwear:["tracksuit",{bare:!0,pyjama:["#9db4e6","#fff6e0"],print:3,trim:"#fff2c8",jewels:[]}],midnight:["tracksuit",{bare:!0,pyjama:["#34346e","#e0b85a"],finish:1,trim:"#ffd98a",jewels:["drops"]}],silkrobe:["kimono",{tone:{"":"#d98fa6"},print:1,trim:"#fff0dc",finish:1,jewels:["flower"]}],captain:["office",{hair:"bun",coat:{c:"#1f2d5c",d:"#d9a83e",low:.4,belt:"#5b2b1c"},tone:{office:"#f6f1e6"},trim:"#f0c25a",jewels:["drops"],sewn:{wear:[["guards",{name:"cuffs",c:"#d9a83e",e:"#fff0c0",from:.352,to:.406,gap:.034,cloth:"Coat",bright:1}],["shoulders",{c:"#d9a83e",e:"#fff0c0",n:1,big:.82}],["hat",{kind:"peak",c:"#1f2d5c",e:"#d9a83e"}]]}}],hoodie:["tracksuit",{hair:"ponytail",bare:!0,finish:.3,jewels:["drops"],sewn:{wear:[["trousers",{c:"#30344a",e:"#23263a",tight:.05,to:.09,r:.078}],["top",{c:"#ffbccc",e:"#ffffff",cuff:"#f08aa4",gap:.025,over:.02,straight:1,low:.965,bright:1.6,stripe:[1.2,"#ffffff"]}],["hem",{c:"#ffbccc",e:"#f08aa4",from:1,to:.82,gap:.026,flare:-.004,edge:.8,bright:1.6}],["pocket",{c:"#ffbccc",over:.06,bright:1.6}],["hood",{c:"#ffbccc",e:"#ffffff",bright:1.6}]]}}],cricket:["tracksuit",{hair:"ponytail",bare:!0,jewels:[],sewn:{wear:[["trousers",{c:"#1f6ad6",e:"#ff8a1f",seam:1,tight:.058,r:.076}],["top",{c:"#1f6ad6",e:"#ff8a1f",neck:"v",end:.272,gap:.02,over:.014,straight:1,low:.965,yoke:"#ff8a1f"}],["hem",{c:"#1f6ad6",e:"#1857b4",from:1,to:.83,gap:.02,flare:.006}],["pads",{c:"#fffdf6",e:"#1f6ad6",bright:2}],["guards",{c:"#fffdf6",e:"#1f6ad6",from:.366,to:.47,cloth:"Cloth",gap:.012}],["hat",{kind:"cap",c:"#1f6ad6",e:"#ff8a1f"}]]}}],shinobi:["tracksuit",{hair:"ponytail",bare:!0,trim:"#c8283c",jewels:[],sewn:{wear:[["trousers",{c:"#2a2d3d",to:.27,tight:.052,r:.088}],["top",{name:"lining",c:"#a3a8bd",end:.4,gap:.008,low:.985}],["top",{c:"#2b2e42",e:"#d02c42",neck:"v",end:.3,gap:.02,over:.014,straight:1,low:.96}],["hem",{c:"#2b2e42",e:"#d02c42",from:.995,to:.7,gap:.012,flare:.045,open:.35}],["sash",{c:"#d02c42",y:.985,h:.075,tails:"#d02c42",gap:.044}],["guards",{c:"#454a63",e:"#d02c42",from:.315,to:.4,cloth:"Armour_leather",gap:.015}],["cape",{c:"#d02c42",e:"#8f1828",from:1.345,to:.72,w:.62,open:2.55,cloth:"Veil"}],["collar",{c:"#d02c42",r:.024,x:.08,z:.076,y:1.35,smooth:1}]]}}],cyber:["tracksuit",{hair:"bob",bare:!0,jewels:["drops"],sewn:{wear:[["trousers",{c:"#20232f",to:.27,tight:.052,r:.08}],["top",{name:"lining",c:"#20232f",neck:"high",gap:.008,low:.95,end:.3}],["top",{c:"#f4f7ff",e:"#28e0ff",cuff:"#20232f",neck:"v",end:.4,gap:.022,over:.016,straight:1,low:.965,bright:2.1,yoke:"#2b3044"}],["hem",{c:"#20232f",from:1,to:.93,gap:.022,flare:0,edge:2}],["neon",{c:"#28e0ff"}],["collar",{c:"#f4f7ff",r:.022,x:.082,z:.078,y:1.348,smooth:1}]]}}],mage:["tracksuit",{hair:"ponytail",bare:!0,print:3,trim:"#ffe08a",finish:2,jewels:["drops","necklace"],sewn:{wear:[["top",{c:"#333084",e:"#e6b84e",cuff:"#333084",end:.29,gap:.016,over:.01,low:.96}],["bell",{c:"#333084",e:"#e6b84e"}],["skirt",{c:"#333084",e:"#e6b84e",to:.1,rx:.33,rz:.3,folds:9,cloth:"Robe"}],["sash",{c:"#e6b84e",h:.042,cloth:"Armour_metal",buckle:"#7ad7ff",gap:.012}],["cape",{c:"#221d5c",e:"#e6b84e",to:.16,over:[.985,.1,.33,.3]}],["hat",{kind:"witch",c:"#333084",e:"#e6b84e"}]]}}],snow:["tracksuit",{hair:"bun",bare:!0,trim:"#ffffff",finish:4,jewels:["drops","necklace"],sewn:{wear:[["top",{c:"#a9d8ff",e:"#ffffff",neck:"boat",end:.398,gap:.01,cloth:"Gown_sequin",over:.006,low:.96,bright:1.2}],["skirt",{c:"#a9d8ff",e:"#ffffff",to:.05,rx:.4,rz:.37,folds:12,bright:1.2}],["sash",{c:"#ffffff",h:.03,cloth:"Cloth",gap:.008}],["cape",{c:"#ffffff",e:"#8ec8f2",to:.07,over:[.985,.05,.4,.37],bright:2.4}],["collar",{c:"#ffffff",x:.132,z:.122,y:1.326,r:.037,lumps:30}],["hat",{kind:"tiara",e:"#eaf4ff",gem:"#7fc8ff"}]]}}],anarkali:["tracksuit",{hair:"bun",bare:!0,print:1,trim:"#f0bf55",finish:1,jewels:["jhumka","bangles","tikka"],sewn:{wear:[["legs",{c:"#e9c46a"}],["top",{c:"#0b6b52",e:"#e8b64c",end:.37,gap:.012,over:.008,low:.98}],["skirt",{c:"#0b6b52",e:"#e8b64c",from:1.06,to:.14,rx:.43,rz:.4,folds:14,deep:.05,stripe:[.86,.885]}],["dupatta",{c:"#d42e5a",e:"#f0c25a"}]]}}],rani:["tracksuit",{hair:"long",bare:!0,print:4,trim:"#f2c25a",jewels:["jhumka","necklace","tikka"],sewn:{wear:[["trousers",{c:"#f3e6cf",from:.93,to:.27,tight:.052,r:.082}],["top",{c:"#8d1730",e:"#e0b04a",end:.33,gap:.013,over:.008,low:.96}],["skirt",{c:"#8d1730",e:"#e0b04a",to:.46,rx:.31,rz:.29,folds:12,open:.28}],["plate",{c:"#d8a640",e:"#fff0c0"}],["shoulders",{c:"#d8a640",e:"#fff0c0"}],["guards",{c:"#d8a640",e:"#fff0c0"}],["sash",{c:"#5a2a1c",h:.06,buckle:"#f2c25a",gap:.012,tails:"#e8792c"}],["cape",{c:"#e8792c",e:"#f2c25a",to:.28,over:[.985,.46,.31,.29]}],["hat",{kind:"tiara",e:"#f2c25a",gem:"#d8264a"}]]}}],republic:["tracksuit",{hair:"bun",bare:!0,trim:"#12813a",jewels:["jhumka","bangles"],sewn:{wear:[["trousers",{c:"#12813a",from:.8,to:.1,tight:.05,r:.08}],["top",{c:"#ffffff",e:"#12813a",end:.37,gap:.014,over:.01,low:.96,bright:2.1}],["skirt",{c:"#ffffff",e:"#12813a",to:.42,rx:.3,rz:.27,folds:8,deep:.03,cloth:"Cloth",edge:.93,bright:2.1}],["dupatta",{c:"#ff8f1f",e:"#ffd08a",over:[.985,.42,.3,.27],front:.5,back:.46}]]}}],holi:["kurti",{tone:{"":"#fbf8f2"},print:2,jewels:["jhumka","bangles"]}],diwali:["saree",{tone:{"":"#5a1a78"},print:4,trim:"#ffc64d",finish:1,jewels:["jhumka","necklace","bangles","tikka"]}]},Ko=i=>hn[i]?hn[i][0]:i;var Cv={boss:["drops","watch"],executive:["drops","glasses","watch"],office:["glasses","watch","drops"],gown:["drops","necklace"],party:["drops","choker"],jumpsuit:["drops","bangles"],saree:["jhumka","necklace","bangles"],lehenga:["jhumka","necklace","bangles","tikka"],kurti:["jhumka","bangles"],dress:["drops","flower"],casual:["drops","flower"],kimono:["flower"],trench:["drops","watch"],winter:["drops"],cocktail:["drops","necklace","bangles"],biker:["drops","choker"]},Ld=i=>hn[i]&&hn[i][1].jewels||Cv[i]||["drops"],kv={gown:.1,saree:.1,lehenga:.1,kimono:.1,kurti:.56,dress:.56,party:.6,boss:.5};function Dd(i,e,t,n,s,r=0){let a=De(-.03,.06,r),o=De(.93,Be(.64,.7,a),t)*Be(Be(.88,.97,a),1,s?De(.68,.56,t):0),c=s?Be(Nn(.5+e*2.6),De(-.1,.1,e),De(.5,.72,t)):De(-.1,.1,e),l=De(.56,.27,t),h=s&&t<.56,u=h?[[i.thigh_l,c*(1-l)],[i.thigh_r,(1-c)*(1-l)],[i.calf_l,c*l],[i.calf_r,(1-c)*l]]:[[i.pelvis,1-o],[i.thigh_l,o*c],[i.thigh_r,o*(1-c)],[i.pelvis,0]];for(let d=0;d<4;d++)n[d]=u[d][0],n[d+4]=u[d][1];return n[8]=h?2:1,n}function Fd(i,e,t){let n=kv[Ko(t)];if(!n)return;let s=Ko(t)==="kimono",r=Ar(e),a=new I,o=[];for(let c of i){if(!/^OUTFIT_/.test(c.name)||/shoes/.test(c.name))continue;if(/kur_white|legg|trouser/i.test(c.name+(c.material&&c.material.name||""))){c.geometry.setAttribute("aSkirt",new ut(new Float32Array(c.geometry.attributes.position.count),1));continue}let l=c.geometry,h=Nt(c),u=l.attributes.position,d=l.attributes.skinIndex,p=l.attributes.skinWeight,x=new Uint16Array(u.count*4),g=new Float32Array(u.count*4),m=new Float32Array(u.count);for(let f=0;f<u.count;f++)if(a.fromBufferAttribute(u,f).applyMatrix4(h),a.y<.93&&(a.y<.74&&!s||Math.abs(a.x)<(s?.27:.36))&&!(Math.abs(a.x)>.3&&a.y>.8&&n>.3)){Dd(r,a.x,a.y,o,n<.3,a.z);for(let _=0;_<4;_++)x[f*4+_]=o[_],g[f*4+_]=o[_+4];m[f]=o[8]}else for(let _=0;_<4;_++)x[f*4+_]=d.getComponent(f,_),g[f*4+_]=p.getComponent(f,_);l.setAttribute("skinIndex",new ut(x,4)),l.setAttribute("skinWeight",new ut(g,4)),l.setAttribute("aSkirt",new ut(m,1))}jn(e,c=>c.y>(n>.3?n+.045:.56)&&c.y<.9&&Math.abs(c.x)<.3)}function jn(i,e){let t=i.geometry,n=t.attributes.position,s=Nt(i),r=new Uint8Array(n.count),a=t.index,o=[],c=new I;if(a){for(let l=0;l<n.count;l++)r[l]=e(c.fromBufferAttribute(n,l).applyMatrix4(s))?1:0;for(let l=0;l<a.count;l+=3){let h=a.getX(l),u=a.getX(l+1),d=a.getX(l+2);r[h]&&r[u]&&r[d]||o.push(h,u,d)}t.setIndex(o)}}function Lt(i,e,t,n,s){let r=Nt(i).invert(),a=[],o=[],c=[],l=[],h=[],u=[],d=[],p=new I,x=new Ce,g=Ar(i),m=[];if(n({B:g,idx:d,get n(){return c.length/3},put(b,v,T,S,w){s&&a.push(b,v,T),o.push(w==="hang"?1:w==="long"?v<.56?2:1:0),p.set(b,v,T).applyMatrix4(r),c.push(p.x,p.y,p.z),x.set(S||"#ffffff"),l.push(x.r,x.g,x.b),typeof w=="number"?(h.push(w,0,0,0),u.push(1,0,0,0)):w==="hang"||w==="long"?(Dd(g,b,v,m,w==="long",T),h.push(m[0],m[1],m[2],m[3]),u.push(m[4],m[5],m[6],m[7])):(h.push(w[0],w[1],w[2],w[3]),u.push(w[4],w[5],w[6],w[7]))}}),s){let b=0;for(let v=0;v<d.length;v+=3){let T=d[v]*3,S=d[v+1]*3,w=d[v+2]*3,E=(a[S]-a[T])*(a[w+1]-a[T+1])-(a[S+1]-a[T+1])*(a[w]-a[T]);a[T+2]>.06&&Math.abs(a[T])<.115&&E<=0||(d[b]=d[v],d[b+1]=d[v+1],d[b+2]=d[v+2],b+=3)}d.length=b}if(!d.length)return null;let f=new It;f.setAttribute("position",new ft(c,3)),f.setAttribute("color",new ft(l,3)),f.setAttribute("skinIndex",new dr(h,4)),f.setAttribute("skinWeight",new ft(u,4)),f.setAttribute("aSkirt",new ft(o,1)),f.setIndex(d),f.computeVertexNormals();let _=new En(f,new Ln(Object.assign({name:t,vertexColors:!0},/coat|Coat|veil|gown/i.test(t)?{side:cn}:{})));return _.name=e,_.bind(i.skeleton,i.bindMatrix),_.frustumCulled=!1,i.parent.add(_),_}var Rs=(i,e,t,n)=>{let s=Math.abs(i),r=De(-.02,.05,t)*(1-De(.17,.2,s));if(!r)return t;let a=e>1.21?Be(.209,.16,De(1.21,1.36,e)):Be(.158,.209,De(.96,1.2,e)),o=De(1,1.14,e),c=(a+n)*Math.pow(Math.max(0,1-Math.pow(s/.2,Be(2,3.2,o))),Be(.5,.45,o));return Be(t,(t+c+Math.sqrt((t-c)**2+8e-5))/2,r)};function Xn(i,e,t,n,s,r,a,o=0){let c=i.userData.whole,l=Nt(i),h=new rt().getNormalMatrix(l),u=c.position,d=c.normal,p=i.geometry.attributes.skinIndex,x=i.geometry.attributes.skinWeight,g=c.index,m=u.count,f=new Float32Array(m*3),_=new Float32Array(m*3),b=new Float32Array(m),v=new I,T=new I;for(let S=0;S<m;S++)v.fromBufferAttribute(u,S).applyMatrix4(l),T.fromBufferAttribute(d,S).applyMatrix3(h).normalize(),f.set([v.x,v.y,v.z],S*3),_.set([T.x,T.y,T.z],S*3),b[S]=s(v);return Lt(i,e,t,S=>{let w=new Map,E=(y,M,A)=>{let k=M<0?y:y<M?y+":"+M:M+":"+y;if(w.has(k))return w.get(k);let C=S.n,D=typeof r=="function"?r:()=>r,U=(pe,z)=>M<0?pe[y*3+z]:Be(pe[y*3+z],pe[M*3+z],A),L=U(f,0),O=U(f,1),N=U(f,2),Z=D(L,O,N),$=M>=0&&A>.5?M:y,X=L+U(_,0)*Z,se=N+U(_,2)*Z;return S.put(X,O+U(_,1)*Z,o?Rs(X,O,se,o):se,a?a(L,O,N,n):n,[p.getX($),p.getY($),p.getZ($),p.getW($),x.getX($),x.getY($),x.getZ($),x.getW($)]),w.set(k,C),C};for(let y=0;y<g.length;y+=3){let M=[g[y],g[y+1],g[y+2]],A=[];for(let k=0;k<3;k++){let C=M[k],D=M[(k+1)%3];if(b[C]>0&&A.push(E(C,-1,0)),b[C]>0!=b[D]>0){let U=Math.min(C,D),L=Math.max(C,D);A.push(E(U,L,b[U]/(b[U]-b[L])))}}for(let k=2;k<A.length;k++)S.idx.push(A[0],A[k-1],A[k])}},o>0)}function ci(i,e,t,n,s,r,a,o,c,l=0,h,u="hang"){return Lt(i,e,t,d=>{let p=d.n;for(let x=0;x<=a;x++){let g=x/a,m=Be(s,r,g);for(let f=0;f<=o;f++){let _=typeof l=="function"?l(g):l,b=Math.PI/2+_+(Math.PI*2-_*2)*f/o,[v,T]=c(g,b),S=Math.cos(b)*v,w=Math.sin(b)*T+.012;d.put(S,m,w,h?h(g,b,n):n,u)}}for(let x=0;x<a;x++)for(let g=0;g<o;g++){let m=p+x*(o+1)+g,f=m+o+1;d.idx.push(m,m+1,f,m+1,f+1,f)}})}var nt=(i,e,t,n)=>{let s=i.n,r=e.attributes.position,a=e.index;for(let o=0;o<r.count;o++)i.put(r.getX(o),r.getY(o),r.getZ(o),t,n);if(a)for(let o=0;o<a.count;o++)i.idx.push(s+a.getX(o));else for(let o=0;o<r.count;o++)i.idx.push(s+o)},it=(i,e,t,n,s=1,r=s,a=s,o=0,c=0,l=0)=>(i.applyMatrix4(new Ke().compose(new I(e,t,n),new Pt().setFromEuler(new Gn(o,c,l)),new I(s,r,a))),i),Dt=(i=12)=>new gi(1,i,Math.max(6,i-3)),is=(i,e,t=28)=>new vr(i,e,8,t),Qt=(i,e)=>"#"+new Ce(i).multiplyScalar(e).getHexString(),ou={casual:[0,"#d9d5e2","#f4f2f8",0,0],active:[0,"#ff5d73","#ffffff",0,0],tracksuit:[0,"#262938","#ffffff",0,0],office:[0,"#1c1620","#0e0b10",1,.058],biker:[.21,"#1b171e","#0a090c",.4,.045],jumpsuit:[0,"#caa14a","#5a4214",1,.066],boss:[0,"#1a161f","#7a1238",1,.066],executive:[0,"#2a1518","#0e0b10",1,.062],gown:[0,"#d9b25a","#5a4214",1,.066],party:[0,"#b9c0cc","#30343e",1,.066],dress:[0,"#8c1f3c","#2a0c14",1,.05],kurti:[0,"#b5803a","#4a3016",.8,0],saree:[0,"#c79a3c","#4a3016",.9,.05],lehenga:[0,"#d8a83e","#4a3016",.9,.05],kimono:[0,"#efe6da","#7a4a2c",.2,0],trench:[0,"#23181c","#0e0b10",1,.062],winter:[.3,"#3a2418","#1a100a",.5,.045],cocktail:[0,"#15121a","#8c1024",1,.068],bridal:[0,"#e0b34a","#5a3a10",1,.06],armour:[.34,"#aab3c4","#3a4152",.8,.045],newyear:[0,"#d8dcec","#30365a",1,.068],sleepwear:[0,"#f2ecff","#ffffff",0,0],midnight:[0,"#3a3a78","#1c1c3c",0,0],silkrobe:[0,"#f0d5dc","#a8596e",.2,0],captain:[.36,"#2a1a16","#120b0a",.6,.045],hoodie:[0,"#ffffff","#f2a7b8",0,0],cricket:[0,"#ffffff","#ff8a1f",0,0],shinobi:[.36,"#1b1d28","#0d0e14",.1,0],cyber:[.3,"#eef1f8","#28e0ff",.5,.045],mage:[.2,"#4a2f22","#24140e",.7,.04],snow:[0,"#e6f2fc","#8fb8d6",1,.062],anarkali:[0,"#d9a441","#5a3a10",.9,.03],rani:[.36,"#6b3a20","#2e170c",.8,.035],republic:[0,"#c98f3f","#4a3016",.8,0],holi:[0,"#c98f3f","#4a3016",.8,0],diwali:[0,"#e0b34a","#5a3a10",1,.055]},lu=.165,Nd=i=>ou[i]?ou[i][4]:0;function Ud(i,e){let t=ou[e];if(!t)return null;let[n,s,r,a,o]=t,c=Math.asin(o/lu),l=i.geometry,h=l.attributes.position,u=Nt(i),d=u.clone().invert(),p=new I,x=Lt(i,"OUTFIT_shoes","Shoes",g=>{for(let m of[-1,1]){let f=m>0?"l":"r",_=g.B["foot_"+f],b=g.B["ball_"+f],v=g.B["calf_"+f],T=28,S=24,w=o?.9:1,E=(D,U,L,O,N)=>{if(U>.09){let Z=De(.09,.2,U)*.8;g.put(m*D,U,L,O,[_,v,0,0,1-Z,Z,0,0])}else g.put(m*D,U,L,O,[_,b,0,0,1-N,N,0,0])},y=(D,U,L)=>{let O=g.n-D*U;for(let N=0;N<D-1;N++)for(let Z=0;Z<U;Z++){let $=O+N*U+Z,X=O+N*U+(Z+1)%U,se=$+U,pe=X+U;m>0!=!!L?g.idx.push($,X,se,X,pe,se):g.idx.push($,se,X,X,se,pe)}},M=.2+a*.014,A=D=>{let U=Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,D/.16),2.4))),L=Math.pow(Math.max(0,1-Math.pow(Math.max(0,(D-.66)/.34),2.2-a*.5)),.55+a*.2);return(.034+.0135*De(.25,.66,D))*U*L*w},k=D=>.1545+D*.045,C=o&&!n;for(let D of[0,1]){for(let U=0;U<T;U++){let L=U/(T-1),O=-.05+L*(M+.05),N=A(L)+(D?.0018:0)*De(0,.04,L)*De(1,.97,L),Z=De(.09,.125,O),$=o?-.009*Math.sin(Nn((L-.16)/.5)*Math.PI):0,X=D?.004:C?Be(.058,.012,De(.1,.34,L))+.021*De(.56,.76,L)-.02*Math.pow(Math.max(0,(L-.76)/.24),2):(.074-a*.012)*(1-.1*De(0,.2,L))-(.03-a*.004)*De(.36,.74,L)-.022*Math.pow(Math.max(0,(L-.72)/.28),2),se=D?o?-.0095:-.0155:-.004;for(let pe=0;pe<S;pe++){let z=pe/S*6.2832,te=Math.cos(z),G=Math.sin(z),J=Math.sign(te)*Math.pow(Math.abs(te),D?.4:.62)*N,be=(G>0?Math.pow(G,.7)*X*Math.min(1,.25+N/.03):-Math.pow(-G,.3)*-se)-$,Ee=D?r:s;!D&&!C&&be>X-.01&&L<.42&&(Ee=Qt(s,.7)),!D&&a<.5&&L>.42&&L<.68&&G>.86&&(Ee=Qt(s,(L*60|0)%3?.78:1.1)),E(k(O)+J,be,O,Ee,Z)}}y(T,S)}if(o){for(let U=0;U<6;U++){let L=U/5,O=L*(o+.012),N=Be(.0185,n?.0135:.0062,Math.pow(L,.55)),Z=.004-Math.cos(c)*O,$=-.026+Math.sin(c)*O-(1-L)*.002;for(let X=0;X<S;X++){let se=X/S*6.2832;E(k($)+Math.cos(se)*N,Z,$+Math.sin(se)*N*1.12,L>.93?r:s,0)}}y(6,S)}if(n){for(let U=0;U<10;U++){let L=.045+(n-.045)*U/9,O=(L-.064)/.434,N=.044+L*.066+(U===9?.004:0);for(let Z=0;Z<S;Z++){let $=Z/S*6.2832;E(.1533-.025*O+Math.cos($)*N*.92,L,.0235+.0234*O+Math.sin($)*N,U>7?Qt(s,.75):s,0)}}y(10,S,!0)}}});for(let g=0;g<h.count;g++){if(p.fromBufferAttribute(h,g).applyMatrix4(u),p.y>.06)continue;let m=p.x<0?-1:1,f=o&&!n,_=f?p.z>.1?1:1-De(.012,.035,p.y):1-De(.035,.06,p.y);p.x+=(m*(.1545+p.z*.045)-p.x)*(f?.34:.5)*_,p.y+=(.02-p.y)*(f?.5:.55)*_,p.z>.06&&(p.z+=(.06+(p.z-.06)*.6-p.z)*_),p.applyMatrix4(d),h.setXYZ(g,p.x,p.y,p.z)}return h.needsUpdate=!0,x}function Od(i,e="#f0c25a",t=0){let n=i.userData.whole,s=Nt(i),r=n.position,a=new I,o=[],c=[],l=[0,0,0],h=[];for(let w=0;w<r.count;w++)a.fromBufferAttribute(r,w).applyMatrix4(s),a.y>1.43&&a.y<1.51&&a.z<.06&&a.x>l[0]&&(l=[a.x,a.y,a.z]),a.y>1.18&&a.y<1.37&&a.z>0&&Math.abs(a.x)<.14&&o.push([a.x,a.y,a.z]),a.y>1.352&&a.y<1.372&&c.push([a.x,a.z]),a.y>1.43&&a.y<1.5&&a.x>.06&&h.push([a.x,a.y,a.z]);let u=h.filter(w=>w[0]>l[0]-.008&&Math.abs(w[2]-l[2])<.02).sort((w,E)=>w[1]-E[1])[0]||l,d=(w,E)=>{let y=-1,M=9;for(let A of o){let k=Math.hypot(A[0]-w,A[1]-E);k<.012&&A[2]>y&&(y=A[2]),y<0&&k<M&&(M=k,k<.03&&(y=A[2]))}return y},p=w=>{let E=0;for(let y of c){let M=Math.atan2(y[1],y[0]);Math.abs(Math.atan2(Math.sin(M-w),Math.cos(M-w)))<.3&&(E=Math.max(E,Math.hypot(y[0],y[1])))}return E||.055},x=e,g={},m=(w,E,y)=>{let M=Lt(i,"ACC_"+w,E,y);M&&(M.userData.acc=w,g[w]=M)};m("drops","Jewel",w=>{for(let E of[-1,1]){let[y,M,A]=[E*(u[0]-.001),u[1]-.002,u[2]+.002];nt(w,it(Dt(),y,M,A,.0032),x,w.B.head),nt(w,it(new oi(6e-4,6e-4,.014,6),y,M-.009,A),x,w.B.head),nt(w,it(Dt(),y,M-.0225,A,.0042,.0075,.0042),"#e8f4ff",w.B.head)}}),m("jhumka","Jewel",w=>{for(let E of[-1,1]){let[y,M,A]=[E*(u[0]-.001),u[1]-.002,u[2]+.002];nt(w,it(Dt(),y,M,A,.0048),x,w.B.head),nt(w,it(Dt(),y,M,A+.004,.002),"#c8203a",w.B.head),nt(w,it(new gi(1,16,8,0,6.2832,0,1.75),y,M-.02,A,.0105,.0125,.0105),x,w.B.head);for(let k=0;k<10;k++){let C=k*.6283;nt(w,it(Dt(8),y+Math.cos(C)*.0092,M-.025,A+Math.sin(C)*.0092,.0017),"#fff3d0",w.B.head)}}});let f=(w,E,y,M,A,k=1.352)=>{let D=[w.B.spine_03,w.B.neck_01,0,0,.8,.2,0,0];for(let U=0;U<=46;U++){let L=U/46*2-1,O=L*E,N=k-y*(1-Math.pow(Math.abs(L),2.2)),Z=d(O,N);Z<0&&(Z=.02),nt(w,it(Dt(6),O,N,Z+M+.003,M),A,D)}};m("necklace","Jewel",w=>{f(w,.068,.062,.0014,x);let E=1.284,y=d(0,E),M=[w.B.spine_03,w.B.neck_01,0,0,.8,.2,0,0];nt(w,it(Dt(),0,E,y+.0055,.0068,.0082,.0038),"#d8264a",M);for(let A=0;A<12;A++){let k=A*.5236;nt(w,it(Dt(6),Math.cos(k)*.0082,E+Math.sin(k)*.0096,y+.005,.0018),x,M)}}),m("choker","Jewel",w=>{for(let E=0;E<40;E++){let y=E/40*6.2832,M=p(y)+.0035;nt(w,it(Dt(8),Math.cos(y)*M,1.3615,Math.sin(y)*M,.0036,.0052,.0036),E%2?"#fff6e4":x,w.B.neck_01)}}),m("glasses","Frame",w=>{for(let E of[-1,1])nt(w,it(is(.0215,.0013,36),E*.0345,1.4885,.139,1,.84,1,0,E*.2),"#2a1a20",w.B.head),nt(w,it(new oi(.0011,.0011,.1,6),E*.0665,1.4935,.083,1,1,1,Math.PI/2,0,E*.12),"#2a1a20",w.B.head);nt(w,it(new oi(.0011,.0011,.024,6),0,1.4925,.1445,1,1,1,0,0,Math.PI/2),"#2a1a20",w.B.head)});let _=new I(.309,1.094,.024),b=new I(.418,.973,.16),v=b.clone().sub(_).normalize(),T=new Pt().setFromUnitVectors(new I(0,0,1),v),S=(w,E,y,M,A,k,C=1)=>{let D=b.clone().addScaledVector(v,-y),U=is(M,A,32);if(U.applyMatrix4(new Ke().compose(D,T,new I(1,C,1))),E<0){U.scale(-1,1,1);let L=U.index.array;for(let O=0;O<L.length;O+=3){let N=L[O];L[O]=L[O+1],L[O+1]=N}}nt(w,U,k,w.B[E>0?"lowerarm_l":"lowerarm_r"])};m("watch","Frame",w=>{S(w,1,.03,.0265,.0042,"#2a1a16");let E=b.clone().addScaledVector(v,-.03).add(new I(.6,.7,-.2).normalize().multiplyScalar(.029));nt(w,it(Dt(),E.x,E.y,E.z,.0135,.0075,.0135,0,0,-.7),x,w.B.lowerarm_l),nt(w,it(Dt(),E.x+.002,E.y+.0035,E.z,.0105,.006,.0105,0,0,-.7),"#f6f2ea",w.B.lowerarm_l)}),m("bangles","Jewel",w=>{for(let E of[-1,1])for(let y=0;y<5;y++)S(w,E,.026+y*.0075,.0275+y*6e-4,.0019,y%2?"#c8203a":x)}),m("tikka","Jewel",w=>{let E=w.B.head;for(let y=0;y<9;y++)nt(w,it(Dt(6),0,1.592-y*.0052,.078+y*.0066,.0018),x,E);nt(w,it(Dt(),0,1.5385,.1405,.0062,.0072,.003),x,E),nt(w,it(Dt(),0,1.5385,.1435,.003,.0036,.0022),"#d8264a",E)}),m("bag","Bag_leather",w=>{let E=w.B.pelvis,y=t*.045;nt(w,it(new Zt(1,1,1,3,3,3),.222+y,.86,.02,.05,.15,.2,0,0,.06),"#7a3a22",E),nt(w,it(new Zt(1,1,1,2,2,2),.2505+y,.895,.02,.012,.085,.206,0,0,.06),"#8f4a2e",E),nt(w,it(Dt(),.2585+y,.858,.02,.005,.009,.012),x,E)});for(let w of["drops","jhumka"])g[w]&&(g[w].userData.lobe=u[1]-.003);if(g.bag){let w=y=>y.x*.74+(y.y-1.12)*.67,E=Xn(i,"ACC_strap","Bag_leather","#7a3a22",y=>Math.min(.0095-Math.abs(w({x:-y.x,y:y.y})-0),y.y-.93,1.36-y.y,.17-Math.abs(y.x)),(y,M,A)=>.017+t*.019+(A>0&&M>1.1&&M<1.26?.004:0),null,t?.012:0);E&&(E.userData.acc="bag")}return g}function Yo(i,e,t,n=.45,s=14,r=6,a=0){let o=new Ms(i),c=[],l=[],h=[],u=new I,d=new I,p=new I,x=new I,g=new I;for(let f=0;f<=s;f++){let _=f/s;o.getPoint(_,u),o.getTangent(_,d),e(u,p),x.crossVectors(p,d).normalize(),p.crossVectors(d,x).normalize();let b=t*(.12+.88*Math.min(1,_*4.5))*Math.pow(Math.max(0,1-Math.pow(_,3.4)),.7)+3e-4;for(let v=0;v<=r;v++){let T=v/r*6.2832;g.copy(u).addScaledVector(x,Math.cos(T)*b).addScaledVector(p,Math.sin(T)*b*n),c.push(g.x,g.y,g.z),l.push(a+v/r*.3,.04+_*.3)}}for(let f=0;f<s;f++)for(let _=0;_<r;_++){let b=f*(r+1)+_,v=b+r+1;h.push(b,b+1,v,b+1,v+1,v)}let m=new It;return m.setAttribute("position",new ft(c,3)),m.setAttribute("uv",new ft(l,2)),m.setIndex(h),m.computeVertexNormals(),m}var Cs=new I(0,1.492,.028),As=[.079,.104,.108],Ts=(i,e,t,n)=>{let s=new I(i,e,t).sub(Cs),r=1/Math.sqrt((s.x/As[0])**2+(s.y/As[1])**2+(s.z/As[2])**2);return s.multiplyScalar(r*(1+n/.1)).add(Cs)},cu=(i,e)=>e.copy(i).sub(Cs).normalize();function Bd(i,e,t,n,s){let r=zo(n),a=Nt(i).invert(),o=r.attributes.position.count,c=Ar(i).head,l=new Uint16Array(o*4),h=new Float32Array(o*4);r.applyMatrix4(a);for(let d=0;d<o;d++)l[d*4]=c,h[d*4]=1;r.setAttribute("skinIndex",new ut(l,4)),r.setAttribute("skinWeight",new ut(h,4));let u=new En(r,e);return u.name=t,Object.assign(u.userData,s),u.bind(i.skeleton,i.bindMatrix),u.frustumCulled=!1,i.parent.add(u),u}var Pv=(i,e=1)=>Math.sin(i*127.1*e+3.7)*43758.5453%1,Oi=(i,e)=>Math.abs(Pv(i,e));function hu(i,e,t){let n=[],s=(r,a,o,c=.4)=>n.push(Yo(r.map(([l,h,u,d])=>Ts(l,h,u,d)),cu,a,c,16,6,Oi(o,3)));if(t==="swept"){for(let a=0;a<15;a++){let o=a/14,c=Oi(a,1),l=.03-o*.016;s([[l+.004,1.6,.05-o*.02,.013],[l-.028-o*.018,1.583,.1,.02+o*.003],[-.04-o*.016,1.55-o*.006,.105-o*.02,.017],[-.066-o*.008,1.516-o*.02-c*.008,.07-o*.03,.013],[-.073,1.488-o*.034-c*.012,.05-o*.03,.014]],.0085+c*.003,a)}for(let a=0;a<7;a++){let o=a/6,c=Oi(a,5);s([[.032,1.6,.05-o*.02,.013],[.05+o*.008,1.578,.085-o*.02,.018],[.069,1.535-o*.012,.07-o*.03,.014],[.075,1.485-o*.03-c*.014,.045-o*.03,.014]],.0085+c*.003,a+40)}}else if(t==="curtain")for(let r of[-1,1])for(let a=0;a<12;a++){let o=a/11,c=Oi(a,r+2);s([[r*.004,1.602,.052-o*.025,.013],[r*(.011+o*.022),1.583,.1-o*.02,.019],[r*(.048+o*.012),1.543-o*.006,.1-o*.03,.017],[r*.07,1.5-o*.02-c*.006,.07-o*.035,.015],[r*(.078+c*.003),1.462-o*.034-c*.016,.062-o*.035,.019]],.0085+c*.003,a+r*20+30)}else if(t==="soft"){for(let r=0;r<27;r++){let a=r/26*2-1,o=Oi(r,1),c=1.527-Math.abs(a)*.02-o*.009+(r%5===0?.006:0);s([[a*.03,1.602,.045,.012],[a*.05,1.586,.09,.019],[a*.066+(o-.5)*.006,1.557,.11-a*a*.045,.017],[a*.07+(o-.5)*.01,c,.11-a*a*.06,.0125]],.0072+o*.0028,r,.36)}for(let r of[-1,1])for(let a=0;a<4;a++)s([[r*.05,1.588,.06,.014],[r*.07,1.55,.07-a*.012,.015],[r*.078,1.5,.055-a*.014,.013],[r*.079,1.45-Oi(a,7)*.02,.05-a*.014,.016]],.008,a+60)}else for(let r=0;r<30;r++){let a=r/29*2-1,o=Oi(r,1);s([[a*.066,1.566-a*a*.05,.115-a*a*.06,.004],[a*.062,1.592-a*a*.035,.075-a*a*.04,.019],[a*.05,1.604-a*a*.02,.02,.016],[a*.04,1.596-a*a*.02,-.04,.012]],.0085+o*.002,r,.5)}return Bd(i,e,"HAIR_fringe_"+t,n,{fringe:t})}function zd(i,e){let t=[];for(let r=0;r<44;r++){let a=r/44*6.2832,o=Oi(r,1),c=Math.sin(a)*.075,l=1.53+Math.cos(a)*.068,h=.045-Math.abs(Math.sin(a))*.02+Math.max(0,Math.cos(a))*.03;l<1.478||t.push(Yo([Ts(c,l,h,.009),Ts(c*1.05,l+.012,h-.045,.012+o*.003),Ts(c*.8,Be(l,1.49,.55),-.05,.01),Ts(c*.3,1.485,-.085,.008)],cu,.0115+o*.003,.42,12,6,o))}let s=new I(0,1.478,-.103);for(let r=0;r<16;r++){let a=Oi(r,2),o=r/16*6.2832,c=(a-.5)*1.1,l=[];for(let h=0;h<=7;h++){let u=o+h/7*3.6,d=.036-r%3*.008,p=new I(Math.cos(u)*d,Math.sin(u)*d,-.012+Math.sin(h/7*3.14)*-.016-r%3*.007);p.applyAxisAngle(new I(1,0,0),c*.5),l.push(p.add(s))}t.push(Yo(l,(h,u)=>u.copy(h).sub(s).normalize(),.0105,.7,14,6,a))}for(let r of[-1,1])t.push(Yo([Ts(r*.07,1.545,.07,.01),Ts(r*.079,1.5,.062,.014),new I(r*.083,1.45,.058),new I(r*.078,1.405,.054)],cu,.0045,.5,14,6,.3));return Bd(i,e,"HAIR_bun",t,{style:"bun"})}function Hd(i){let e=i.geometry.clone(),t=e.attributes.position,n=Nt(i),s=n.clone().invert(),r=new I,a=new Float32Array(t.count*3);for(let c=0;c<t.count;c++){r.fromBufferAttribute(t,c).applyMatrix4(n);let l=Nn((1.5-r.y)/.5),h=l*l*(3-2*l),u=Math.atan2(r.x,r.z),d=Math.round(u*3.2),p=r.y*46+d*1.9;r.x+=Math.sin(p)*.017*h+r.x*.16*h,r.z+=Math.cos(p)*.015*h+(r.z<.03?-.022:.01)*h,r.y+=h*.045*Nn((1.2-r.y)/.3),r.applyMatrix4(s),a.set([r.x,r.y,r.z],c*3)}e.setAttribute("position",new ut(a,3));let o=new En(e,i.material);return o.name="HAIR_waves",o.userData.style="waves",o.bind(i.skeleton,i.bindMatrix),o.frustumCulled=!1,i.parent.add(o),o}function Vd(i,e,t=[]){let[,n]=hn[e],s=(l,h,u)=>(l.z>0?h+Math.abs(l.x)*u:1.352+Math.abs(l.x)*.1)-l.y,r=Ar(i),a=(l,h)=>Math.abs(l.x)>.17?h-Math.abs(l.x):1,o=(l,h,u)=>Math.exp(-(((l-h)/u)**2)),c=(l,h,u,d,p,x)=>nt(l,it(new oi(.0078,.0078,.005,14),h,u,d,1,1,1,Math.PI/2),p,x);if(n.coat){let l=n.coat==="trench",h=n.coat.c?n.coat:{},u=h.c||(l?"#c9a878":"#8d5a3a"),d=h.d||Qt(u,.74),p=h.low||(l?.5:.42),x=l?.021:.026;Xn(i,"OUTFIT_coat_top","Coat",u,m=>Math.min(m.y-.93,a(m,.404),Math.abs(m.x)>.17?1:s(m,1.145,1.9)),(m,f,_)=>{let b=Math.abs(m),v=De(0,.06,_);return x+(b>.17?.002-.011*o(b,.285,.035):-.006*v)+(f<.98?.006:0)},(m,f,_)=>Math.abs(m)>.374&&l?d:u,.001),ci(i,"OUTFIT_coat_skirt","Coat",u,.965,p,12,46,(m,f)=>{let _=Math.sin(f),b=1+Math.sin(f*9)*.012*m;return[(Be(.19,.3,Math.pow(m,.8))+.008)*b,(Be(.158,.27,Math.pow(m,.8))+(_>0?.012:0))*b]},m=>De(.3,1,m)*.3-.02,(m,f)=>m>.955?d:u),jn(i,m=>{let f=Math.abs(m.x);return f>.2?f<.384&&m.y>.95:m.y>.9&&(m.z<0?m.y<1.33:m.y<1.34&&f>Math.max(0,(m.y-1.145)/1.9)+(m.y<1.1?-.01:.03))});for(let m of t)/top|shirt/i.test(m.name)&&jn(m,f=>f.y>.955&&f.y<1.085||Math.abs(f.x)>.15||f.z<0||f.y<1.145+Math.abs(f.x)*1.9-.012);let g=Xn(i,"OUTFIT_coat_collar","Coat",d,m=>Math.min(Math.abs(m.x)>.16?-1:1,(m.z>0?1.372+0*m.x:1.392)-m.y,m.z>0?Math.min(m.y-(1.15+Math.abs(m.x)*.9),.06-Math.abs(s(m,1.145,1.9))*1.1):m.y-1.322),(m,f,_)=>x+.011+(_<0?.006:0),null,.012);ci(i,"OUTFIT_coat_belt","Coat_leather",h.belt||(l?d:"#4a2c1c"),1.005,.962,2,40,(m,f)=>[.178+(l?.02:.024),.148+.026+(Math.sin(f)>0?.012:0)],0,null,r.spine_01),Lt(i,"OUTFIT_coat_buttons","Jewel",m=>{let f=(_,b)=>Rs(b,_,.15,.004);for(let _ of l||h.c?[-1,1]:[1])for(let b=0;b<3;b++){let v=1.09-b*.058;v>1.02&&c(m,_*.046,v,f(v,.046)+.006,l?"#5a3a22":"#e0b04a",m.B.spine_02)}nt(m,it(new Zt(.036,.046,.008),0,.984,.2+(l?0:.004)),"#e0b04a",m.B.spine_01)}),n.scarf&&Lt(i,"OUTFIT_scarf","Scarf",m=>{for(let b=0;b<3;b++){let v=is(.073+b*.005,.017,40);it(v,0,1.343+b*.017,.012+b*.004,1,.94,1,Math.PI/2-.16+b*.05),nt(m,v,b%2?Qt(n.scarf,.82):n.scarf,[m.B.spine_03,m.B.neck_01,0,0,.6,.4,0,0])}let f=new Zt(.062,.26,.018,4,10,1),_=f.attributes.position;for(let b=0;b<_.count;b++)_.setZ(b,_.getZ(b)+Math.sin(_.getY(b)*20)*.004);it(f,.04,1.2,.232,1,1,1,-.1,0,.05),nt(m,f,n.scarf,m.B.spine_03)})}if(n.gown==="cocktail"){let l="#15121c";Xn(i,"OUTFIT_cocktail_top","Gown_sequin",l,h=>Math.min(h.y-.9,.158-Math.abs(h.x),(h.z>0?1.292+Math.pow(Math.abs(h.x)*5.2,2)*.055:1.25+Math.abs(h.x)*.7)-h.y),.009),ci(i,"OUTFIT_cocktail_skirt","Gown_satin",l,.955,.545,12,60,(h,u)=>{let d=1+Math.sin(u*11)*.05*h;return[Be(.176,.262,Math.pow(h,.72))*d,Be(.146,.235,Math.pow(h,.72))*d]}),ci(i,"OUTFIT_cocktail_sash","Gown_satin","#8c1024",.99,.945,3,44,()=>[.168,.141],0,null,r.spine_01)}if(n.pyjama){let[l,h]=n.pyjama,u=1.196,d=1.55;Xn(i,"OUTFIT_pyjama_top","Cloth",l,p=>Math.min(p.y-.945,a(p,.398),Math.abs(p.x)>.17?1:s(p,u,d)),(p,x,g)=>{let m=Math.abs(p);return m>.17?.017+.009*De(.24,.39,m):.017-.003*De(0,.06,g)},(p,x,g)=>Math.abs(p)>.384||Math.abs(p)<.17&&g>0&&u+Math.abs(p)*d-x<.017&&u+Math.abs(p)*d-x>.004?h:l,.003),Xn(i,"OUTFIT_pyjama_lining","Cloth",l,p=>Math.min(p.y-.93,.2-Math.abs(p.x),s(p,u,d)-.012),.009),ci(i,"OUTFIT_pyjama_hem","Cloth",l,.985,.8,7,48,(p,x)=>{let g=1+Math.sin(x*8)*.012*p;return[Be(.188,.214,p)*g,(Be(.158,.184,p)+(Math.sin(x)>0?.012*(1-p):0))*g]},0,p=>p>.93?h:l),Xn(i,"OUTFIT_pyjama_collar","Cloth",l,p=>Math.min(Math.abs(p.x)>.15?-1:1,(p.z>0?1.368:1.388)-p.y,p.z>0?Math.min(p.y-(1.215+Math.abs(p.x)*.8),.046-Math.abs(s(p,u,d))*1.15):p.y-1.326),(p,x,g)=>.026+(g<0?.005:0),null,.012),Lt(i,"OUTFIT_pyjama_buttons","Jewel",p=>{for(let x=0;x<4;x++){let g=1.17-x*.062;c(p,0,g,Rs(0,g,.15,.003)+.006,h,g>1.06?p.B.spine_02:p.B.spine_01)}});for(let p of[-1,1])Lt(i,"OUTFIT_pyjama_leg"+p,"Cloth",x=>{let f=x.n,_=p>0?"l":"r";for(let b=0;b<=26;b++)for(let v=0;v<=30;v++){let T=b/26,S=Be(.93,.062,T),w=v/30*6.2832,E=Nn((S-.064)/.434,0,2),y=Be(.1533-.025*E,.098,De(.5,.86,S)),M=Be(.0235+.0234*Math.min(1,E),.004,De(.5,.86,S)),A=(Be(.082,.098,De(.42,.86,S))+.004*De(.3,.06,S))*(1+Math.sin(w*5+S*9)*.02*De(.9,.5,S)),k=De(.56,.42,S),C=De(.8,.93,S);x.put(p*Math.max(.004,y+Math.cos(w)*A),S,M+Math.sin(w)*A*(1.06+.1*C),T>.955?h:l,[x.B.pelvis,x.B["thigh_"+_],x.B["calf_"+_],0,C*.7,(1-C*.7)*(1-k),k,0])}for(let b=0;b<26;b++)for(let v=0;v<30;v++){let T=f+b*31+v,S=T+30+1;p>0?x.idx.push(T,T+1,S,T+1,S+1,S):x.idx.push(T,S,T+1,T+1,S,S+1)}});jn(i,p=>{let x=Math.abs(p.x);return x>.2?x<.376&&p.y>.95:p.y>.12&&p.y<.97||p.y>=.97&&(p.z<0?p.y<1.335:p.y<u+x*d-.02&&p.y<1.33)})}if(n.veil&&Lt(i,"OUTFIT_veil","Veil",l=>{let d=l.n;for(let p=0;p<=26;p++){let x=p/26;for(let g=0;g<=30;g++){let m=g/30*2-1,f=m*1.75,_,b,v;if(x<.34){let T=x/.34,S=Be(.5,1.75,T),w=1.17;_=Math.sin(f)*Math.sin(S)*.083*w,b=1.497+Math.cos(S)*.108*w,v=.022-Math.cos(f)*Math.sin(S)*.1*w+(1-T)*.035}else{let T=(x-.34)/.66,S=1+Math.sin(m*14)*.05*T;_=Math.sin(f)*Be(.095,.24,Math.pow(T,.7))*S,b=Be(1.47,.52,T),v=.012-Math.cos(f)*Be(.112,.2,T)*S-.01}l.put(_,b,v,Math.abs(m)>.93||x>.965||x<.03?"#f2c25a":n.veil,x<.34?l.B.head:[l.B.head,l.B.spine_03,l.B.pelvis,0,Math.max(0,1-(x-.34)*5),Math.min(1,(x-.34)*5)*(1-De(.6,.95,x)*.6),Math.min(1,(x-.34)*5)*De(.6,.95,x)*.6,0])}}for(let p=0;p<26;p++)for(let x=0;x<30;x++){let g=d+p*31+x,m=g+30+1;l.idx.push(g,m,g+1,g+1,m,m+1)}}),n.plate){let l=n.plate,h=n.trim,u=(d,p,x,g)=>d;Xn(i,"OUTFIT_armour_chest","Armour_metal",l,d=>Math.min(d.y-1,.152-Math.abs(d.x),(d.z>0?1.322:1.335)+Math.abs(d.x)*.12-d.y),(d,p,x)=>.017+(x>0&&p>1.09&&p<1.25?.007*(1-Math.min(1,Math.abs(d)/.03)*.2):0),(d,p,x)=>p<1.014||Math.abs(d)>.142||p>1.308+Math.abs(d)*.12||Math.abs(d)<.004&&x>0?h:l),Xn(i,"OUTFIT_armour_arms","Armour_metal",l,d=>Math.min(Math.abs(d.x)-.318,.402-Math.abs(d.x)),.012,d=>Math.abs(d)<.326||Math.abs(d)>.394?h:l),Xn(i,"OUTFIT_armour_waist","Armour_leather","#4a2f22",d=>Math.min(d.y-.935,1.004-d.y,.3-Math.abs(d.x)),.014),Lt(i,"OUTFIT_armour_shoulders","Armour_metal",d=>{for(let p of[-1,1])for(let x=0;x<3;x++){let g=new gi(1,20,10,0,6.2832,0,1.35);it(g,p*(.168+x*.026),1.288-x*.03,.006,.086-x*.005,.078,.096-x*.006,0,0,-p*(.62+x*.12)),nt(d,g,x%2?Qt(l,.86):l,d.B[p>0?"upperarm_l":"upperarm_r"]),nt(d,it(is(.99,.035,32),p*(.168+x*.026)-p*-.005,1.288-x*.03+.013,.006,.001,.001,.001),h,d.B[p>0?"upperarm_l":"upperarm_r"])}});for(let d of[-1,1])Lt(i,"OUTFIT_armour_guard"+d,"Armour_metal",p=>{let x=p.n,g=8,m=7;for(let f=0;f<=g;f++)for(let _=0;_<=m;_++){let b=f/g,v=_/m,T=Be(-.55,.95,v),S=Be(.182,.225,b),w=Be(.95,.73+Math.abs(v-.45)*.08,b);p.put(d*Math.cos(T)*S,w,Math.sin(T)*S*.92+.012,f===0||f===g||_===0||_===m?h:l,"hang")}for(let f=0;f<g;f++)for(let _=0;_<m;_++){let b=x+f*(m+1)+_,v=b+m+1;d>0?p.idx.push(b,b+1,v,b+1,v+1,v):p.idx.push(b,v,b+1,b+1,v,v+1)}});ci(i,"OUTFIT_armour_cape","Cape_velvet","#7a1a2c",1.31,.3,22,26,(d,p)=>{let x=1+Math.sin(p*13)*.05*d;return[Be(.12,.27,d)*x,Be(.125,.26,d)*x]},1.95,(d,p,x)=>d>.965?h:x,[r.spine_03,r.pelvis,0,0,.75,.25,0,0])}}var ss=Math.PI*2,Iv={crew:i=>(i.z>0?1.316+Math.abs(i.x)*.4:1.35)-i.y,high:i=>1.376-i.y,v:i=>(i.z>0?1.215+Math.abs(i.x)*1.7:1.352)-i.y,boat:i=>(i.z>0?1.29+Math.abs(i.x)*.22:1.325)-i.y},uu=(i,e,t,n,s,r=.222)=>{let a=Math.abs(i),o=De(-.03,.05,t)*(e>1.2?1-De(.178,.205,a)*De(1.2,1.24,e):1);if(!o||a>r+.003)return t;let c=((e>1.21?Be(.209,.16,De(1.21,1.36,e)):s?Be(.196,.209,De(.94,1.2,e)):Be(.152,.209,De(.96,1.2,e)))+n)*Math.pow(Math.max(0,1-Math.pow(a/r,2.9)),.47);return Be(t,(t+c+Math.sqrt((t-c)**2+8e-5))/2,o)};function fu(i,e,t,n,s,r,a,o){let c=i.userData.whole,l=Nt(i),h=new rt().getNormalMatrix(l),u=i.geometry.attributes.skinIndex,d=i.geometry.attributes.skinWeight,p=c.index,x=c.position.count,g=[...s,...r.map(w=>w[0])],m=new Array(x),f=new I,_=new I,b=w=>{if(m[w])return m[w];f.fromBufferAttribute(c.position,w).applyMatrix4(l),_.fromBufferAttribute(c.normal,w).applyMatrix3(h).normalize();let E=new Map;for(let y=0;y<4;y++){let M=d.getComponent(w,y);M&&E.set(u.getComponent(w,y),(E.get(u.getComponent(w,y))||0)+M)}return m[w]={id:String(w),at:a(f,_),w:E,f:g.map(y=>y(f))}},v=new Map,T=(w,E,y)=>{let[M,A,k]=w.id<E.id?[w,E,y]:[E,w,1-y],C=M.id+"/"+A.id+"@"+Math.round(k*1e4);if(v.has(C))return v.get(C);let D=new Map;for(let[L,O]of M.w)D.set(L,O*(1-k));for(let[L,O]of A.w)D.set(L,(D.get(L)||0)+O*k);let U={id:"("+C+")",at:M.at.map((L,O)=>Be(L,A.at[O],k)),w:D,f:M.f.map((L,O)=>Be(L,A.f[O],k))};return v.set(C,U),U},S=(w,E,y)=>{let M=[];for(let A=0;A<w.length;A++){let k=w[A],C=w[(A+1)%w.length],D=k.f[E]*y,U=C.f[E]*y;D>0&&M.push(k),D>0!=U>0&&M.push(T(k,C,D/(D-U)))}return M.length>2?M:[]};return Lt(i,e,t,w=>{let E=new Map,y=(A,k)=>{let C=k+A.id;if(E.has(C))return E.get(C);let D=w.n,U=[...A.w].sort((O,N)=>N[1]-O[1]).slice(0,4),L=U.reduce((O,N)=>O+N[1],0)||1;for(;U.length<4;)U.push([0,0]);return w.put(A.at[0],A.at[1],A.at[2],k,[...U.map(O=>O[0]),...U.map(O=>O[1]/L)]),E.set(C,D),D},M=(A,k)=>{for(let C=2;C<A.length;C++)w.idx.push(y(A[0],k),y(A[C-1],k),y(A[C],k))};for(let A=0;A<p.length;A+=3){let k=[b(p[A]),b(p[A+1]),b(p[A+2])];for(let C=0;C<s.length&&k.length;C++)k=S(k,C,1);for(let C=0;C<r.length&&k.length;C++){let D=S(k,s.length+C,1);D.length&&(M(D,r[C][1]),k=S(k,s.length+C,-1))}k.length&&M(k,n)}},o)}var Gd=i=>{let e=Nn((i-.064)/.434,0,2);return[Be(.1533-.025*e,.098,De(.5,.86,i)),Be(.0235+.0234*Math.min(1,e),.004,De(.5,.86,i))]},Wd=(i,e,t,n)=>Be(Be(t,n,De(e,e+.16,i)),.1,De(.55,.88,i)),Lv=(i,e)=>Math.abs(i.x)>.17?e-Math.abs(i.x):1,ga=(i,e,t,n=.8)=>Be(e,t,Math.pow(i,n));function qd(i,e){let t=hn[e]&&hn[e][1].sewn;if(!t)return;let n=Ar(i),s=t.wear,r=g=>g>0?"l":"r",a=i.userData.whole.position,o=Nt(i),c=new I,l=new Float32Array(60),h=new Float32Array(60),u=new Float32Array(24),d=g=>Nn(Math.round((g-.9)/.01),0,59);for(let g=0;g<a.count;g++){c.fromBufferAttribute(a,g).applyMatrix4(o);let m=Math.abs(c.x);if(m<.2&&c.y>.89&&c.y<1.24){let f=d(c.y);l[f]=Math.max(l[f],m),h[f]=Math.max(h[f],-c.z)}if(c.x>0&&m<.23&&c.y<1.4&&Math.abs(c.z)<.05){let f=Math.floor(m/.01);u[f]=Math.max(u[f],c.y)}}let p=(g,m,f)=>{let _=De(1.2,1.09,m);if(!_||Math.abs(g)>.2)return[g,f];let b=d(m),v=Math.max(l[b],l[Math.min(59,b+1)],.1),T=Math.max(h[b],h[Math.min(59,b+1)],.05);return[g*Be(1,Math.max(1,.17/v),_),f<0?f*Be(1,Math.max(1,.1/T),_):f]},x={top({c:g,e:m=g,cuff:f=m,neck:_="crew",end:b=.404,low:v=.93,gap:T=.014,over:S=0,straight:w,cloth:E="Cloth",name:y="top",yoke:M,stripe:A,bright:k=1}){let C=Iv[_],D=O=>Math.abs(O.x)<.16,U=[];f!==g&&U.push([O=>Math.abs(O.x)-b+.018,f]),m!==g&&U.push([O=>D(O)?.015-C(O):-1,m]),M&&U.push([O=>{let N=Math.abs(O.x);return N>.07?O.y-1.262+(N-.1)*.62:-.02},M]),A&&U.push([O=>Math.abs(O.x)<.19?.011-Math.abs(O.y-A[0]):-.02,A[1]]);let L=fu(i,"OUTFIT_couture_"+y,E,g,[O=>O.y-v,O=>Lv(O,b),O=>D(O)?C(O):1],U,(O,N)=>{let Z=T+(Math.abs(O.x)>.17?.002:-.003*De(0,.06,O.z)),[$,X]=w?p(O.x,O.y,O.z):[O.x,O.z],se=$+N.x*Z,pe=O.y+N.y*Z,z=X+N.z*Z;return[se,pe,S?uu(se,pe,z,S,w,w||pe>1.2?.222:Be(l[d(O.y)]+T+.012,.222,De(1.12,1.2,pe))):z]},S>0);L&&L.material.color.setScalar(k),jn(i,O=>{let N=Math.abs(O.x);return N>.17?N<b-.024&&O.y>v+.02:O.y>v+.03&&C(O)>(O.z>0&&_==="v"?.075:.022)})},hem({c:g,e:m=g,from:f=.985,to:_=.8,cloth:b="Cloth",flare:v=.026,gap:T=0,open:S=0,edge:w=.93,bright:E=1}){ci(i,"OUTFIT_couture_skirt_hem",b,g,f,_,7,48,(y,M)=>{let A=1+Math.sin(M*8)*.01*y,k=.034*(1-De(0,.34,y));return[(.188+T+v*y-k)*A,(Math.sin(M)>0?.158+T+v*y-k+.012*(1-y):Be(.122,.15,De(0,.6,y))+T*.7+v*y-k*.5)*A]},S,y=>y>w?m:g).material.color.setScalar(E)},skirt({c:g,e:m=g,from:f=.985,to:_=.5,rx:b=.3,rz:v=.27,folds:T=11,deep:S=.045,cloth:w="Gown_satin",edge:E=.955,open:y=0,stripe:M,bright:A=1}){ci(i,"OUTFIT_couture_skirt",w,g,f,_,_<.3?26:14,72,(k,C)=>{let D=1+Math.sin(C*T)*S*k;return[ga(k,.172,b)*D,(ga(k,.144,v)+(Math.sin(C)>0?.01*(1-k):0))*D]},y,k=>k>E||M&&k>M[0]&&k<M[1]?m:g,_<.3?"long":"hang").material.color.setScalar(A),jn(i,k=>k.y>Math.max(_+.045,.56)&&k.y<.95&&Math.abs(k.x)<.3)},legs({c:g,low:m=.1,gap:f=.006,cloth:_="Cloth"}){Xn(i,"OUTFIT_couture_legs",_,g,b=>Math.min(b.y-m,.97-b.y,.3-Math.abs(b.x)),f),jn(i,b=>b.y>m+.02&&b.y<.95&&Math.abs(b.x)<.28)},trousers({c:g,e:m=g,from:f=.955,to:_=.062,tight:b=.09,r:v=.092,cloth:T="Cloth",seam:S}){for(let w of[-1,1])Lt(i,"OUTFIT_couture_leg"+r(w),T,E=>{let A=E.n,k=r(w);for(let C=0;C<=26;C++)for(let D=0;D<=30;D++){let U=C/26,L=Be(f,_,U),O=D/30*ss,[N,Z]=Gd(L),$=Wd(L,_,b,v)*(1+Math.sin(O*5+L*9)*.018*De(.9,.5,L)),X=De(.56,.42,L),se=De(.8,.93,L);E.put(w*Math.max(.003,N+Math.cos(O)*$),L,Z+Math.sin(O)*$*(1.06+.12*se),U>.95||S&&Math.abs(Math.sin(O/2))<.09?m:g,[E.B.pelvis,E.B["thigh_"+k],E.B["calf_"+k],0,se*.7,(1-se*.7)*(1-X),X,0])}for(let C=0;C<26;C++)for(let D=0;D<30;D++){let U=A+C*31+D,L=U+30+1;w>0?E.idx.push(U,U+1,L,U+1,L+1,L):E.idx.push(U,L,U+1,U+1,L,L+1)}});jn(i,w=>w.y>(_>.2?.1:_+.05)&&w.y<.97&&Math.abs(w.x)<.3)},sash({c:g,y:m=.982,h:f=.05,cloth:_="Armour_leather",gap:b=0,buckle:v,tails:T}){ci(i,"OUTFIT_armour_sash",_,g,m+f/2,m-f/2,3,48,(w,E)=>[.184+b,.156+b+(Math.sin(E)>0?.012:0)],0,null,n.spine_01);let S=.182+b;v&&Lt(i,"OUTFIT_armour_buckle","Armour_metal",w=>{nt(w,it(new Zt(.044,f*1.05,.009),0,m,S+.001),v,w.B.spine_01),nt(w,it(new Zt(.024,f*.55,.011),0,m,S+.002),Qt(v,.5),w.B.spine_01)}),T&&Lt(i,"OUTFIT_armour_tails",_,w=>{for(let E of[0,1]){let y=new Zt(.05,.3-E*.05,.006,3,10,1),M=y.attributes.position;for(let A=0;A<M.count;A++)M.setZ(A,M.getZ(A)+Math.sin(M.getY(A)*26+E)*.005);nt(w,it(y,.085+E*.035,m-.16+E*.02,.185+b-E*.012,1,1,1,-.13,.35,.06+E*.1),E?Qt(T,.82):T,"hang")}})},cape({c:g,e:m,to:f=.3,w:_=1,cloth:b="Cape_velvet",from:v=1.31,open:T=1.95,over:S,bright:w=1}){let E=y=>{if(!S)return 0;let M=A=>{let k=Nn((S[0]-A)/(S[0]-S[1]));return .05+.03*k+ga(k,.172,Math.max(S[2],S[3]))*1.06};return y<S[0]?M(y):Be(M(S[0]),.12,Nn((y-S[0])/(v-S[0])))};ci(i,"OUTFIT_armour_cape",b,g,v,f,26,34,(y,M)=>{let A=1+Math.sin(M*13)*.05*y,k=E(Be(v,f,y));return[Math.max(Be(.125,.28*_,y),k)*A,Math.max(Be(.13,.27*_,y),k)*A]},T,y=>y>.965&&m||g,[n.spine_03,n.pelvis,0,0,.75,.25,0,0]).material.color.setScalar(w)},collar({c:g,r:m=.034,x:f=.118,z:_=.098,y:b=1.318,lumps:v=26,tilt:T=-.16,smooth:S}){Lt(i,"OUTFIT_armour_collar",S?"Cloth":"Scarf",E=>{if(S)return nt(E,it(is(1,m/f,48),0,b,.01,f,_,f,Math.PI/2-T),g,[E.B.spine_03,E.B.neck_01,0,0,.7,.3,0,0]);for(let y=0;y<v;y++){let M=y/v*ss,A=1+Math.sin(y*7.3)*.1;nt(E,it(Dt(9),Math.cos(M)*f,b+Math.sin(M)*_*Math.sin(T)+Math.sin(y*3.1)*.003,Math.sin(M)*_+.01,m*A*1.15,m*A*.82,m*A),y%3?g:Qt(g,.93),[E.B.spine_03,E.B.neck_01,0,0,.85,.15,0,0])}}).material.color.setScalar(1.25)},hood({c:g,e:m=g,bright:f=1}){Lt(i,"OUTFIT_couture_hood","Cloth",_=>{let b=is(.096,.034,44),v=b.attributes.position;for(let S=0;S<v.count;S++){let w=De(.02,-.09,v.getY(S));v.setZ(S,v.getZ(S)*(1+w*.9)+w*.012)}nt(_,it(b,0,1.338,.004,1.06,.96,1,Math.PI/2+.3),g,[_.B.spine_03,_.B.neck_01,0,0,.85,.15,0,0]);let T=new gi(1,20,14);nt(_,it(T,0,1.268,-.106,.122,.1,.034,.2),Qt(g,.94),_.B.spine_03)}).material.color.setScalar(f),Lt(i,"OUTFIT_armour_cords","Cloth",_=>{for(let b of[-1,1])for(let v=0;v<12;v++){let T=1.3-v*.0105,S=b*(.034+Math.sin(v*.5)*.002);nt(_,it(Dt(6),S,T,Rs(S,T,.1,.03)+.006,v===11?.0045:.0026,v===11?.009:.0058,v===11?.0045:.0026),v===11?Qt(m,.7):m,_.B.spine_03)}})},pocket({c:g,y:m=1,over:f=.03,bright:_=1}){Lt(i,"OUTFIT_armour_pocket","Cloth",b=>{let T=b.n;for(let S=0;S<=6;S++)for(let w=0;w<=14;w++){let E=S/6,y=w/14*2-1,M=Be(.06,.098,De(0,.55,E)),A=y*M,k=Be(m,m-.095,E);b.put(A,k,.012+.206*Math.sqrt(1-(A/.23)**2)+f*.2-.004*De(.8,1,Math.abs(y)),Math.abs(y)>.9||E<.1||E>.92?Qt(g,.7):Qt(g,.9),b.B.spine_01)}for(let S=0;S<6;S++)for(let w=0;w<14;w++){let E=T+S*15+w,y=E+14+1;b.idx.push(E,y,E+1,E+1,y,y+1)}}).material.color.setScalar(_)},plate({c:g,e:m,low:f=1,bright:_=1.3}){let b=v=>(v.z>0?1.3:1.33)+Math.abs(v.x)*.16-v.y;fu(i,"OUTFIT_armour_chest","Armour_metal",g,[v=>v.y-f,v=>.15-Math.abs(v.x),b],[[v=>.012-b(v),m],[v=>f+.014-v.y,m],[v=>Math.abs(v.x)-.139,m]],(v,T)=>{let S=v.x+T.x*.021,w=v.y+T.y*.021,E=v.z+T.z*.021;return[S,w,uu(S,w,E,.022,1)]},!0).material.color.setScalar(_),Lt(i,"OUTFIT_armour_gem","Jewel",v=>{let S=Rs(0,1.205,.1,.02)+.008;nt(v,it(Dt(16),0,1.205,S,.017,.021,.007),m,v.B.spine_03),nt(v,it(Dt(16),0,1.205,S+.004,.012,.015,.006),"#c8203a",v.B.spine_03);for(let w of[-1,1])for(let E=1;E<5;E++){let y=w*(.018+E*.015),M=1.205+E*.006;nt(v,it(Dt(8),y,M,Rs(y,M,.1,.02)+.006,.0062-E*7e-4),m,v.B.spine_03)}})},shoulders({c:g,e:m,n:f=2,big:_=1}){Lt(i,"OUTFIT_armour_shoulders","Armour_metal",b=>{for(let v of[-1,1])for(let T=f-1;T>=0;T--){let S=new gi(1,22,10,0,ss,0,1.3),w=S.attributes.position,E=b.B["upperarm_"+r(v)],y=b.n;it(S,v*(.176+T*.026),1.286-T*.03,.004,(.078-T*.004)*_,.07*_,(.088-T*.005)*_,0,0,-v*(.62+T*.12));for(let M=0;M<w.count;M++)b.put(w.getX(M),w.getY(M),w.getZ(M),Math.floor(M/23)>=9?m:T%2?Qt(g,.86):g,E);for(let M=0;M<S.index.count;M++)b.idx.push(y+S.index.getX(M))}})},guards({c:g,e:m,from:f=.322,to:_=.4,cloth:b="Armour_metal",gap:v=.018,name:T="arms",bright:S=1.2}){fu(i,"OUTFIT_armour_"+T,b,g,[w=>Math.abs(w.x)-f,w=>_-Math.abs(w.x)],[[w=>f+.008-Math.abs(w.x),m],[w=>Math.abs(w.x)-_+.008,m]],(w,E)=>[w.x+E.x*v,w.y+E.y*v,w.z+E.z*v]).material.color.setScalar(S)},neon({c:g,to:m=.3,tight:f=.052,r:_=.08}){let b=(v,T)=>{let[S,w]=Gd(v),E=Wd(v,m,f,_)*(1+Math.sin(T*5+v*9)*.018*De(.9,.5,v))+.0025,y=De(.8,.93,v);return new I(S+Math.cos(T)*E,v,w+Math.sin(T)*E*(1.06+.12*y))};Lt(i,"OUTFIT_armour_neon","Neon",v=>{for(let T of[-1,1]){let S=r(T),w=(E,y)=>{let M=new So(new Ms(E,y),48,.0034,6,y),A=M.attributes.position,k=M.index,C=v.n;for(let D=0;D<A.count;D++){let U=A.getY(D),L=De(.56,.42,U),O=De(.8,.93,U);v.put(T*A.getX(D),U,A.getZ(D),g,[v.B.pelvis,v.B["thigh_"+S],v.B["calf_"+S],0,O*.7,(1-O*.7)*(1-L),L,0])}for(let D=0;D<k.count;D+=3)v.idx.push(C+k.getX(D),C+k.getX(D+(T>0?1:2)),C+k.getX(D+(T>0?2:1)))};w(Array.from({length:14},(E,y)=>b(.33+y*.044,.15+Math.sin(y/13*3.1)*.55)),!1);for(let E of[.62,.642])w(Array.from({length:20},(y,M)=>b(E+Math.cos(M/20*ss)*.016,M/20*ss)),!0);for(let[E,y,M,A,k]of[[[.309,1.094,.024],[.418,.973,.16],.045,.0465,"lowerarm_"],[[.309,1.094,.024],[.418,.973,.16],.062,.048,"lowerarm_"],[[.185,1.262,0],[.309,1.094,.024],.06,.062,"upperarm_"]]){let C=new I(...E),D=new I(...y),U=D.clone().sub(C).normalize(),L=is(A,.0034,36);if(L.applyMatrix4(new Ke().compose(D.addScaledVector(U,-M),new Pt().setFromUnitVectors(new I(0,0,1),U),new I(1,1,1))),T<0){L.scale(-1,1,1);let O=L.index.array;for(let N=0;N<O.length;N+=3){let Z=O[N];O[N]=O[N+1],O[N+1]=Z}}nt(v,L,g,v.B[k+S])}}})},pads({c:g,e:m,bright:f=1.25}){for(let _ of[-1,1])Lt(i,"OUTFIT_armour_pad"+r(_),"Cloth",b=>{let S=b.n,w=r(_);for(let E=0;E<=16;E++)for(let y=0;y<=14;y++){let M=E/16,A=Be(.61,.075,M),k=y/14*2-1,C=Nn((A-.064)/.434,0,1),D=.1533-.025*C,U=.0235+.0234*C,L=Math.PI/2+k*1.5,O=Be(.082,.098,De(.1,.42,A))+.005*Math.abs(Math.sin(k*7.8))+.008*Math.exp(-(((A-.5)/.04)**2)),N=De(.56,.44,A);b.put(_*D+Math.cos(L)*O*.92,A,U+Math.sin(L)*O*1.08,Math.abs(A-.54)<.012||Math.abs(A-.455)<.012||M>.96?m:g,[b.B["thigh_"+w],b.B["calf_"+w],0,0,1-N,N,0,0])}for(let E=0;E<16;E++)for(let y=0;y<14;y++){let M=S+E*15+y,A=M+14+1;b.idx.push(M,M+1,A,M+1,A+1,A)}}).material.color.setScalar(f)},dupatta({c:g,e:m,over:f=[1.06,.14,.43,.4],front:_=.42,back:b=.32,cloth:v="Veil",bright:T=1.15}){Lt(i,"OUTFIT_veil_dupatta",v,S=>{for(let w of[1,-1]){let M=S.n;for(let A=0;A<=34;A++)for(let k=0;k<=12;k++){let C=A/34,D=k/12,U=Be(.062,.158,D),L=u[Math.floor(U/.01)]+.021,O=Be(L,w>0?_:b,C),N=U+(D-.5)*C*.07+C*.03,Z=Nn((f[0]-O)/(f[0]-f[1])),$=ga(Z,.172,f[2]),X=ga(Z,.144,f[3]),se=(X*Math.sqrt(Math.max(.05,1-(N/$)**2))+.045+.055*Z)*(1-De(f[0],f[0]+.17,O)),pe=w>0?uu(Math.min(N,.15),Math.max(O,.97),.05,.024,1)+.008:h[d(O)]+.032;S.put(N,O,w*Math.max(0,Be(0,Math.max(se,pe),Math.pow(De(0,.09,C),.7))+Math.sin(D*17+C*3)*.005*De(.03,.2,C)),D<.07||D>.93||C>.95?m:g,O<.95?f[1]<.3?"long":"hang":[S.B.spine_03,S.B.pelvis,0,0,De(.95,1.12,O),1-De(.95,1.12,O),0,0])}for(let A=0;A<34;A++)for(let k=0;k<12;k++){let C=M+A*13+k,D=C+12+1;w>0?S.idx.push(C,D,C+1,C+1,D,D+1):S.idx.push(C,C+1,D,C+1,D+1,D)}}}).material.color.setScalar(T)},bell({c:g,e:m}){for(let f of[-1,1])Lt(i,"OUTFIT_couture_sleeve"+r(f),"Cloth",_=>{let b=new I(.262,1.158,.008),v=new I(.41,.982,.15),T=v.clone().sub(b).normalize(),S=new I(0,0,1).cross(T).normalize(),w=T.clone().cross(S),E=12,y=26,M=_.n;for(let A=0;A<=E;A++)for(let k=0;k<=y;k++){let C=A/E,D=k/y*ss,U=Be(.05,.098,Math.pow(C,1.5)),L=b.clone().lerp(v,C).addScaledVector(S,Math.cos(D)*U).addScaledVector(w,Math.sin(D)*U);L.y-=Math.pow(C,2)*.02,_.put(f*L.x,L.y,L.z,C>.9?m:g,C<.3?_.B["upperarm_"+r(f)]:_.B["lowerarm_"+r(f)])}for(let A=0;A<E;A++)for(let k=0;k<y;k++){let C=M+A*(y+1)+k,D=C+y+1;f>0?_.idx.push(C,C+1,D,C+1,D+1,D):_.idx.push(C,D,C+1,C+1,D,D+1)}})},hat({kind:g,c:m,e:f,gem:_}){let b=(T,S,w)=>{let E=Math.sin(S);return[Cs.x+Math.cos(T)*E*As[0]*(1+w/.1),Cs.y+Math.cos(S)*As[1]*(1+w/.1),Cs.z+Math.sin(T)*E*As[2]*(1+w/.1)]},v=(T,S,w,E,y)=>{let M=T.n;for(let A=0;A<=S;A++)for(let k=0;k<=w;k++){let C=A/S,D=k/w*ss,[U,L,O]=E(C,D);T.put(U,L,O,y(C,D),T.B.head)}for(let A=0;A<S;A++)for(let k=0;k<w;k++){let C=M+A*(w+1)+k,D=C+w+1;T.idx.push(C,C+1,D,C+1,D+1,D)}};Lt(i,"OUTFIT_armour_hat",g==="tiara"?"Jewel":"Coat_hat",T=>{if(g==="cap"&&(v(T,10,40,(S,w)=>b(w,S*1.27,.036),(S,w)=>Math.abs(Math.sin(w*3))<.06?Qt(m,.72):m),nt(T,it(Dt(8),0,1.637,.028,.009,.005,.009),f,T.B.head)),g==="peak"&&(v(T,4,40,(S,w)=>{let[E,,y]=b(w,1.2,.042);return[E,1.562-S*.034+Math.sin(w)*.006,y]},S=>S>.2&&S<.85?f:Qt(m,.7)),v(T,9,44,(S,w)=>{let E=S<.7?S/.7:1-(S-.7)/.3*.2,y=S<.7?1.632-Math.pow(S/.7,4)*.022:Be(1.61,1.56,(S-.7)/.3);return[Math.cos(w)*E*.132,y+Math.sin(w)*E*.012,.026+Math.sin(w)*E*.158]},()=>m)),g==="cap"||g==="peak"){let E=T.n,y=g==="cap"?1.519:1.533,M=g==="cap"?.1:.06;for(let k of[0,1])for(let C=0;C<=7;C++)for(let D=0;D<=18;D++){let U=C/7,L=D/18*2-1,O=Math.PI/2+L*1.02,[N,,Z]=b(O,g==="cap"?1.27:1.2,.04);T.put(N*(1+U*.06),y-U*.022-L*L*.013*(.4+U)-k*.004,Z+U*M*Math.pow(Math.max(0,1-L*L),.5),g==="peak"?"#15121c":k?Qt(f,.7):f,T.B.head)}let A=152;for(let k of[0,1])for(let C=0;C<7;C++)for(let D=0;D<18;D++){let U=E+k*A+C*19+D,L=U+18+1;k?T.idx.push(U,U+1,L,U+1,L+1,L):T.idx.push(U,L,U+1,U+1,L,L+1)}}if(g==="peak"){let[,,S]=b(Math.PI/2,1.2,.042);for(let w=0;w<8;w++){let E=w/8*ss;nt(T,it(Dt(8),Math.cos(E)*.009,1.585+Math.sin(E)*.009,S+.021,.0045,.0045,.003),f,T.B.head)}nt(T,it(Dt(10),0,1.585,S+.022,.0075,.0075,.005),"#fff3d0",T.B.head)}if(g==="witch"){let S=(E,y,M)=>[E,y-(M-.03)*.16,M];v(T,8,52,(E,y)=>{let M=Be(.8,2.15,E);return S(Math.cos(y)*.115*M,1.572-Math.pow(E,2)*.022+Math.sin(y*3+1)*.008*E,.022+Math.sin(y)*.13*M)},E=>E>.93?f:m),v(T,8,52,(E,y)=>{let M=Be(2.15,.8,E);return S(Math.cos(y)*.115*M,1.568-Math.pow(1-E,2)*.022+Math.sin(y*3+1)*.008*(1-E),.022+Math.sin(y)*.13*M)},()=>Qt(m,.7)),v(T,22,36,(E,y)=>{let M=Math.pow(1-E,.82)*(1+Math.sin(E*24)*.035*(1-E)),A=Math.pow(E,2.2);return S(Math.cos(y)*.108*M+A*.075,1.57+E*.3-A*.045,.02+Math.sin(y)*.124*M-A*.07)},E=>E>.03&&E<.16?f:m);let w=[.09,1.822,-.075];nt(T,it(new wo(1),w[0],w[1],w[2],.013,.02,.013),f,T.B.head)}if(g==="tiara")for(let w=0;w<25;w++){let E=w/24*2-1,y=Math.PI/2+E*1.25,M=(w%4===0?1:w%2===0?.55:.2)*(1-E*E*.75),[A,k,C]=b(y,.8,.028);nt(T,it(Dt(8),A,k,C,.0055),f,T.B.head),M>.1&&(nt(T,it(new Mo(1,1,8),A*1.03,k+.006+M*.025,C*1.02,.0055,M*.055,.0045,.12),f,T.B.head),M>.5&&nt(T,it(Dt(10),A*1.04,k+.012,C*1.03+.003,.0052,.0075,.004),_||"#d8f1ff",T.B.head))}})}};for(let[g,m]of s)x[g](m||{})}var Cr=Math.PI*2,ks=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));var Rr=(i,e,t)=>i+(e-i)*t,xu={value:1},Dv=/shoes|pyjama_hem|skirt_hem|veil_dupatta|armour_(tails|guard)/,du={gown:[80,15,1.5,5],saree:[90,20,1.3,5],lehenga:[130,46,1.1,5.5],kimono:[110,30,1.1,5.5],kurti:[110,34,1.4,4.5,.018],holi:[110,34,1.4,4.5,.018],dress:[80,18,1.7,4.5],party:[90,22,1.6,4.5],boss:[160,70,.7,5],office:[130,34,1,6],snow:[100,24,1.3,5],anarkali:[90,20,1.5,5],mage:[90,20,1.4,5],rani:[110,30,1.2,5.5],cocktail:[90,24,1.6,4.5],republic:[100,24,1.4,4.5],shinobi:[120,40,1.2,5],cape:[46,5,1.7,6]};function Fv(i,e,t,n,s,r,a,o){let c=e*t,l=new Float32Array(c),h=new Float32Array(c),u=new Float32Array(c*3),d=new Float32Array(c*3),p=o?e:e-1;for(let[f,_,b]of i){let v=Math.atan2(f,b)-r;if(v=(v%Cr+Cr)%Cr,!o&&v>a+.05)continue;let T=ks(v/a,0,1)*p,S=ks((n-_)/(n-s))*(t-1),w=Math.floor(T),E=Math.min(t-2,Math.floor(S)),y=T-w,M=S-E,A=Math.hypot(f,b);for(let[k,C,D]of[[0,0,(1-y)*(1-M)],[1,0,y*(1-M)],[0,1,(1-y)*M],[1,1,y*M]]){let U=o?(w+k)%e:Math.min(e-1,w+k),L=(E+C)*e+U;l[L]+=A*D,h[L]+=D}}let x=new Float32Array(c),g=new Uint8Array(c);for(let f=0;f<c;f++)x[f]=h[f]>.15?l[f]/h[f]:0,g[f]=x[f]?0:1;let m=(f,_,b,v)=>{let T=o?(f+b+e)%e:f+b,S=_+v;return T<0||T>=e||S<0||S>=t?-1:S*e+T};for(let f=0;f<e;f++){let _=0;for(let b=0;b<t;b++)for(let v=0;v<e;v++){let T=b*e+v;if(x[T])continue;let S=0,w=0;for(let[E,y]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=m(v,b,E,y);M>=0&&x[M]&&(S+=x[M],w++)}w?x[T]=S/w:_++}if(!_)break}for(let f=0;f<t;f++)for(let _=0;_<e;_++){let b=f*e+_,v=r+_/p*a;u[b*3]=Math.sin(v)*x[b],u[b*3+1]=Rr(n,s,f/(t-1)),u[b*3+2]=Math.cos(v)*x[b]}return jd(u,d,e,t,o),{X0:u,N0:d,empty:g}}function jd(i,e,t,n,s){for(let r=0;r<n;r++)for(let a=0;a<t;a++){let o=s?(a+t-1)%t:Math.max(0,a-1),c=s?(a+1)%t:Math.min(t-1,a+1),l=Math.max(0,r-1),h=Math.min(n-1,r+1),u=(r*t+o)*3,d=(r*t+c)*3,p=(l*t+a)*3,x=(h*t+a)*3,g=(r*t+a)*3,m=i[d]-i[u],f=i[d+1]-i[u+1],_=i[d+2]-i[u+2],b=i[p]-i[x],v=i[p+1]-i[x+1],T=i[p+2]-i[x+2],S=f*T-_*v,w=_*b-m*T,E=m*v-f*b,y=Math.hypot(S,w,E)||1;e[g]=S/y,e[g+1]=w/y,e[g+2]=E/y}}var pu=fd.toHalfFloat;function Nv(i,e,t,n){let s=new Uint16Array(e*t*4*4),r=(o,c)=>{for(let l=0;l<e*t;l++){let h=(o*e*t+l)*4;s[h]=pu(c[l*3]),s[h+1]=pu(c[l*3+1]),s[h+2]=pu(c[l*3+2]),s[h+3]=15360}};r(0,i.X0),r(1,i.N0),r(2,i.X0),r(3,i.N0);let a=new ri(s,e,t*4,_n,Ni);return a.wrapS=n?Hn:kn,a.wrapT=kn,a.magFilter=a.minFilter=Xt,a.generateMipmaps=!1,a.needsUpdate=!0,{t:a,put:r}}function Yd(i,e,t){let n=[],s=[],r=new I,a={},o=[];i.traverse(p=>{if(!p.isSkinnedMesh||p.userData.outline||!/^OUTFIT_/.test(p.name))return;let x=p.geometry,g=x.attributes.position,m=x.attributes.aSkirt,f=e(p),_=/armour_cape$/.test(p.name);if(!_&&(!m||/legg|trouser|kur_white/i.test(p.name+(p.material&&p.material.name))))return;let b=!1;for(let v=0;v<g.count;v++)!_&&m.getX(v)<.5||(r.fromBufferAttribute(g,v).applyMatrix4(f),_?s.push([r.x,r.y,r.z]):r.y<.935&&(b=!0,Dv.test(p.name)||n.push([r.x,r.y,r.z])));(_||b)&&o.push([p,_])});let c=du[t]||du.dress,l=p=>{let x=p.map(g=>g[1]).sort((g,m)=>g-m);return x[Math.floor(x.length*.01)]||0},h=(p,x,g,m,f,_,b,v,T)=>{let S=l(x);if(f-S<.17)return;let w=Fv(x,g,m,f,S,_,b,v),{t:E,put:y}=Nv(w,g,m,v);a[p]={name:p,cols:g,rows:m,closed:v,first:_,round:b,...w,tex:E,put:y,feel:T,uniforms:{uNet:{value:E},uNetY:{value:new ot(f,S,g,m)},uNetA:{value:new I(_,b,v?1:0)},uNetOn:{value:0}}}};if(n.length>200&&h("skirt",n,32,12,.93,0,Cr,!0,c),s.length>100){let p=Math.PI;for(let[g,,m]of s)p=Math.min(p,Math.abs(Math.atan2(g,m)));let x=-1;for(let g of s)x=Math.max(x,g[1]);h("cape",s,14,14,x,p,Cr-p*2,!1,du.cape)}if(!a.skirt&&!a.cape)return null;let u=o[0][0],d={...a,toBind:e(u).invert()};for(let[p,x]of o){let g=x?a.cape:a.skirt;g&&(p.geometry.userData.net=g,p.geometry.userData.nets=d,p.geometry.userData.toMesh=p.matrixWorld.clone().invert(),p.geometry.userData.rest=e(p))}return u.geometry&&u.geometry.addEventListener("dispose",()=>{for(let p in a)a[p].tex.dispose()}),d}var Kd=`uniform sampler2D uNet; uniform vec4 uNetY; uniform vec3 uNetA; uniform float uNetOn; uniform mat4 uNetM; vec3 ntP, ntN; float ntW = 0.;
  vec3 ntAt(vec2 c, float b){ return texture2D(uNet, vec2(c.x, (c.y + b * uNetY.w) / (uNetY.w * 4.))).xyz; }
  void ntBend(vec3 b, vec3 n){ float v = clamp((uNetY.x - b.y) / (uNetY.x - uNetY.y), 0., 1.); ntW = smoothstep(0., .16, v) * uNetOn; if (ntW <= 0.) return; float u = mod(atan(b.x, b.z) - uNetA.x, 6.2831853) / uNetA.y; if (uNetA.z < .5) u = u > 1. + (6.2831853 / uNetA.y - 1.) * .5 ? 0. : min(u, 1.);
    vec2 c = vec2(uNetA.z > .5 ? u + .5 / uNetY.z : (u * (uNetY.z - 1.) + .5) / uNetY.z, v * (uNetY.w - 1.) + .5); vec3 x = ntAt(c, 0.), m = normalize(ntAt(c, 1.)), x0 = ntAt(c, 2.), m0 = normalize(ntAt(c, 3.)); vec4 q = vec4(cross(m0, m), 1. + dot(m0, m)); q = length(q) > 1e-3 ? normalize(q) : vec4(0., 0., 0., 1.); vec3 d = b - x0; ntP = x + d + 2. * cross(q.xyz, cross(q.xyz, d) + q.w * d); ntN = n + 2. * cross(q.xyz, cross(q.xyz, n) + q.w * n); }
`;function Jo(i,e,t){let n=e.geometry.userData,s=n.net;if(!s)return;let r=s.name==="cape";Object.assign(i.uniforms,s.uniforms,{uNetM:{value:n.toMesh}}),i.vertexShader=Kd+(r||/attribute float aSkirt/.test(i.vertexShader)?"":`attribute float aSkirt;
`)+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 ${r?"":"if (aSkirt > .5) "}ntBend((uBind * vec4(position, 1.)).xyz, normalize(mat3(uBind) * normal));`).replace("#include <project_vertex>",()=>`if (ntW > 0.) transformed = mix(transformed, (uNetM * vec4(ntP, 1.)).xyz, ntW); // after every other change to the shape
#include <project_vertex>`),/transformed = mix\(transformed, \(uNetM/.test(i.vertexShader)||console.error("cloth: the net was not added to "+e.name),i.vertexShader=t?i.vertexShader.replace("vec3 oN = normalize(normalMatrix * objectNormal);","vec3 oN = normalize(normalMatrix * mix(normalize(objectNormal), normalize(mat3(uNetM) * ntN), ntW));"):i.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 if (ntW > 0.) transformedNormal = mix(normalize(transformedNormal), normalize(normalMatrix * (mat3(uNetM) * ntN)), ntW);`)}var mu=new WeakMap;function Uv(i){let e=i.geometry;if(mu.has(e))return mu.get(e);let t=e.userData.net,n=t.name==="cape",s=new sa({depthPacking:_h});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,t.uniforms,{uNetM:{value:e.userData.toMesh},uBind:{value:e.userData.rest}}),r.vertexShader=Kd+`uniform mat4 uBind;
`+(n?"":`attribute float aSkirt;
`)+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 ${n?"":"if (aSkirt > .5) "}ntBend((uBind * vec4(position, 1.)).xyz, vec3(0., 1., 0.));`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
 if (ntW > 0.) transformed = mix(transformed, (uNetM * vec4(ntP, 1.)).xyz, ntW);`)},s.customProgramCacheKey=()=>"netshadow"+t.name,mu.set(e,s),e.addEventListener("dispose",()=>s.dispose()),s}var $o=i=>i.geometry&&i.geometry.userData.net?"net"+i.geometry.userData.net.name:"",Zo=[["thigh_l","calf_l",.094,.066],["calf_l","foot_l",.064,.044],["thigh_r","calf_r",.094,.066],["calf_r","foot_r",.064,.044],["foot_l","ball_l",.046,.036],["foot_r","ball_r",.046,.036]],gu=[["pelvis","spine_02",.125,.115],["spine_02","neck_01",.115,.07]];function Xd(i,e,t,n,s,r,a,o,c){let l=0,h=r.x/a,u=r.y/a,d=r.z/a,p=n*h+s*d,x=i*h+e*u+t*d,g=n-p*h,m=-p*u,f=s-p*d,_=i-x*h,b=e-x*u,v=t-x*d,T=g*g+m*m+f*f,S=(o+c)/2,w=g*_+m*b+f*v,E=_*_+b*b+v*v-S*S,y=w*w-T*E;if(T>1e-5&&y>0){let M=(-w+Math.sqrt(y))/T,A=x+M*p;A>=0&&A<=a&&(l=M)}for(let M=0;M<2;M++){let A=i-(M?r.x:0),k=e-(M?r.y:0),C=t-(M?r.z:0),D=M?c:o,U=n*A+s*C,L=U*U-(A*A+k*k+C*C-D*D);L>0&&(l=Math.max(l,-U+Math.sqrt(L)))}return l}function Zd(i){let e=null,t=null;if(i.traverse(_=>{!t&&_.isSkinnedMesh&&_.geometry.userData.nets&&(t=_.geometry.userData.nets,e=_)}),!t)return null;i.traverse(_=>{_.isSkinnedMesh&&!_.userData.outline&&_.geometry.userData.net&&(_.customDepthMaterial=Uv(_))});let n=_=>e.skeleton.bones.findIndex(b=>b.name===_),s=_=>{let b=n(_);return b<0?null:{o:e.skeleton.bones[b],K:e.skeleton.boneInverses[b].clone().multiply(t.toBind),rest:new I,now:new I,M:new Ke}},r={};for(let _ of["pelvis","spine_02","spine_03","neck_01","thigh_l","calf_l","foot_l","thigh_r","calf_r","foot_r","ball_l","ball_r"]){if(r[_]=s(_),!r[_])return null;r[_].rest.setFromMatrixPosition(r[_].K.clone().invert())}let a=["skirt","cape"].filter(_=>t[_]).map(_=>{let b=t[_],v=b.cols*b.rows,T=new Float32Array(v*3),S=new Float32Array(v*3),w=new Float32Array(v*3),E=_==="skirt"?Zo:[...Zo,...gu],y=new Float32Array(v*E.length),M=new Float32Array(v*3),A=new Float32Array(v*3),k=[],C=new I,D=new I,U=new I,L=(z,te)=>te*b.cols+(b.closed?(z+b.cols)%b.cols:z),O=(z,te)=>Math.hypot(b.X0[z*3]-b.X0[te*3],b.X0[z*3+1]-b.X0[te*3+1],b.X0[z*3+2]-b.X0[te*3+2]);E.forEach(([z,te,G,J],be)=>{C.copy(r[z].rest),D.copy(r[te].rest).sub(C);let Ee=D.lengthSq();for(let K=0;K<v;K++){U.fromArray(b.X0,K*3).sub(C);let Le=ks(U.dot(D)/Ee),Pe=U.addScaledVector(D,-Le).length();y[K*E.length+be]=Math.max(.01,Math.min(Rr(G,J,Le)+.017,Pe-.002))}});let N=new Float32Array(v*E.length);_==="skirt"&&E.forEach(([z,te,G,J],be)=>{C.copy(r[z].rest),D.copy(r[te].rest).sub(C);let Ee=D.length();for(let K=0;K<v;K++){let Le=b.X0[K*3],Pe=b.X0[K*3+2],et=Math.hypot(Le,Pe)||1;N[K*E.length+be]=Math.max(0,Xd(-C.x,b.X0[K*3+1]-C.y,-C.z,Le/et,Pe/et,D,Ee,G+.016,J+.016)-et+.002)}});for(let z=0;z<b.rows;z++)for(let te=0;te<b.cols;te++){let G=L(te,z);if(z+1<b.rows&&k.push([G,L(te,z+1),O(G,L(te,z+1)),.93,1.004,.5]),z+2<b.rows&&k.push([G,L(te,z+2),O(G,L(te,z+2)),.82,9,.12]),z&&(b.closed||te+1<b.cols)){let J=L(te+1,z);(!(b.empty[G]&&b.empty[J])||b.closed&&Math.abs(te-b.cols/2)<b.cols/2-3)&&k.push([G,J,O(G,J),.62,1.05,.42]),z+1<b.rows&&(k.push([G,L(te+1,z+1),O(G,L(te+1,z+1)),.7,1.06,.16]),k.push([J,L(te,z+1),O(J,L(te,z+1)),.7,1.06,.16]))}if(z&&(b.closed||te+3<b.cols)){let J=L(te+3,z);!b.empty[G]&&!b.empty[J]&&k.push([G,J,O(G,J),.8,9,.2])}}let Z=b.closed&&[0,1,b.cols-1].filter(z=>b.empty[L(z,b.rows-2)]).length>0,$=Z?k.filter(([z,te])=>{let G=z%b.cols,J=te%b.cols;return!(Math.min(G,J)===0&&Math.max(G,J)===b.cols-1||Math.min(G,J)===0&&Math.max(G,J)===1)}):k,X=Uint16Array.from($,z=>z[0]),se=Uint16Array.from($,z=>z[1]),pe=new Float32Array($.length*4);return $.forEach((z,te)=>pe.set([z[2],z[3],z[4],z[5]],te*4)),{net:b,n:v,X:T,P:S,S:w,limbs:E,reach:y,loose:N,open:Z,rel:M,N:A,links:$,from:X,to:se,rule:pe,D:new Float32Array(v*3),D2:new Float32Array(v*3),live:!1}}),o=[...Zo,...gu].map(()=>[new I,new I,1]),c=new Ke,l=new Ke,h=new I,u=new I,d=new I,p=0,x=Math.random()*50,g=!1,m=_=>{let b=_.M.elements,v=c.elements,T=Math.atan2(b[8],b[10])-Math.atan2(v[8],v[10]);return Math.atan2(Math.sin(T),Math.cos(T))};function f(_,b,v,T){let{net:S,S:w,n:E}=_,y=b.M.elements,M=c.elements,A=b.rest,k=S.X0,C=m(b),D=Math.cos(C),U=Math.sin(C);_.turn=C;for(let L=0;L<E;L++){let O=k[L*3],N=k[L*3+1],Z=k[L*3+2],$=Math.floor(L/S.cols),X=$<1?1:T?Rr(.9,v,$/(S.rows-1)):v,se=O-A.x,pe=N-A.y,z=Z-A.z,te=M[0]*se+M[4]*pe+M[8]*z,G=M[1]*se+M[5]*pe+M[9]*z,J=M[2]*se+M[6]*pe+M[10]*z;w[L*3]=(te*D+J*U+b.now.x)*(1-X)+(y[0]*O+y[4]*N+y[8]*Z+y[12])*X,w[L*3+1]=(G+b.now.y)*(1-X)+(y[1]*O+y[5]*N+y[9]*Z+y[13])*X,w[L*3+2]=(J*D-te*U+b.now.z)*(1-X)+(y[2]*O+y[6]*N+y[10]*Z+y[14])*X}}return{get on(){return p},nets:a,reset(){g=!1},step(_,b=!0){if(!_)return;let v=Math.min(_,.05);x+=v,i.updateWorldMatrix(!0,!1),c.copy(i.matrixWorld),l.copy(c).invert();let T=c.elements,S=Math.hypot(T[0],T[1],T[2])||1,w=T[13]+.006;for(let L in r){let O=r[L];O.M.multiplyMatrices(O.o.matrixWorld,O.K),O.now.setFromMatrixPosition(O.o.matrixWorld)}d.setFromMatrixColumn(r.pelvis.M,1).normalize();let E=L=>(r["thigh_"+L].now.y-r["calf_"+L].now.y)/(r["thigh_"+L].now.distanceTo(r["calf_"+L].now)||1),y=b&&d.y>.72&&Math.max(E("l"),E("r"))>.5&&Math.min(E("l"),E("r"))>-.2;p+=((y?1:0)-p)*(1-Math.exp(-v*9)),p<.004&&(p=0),p>.996&&(p=1);let M=u.distanceTo(r.pelvis.now)>1.2;if(!g||M)for(let L of a)L.live=!1;g=!0,u.copy(r.pelvis.now),[...Zo,...gu].forEach(([L,O],N)=>{o[N][0].copy(r[L].now),o[N][1].copy(r[O].now).sub(r[L].now),o[N][2]=o[N][1].lengthSq()||1});let A=v>.024?3:2,k=v/A,C=(.35+.65*Math.sin(x*.7)*Math.sin(x*1.9+1))*xu.value,D=C*.9,U=C*.5;for(let L of a){let{net:O,X:N,P:Z,S:$,n:X,limbs:se,reach:pe,loose:z,open:te}=L,{cols:G,rows:J}=O,be=O.name==="cape",[Ee,K,Le,Pe,et=0]=O.feel;f(L,be?r.spine_03:r.pelvis,be?.45:.3,!be),L.live||(N.set($),Z.set($),L.live=!0);let V=se.length;for(let F=0;F<A;F++){let R=Math.exp(-k*Le),j=k*k;for(let ge=G;ge<X;ge++){let ne=Math.floor(ge/G)/(J-1),ve=ge*3,me=Math.min(.5,Rr(Ee,K,Math.sqrt(ne))*j),ue=Math.sin(x*3.1+ge*1.7)*.5+Math.sin(x*5.3+ge*.6)*.5;for(let xe=0;xe<3;xe++){let Te=N[ve+xe],we=xe===1?-Pe:(xe?U:D)*(1+ue)*ne*Le;N[ve+xe]=Te+ks((Te-Z[ve+xe])*R,-.25,.25)+we*j+($[ve+xe]-Te)*me,Z[ve+xe]=Te}}for(let ge=0;ge<G*3;ge++)Z[ge]=N[ge],N[ge]=$[ge];let{from:Q,to:ie,rule:re}=L,Ie=Q.length;for(let ge=0;ge<4;ge++)for(let ne=0;ne<Ie;ne++){let ve=Q[ne],me=ie[ne],ue=ve*3,xe=me*3,Te=ne*4,we=N[xe]-N[ue],$e=N[xe+1]-N[ue+1],Oe=N[xe+2]-N[ue+2],qe=Math.sqrt(we*we+$e*$e+Oe*Oe)||1e-6,H=re[Te]*S,_e=H*re[Te+2];if(qe<_e&&(_e=H*re[Te+1],qe>_e))continue;let ee=(qe-_e)/qe*re[Te+3],ae=ve<G,Se=ae?0:me<G?2*ee:ee,ye=me<G?0:ae?2*ee:ee;N[ue]+=we*Se,N[ue+1]+=$e*Se,N[ue+2]+=Oe*Se,N[xe]-=we*ye,N[xe+1]-=$e*ye,N[xe+2]-=Oe*ye}for(let ge=G;ge<X;ge++){let ne=ge*3,ve=ge%G,me=!be&&!(te&&Math.min(ve,G-ve)<G*.16);{let ue=Math.floor(ge/G)/(J-1),xe=(be?.85:.62)*ue*(O.X0[1]-O.X0[(X-1)*3+1])*S+.02,Te=N[ne]-$[ne],we=N[ne+1]-$[ne+1],$e=N[ne+2]-$[ne+2],Oe=Math.hypot(Te,we,$e);if(Oe>xe){let qe=xe/Oe;N[ne]=$[ne]+Te*qe,N[ne+1]=$[ne+1]+we*qe,N[ne+2]=$[ne+2]+$e*qe}}if(me){let ue=r.pelvis.now.x,xe=r.pelvis.now.z,Te=$[ne]-ue,we=$[ne+2]-xe,$e=Math.hypot(Te,we)||1,Oe=N[ne]-ue,qe=N[ne+2]-xe,H=Math.hypot(Oe,qe)||1e-6;Oe*Te+qe*we<.25*H*$e&&(Oe=Te,qe=we,H=-1);let _e=Math.hypot(Oe,qe)||1e-6,ee=Oe/_e,ae=qe/_e,Se=0;for(let ye=0;ye<V;ye++){let[Ze,St,Ot]=o[ye],_t=se[ye],en=Xd(ue-Ze.x,N[ne+1]-Ze.y,xe-Ze.z,ee,ae,St,Math.sqrt(Ot),(_t[2]+.016+et)*S,(_t[3]+.016+et)*S)-z[ge*V+ye]*S;en>Se&&(Se=en)}if(H<Se){let ye=ue+ee*Se,Ze=xe+ae*Se;Z[ne]+=(ye-N[ne])*.85,Z[ne+2]+=(Ze-N[ne+2])*.85,N[ne]=ye,N[ne+2]=Ze}}else for(let ue=0;ue<V;ue++){let[xe,Te,we]=o[ue],$e=N[ne]-xe.x,Oe=N[ne+1]-xe.y,qe=N[ne+2]-xe.z,H=ks(($e*Te.x+Oe*Te.y+qe*Te.z)/we),_e=$e-Te.x*H,ee=Oe-Te.y*H,ae=qe-Te.z*H,Se=pe[ge*V+ue]*S,ye=_e*_e+ee*ee+ae*ae;if(ye<Se*Se){let Ze=Math.sqrt(ye)||1e-6,St=(Se-Ze)/Ze;N[ne]+=_e*St,N[ne+1]+=ee*St,N[ne+2]+=ae*St,Z[ne]+=(N[ne]-Z[ne])*.3,Z[ne+1]+=(N[ne+1]-Z[ne+1])*.3,Z[ne+2]+=(N[ne+2]-Z[ne+2])*.3}}N[ne+1]<w&&(N[ne+1]=w,Z[ne]=Rr(Z[ne],N[ne],.4),Z[ne+2]=Rr(Z[ne+2],N[ne+2],.4))}}let{rel:lt,N:ke}=L,Ye=l.elements;for(let F=0;F<X;F++){let R=N[F*3],j=N[F*3+1],Q=N[F*3+2];for(let ie=0;ie<3;ie++)lt[F*3+ie]=Ye[ie]*R+Ye[ie+4]*j+Ye[ie+8]*Q+Ye[ie+12]}let{D:Ge,D2:ct}=L,Ue=O.X0;for(let F=0;F<X*3;F++)Ge[F]=lt[F]-Ue[F];for(let F=0;F<2;F++){let R=F?ct:Ge,j=F?Ge:ct;for(let Q=0;Q<J;Q++)for(let ie=0;ie<G;ie++){let re=O.closed?(ie+G-1)%G:Math.max(0,ie-1),Ie=O.closed?(ie+1)%G:Math.min(G-1,ie+1),ge=Math.max(0,Q-1),ne=Math.min(J-1,Q+1),ve=(Q*G+ie)*3,me=Q?.5:0;for(let ue=0;ue<3;ue++)j[ve+ue]=R[ve+ue]*(1-me)+(R[(Q*G+re)*3+ue]*1.4+R[(Q*G+Ie)*3+ue]*1.4+R[(ge*G+ie)*3+ue]*.6+R[(ne*G+ie)*3+ue]*.6)*.25*me}}for(let F=0;F<X*3;F++)lt[F]=Ue[F]+Ge[F];if(be){let F=a.find(j=>j.net.name==="skirt"),R=O.first*.82;for(let j=G;j<X;j++){let Q=j*3,ie=lt[Q+1],re=lt[Q],Ie=lt[Q+2],ge=Math.hypot(re,Ie),ne=Math.atan2(re,Ie),ve=!1,me=Math.atan2(Math.sin(ne-L.turn),Math.cos(ne-L.turn));if(Math.abs(me)<R&&(ne=(j%G<G/2?1:-1)*R+L.turn,ve=!0),F){let ue=F.net,xe=ue.X0[1],Te=ue.X0[(ue.rows-1)*ue.cols*3+1];if(ie<xe+.06&&ie>Te-.06){let we=Math.round((ne/Cr+1)%1*ue.cols),$e=Math.round(ks((xe-ie)/(xe-Te))*(ue.rows-1)),Oe=0;for(let qe=-1;qe<2;qe++)for(let H=-1;H<2;H++){let _e=(ks($e+qe,0,ue.rows-1)*ue.cols+(we+H+ue.cols)%ue.cols)*3;Oe=Math.max(Oe,Math.hypot(F.rel[_e],F.rel[_e+2]))}Oe=Oe*p+.034,ge<Oe&&(ge=Oe,ve=!0)}}ve&&(lt[Q]=re=Math.sin(ne)*ge,lt[Q+2]=Ie=Math.cos(ne)*ge,h.set(re,ie,Ie).applyMatrix4(c),N[Q]=h.x,N[Q+2]=h.z)}}jd(lt,ke,G,J,O.closed),O.put(0,lt),O.put(1,ke),O.tex.needsUpdate=!0,O.uniforms.uNetOn.value=p}}}}var kr=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Gt=(i,e,t)=>(t=kr((t-i)/(e-i)),t*t*(3-2*t)),Jd={aiko:["#2b1450","#7a3df0","#e6c8ff"],rin:["#3a0d1c","#d23a5e","#ffd0c4"],kael:["#0d2a4a","#2f86d8","#c8efff"],vex:["#3a1204","#e0761c","#ffe9a0"],taro:["#2a1608","#8a5426","#f0cf96"],nila:["#04302e","#12a08e","#c2ffe6"],bram:["#1e2608","#6d8a2c","#e6f2a4"],sora:["#08244e","#2f7fe6","#d2f4ff"],ashen:["#2c0a0a","#b8343a","#ffc2a8"],lumi:["#3c2404","#d99a1e","#fff2b0"],orin:["#181c40","#5a68d6","#d8dcff"],zia:["#04323c","#14b0c8","#c8fbff"],marisol:["#0c2c12","#2f9c52","#d4ffc6"],kazan:["#2c1204","#b4501c","#ffd6a0"],rhea:["#10300c","#56a03a","#eaffb8"],dorian:["#1c1420","#6a4a7c","#e6ccf2"],mei:["#3a0f2c","#c04a94","#ffd4ee"],suri:["#0a2a3c","#2f8fb4","#cff4ff"]},Ov={rin:[0,"#ffd27a"],kael:[1,"#d8e2f4"],vex:[2,"#ffb14a"],taro:[3,"#e8c890"],nila:[3,"#ffe1a0"],bram:[1,"#e0b868"],sora:[0,"#f0f6ff"],ashen:[2,"#ff6b5a"],lumi:[3,"#fff0b8"],orin:[2,"#cfd6ff"],zia:[0,"#8ff4ff"],marisol:[1,"#ffe6b0"],kazan:[1,"#ffb070"],rhea:[3,"#dff2a8"],dorian:[0,"#d8b4f0"],mei:[2,"#ffd0ea"],suri:[0,"#d4f6ff"]},Bv=[[/metal|Jewel/i,5],[/denim|jeans/i,.4],[/^Coat$/,.2],[/sequin/i,4],[/Satin|gown|party|kimono|saree|Veil/i,1],[/Boots|biker|Leather|Belt|Frame/i,3],[/boss|executive|dress|velvet|Scarf/i,2],[/lehenga/i,4]];var $d=[[.153,1.262,.02,.309,1.094,.024,.9],[.309,1.094,.024,.418,.973,.16,.92],[.092,.846,.015,.128,.498,.047,.95],[.128,.498,.047,.153,.064,.024,.95]],Qo=[1.385,.98,.96,.93,.87,.84,.82,.79,.78,.785,.81,.86,.93,1],zv=i=>{let e=kr((i-Qo[0])*100,0,11.99),t=Math.floor(e);return Qo[t+1]+(Qo[t+2]-Qo[t+1])*(e-t)},Hv={aiko:[1,1,.7,1,1,1,.15,1],marisol:[.8,.5,.9,.4,.9,.7,.12,.8],vex:[1,1,.4,.8,.3,1.2,.1,1.1],sora:[.6,.8,.5,1,.2,.3,.17,.4],rhea:[.3,.2,0,.5,.5,.5,.16,.3],rin:[0,0,-.4,.6,.4,-.3,.2,.1],lumi:[.1,.3,-.5,1,.1,-.5,.23,0],nila:[.7,.4,.2,0,1.1,.6,.14,.7],suri:[.2,.5,-.2,.8,.5,-.2,.21,.2],zia:[.5,.9,-.1,.7,0,.9,.18,.6],mei:[.1,.1,-.6,.3,.7,.2,.16,.5],kael:[.5,0,.4,.4,0,.2,.05,.2],dorian:[.8,.5,.6,.7,.2,.4,.06,.5],taro:[.2,-.3,.2,0,.2,-.1,.06,0],orin:[.9,.1,.8,.5,-.2,.1,.03,.3],ashen:[.6,.7,.3,.5,.1,.6,.07,.7],bram:[.1,-.7,.6,-.7,.2,-.2,.03,-.2],kazan:[.7,-.6,1,-.5,0,0,.02,0]},rs=(i,e,t,n)=>{let s=i/t,r=e/n;return Math.exp(-s*s-r*r)};function Vv(i,e){let[t,n,s,r,a,o,c,l]=Hv[e]||[0,0,0,0,0,0,i?.05:.13,0];return(h,u,d)=>{let p=h.x<0?-1:1,x=Math.abs(h.x),g=h.y,m=h.z;if(g>1.36){let f=x-.0349,_=g-1.4945,b=m-.114,v=Math.hypot(f,_,b*.7),T=c*(1-Gt(.02,.044,v));if(x+=f*T,g+=_*T,m+=b*T*.35,d){if(!i&&g>1.5&&x<.078&&m>.062){let w=Gt(.062,.09,m)*(1-Gt(1.578,1.598,g));g+=(1.583-(1.583-g)*.12-g)*w,m+=(.1+(m-.1)*.2-.004-m)*w*Gt(.09,.11,m)}}else{let w=Gt(.03,.08,m),E=rs(x-.056,g-1.471,.016,.011)*w,y=rs(x-.05,g-1.436,.016,.013)*w,M=rs(x,g-1.482,.007,.013)*Gt(.11,.13,m),A=rs(x,g-1.4235,.018,.0078)*w;x+=t*(.0032*E-.0036*y),m+=t*.0016*E+r*.0017*M+a*.0021*A,g+=(g-1.4235)*.2*a*A-s*.0038*rs(x,g-1.392,.017,.012)+o*.0024*rs(x-.054,g-1.497,.012,.015)*w+l*.0024*rs(x-.044,g-1.521,.014,.009)*w,x*=1-.17*r*rs(x,g-1.463,.019,.017)*Gt(.125,.145,m)}i?(x*=1-(1-zv(g))*Gt(.012,.046,x)*Gt(1.375,1.39,g),x*=1-(.125-.085*Gt(1.48,1.54,g))*Gt(.028,.066,x)*Gt(1.375,1.4,g)):x*=1-(.07+.035*n)*Gt(1.385,1.405,g)*(1-Gt(1.42,1.47,g))*Gt(.012,.05,x);let S=(i?.07:.045)*Gt(1.36,1.42,g);x*=1-S,g=1.4+(g-1.4)*(1-S),m=.03+(m-.03)*(1-S)}else for(let[f,_,b,v,T,S,w]of u?$d.slice(0,2):$d){let E=v-f,y=T-_,M=S-b,A=((x-f)*E+(g-_)*y+(m-b)*M)/(E*E+y*y+M*M);if(A<0||A>1)continue;let k=f+E*A,C=_+y*A,D=b+M*A,U=Math.hypot(x-k,g-C,m-D);if(U>.14)continue;let L=(1-w)*Gt(0,.3,A)*Gt(1,.85,A)*(1-Gt(.1,.14,U));x+=(k-x)*L,g+=(C-g)*L,m+=(D-m)*L;break}return h.set(x*p,g,m),h}}function Gv(i,e){let t=i.x<0?-1:1,n=Math.abs(i.x),s=i.z,r=Gt(.088,.112,s);if(i.y>.1||r<=0)return;let a=.1575+(s-.1)*.06,o=kr((s-.1)/.1),c=.05*Math.sqrt(Math.max(.002,1-Math.pow(o,2.6))),l=.062*(1-.42*o)*Math.sqrt(Math.max(.02,1-Math.pow(o,5))),h=Math.atan2(i.y-.018,n-a),u=Math.cos(h),d=Math.sin(h),p=d>0?l-.018:.03,x=Math.sign(u)*Math.pow(Math.abs(u),.75)*c,g=Math.sign(d)*Math.pow(Math.abs(d),.75)*p;i.x+=(t*(a+x)-i.x)*r,i.y+=(.018+g-i.y)*r,e&&(e.x+=(t*u-e.x)*r,e.y+=(d-e.y)*r,e.z+=(o*o*1.2-e.z)*r,e.normalize())}function Qd(i,e){let t=i.attributes[e];if(t.array instanceof Float32Array&&!t.isInterleavedBufferAttribute)return t;let n=new Float32Array(t.count*3);for(let r=0;r<t.count;r++)n[r*3]=t.getX(r),n[r*3+1]=t.getY(r),n[r*3+2]=t.getZ(r);let s=new ut(n,3);return i.setAttribute(e,s),s}var Wv={kael:"back",kazan:"back",taro:"short",bram:"short",dorian:"fringe",orin:"fringe",ashen:"fringe"};function qv(i,e,t){let n=i[0],s=Nt(t).invert(),r=[],a=new I,o=new I(0,1.5,.02),c=Wv[e]||"back",l=[],h=new I,u=new I,d=new I,p=new I,x=new I,g=new I;for(let S of i)S.geometry.computeBoundingBox(),S.geometry.boundingBox.getCenter(a).applyMatrix4(Nt(S)),l.push([a.clone(),0]),l.push([a.clone().add(g.set(Math.sin(l.length*7.7)*.012,.004,Math.cos(l.length*5.1)*.012)),0]);for(let S=0;S<26;S++){let w=(S/25-.5)*2;l.push([new I(.083*Math.sin(w*1.42),1.587-.062*w*w,.117-.062*w*w),1])}l.forEach(([S,w],E)=>{h.copy(S).sub(o).normalize();let y=Math.sin(E*12.9898)*.5+.5,M=Math.sin(E*78.233)*.5+.5,A=Math.sign(S.x+(c==="fringe"?.02:0))||1,k=(c==="short"?.046:c==="fringe"?.088:.082)*(.8+y*.45),C=(c==="short"?.0125:.0118)*(.85+M*.4),D=9,U=6;c==="back"?d.set(A*.18,w?.6:-.15,w?-.5:-1):c==="short"?d.set(A*.5+(y-.5),S.y>1.57?.1:-.7,S.z>.06?.4:-.6):d.set(A*(.45+y*.3),-1,S.z>.05?.35:-.35),u.copy(d).addScaledVector(h,-d.dot(h)).normalize(),p.crossVectors(h,u).normalize();let L=[],O=[],N=[],Z=(M-.5)*.03;for(let X=0;X<=D;X++){let se=X/D,pe=C*Math.pow(Math.max(0,1-Math.pow(se,2.6)),.75)*(.55+.45*Math.min(1,se*3.5))+4e-4,z=(se-(w?.06:.3))*k;x.copy(S).addScaledVector(u,z).addScaledVector(p,Z*se*se),g.copy(x).sub(o);let te=S.distanceTo(o)+(w?-.0025:-.006)+Math.sin(se*2.7)*(c==="back"&&w?.017:.009)-se*se*.006;x.copy(o).addScaledVector(g.normalize(),te+(w?.0085:0));for(let G=0;G<=U;G++){let J=G/U*6.2832;d.copy(x).addScaledVector(p,Math.cos(J)*pe*1.35).addScaledVector(h,Math.sin(J)*pe*.55).applyMatrix4(s),L.push(d.x,d.y,d.z),O.push(G/U*.3+y,.1+se*.78)}}for(let X=0;X<D;X++)for(let se=0;se<U;se++){let pe=X*(U+1)+se,z=pe+U+1;N.push(pe,pe+1,z,pe+1,z+1,z)}let $=new It;$.setAttribute("position",new ft(L,3)),$.setAttribute("uv",new ft(O,2)),$.setIndex(N),$.computeVertexNormals(),r.push($)});let m=zo(r),f=m.attributes.position.count,_=t.skeleton.bones.findIndex(S=>S.name==="head"),b=new Uint16Array(f*4),v=new Float32Array(f*4);for(let S=0;S<f;S++)b[S*4]=Math.max(0,_),v[S*4]=1;m.setAttribute("skinIndex",new ut(b,4)),m.setAttribute("skinWeight",new ut(v,4));let T=new En(m,n.material);T.name="HAIR_locks",T.bind(t.skeleton,t.bindMatrix),t.parent.add(T);for(let S of i)S.removeFromParent();return T}var Xv={marisol:"curtain",vex:"swept",sora:"curtain",rhea:"swept",rin:"soft",lumi:"soft",nila:"swept",suri:"soft",zia:"swept",mei:"soft"};function np(i){i.updateMatrixWorld(!0);let e=[],t=[];i.traverse(g=>{g.isMesh&&/tuft/.test(g.name)?t.push(g):g.isSkinnedMesh&&e.push(g)});let n=t.length>0,s=Vv(n,(/^OUTFIT_npc_([a-z]+)/.exec((e.find(g=>/^OUTFIT_npc_/.test(g.name))||{}).name||"")||[0,"aiko"])[1]),r=new I,a=new I,o=new I,c=new Set,l=e.find(g=>g.name==="Body"),h=e.find(g=>/^OUTFIT_/.test(g.name)),u=h?(/^OUTFIT_npc_([a-z]+)/.exec(h.name)||/^OUTFIT_([a-z]+)/.exec(h.name)||[])[1]:"";i.userData.person=n||/npc_/.test(h?h.name:"")?u:"aiko",i.userData.outfit=u,i.userData.male=n,t.length&&e.push(qv(t,u,l));for(let g of e){if(c.has(g.geometry)||/tuft/.test(g.name))continue;c.add(g.geometry);let m=Nt(g),f=m.clone().invert(),_=g.geometry,b=/Boots/.test(g.name),v=/^HAIR_(long|bob|pony|twin)|^Hair_Cap/.test(g.name)&&!/_1$/.test(g.name),T=/^OUTFIT_/.test(g.name)&&!/Legs|trousers|Pants|Leggings|shorts|Boots|biker|jumpsuit|Stock/i.test(g.name),S=Qd(_,"position"),w=b?Qd(_,"normal"):null,E=(_.morphAttributes.position||[]).filter(()=>/Body|Lashes/.test(g.name)),y=new I().setFromMatrixScale(m).x;for(let M=0;M<S.count;M++){if(r.fromBufferAttribute(S,M).applyMatrix4(m),a.copy(r),s(r,T,v),b){o.fromBufferAttribute(w,M),Gv(r,o),w.setXYZ(M,o.x,o.y,o.z);let k=Gt(.35,.385,r.y);if(k){let C=(r.x<0?-1:1)*.134,D=.041,U=1+.13*k;r.x=C+(r.x-C)*U,r.z=D+(r.z-D)*U}r.y<.002&&(r.y-=.008)}/Flower/.test(g.name)&&(r.x-=.009,r.z-=.012);let A=E.length&&a.y>1.46&&a.y<1.53?1+(n?.05:.13)*(1-Gt(.03,.05,Math.hypot(Math.abs(a.x)-.0349,a.y-1.4945))):1;if(r.applyMatrix4(f),S.setXYZ(M,r.x,r.y,r.z),A>1)for(let k of E){let C=k.getX(M),D=k.getY(M),U=k.getZ(M);(C||D||U)&&k.setXYZ(M,kr(C*A,-1,1),kr(D*A,-1,1),kr(U*A,-1,1))}}S.needsUpdate=!0}if(l&&i.userData.person!=="aiko"&&l.geometry.index){let g=l.geometry,m=g.attributes.position,f=Nt(l),_=new Uint8Array(m.count),b=g.index,v=[],T=k=>{let C=e.find(D=>k.test(D.name));return C?(C.geometry.computeBoundingBox(),C.geometry.boundingBox.clone().applyMatrix4(Nt(C))):null},S=T(/_Top$/),w=T(/_Legs$/),E=T(/_Boots$/),y=S?Math.min(.372,S.max.x-.05):0,M=w?w.min.y+.03:9,A=E?E.max.y-.04:-9;for(let k=0;k<m.count;k++){r.fromBufferAttribute(m,k).applyMatrix4(f);let C=Math.abs(r.x);_[k]=S&&r.y>S.min.y+.03&&r.y<1.235&&C<(C>.19?y:.19)||C<.3&&(r.y>M&&r.y<=(w?w.max.y-.03:0)||r.y<A)?1:0}for(let k=0;k<b.count;k+=3){let C=b.getX(k),D=b.getX(k+1),U=b.getX(k+2);_[C]&&_[D]&&_[U]||v.push(C,D,U)}g.setIndex(v)}let d=e.find(g=>/^HAIR_/.test(g.name)&&g.material.name==="Hair"),p=e.find(g=>g.name==="Hair_Cap"),x=(d||p||{}).material;if(l&&!n&&i.userData.person!=="aiko"&&x&&hu(l,x,Xv[i.userData.person]||"soft"),l&&i.userData.person==="aiko"){let g=i.userData.wear||u,m=hn[g]&&hn[g][1];i.userData.wear=g,i.userData.heel=Nd(g);let f=l.geometry;if(l.userData.whole={position:f.attributes.position.clone(),normal:f.attributes.normal,index:Array.from(f.index.array)},m&&m.bare)for(let _ of e)/^OUTFIT_/.test(_.name)&&_.removeFromParent();if(Fd(e.filter(_=>_.parent),l,g),m&&(Vd(l,g,e.filter(_=>/^OUTFIT_/.test(_.name))),qd(l,g)),g==="cocktail"&&jn(l,_=>Math.abs(_.x)<.15&&_.y<1.2&&_.y>.6),g==="armour"&&jn(l,_=>_.y<1.19&&_.y>.3&&Math.abs(_.x)<(_.y>.95?.17:.3)||Math.abs(_.x)>.33&&Math.abs(_.x)<.39&&_.y>.95),Ud(l,g),Od(l,m&&m.trim,m&&m.coat?1:0),x){for(let b of["swept","curtain","soft","none"])hu(l,x,b);zd(l,x);let _=e.find(b=>/^HAIR_long/.test(b.name));_&&Hd(_)}delete l.userData.whole,l.geometry.attributes.position.needsUpdate=!0}return i}var _u=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},bu={};function jv(i){if(bu[i])return bu[i];let[e,t,n]=Jd[i]||Jd.aiko,s=1024,[r,a]=_u(s),o=s*.5,c=s*.508,l=s*.318,h=s*.362,u=a.createLinearGradient(0,0,0,s);u.addColorStop(0,"#9d97a8"),u.addColorStop(.26,"#b9b3c2"),u.addColorStop(.44,"#f3eff4"),u.addColorStop(1,"#fffafb"),a.fillStyle=u,a.fillRect(0,0,s,s),a.save(),a.translate(o,c),a.scale(l,h),a.beginPath(),a.arc(0,0,1,0,7),a.clip(),u=a.createLinearGradient(0,-1,0,1),u.addColorStop(0,e),u.addColorStop(.42,t),u.addColorStop(.8,n),u.addColorStop(1,t),a.fillStyle=u,a.fillRect(-1,-1,2,2);for(let p=0;p<260;p++){let x=p/260*6.2832+Math.random()*.02,g=.36+Math.random()*.12,m=.62+Math.random()*.34;a.strokeStyle=p%3?n:e,a.globalAlpha=p%3?.1+Math.max(0,Math.sin(x))*.34:.26,a.lineWidth=.004+Math.random()*.011,a.beginPath(),a.moveTo(Math.cos(x)*g,Math.sin(x)*g),a.lineTo(Math.cos(x+.03)*m,Math.sin(x+.03)*m),a.stroke()}a.globalAlpha=1,u=a.createRadialGradient(0,0,.7,0,0,1),u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.72,e+"aa"),u.addColorStop(1,"#0a0510"),a.fillStyle=u,a.fillRect(-1,-1,2,2),u=a.createRadialGradient(0,.02,.3,0,.02,.52),u.addColorStop(0,"#07040c"),u.addColorStop(.35,e+"dd"),u.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=u,a.fillRect(-1,-1,2,2),a.fillStyle="#050308",a.beginPath(),a.arc(0,.02,.34,0,7),a.fill(),u=a.createLinearGradient(0,-1,0,.1),u.addColorStop(0,"rgba(6,2,14,.85)"),u.addColorStop(1,"rgba(6,2,14,0)"),a.fillStyle=u,a.fillRect(-1,-1,2,1.1),u=a.createRadialGradient(0,.72,0,0,.72,.6),u.addColorStop(0,n),u.addColorStop(1,"rgba(255,255,255,0)"),a.globalAlpha=.7,a.fillStyle=u,a.fillRect(-1,0,2,1),a.globalAlpha=1,a.restore(),a.fillStyle="#fff",a.save(),a.shadowColor="rgba(255,255,255,.9)",a.shadowBlur=16,a.beginPath(),a.ellipse(o-l*.36,c-h*.4,l*.21,h*.2,-.3,0,7),a.fill(),a.globalAlpha=.85,a.beginPath(),a.ellipse(o+l*.38,c+h*.42,l*.1,h*.09,0,0,7),a.fill(),a.globalAlpha=.6,a.beginPath(),a.arc(o+l*.16,c-h*.56,l*.05,0,7),a.fill(),a.restore();let d=new br(r);return d.flipY=!1,d.colorSpace=Vt,d.anisotropy=8,bu[i]=d}var vu;function Yv(){if(vu)return vu;let[i,e]=_u(1024),t=1024;e.fillStyle="#b4b4b4",e.fillRect(0,0,t,t);for(let s=0;s<46;s++){let r=Math.random()*t,a=18+Math.random()*60,o=e.createLinearGradient(r,0,r+a,0),c=Math.random()<.5?"0,0,0":"255,255,255";o.addColorStop(0,`rgba(${c},0)`),o.addColorStop(.5,`rgba(${c},.2)`),o.addColorStop(1,`rgba(${c},0)`),e.fillStyle=o,e.fillRect(r,0,a,t),r+a>t&&(e.save(),e.translate(-t,0),e.fillRect(r,0,a,t),e.restore())}for(let s=0;s<1900;s++){let r=Math.random()*t,a=Math.random();e.strokeStyle=a>.5?"#fff":"#000",e.globalAlpha=.05+Math.random()*.17,e.lineWidth=.6+Math.random()*1.5,e.beginPath(),e.moveTo(r,-10),e.bezierCurveTo(r+(Math.random()-.5)*9,t*.3,r+(Math.random()-.5)*9,t*.7,r,t+10),e.stroke()}e.globalAlpha=1;let n=new br(i);return n.flipY=!1,n.wrapS=n.wrapT=Hn,n.anisotropy=8,n.colorSpace=pi,vu=n}function ep(i,e,t,n){try{let[,s]=_u(8,8),r=i.image;s.drawImage(r,0,r.height*e,r.width,r.height*(t-e),0,0,8,8);let a=s.getImageData(0,0,8,8).data,o=0,c=0,l=0;for(let h=0;h<256;h+=4)o+=a[h],c+=a[h+1],l+=a[h+2];return new Ce().setRGB(o/16320,c/16320,l/16320,Vt)}catch{return new Ce(n)}}var Kv=`varying vec3 vBind;
  float lkH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float lkN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(lkH(i), lkH(i + vec2(1, 0)), f.x), mix(lkH(i + vec2(0, 1)), lkH(i + 1.), f.x), f.y); }
  float band(float v, float a, float b){ float w = max(fwidth(v), 1e-4); return smoothstep(a - w, a + w, v) * (1. - smoothstep(b - w, b + w, v)); }
  float spot(vec2 p, vec2 c, vec2 r){ p = (p - c) / r; return exp(-dot(p, p)); }
`,Zv=`vec3 kV = normalize(vViewPosition), kN = normalize(normal), kL = vec3(0., 1., 0.), kC = vec3(1.);
  #if NUM_DIR_LIGHTS > 0
    kL = directionalLights[0].direction; kC = min(directionalLights[0].color * .42, vec3(1.));
  #endif
  vec3 kHv = normalize(kL + kV); float kNL = dot(kN, kL), kNV = clamp(dot(kN, kV), 0., 1.), kLit = smoothstep(.12, .5, dot(reflectedLight.directDiffuse, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .03)), kRim = pow(1. - kNV, 3.);
`,yu=`vec3 unb(vec3 d){ return (d * mat3(uBind)) / dot(uBind[0].xyz, uBind[0].xyz); }
`;function Jv(i,e,t,n){let s=new dn().setFromBufferAttribute(i.geometry.attributes.position).applyMatrix4(t.value),r=/Teeth/.test(e),a=new ws({name:e,color:r?"#fdf6ea":"#a8505a",gradientMap:n.skin});return a.emissive=new Ce(r?"#fdf6ea":"#a8505a"),a.emissiveIntensity=r?.05:.01,a.onBeforeCompile=o=>{Object.assign(o.uniforms,{uBind:t,uBox:{value:new ot(s.min.z,s.max.z,s.min.y,s.max.y)}}),o.vertexShader=`uniform mat4 uBind; varying vec3 vM;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vM = (uBind * vec4(position, 1.)).xyz;`),o.fragmentShader=`uniform vec4 uBox; varying vec3 vM; float mD;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 mD = clamp((vM.z - uBox.x) / max(uBox.y - uBox.x, 1e-4), 0., 1.); float mY = clamp((vM.y - uBox.z) / max(uBox.w - uBox.z, 1e-4), 0., 1.); ${r?"float gap = abs(fract(vM.x / .0078 + .5) - .5) * 2.; diffuseColor.rgb *= 1. - .3 * smoothstep(.86, .98, gap); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .42, .46), smoothstep(.72, .96, mY) * .75);":"diffuseColor.rgb *= 1. - .28 * smoothstep(.0022, 0., abs(vM.x));"} diffuseColor.rgb *= mix(vec3(.12, .05, .06), vec3(${r?"1.":".62"}), smoothstep(${r?".0, .8":".25, 1."}, mD));`).replace("#include <opaque_fragment>",`#if NUM_DIR_LIGHTS > 0
 { vec3 h = normalize(normalize(vViewPosition) + directionalLights[0].direction); outgoingLight += vec3(.85) * pow(max(dot(normal, h), 0.), 70.) * mD * ${r?".55":".8"}; }
 #endif
 #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"mouth"+(r?1:0),a}var xa={ear:"transformed += unb(vec3(uSwing.x, 0., uSwing.y) * max(0., uLobe - vBind.y));",chest:"transformed += unb(vec3(uSwing.z, 0., max(0., uSwing.w)) * smoothstep(1.31, 1.27, vBind.y) * .03);",hair:"float hs = clamp((1.475 - vBind.y) / .5, 0., 1.); hs *= hs; float hp = vBind.x * 44. + vBind.z * 31.; transformed += unb((vec3(sin(mkTime * 1.7 + hp) + sin(mkTime * 2.9 + hp * .6) * .5, 0., cos(mkTime * 1.4 + hp * 1.3)) * .0065 + uFlow * (.5 + .25 * sin(hp * 2.)) * 1.1) * hs);",cloth:"float ct = clamp((.95 - vBind.y) / .8, 0., 1.); ct *= ct; float ca = atan(vBind.x, vBind.z); transformed += unb((uFlow * 1.5 + vec3(sin(ca), 0., cos(ca)) * (sin(mkTime * 2.1 + ca * 5. - ct * 5.) * .011 + length(uFlow) * .22 * (.5 + .5 * sin(ca * 4. + mkTime * 5.)))) * ct);",veil:"float ct = clamp((1.42 - vBind.y) / .95, 0., 1.); ct *= ct; transformed += unb((uFlow * 1.7 + vec3(sin(mkTime * 1.6 + vBind.y * 9.), 0., cos(mkTime * 1.9 + vBind.x * 14.)) * .012) * ct);"},$v=`
#ifdef USE_SKINNING
  vec4 mkW = skinWeight; if (aSkirt > .5) { float lz = (uBind * vec4(position, 1.)).z, ld = clamp(uStep, -1., 1.) * (smoothstep(-.07, .07, lz) * 2. - 1.), lt = step(0., ld), lk = abs(ld) * .94;
    if (aSkirt < 1.5) { float ls = mkW.y + mkW.z, lr = mix(mkW.y / max(ls, .0001), lt, lk); mkW.y = ls * lr; mkW.z = ls * (1. - lr); } else { float lh = mkW.x + mkW.y, lc = mkW.z + mkW.w, lr = mix(mkW.x + mkW.z, lt, lk), lb = lk * (1. - smoothstep(-.07, .07, lz)) * .7; lh += lc * lb; lc *= 1. - lb; mkW = vec4(lh * lr, lh * (1. - lr), lc * lr, lc * (1. - lr)); } }
#endif
`,Mu=i=>`uniform float uStep; attribute float aSkirt;
`+i.replace("#include <skinnormal_vertex>",$v+st.skinnormal_vertex.replace(/skinWeight/g,"mkW")).replace("#include <skinning_vertex>",st.skinning_vertex.replace(/skinWeight/g,"mkW")),Qv=`uniform vec4 uFlexA, uFlexB;
  float mkB(float t, float c, float w){ t = (t - c) / w; return exp(-t * t); }
  float mkH(float k, float t, float f, vec4 u){ float a = max(f, 0.), b = max(-f, 0.);
    if (k < .5) return u.x * (.0088 * mkB(t, .58 - .1 * u.x, .19) * a + .003 * mkB(t, .5, .24) * b + .0065 * mkB(t, 1., .11) * b - .003 * mkB(t, 1., .1) * a) + u.z * .0055 * mkB(t, .07, .15) - (1. - u.x) * u.z * .001 * a;
    if (k < 1.5) return u.x * (.0038 * mkB(t, .22, .17) + .0065 * mkB(t, 0., .12) * b);
    if (k < 2.5) return u.w * .006 * mkB(t, .44, .27) * a + u.y * (.0052 * mkB(t, .48, .26) * b + .007 * mkB(t, 1., .1) * a);
    return (u.w * .0078 + u.y * .003) * mkB(t, .24, .15) * b + u.y * .007 * mkB(t, 0., .085) * a; }
  vec3 mkMuscle(vec3 p, out vec3 along){ along = vec3(0.); float s = p.x < 0. ? -1. : 1.; vec3 q = vec3(abs(p.x), p.yz); vec4 u = s > 0. ? vec4(uFlexA.xz, uFlexB.xz) : vec4(uFlexA.yw, uFlexB.yw);
    if (q.y > 1.33 || q.y > .9 && q.x < .15 || q.y < .07 || u.x + u.y + u.z + u.w < .01) return vec3(0.);
    vec3 A, B; float k; if (q.x > .15 && q.y > .86 || q.x > .26) { A = vec3(.153, 1.262, .02); B = vec3(.309, 1.094, .024); k = 0.; if (dot(q - B, B - A) > 0.) { A = B; B = vec3(.418, .973, .16); k = 1.; } } else { A = vec3(.092, .846, .015); B = vec3(.128, .498, .047); k = 2.; if (q.y < .498) { A = B; B = vec3(.153, .064, .024); k = 3.; } }
    vec3 v = B - A; float t = dot(q - A, v) / dot(v, v); vec3 r = q - A - v * clamp(t, 0., 1.); float d = length(r) + 1e-4, w = 1. - smoothstep(.09, .135, d); if (w <= 0.) return vec3(0.); r /= d;
    float h = mkH(k, t, r.z, u) * w, g = (mkH(k, t + .04, r.z, u) - mkH(k, t - .04, r.z, u)) * w / (.08 * length(v)); along = normalize(v) * g; along.x *= s; r.x *= s; return r * h; }
`,ip=i=>Qv+i.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vec3 mkSl, mkMu = mkMuscle((uBind * vec4(position, 1.)).xyz, mkSl); objectNormal = normalize(objectNormal - unb(mkSl) * length(uBind[0].xyz));`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += unb(mkMu);`);function sp(i,e,t){let n=e.userData.look,s=e.userData.sway||"",r=n&&n.uFlexA&&t.isSkinnedMesh?"m":"",a=n?$o(t):"";if(!s&&!r&&!a)return i;let o=i.clone(),c=i.onBeforeCompile;return o.onBeforeCompile=l=>{c(l),Object.assign(l.uniforms,{uBind:n.uBind,mkTime:Pr},s?{uFlow:n.uFlow}:{},r?{uFlexA:n.uFlexA,uFlexB:n.uFlexB}:{}),s&&(l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 vBind = (uBind * vec4(position, 1.)).xyz;
`+xa[s])),r&&(l.vertexShader=ip(l.vertexShader)),l.vertexShader=`uniform mat4 uBind; uniform vec3 uFlow; uniform float mkTime;
`+yu+l.vertexShader,s==="cloth"&&n.uStep&&(l.uniforms.uStep=n.uStep,l.vertexShader=Mu(l.vertexShader)),a&&Jo(l,t,!0)},(a||/cloth|veil/.test(s)||/couture|coat|pyjama/.test(t.name))&&(o.polygonOffset=!0,o.polygonOffsetFactor=2,o.polygonOffsetUnits=8),o.customProgramCacheKey=()=>i.customProgramCacheKey()+s+r+a,o}function ec(i,e,t,n,s={},r="",a=null){let o=a?$o(a):"";return i.onBeforeCompile=c=>{jo(c,e==="skin"?"skin":/^hair/.test(e)?"hair":"cloth"),Object.assign(c.uniforms,s,{mkTime:Pr});let l=Object.entries(s).map(([h,u])=>`uniform ${u.value.isColor||u.value.isVector3?"vec3":u.value.isMatrix4?"mat4":u.value.isVector4?"vec4":"float"} ${h};`).join(`
`);c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBind = (uBind * vec4(position, 1.)).xyz;
${r}`),s.uFlexA&&(c.vertexShader=ip(c.vertexShader)),c.vertexShader=`varying vec3 vBind; uniform mat4 uBind; uniform float mkTime;${s.uFlow?" uniform vec3 uFlow;":""}${s.uSwing?" uniform vec4 uSwing; uniform float uLobe;":""}
`+yu+c.vertexShader,s.uStep&&(c.vertexShader=Mu(c.vertexShader)),o&&Jo(c,a),c.fragmentShader=(s.uFlexA?`#define LK_FLEX
`:"")+(/cloth.*(cloth|veil|cape)/.test(e)?`#define LK_HANGS
`:"")+l+`
uniform float mkTime;
`+Kv+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <opaque_fragment>",Zv+n+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"look-"+e+(s.uFlexA?"m":"")+o,Object.defineProperty(i.userData,"look",{value:s,enumerable:!1,configurable:!0,writable:!0}),i}var e_=`vec3 kP = vBind; float kFace = step(1.36, kP.y) * smoothstep(.02, .06, kP.z); vec3 kSmooth = textureLod(map, vec2(.3, .3), 6.).rgb, kRaw = texture2D(map, vMapUv).rgb; float kLip = smoothstep(.52, .36, kRaw.g / max(kRaw.r, .05)) * kFace * smoothstep(.034, .029, abs(kP.x)) * smoothstep(1.447, 1.443, kP.y) * smoothstep(1.398, 1.404, kP.y);
  diffuseColor.rgb *= mix(kSmooth * 1.03, kRaw, max(kLip, .16)) / max(kRaw, vec3(.02));
  vec2 kF = vec2(abs(kP.x), kP.y);
  diffuseColor.rgb *= mix(vec3(1.), vec3(1.06, .82, .8), kFace * (spot(kF, vec2(.043, 1.457), vec2(.019, .012)) * .62 * uMake + spot(kF, vec2(0., 1.452), vec2(.011, .008)) * .28));
  diffuseColor.rgb *= mix(vec3(1.), vec3(.6, .4, .44), kFace * uMake * spot(kF, vec2(.036, 1.5165), vec2(.021, .0072)) * .62);
  diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .24, .3), kFace * uGlam * clamp(spot(kF, vec2(.0465, 1.5025), vec2(.0135, .0068)) * .62 + spot(kF, vec2(.036, 1.4745), vec2(.017, .0032)) * .16, 0., 1.));
  diffuseColor.rgb *= mix(vec3(1.), vec3(.74, .55, .48), kFace * uGlam * clamp(spot(kF, vec2(.0575, 1.4485), vec2(.012, .0105)) * .5 + spot(kF, vec2(.0118, 1.471), vec2(.0036, .014)) * .24 + spot(kF, vec2(.034, 1.405), vec2(.02, .006)) * .22, 0., 1.));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.13, .05, .045), uGlam * kFace * smoothstep(.00125, .0007, length(kP.xy - vec2(-.0235, 1.4125))));
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(uLip, diffuseColor.rgb, .25) * (.86 + .22 * kRaw.g / max(kSmooth.g, .05)), kLip * uLipOn);`,t_=`outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.1, .84, .82), (1. - kLit) * .75);
  outgoingLight += diffuseColor.rgb * vec3(.55, .12, .06) * smoothstep(-.18, .1, kNL) * (1. - smoothstep(.1, .42, kNL)) * .32;
  float kS = max(dot(kN, kHv), 0.); outgoingLight += kC * (pow(kS, 26.) * .1 + pow(kS, 90.) * (.1 + kLip * .75) + kFace * spot(vec2(kP.x, kP.y), vec2(0., 1.4595), vec2(.0042, .006)) * .16 + uGlam * kFace * (spot(vec2(abs(kP.x), kP.y), vec2(.051, 1.4745), vec2(.012, .0052)) * .13 + spot(kP.xy, vec2(0., 1.4325), vec2(.005, .0025)) * .1)) * (.25 + .75 * kLit);
  outgoingLight += diffuseColor.rgb * vec3(1., .8, .76) * kRim * (.22 + .4 * clamp(kN.y * .6 + .4, 0., 1.));`,rp="float kSt = texture2D(map, vMapUv * vec2(1.6, 1.)).r; float kT = clamp(vMapUv.y, 0., 1.); diffuseColor.rgb = mix(uRoot, uTip, smoothstep(.15, 1., kT)) * (.55 + kSt * .66);",ap=`vec3 kDn = normalize((viewMatrix * vec4(0., -1., 0., 0.)).xyz + 1e-4), kTg = normalize(kDn - kN * dot(kDn, kN)); float kSh = (kSt - .7) * .42; vec3 kT1 = normalize(kTg + kN * (kSh - .08)), kT2 = normalize(kTg + kN * (kSh + .22));
  float kA = dot(kT1, kHv), kB = dot(kT2, kHv), kR1 = pow(max(1. - kA * kA, 0.), 60.), kR2 = pow(max(1. - kB * kB, 0.), 14.); float kFr = smoothstep(.05, .5, kNV) * (.3 + .7 * kLit);
  outgoingLight = mix(outgoingLight, outgoingLight * vec3(.86, .8, 1.02), (1. - kLit) * .6);
  outgoingLight += (mix(uTip, vec3(1.), .55) * kR1 * .5 + uTip * kR2 * .34) * kFr * (.45 + kSt * .8);
  outgoingLight += mix(uTip, vec3(1., .86, .95), .4) * smoothstep(.45, .95, pow(1. - kNV, 2.)) * .34 * clamp(kN.y * .5 + .6, 0., 1.);`,n_="vec3 kP = vBind; float kWear = lkN(kP.xy * 26. + kP.z * 19.); float kTrim = 0., kMetal = 0.; diffuseColor.rgb *= (.93 + kWear * .1) / (1. + .42 * dot(diffuseColor.rgb, vec3(.333)));",i_=`if (uPart < .5) { float ax = abs(kP.x), tor = 1. - smoothstep(.17, .19, ax); float hem = band(kP.y, .905, .921) * tor, cuff = band(ax, .388, .402) * step(kP.y, 1.12), col = band(length(vec2(kP.x * 1.05, kP.y - 1.36)), .092, .1);
    float lap = band(ax - (kP.y - 1.) * .24, .004, .0105) * step(1.02, kP.y) * step(kP.y, 1.32) * step(0., kP.z), mid = band(kP.x, -.0018, .0018) * step(0., kP.z), pan = step(ax, .055 + (kP.y - .9) * .1) * tor * step(0., kP.z);
    kTrim = max(max(hem, cuff), col);
    if (uCut < .5) { kTrim = max(kTrim, max(lap, mid * step(kP.y, 1.1))); kMetal = step(length(vec2(ax - .02, fract(kP.y * 14.) / 14. - .036)), .0056) * step(kP.y, 1.08) * step(.93, kP.y) * step(0., kP.z); diffuseColor.rgb *= mix(1., .62, step(ax, (kP.y - 1.) * .24) * step(1.02, kP.y) * step(0., kP.z)); }
    else if (uCut < 1.5) { diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * .55, pan * .85); kTrim = max(kTrim, band(ax - (.055 + (kP.y - .9) * .1), -.004, .004) * step(0., kP.z)); kMetal = max(kMetal, step(length(vec2(ax - .115, kP.y - 1.285)), .012) * step(0., kP.z)); }
    else if (uCut < 2.5) { float w = kP.x + (kP.y - 1.13) * .62; kTrim = max(kTrim, band(w, -.008, .008) * step(0., kP.z) * tor); diffuseColor.rgb *= mix(1., .7, step(w, 0.) * step(0., kP.z) * tor); kTrim = max(kTrim, band(ax, .3, .307)); }
    else { diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.7 + .05, step(.205, ax)); kTrim = max(kTrim, band(ax, .198, .207)); kTrim = max(kTrim, max(mid, band(ax, .062, .066) * step(0., kP.z) * step(kP.y, 1.2))); } }
  else if (uPart < 1.5) { float sd = band(atan(kP.z - .03, abs(kP.x) - .11), -.16, .16) * step(.1, abs(kP.x)); kTrim = sd * .75; diffuseColor.rgb *= 1. - .35 * band(kP.y, .5, .506) - .35 * band(kP.y, .56, .566); }
  else if (uPart < 2.5) { float st = max(band(kP.y, .1, .118), max(band(kP.y, .215, .232), band(kP.y, .3, .317))); diffuseColor.rgb *= 1. - st * .45; kMetal = st * step(abs(abs(kP.x) - .142), .012) * step(.03, kP.z); kTrim = band(kP.y, .392, .404); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.018, .014, .016), step(kP.y, .012)); }
  else { kMetal = step(abs(kP.x), .024) * step(abs(kP.y - .935), .02) * step(0., kP.z) * (1. - step(abs(kP.x), .014) * step(abs(kP.y - .935), .01)); }
  diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * (.75 + kWear * .3), kTrim); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .68, .28), kMetal);`,s_=`if (uPrint > .5) { float an = atan(kP.x, kP.z + .01); if (uPrint < 1.5 || uPrint > 3.5) { float dens = uPrint < 1.5 ? 1. : .55; vec2 g = vec2(an * 9., kP.y * 30.); g.x += step(1., mod(g.y, 2.)) * .5; vec2 f = fract(g) - .5; float rd = length(f), pt = cos(atan(f.y, f.x) * 6.) * .07; float fl = band(rd, .2 + pt, .27 + pt) + smoothstep(.09, .06, rd); float vine = band(fract(g.x * .5 + sin(kP.y * 60.) * .1), .48, .52) * .6; float hem = band(kP.y, .115, .15) + band(kP.y, .165, .172) + band(kP.y, .19, .194); float bd = step(kP.y, .3) * (1. - step(kP.y, .1)); fl = max(fl * dens * mix(.75, 1., bd), max(vine * bd, hem)); if (kP.y > 1.) fl *= smoothstep(1., 1.03, kP.y); kTrim = max(kTrim, clamp(fl, 0., 1.)); kMetal = max(kMetal, clamp(fl, 0., 1.) * .8); }
  else if (uPrint < 2.5) { vec3 pw[5]; pw[0] = vec3(.93, .08, .36); pw[1] = vec3(1., .62, .02); pw[2] = vec3(.08, .62, .3); pw[3] = vec3(.1, .34, .9); pw[4] = vec3(.55, .1, .75); for (int i = 0; i < 5; i++) { float fi = float(i); vec2 q = vec2(an * 1.5, kP.y * 4.2) + fi * vec2(3.7, 7.9); float n1 = lkN(q * 1.7) * .62 + lkN(q * 6.) * .26 + lkN(q * 24.) * .12; diffuseColor.rgb = mix(diffuseColor.rgb, pw[i] * (.8 + lkN(q * 40.) * .35), smoothstep(.58, .7, n1) * .86); float sp = lkH(floor(q * 26.)); diffuseColor.rgb = mix(diffuseColor.rgb, pw[i], step(.985, sp) * smoothstep(.45, .3, length(fract(q * 26.) - .5))); } }
  else { vec2 g = vec2(an * 13., kP.y * 40.); vec2 c0 = floor(g); float h0 = lkH(c0); vec2 f = fract(g) - .5 - (vec2(lkH(c0 + 3.), lkH(c0 + 9.)) - .5) * .5; float st = smoothstep(.16, .0, length(f)) * step(.62, h0) + smoothstep(.3, 0., abs(f.x) * 5. + abs(f.y)) * step(.9, h0) + smoothstep(.3, 0., abs(f.y) * 5. + abs(f.x)) * step(.9, h0); kTrim = max(kTrim, clamp(st, 0., 1.)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.8, 1.5, 2.4) + vec3(.02, .01, .06), smoothstep(1., .1, kP.y)); }
  diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, kTrim); }`,r_=`float kFd = lkN(vec2(kP.x * 17. + kP.y * 9., kP.y * 21. - kP.z * 14.)) - .5; float kS = max(dot(normalize(kN + vec3(dFdx(kFd), dFdy(kFd), 0.) * 2.2), kHv), 0.), kE = 1. - kNV; vec3 kD = diffuseColor.rgb, kW = mix(kD, vec3(1.), .5);
  outgoingLight *= 1. + kFd * .2; outgoingLight = mix(outgoingLight, outgoingLight * vec3(.86, .85, 1.06), (1. - kLit) * .6); float kO = .3 + .7 * kLit;
  if (uFinish < .5) outgoingLight += kD * pow(kE, 2.5) * .5 + kC * pow(kS, 12.) * .035 * kO;
  else if (uFinish < 1.5) outgoingLight += kW * (pow(kS, 16.) * .42 + pow(max(1. - abs(dot(kN, kHv) - .72) * 3.2, 0.), 3.) * .16) * kO + kD * pow(kE, 2.) * .55;
  else if (uFinish < 2.5) { outgoingLight *= .8; outgoingLight += mix(kD, vec3(1., .9, .95), .1) * pow(kE, 2.4) * .5; }
  else if (uFinish < 3.5) outgoingLight += kC * (pow(kS, 52.) * .5 + pow(kS, 9.) * .1) * kO + vec3(.75, .85, 1.) * pow(kE, 4.) * .3;
  else if (uFinish > 4.5) { vec3 rf = reflect(-kV, kN); vec3 wr = inverseTransformDirection(rf, viewMatrix); float sk = smoothstep(-.25, .5, wr.y) * .75 + smoothstep(.12, .0, abs(wr.y - .08)) * .35 + smoothstep(.55, .95, wr.y) * .5; outgoingLight = kD * (.16 + sk * 1.05) * kO + kC * (pow(kS, 70.) * 1.3 + pow(kS, 12.) * .14) * mix(kD, vec3(1.), .6) + kD * pow(kE, 3.) * .5; }
  else { vec2 sq = vec2(atan(kP.x, kP.z + .02) * 62., kP.y * 260.); sq.x += step(1., mod(sq.y, 2.)) * .5; float sr = lkH(floor(sq)); outgoingLight *= .82 + sr * .3; outgoingLight += kW * pow(max(0., sin(sr * 40. + kN.x * 22. + kN.y * 17. + kV.x * 14.)), 24.) * 1.1 * smoothstep(.5, .35, length(fract(sq) - .5)); outgoingLight += kD * pow(kE, 2.) * .4; }
  /* threads of satin throw one long streak of light across themselves */
  if (uFinish > .5 && uFinish < 1.5) { vec3 kUp = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz + 1e-4), kT = normalize(kUp - kN * dot(kUp, kN) + vec3(0., 0., 1e-4)); float kA = dot(normalize(kT + kN * kFd * .5), kHv); outgoingLight += kW * pow(max(1. - kA * kA, 0.), 70.) * .2 * kO * smoothstep(.02, .4, kNV); }
  #ifndef LK_HANGS
  { vec2 kQ = vec2(abs(kP.x), kP.y); /* less light under the arm and between the legs */ outgoingLight *= 1. - (exp(-dot(kQ - vec2(.172, 1.17), kQ - vec2(.172, 1.17)) / .003) * .34 + exp(-kQ.x * kQ.x / .0011) * smoothstep(.86, .74, kQ.y) * .4) * step(uFinish, 4.5); }
  #endif
  /* thin cloth lets the sun through; the inside of a skirt or cape is in its own shade */
  if (uThin > .01) outgoingLight += kD * kC * uThin * clamp(.35 - kNL, 0., 1.) * (.35 + .65 * pow(clamp(dot(-kV, kL) * .5 + .5, 0., 1.), 2.));
  #ifdef DOUBLE_SIDED
    if (!gl_FrontFacing) outgoingLight *= .66;
  #endif
  outgoingLight += kC * kMetal * (pow(kS, 20.) * 1.1 + .12) + uTrim * kTrim * pow(kS, 18.) * .5; outgoingLight += vec3(.72, .86, 1.) * pow(kE, 4.) * .22 * clamp(kN.y * .6 + .5, 0., 1.);`,a_="float cpT = clamp((1.36 - vBind.y) / .75, 0., 1.); float cpA = sin(vBind.x * 34. + 1.) * .5 + sin(vBind.x * 61. + mkTime * .7) * .22; vec3 cpD = normalize((vec4(0., 0., 1., 0.) * uBind).xyz); transformed += unb(uFlow * 1.3 * cpT * cpT); transformed += cpD * (-(sin(mkTime * 1.7 - cpT * 4. + vBind.x * 5.) * .035 + .03) * cpT * cpT - cpA * .012 * cpT) / length((uBind * vec4(1., 0., 0., 0.)).xyz);",tp=new WeakMap,op=/^OUTFIT_(gown|saree|lehenga|kurti|dress|kimono|party|boss)/;function cp(i,e,t){if((t.person||"aiko")!=="aiko"||!op.test(i.name))return e;let n=e.clone(),s={value:Nt(i)};return n.onBeforeCompile=r=>{Object.assign(r.uniforms,{uBind:s,uFlow:t.flow,mkTime:Pr}),r.vertexShader=`uniform mat4 uBind; uniform vec3 uFlow; uniform float mkTime;
`+yu+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 vBind = (uBind * vec4(position, 1.)).xyz;
`+xa.cloth),r.uniforms.uStep=t.step,r.vertexShader=Mu(r.vertexShader),Jo(r,i)},n.customProgramCacheKey=()=>"goldcloth"+$o(i),n}function lp(i,e,t,n){let s=e.name||"",r={value:Nt(i)},a=n.person||"aiko",o=(T,S)=>new ws(Object.assign({name:s,gradientMap:S,transparent:e.transparent,depthWrite:e.depthWrite,side:e.side,alphaTest:e.alphaTest},T));if(/^Skin/.test(s)){let T=o({color:e.color.clone(),map:e.map,normalMap:e.normalMap,normalScale:new Ne(.12,.12)},t.skin);return T.map&&(T.map.anisotropy=8),T.emissive=new Ce("#ffffff"),T.emissiveMap=T.map,T.emissiveIntensity=.13,ec(T,"skin",e_,t_,{uBind:r,uMake:{value:n.male?.12:a==="aiko"?1:.7},uGlam:{value:n.male?0:a==="aiko"?1:/marisol|vex|nila/.test(a)?.55:.15},uLip:{value:new Ce(n.male?"#b9786c":a==="aiko"?"#a82f44":"#cf6a68")},uLipOn:{value:n.male?.45:.9},uFold:n.fold,uDamp:n.damp,uFlexA:n.flexA,uFlexB:n.flexB})}if(/^Eyes/.test(s)){let T=o({map:jv(a)},t.skin);return T.emissive=new Ce("#ffffff"),T.emissiveMap=T.map,T.emissiveIntensity=.5,T.onBeforeCompile=S=>{jo(S,"eye"),S.uniforms.uPupil=n.pupil;let w=E=>`vec2 eUv = ${E}; { vec2 d = (eUv - vec2(.5, .508)) / vec2(.318, .362); float r = length(d); if (r < 1.) eUv = vec2(.5, .508) + d * mix(1. / uPupil, 1., smoothstep(.0, .95, r)) * vec2(.318, .362); }
`;S.fragmentShader=`uniform float uPupil;
`+S.fragmentShader.replace("#include <map_fragment>",w("vMapUv")+st.map_fragment.replace(/vMapUv/g,"eUv")).replace("#include <emissivemap_fragment>",st.emissivemap_fragment.replace(/vEmissiveMapUv/g,"eUv"))},T.customProgramCacheKey=()=>"look-eye2",T}if(/^Hair$|tuft/.test(s)){let T=e.map?(tp.get(e.map)||tp.set(e.map,[ep(e.map,.3,.55,"#4a2040"),ep(e.map,.84,1,"#d06a94")]).get(e.map)).map(w=>w.clone()):[e.color.clone().multiplyScalar(1.1),e.color.clone().lerp(new Ce("#ffffff"),.09)],S=o({color:"#ffffff",map:Yv(),side:cn},t.world);return S.emissive=T[0].clone(),S.emissiveIntensity=.1,S.userData.sway=n.male?"":"hair",ec(S,"hair"+S.userData.sway,rp,ap,{uBind:r,uFlow:n.flow,uRoot:{value:T[0]},uTip:{value:T[1]}},n.male?"":xa.hair)}if(/Teeth|Tongue/.test(s))return Jv(i,s,r,t);if(/Blush|Lashes|Petal/.test(s))return/Petal/.test(s)&&e.color.set("#f3a9bd"),null;if(s==="Neon"){let T=new pn({name:s,vertexColors:!0});return T.color.setScalar(1.7),T}let c=Ov[a],l=/_Top$/.test(s)?0:/_Legs$/.test(s)?1:/_Boots$/.test(s)?2:/_Belt$/.test(s)?3:-1,h=/_cape$/.test(s),u=(Bv.find(T=>T[0].test(s))||[0,s==="Shoes"?3:h?2:0])[1],d=hn[n.wear]&&a==="aiko"?hn[n.wear][1]:null,p=/^OUTFIT_/.test(i.name)&&!/shoes|_(coat|cocktail|armour|veil)|scarf/.test(i.name),x=a==="aiko"&&!/kur_white/.test(s)&&(op.test(i.name)||/coat_skirt|cocktail_skirt|pyjama_hem|couture_skirt/.test(i.name)),g=/veil|armour_cape/.test(i.name),m=d&&d.print&&p?d.print:0,f=d&&d.tone&&p?Object.entries(d.tone).find(([T])=>T?new RegExp(T,"i").test(i.name+s)&&!/trouser/.test(i.name):!/shirt|blouse|choli|Gold|dupatta|pallu|legg/i.test(s)):null,_=d&&d.finish!=null&&p?d.finish:u,b=o({color:f?new Ce(f[1]):e.color.clone(),map:e.map,normalMap:e.normalMap,vertexColors:e.vertexColors,normalScale:u===1||u===3?new Ne(.06,.06):new Ne(.22,.22)},t.world),v=a==="aiko"&&/^ACC_(drops|jhumka)/.test(i.name)?"ear":a==="aiko"&&/^ACC_necklace/.test(i.name)?"chest":"";b.userData.sway=x?"cloth":g?"veil":v;for(let T of[b.map,b.normalMap])T&&!T.userData.fine&&(T.userData.fine=!0,T.anisotropy=8,l>=0&&T.repeat.multiplyScalar(2.6));return b.emissive=new Ce(b.vertexColors?"#000000":b.map?"#ffffff":e.color),b.map&&(b.emissiveMap=b.map,b.emissive.copy(b.color)),b.emissiveIntensity=.1,(h||x||g)&&(b.side=cn),ec(b,"cloth"+(l>=0?"cut":"")+(h?"cape":"")+(m?"print":"")+b.userData.sway,n_+(l>=0?i_:m?s_:h?"kTrim = max(band(abs(kP.x) / (.13 + (1.36 - kP.y) * .2), .9, .97), 0.); diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, kTrim * .8) * (.8 + .3 * sin(kP.x * 34. + 1.) * smoothstep(1.3, .8, kP.y));":""),r_,{uBind:r,uFlow:n.flow,...x?{uStep:n.step}:{},...v?{uSwing:n.swing,uLobe:{value:i.userData.lobe||1.44}}:{},...h||g?{}:{uFlexA:n.flexA,uFlexB:n.flexB},uPrint:{value:m},uTrim:{value:new Ce(c?c[1]:d&&d.trim||"#ffe2a8")},uCut:{value:c?c[0]:0},uPart:{value:Math.max(0,l)},uFinish:{value:_},uThin:{value:g?/veil/.test(i.name)?.8:.28:x?_>.5&&_<1.5||_>3.5?.42:_>1.5?.08:.2:0}},h?a_:b.userData.sway?xa[b.userData.sway]:"",i)}function tc(i,e){let t=i.material.userData.look,n=i.material.userData.sway||"";i.material=Object.assign(i.material.clone(),{onBeforeCompile:i.material.onBeforeCompile,customProgramCacheKey:i.material.customProgramCacheKey});let s=new Ce(e);if(t&&t.uRoot){let r=Object.assign({},t,{uRoot:{value:s.clone().multiplyScalar(.62)},uTip:{value:s.clone().lerp(new Ce("#ffffff"),.16)}});ec(i.material,"hair"+n,rp,ap,r,n?xa.hair:""),i.material.emissive.copy(r.uRoot.value)}else i.material.color.copy(s),i.material.emissiveMap&&i.material.emissive.copy(s),Object.defineProperty(i.material.userData,"look",{value:t,enumerable:!1,configurable:!0,writable:!0})}function hp(i,e=1.75){let t=e/1.63;i.scale.multiplyScalar(t),i.position.y=(i.userData.heel?.0095:/surf|bikini|swim/.test(i.userData.wear||"")?0:.0155)*t}var o_=i=>{let e=hn[i]&&hn[i][1];if(!e)return null;let t=e.sewn&&e.sewn.wear.find(([n,s])=>n==="top"&&!s.name);return t?t[1].c:e.coat?e.coat.c||(e.coat==="trench"?"#c9a878":"#8d5a3a"):e.gown==="cocktail"?"#15121c":e.pyjama?e.pyjama[0]:null};function c_(i,e,t){let n=i.geometry,s=n.attributes.color;if(!s)return!1;let r=n.userData.thread||(n.userData.thread=s.array.slice()),a=new Ce(e),o=t?new Ce(t):null,c=a.r*a.r+a.g*a.g+a.b*a.b||1e-6;for(let l=0;l<r.length;l+=3){let h=r[l],u=r[l+1],d=r[l+2],p=(h*a.r+u*a.g+d*a.b)/c,x=Math.hypot(h-p*a.r,u-p*a.g,d-p*a.b),g=o&&p>.2&&p<1.6&&x<Math.hypot(h,u,d)*.05+.002;s.array[l]=g?o.r*p:h,s.array[l+1]=g?o.g*p:u,s.array[l+2]=g?o.b*p:d}return s.needsUpdate=!0,!0}function up(i,e={}){let t=o_(i.userData.wear);i.traverse(o=>{if(!o.isMesh||o.userData.outline)return;let c=o.material.name;o.userData.own||Object.defineProperty(o.userData,"own",{value:o.material,enumerable:!1});let l=/^Hair$/.test(c),h=/^OUTFIT_/.test(o.name)&&!/shoes|armour|buttons|belt|scarf|veil/i.test(o.name)&&!/Gold|shirt|blouse|choli|legg/i.test(c);if(l)o.material=o.userData.own,e.hairTone&&tc(o,e.hairTone);else if(h){o.material=o.userData.own,t&&c_(o,t,e.tone)||e.tone&&!/trousers|shorts|Legg|Pants/i.test(o.name)&&tc(o,e.tone);let u=o.material.userData.look;u&&u.uFinish&&(u.uFinish.first==null&&(u.uFinish.first=u.uFinish.value),u.uFinish.value=e.finish>=0&&e.finish!=null?e.finish:u.uFinish.first)}});let n=i.userData.wear||"casual",s=new Set(e.jewels||Ld(n)),r=e.hair||hn[n]&&hn[n][1].hair||(n==="bridal"||n==="gown"||n==="cocktail"?"bun":n==="boss"||n==="newyear"?"waves":"long"),a=e.fringe||(r==="bun"?"curtain":"swept");return i.traverse(o=>{if(o.userData.outline)return;let c=/^HAIR_(long|bob|ponytail|twintails|waves|bun)/.exec(o.name);c?o.visible=c[1]===r:o.userData.fringe?o.visible=o.userData.fringe===a:o.userData.acc?o.visible=s.has(o.userData.acc):/^Hair_Flower/.test(o.name)&&(o.visible=s.has("flower"))}),{hair:r,fringe:a,jewels:[...s]}}var fp="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }";var wu=`uniform sampler2D tZ; uniform mat4 uUnproj; uniform vec2 uPx;
  float zAt(vec2 p){ return textureLod(tZ, p, 0.).r; }
  vec3 rayAt(vec2 p){ vec4 r = uUnproj * vec4(p * 2. - 1., 1., 1.); r.xyz /= r.w; return r.xyz / -r.z; }
  vec3 posAt(vec2 p){ return rayAt(p) * zAt(p); }
  /* the flatter side of each pixel gives the cleaner surface direction */
  vec3 dirAt(vec2 p, vec3 P){ vec3 r = posAt(p + vec2(uPx.x, 0.)) - P, l = P - posAt(p - vec2(uPx.x, 0.)), u = posAt(p + vec2(0., uPx.y)) - P, d = P - posAt(p - vec2(0., uPx.y)); vec3 h = abs(r.z) < abs(l.z) ? r : l, k = abs(u.z) < abs(d.z) ? u : d; return normalize(cross(h, k)); }
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
  float bay(vec2 p){ vec2 q = floor(mod(p, 4.)); float a = mod(q.x + q.y * 2., 4.), b = mod(q.x * 2. + q.y * 3., 4.); return (a * 4. + b + .5) / 16.; }
`;var ry=wu+`uniform sampler2D tDiffuse; uniform mat4 uProj; uniform vec3 uSun; uniform float uTurn, uReach; varying vec2 v;
  void main(){ float z = zAt(v); if (z > 90.) { gl_FragColor = vec4(0., 0., 0., 1.); return; }
    vec3 P = rayAt(v) * z, N = dirAt(v, P), V = normalize(-P); P += N * .004 * z; float n1 = fract(bay(gl_FragCoord.xy) + uTurn), n2 = fract(bay(gl_FragCoord.yx + 2.) + uTurn * .618);
    float px = uReach / z * uProj[1][1] * .5; px = clamp(px, uPx.y * 6., .32); vec2 asp = vec2(uPx.x / uPx.y, 1.); float seen = 0.; vec3 glow = vec3(0.);
    for (int s = 0; s < SLICES; s++) { float phi = (float(s) + n1) * 3.14159265 / float(SLICES); vec2 w = vec2(cos(phi), sin(phi)); vec3 D = vec3(w, 0.), oD = D - dot(D, V) * V, ax = normalize(cross(D, V)), pN = N - ax * dot(N, ax); float ln = length(pN), cN = clamp(dot(pN, V) / max(ln, 1e-4), -1., 1.), n = sign(dot(oD, pN)) * acos(cN), hz[2];
      for (int k = 0; k < 2; k++) { float side = k == 0 ? -1. : 1., top = cos(n + side * 1.5708); for (int j = 0; j < STEPS; j++) { float t = (float(j) + n2 + .15) / float(STEPS); t *= t; vec2 q = v + side * w * t * px * asp; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) break; vec3 S = posAt(q) - P; float l = length(S), f = clamp(1. - l / uReach, 0., 1.); f = f * (2. - f); vec3 sd = S / max(l, 1e-4); float c = mix(-1., dot(sd, V), f); if (c > top) { glow += min(textureLod(tDiffuse, q, 0.).rgb, vec3(3.)) * (c - top) * max(dot(N, sd), 0.) * f; top = c; } } hz[k] = top; }
      float h0 = n + clamp(-acos(clamp(hz[0], -1., 1.)) - n, -1.5708, 1.5708), h1 = n + clamp(acos(clamp(hz[1], -1., 1.)) - n, -1.5708, 1.5708), sn = sin(n);
      seen += ln * (cN + 2. * h0 * sn - cos(2. * h0 - n) + cN + 2. * h1 * sn - cos(2. * h1 - n)) * .25; }
    seen = clamp(seen / float(SLICES), 0., 1.); glow /= float(SLICES);
    float dark = 1.;
    #if CONTACT > 0
      /* a short walk towards the sun: finds the thin shadows under chins, cuffs, shoes and grass that the big shadow picture misses */
      if (z < 26. && dot(N, uSun) > .02) { float len = .09 + z * .018, thick = .05 + z * .012; vec3 st = uSun * len / float(CONTACT), q = P + N * .006 + st * n2; for (int i = 0; i < CONTACT; i++) { q += st; vec4 c = uProj * vec4(q, 1.); vec2 u = c.xy / c.w * .5 + .5; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) break; float gap = -q.z - zAt(u); if (gap > .004 * z * .3 && gap < thick) { dark = float(i) / float(CONTACT) * .5; break; } } dark = mix(dark, 1., smoothstep(16., 26., z)); }
    #endif
    gl_FragColor = vec4(glow, seen * mix(1., .62 + .38 * dark, step(dark, .999)));
  }`,ay=wu+au+`uniform sampler2D tDiffuse; uniform mat4 uProj, uCam; uniform vec3 uLow, uHigh; uniform float uTurn, uWet, uGloss, uRain, uTime, uSea; varying vec2 v;
  void main(){ gl_FragColor = vec4(0.); float z = zAt(v); if (z > 120.) return; vec3 P = rayAt(v) * z, W = (uCam * vec4(P, 1.)).xyz, wn; float much = 0., rough = 0.; bool sea = uSea > .5 && W.y < -.3 && W.y > -.52;
    if (!sea) { if (uWet + uGloss < .02 || abs(W.y) > .16) return; vec3 N = normalize(mat3(uCam) * dirAt(v, P)); if (N.y < .82) return; float pd = mkPuddle(W.xz, uWet); much = max(pd, max(uGloss, uWet * .22)); rough = (1. - pd) * .05; vec2 rp = mkDrops(W.xz, uTime) * uRain * pd; wn = normalize(vec3(rp.x * .35, 1., rp.y * .35)); wn = normalize(wn + vec3(N.x, 0., N.z) * (1. - pd) * .4); }
    else { vec2 p = W.xz; vec2 g = vec2(cos(p.x * .9 + uTime * 1.3) + cos(p.y * 1.7 - uTime * 1.9) * .6, sin(p.y * 1.1 + uTime * 1.1) + sin(p.x * 2.1 + uTime * 2.2) * .5) * .035; wn = normalize(vec3(g.x, 1., g.y)); much = .85; }
    vec3 eye = normalize(W - uCam[3].xyz), R = reflect(eye, wn); float fres = .04 + .96 * pow(1. - max(dot(-eye, wn), 0.), 5.); vec3 d = normalize((vec4(R, 0.) * uCam).xyz); d = normalize(d + (vec3(ign(gl_FragCoord.xy), ign(gl_FragCoord.xy + 17.), ign(gl_FragCoord.xy + 41.)) - .5) * rough);
    float len = min(40., 6. + z * 1.6), hit = 0., last = 0., t = 0.; vec2 at = vec2(0.); float j = .3 + .7 * fract(bay(gl_FragCoord.xy) + uTurn);
    for (int i = 0; i < SSR; i++) { float k = (float(i) + j) / float(SSR); t = len * k * k + .02 * z; vec3 q = P + d * t; if (q.z > -.12) break; vec4 c = uProj * vec4(q, 1.); vec2 u = c.xy / c.w * .5 + .5; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) break; float gap = -q.z - zAt(u);
      if (gap > 0. && gap < (t - last) * 1.4 + .25) { float a = last, b = t; for (int n = 0; n < 5; n++) { float m = (a + b) * .5; vec3 h = P + d * m; vec4 e = uProj * vec4(h, 1.); vec2 w = e.xy / e.w * .5 + .5; if (-h.z - zAt(w) > 0.) { b = m; at = w; } else a = m; } if (at == vec2(0.)) at = u; hit = 1.; break; } last = t; }
    vec3 sky = mix(uLow, uHigh, smoothstep(0., .55, R.y)); vec3 col = sky; if (hit > .5) { vec2 e = smoothstep(vec2(0.), vec2(.09), at) * smoothstep(vec2(0.), vec2(.09), 1. - at); col = mix(sky, min(textureLod(tDiffuse, at, 0.).rgb, vec3(sea ? 6. : 2.4)), e.x * e.y); }
    float strong = clamp(fres * 1.5 + (sea ? .02 : .1), 0., .92) * much * (sea ? smoothstep(120., 60., z) : smoothstep(52., 14., z)); if (sea) strong *= hit > .5 ? 1. : 0.; gl_FragColor = vec4(col * strong, strong); }`,oy=wu+`#include <packing>
  uniform sampler2D tShadow; uniform mat4 uCam, uShadow; uniform vec3 uSunW, uSunC, uMist; uniform float uThick, uBeam, uTurn, uTime, uHasShadow; varying vec2 v;
  float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + 1.), f.x), f.y); }
  void main(){ float z = min(zAt(v), 58.); vec3 r = rayAt(v), o = uCam[3].xyz, d = mat3(uCam) * r; float len = length(d) * z; d = normalize(d); float mu = dot(d, uSunW), g = .72, ph = (1. - g * g) / pow(1. + g * g - 2. * g * mu, 1.5) * .0796 * 2.2 + .05, st = len / float(VOL), T = 1.; vec3 sum = vec3(0.); float j = fract(bay(gl_FragCoord.xy) + uTurn);
    for (int i = 0; i < VOL; i++) { vec3 p = o + d * (float(i) + j) * st; float dens = uThick * (exp(-max(p.y, 0.) * .32) * (.45 + 1.1 * n1(p.xz * .16 + vec2(uTime * .11, uTime * .05) + p.y * .2)) + .16); float lit = 1.;
      if (uHasShadow > .5) { vec4 s = uShadow * vec4(p, 1.); vec3 c = s.xyz / s.w; if (c.x > 0. && c.x < 1. && c.y > 0. && c.y < 1. && c.z < 1.) lit = step(c.z - .0015, unpackRGBAToDepth(textureLod(tShadow, c.xy, 0.))); }
      float a = 1. - exp(-dens * st); sum += T * a * (uMist + uSunC * lit * ph * uBeam); T *= 1. - a; }
    gl_FragColor = vec4(sum, T); }`;var cy=Array.from({length:8},(i,e)=>{let t=(n,s)=>{let r=1,a=0;for(;n>0;)r/=s,a+=r*(n%s),n=Math.floor(n/s);return a};return[t(e+1,2)-.5,t(e+1,3)-.5]});var ly=new I(-.35,.28,.9).normalize();var dp={uniforms:{tDiffuse:{value:null},tLut:{value:null},sat:{value:1.2},contrast:{value:1.06},tint:{value:new Ce("#ffffff")},px:{value:new Ne(1,1)},sharp:{value:.22},lut:{value:0},bend:{value:0},fringe:{value:0},grain:{value:0},drops:{value:0},clock:{value:0},dark:{value:.42}},vertexShader:fp,fragmentShader:`precision highp sampler3D; uniform sampler2D tDiffuse; uniform sampler3D tLut; uniform float sat, contrast, sharp, lut, bend, fringe, grain, drops, clock, dark; uniform vec3 tint; uniform vec2 px; varying vec2 v;
  float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main(){ vec2 q = v - .5; float r2 = dot(q, q); vec2 p = .5 + q * (1. + bend * (r2 - .32));
    if (drops > .01) { vec2 g = vec2(px.y / px.x, 1.) * 7., w = v * g; w.y += clock * .02; vec2 id = floor(w), f = fract(w) - .5; float n = h2(id), life = fract(n * 7. + clock * .11), on = step(1. - drops * .42, h2(id + 9.)) * smoothstep(0., .12, life) * smoothstep(1., .55, life) * smoothstep(.07, .2, r2); vec2 c = (vec2(h2(id + 3.), h2(id + 5.)) - .5) * .5; vec2 d = f - c; float s = .1 + .1 * n, k = smoothstep(s, s * .55, length(d)) * on; p -= d / g * k * .9; }
    vec3 c; if (fringe > 0.) { vec2 d = q * r2 * fringe; c = vec3(texture2D(tDiffuse, p + d).r, texture2D(tDiffuse, p).g, texture2D(tDiffuse, p - d).b); } else c = texture2D(tDiffuse, p).rgb;
    if (sharp > 0.) { vec3 nb = texture2D(tDiffuse, p + vec2(px.x, 0.)).rgb + texture2D(tDiffuse, p - vec2(px.x, 0.)).rgb + texture2D(tDiffuse, p + vec2(0., px.y)).rgb + texture2D(tDiffuse, p - vec2(0., px.y)).rgb; c = clamp(c + clamp(c * 4. - nb, -.25, .25) * sharp, 0., 1.); }
    float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, sat); c = (c - .5) * contrast + .5; c *= mix(vec3(1.), tint, smoothstep(.3, 1., l));
    if (lut > 0.) c = mix(c, texture(tLut, clamp(c, 0., 1.) * (23. / 24.) + .5 / 24.).rgb, lut);
    c *= 1. - r2 * dark; if (grain > 0.) { float n = h2(gl_FragCoord.xy + fract(clock) * 311.) + h2(gl_FragCoord.yx + fract(clock * 1.7) * 173.) - 1.; c += n * grain * (1. - .7 * l); }
    c += (h2(gl_FragCoord.xy) - .5) / 255.; gl_FragColor = vec4(c, 1.); }`},l_={uniforms:{tDiffuse:{value:null},src:{value:new Ne(1,1)}},vertexShader:fp,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 src; varying vec2 v; vec3 T(vec2 p){ return textureLod(tDiffuse, (p + .5) / src, 0.).rgb; } float L(vec3 c){ return c.b * .5 + c.r * .5 + c.g; }
  void set(inout vec2 dir, inout float len, float w, float a, float b, float c, float d, float e){ float dc = d - c, cb = c - b, lx = max(abs(dc), abs(cb)); float dx = d - b; dir.x += dx * w; lx = clamp(abs(dx) / max(lx, 1e-5), 0., 1.); len += lx * lx * w; float ec = e - c, ca = c - a, ly = max(abs(ec), abs(ca)), dy = e - a; dir.y += dy * w; ly = clamp(abs(dy) / max(ly, 1e-5), 0., 1.); len += ly * ly * w; }
  void tap(inout vec3 s, inout float w, vec2 o, vec2 dir, vec2 len, float lob, float clp, vec3 c){ vec2 r = vec2(dot(o, dir), dot(o, vec2(-dir.y, dir.x))) * len; float d2 = min(dot(r, r), clp), b = .4 * d2 - 1., a = lob * d2 - 1.; b *= b; a *= a; b = 1.5625 * b - .5625; float k = b * a; s += c * k; w += k; }
  void main(){ vec2 pp = v * src - .5, fp = floor(pp); pp -= fp; vec3 b = T(fp + vec2(0., -1.)), c = T(fp + vec2(1., -1.)), e = T(fp + vec2(-1., 0.)), f = T(fp), g = T(fp + vec2(1., 0.)), h = T(fp + vec2(2., 0.)), i = T(fp + vec2(-1., 1.)), j = T(fp + vec2(0., 1.)), k = T(fp + vec2(1., 1.)), l = T(fp + vec2(2., 1.)), n = T(fp + vec2(0., 2.)), o = T(fp + vec2(1., 2.));
    float bL = L(b), cL = L(c), eL = L(e), fL = L(f), gL = L(g), hL = L(h), iL = L(i), jL = L(j), kL = L(k), lL = L(l), nL = L(n), oL = L(o); vec2 dir = vec2(0.); float len = 0.;
    set(dir, len, (1. - pp.x) * (1. - pp.y), bL, eL, fL, gL, jL); set(dir, len, pp.x * (1. - pp.y), cL, fL, gL, hL, kL); set(dir, len, (1. - pp.x) * pp.y, fL, iL, jL, kL, nL); set(dir, len, pp.x * pp.y, gL, jL, kL, lL, oL);
    float dr = dot(dir, dir); if (dr < 1. / 32768.) dir = vec2(1., 0.); else dir *= inversesqrt(dr); len = len * .5; len *= len; float st = dot(dir, dir) / max(abs(dir.x), abs(dir.y)); vec2 l2 = vec2(1. + (st - 1.) * len, 1. - .5 * len); float lob = .5 + (.21 - .5) * len, clp = 1. / lob; vec3 s = vec3(0.); float w = 0.;
    tap(s, w, vec2(0., -1.) - pp, dir, l2, lob, clp, b); tap(s, w, vec2(1., -1.) - pp, dir, l2, lob, clp, c); tap(s, w, vec2(-1., 1.) - pp, dir, l2, lob, clp, i); tap(s, w, vec2(0., 1.) - pp, dir, l2, lob, clp, j); tap(s, w, -pp, dir, l2, lob, clp, f); tap(s, w, vec2(-1., 0.) - pp, dir, l2, lob, clp, e);
    tap(s, w, vec2(1., 1.) - pp, dir, l2, lob, clp, k); tap(s, w, vec2(2., 1.) - pp, dir, l2, lob, clp, l); tap(s, w, vec2(2., 0.) - pp, dir, l2, lob, clp, h); tap(s, w, vec2(1., 0.) - pp, dir, l2, lob, clp, g); tap(s, w, vec2(1., 2.) - pp, dir, l2, lob, clp, o); tap(s, w, vec2(0., 2.) - pp, dir, l2, lob, clp, n);
    gl_FragColor = vec4(clamp(s / w, min(min(f, g), min(j, k)), max(max(f, g), max(j, k))), 1.); }`};var h_={long:1500,waves:1500,bob:1e3,ponytail:1200,twintails:1300,bun:700};function pp(i,e=1){let t=(/^HAIR_(long|bob|ponytail|twintails|waves|bun)/.exec(i.name)||[])[1],n=i.geometry,s=n.attributes.uv,r=n.attributes.position,a=n.attributes.skinIndex,o=n.attributes.skinWeight;if(!t||!n.index||!s||!a||!o||i.children.some(X=>X.userData.strand))return null;let c=Math.round(h_[t]*e),l=n.index,h=l.count/3,u=Nt(i),d=u.clone().invert(),p=6,x=new Float32Array(c*(p+1)*6),g=new Float32Array(x.length),m=new Float32Array(c*(p+1)*4),f=new Uint16Array(c*(p+1)*8),_=new Float32Array(c*(p+1)*8),b=[],v=new I,T=new I,S=new I,w=new I,E=new I,y=new I,M=new I,A=new I,k=new I,C=new I(0,1.5,0),D=new I,U=new rt().getNormalMatrix(d),L=0,O=7,N=()=>(O=O*16807%2147483647)/2147483647;for(let X=0;L<c&&X<c*6;X++){let se=Math.floor(N()*h)*3,pe=l.getX(se),z=l.getX(se+1),te=l.getX(se+2);if(v.fromBufferAttribute(r,pe).applyMatrix4(u),T.fromBufferAttribute(r,z).applyMatrix4(u),S.fromBufferAttribute(r,te).applyMatrix4(u),w.copy(T).sub(v),E.copy(S).sub(v),M.crossVectors(w,E),M.lengthSq()<1e-14)continue;M.normalize();let G=s.getX(z)-s.getX(pe),J=s.getY(z)-s.getY(pe),be=s.getX(te)-s.getX(pe),Ee=s.getY(te)-s.getY(pe),K=G*Ee-be*J;if(Math.abs(K)<1e-9||(y.copy(E).multiplyScalar(G).addScaledVector(w,-be).multiplyScalar(1/K),y.lengthSq()<1e-8)||(y.normalize(),y.y>.35&&y.negate(),D.copy(v).sub(C).normalize(),Math.abs(y.dot(D))>.5))continue;let Le=N(),Pe=N()*(1-Le);if(A.copy(v).addScaledVector(w,Le).addScaledVector(E,Pe),D.copy(A).sub(C).setY(0),D.dot(M)<0&&M.negate(),A.z>.085&&Math.abs(A.x)<.07)continue;let et=.03+N()*N()*.1,V=8e-4+N()*N()*.006,lt=18e-5+N()*22e-5,ke=(N()-.5)*.02,Ye=N(),Ge=s.getY(pe);k.crossVectors(y,M).normalize();let ct=L*(p+1)*2,Ue=ct;for(let F=0;F<=p;F++){let R=F/p,j=lt*(1-R*.85);D.copy(A).addScaledVector(y,et*R).addScaledVector(M,.001+V*R*(1.6-.8*R)).addScaledVector(k,ke*R*R),D.y-=et*R*R*.12;for(let Q of[-1,1]){T.copy(D).addScaledVector(k,j*Q).addScaledVector(M,j*Q*.5).applyMatrix4(d),x.set([T.x,T.y,T.z],ct*3),S.copy(M).applyMatrix3(U).normalize(),g.set([S.x,S.y,S.z],ct*3),m.set([Ye,Math.min(.98,Math.max(.05,Ge+R*.12))],ct*2);for(let ie=0;ie<4;ie++)f[ct*4+ie]=a.getComponent(pe,ie),_[ct*4+ie]=o.getComponent(pe,ie);ct++}if(F<p){let Q=Ue+F*2;b.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}}L++}if(!L)return null;let Z=new It;Z.setAttribute("position",new ut(x,3)),Z.setAttribute("normal",new ut(g,3)),Z.setAttribute("uv",new ut(m,2)),Z.setAttribute("skinIndex",new ut(f,4)),Z.setAttribute("skinWeight",new ut(_,4)),Z.setIndex(b);let $=new En(Z,i.material);return $.name="strand_fly",$.bind(i.skeleton,i.bindMatrix),$.frustumCulled=!1,$.castShadow=!1,$.receiveShadow=!0,$.userData.strand=!0,i.add($),$}var ic=st,u_=ic.lights_fragment_begin,f_=ic.shadowmap_pars_fragment,nc=i=>`getShadow(directionalShadowMap[${i}], directionalLightShadows[${i}].shadowMapSize, directionalLightShadows[${i}].shadowIntensity, directionalLightShadows[${i}].shadowBias, directionalLightShadows[${i}].shadowRadius, vDirectionalShadowCoord[${i}])`,mp=i=>`max(abs(vDirectionalShadowCoord[${i}].x / vDirectionalShadowCoord[${i}].w - .5), abs(vDirectionalShadowCoord[${i}].y / vDirectionalShadowCoord[${i}].w - .5))`;ic.shadowmap_pars_fragment=f_+`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
  float mkCascade() {
    float a = smoothstep(.4, .485, ${mp(0)}), s = 1.; if (a < 1.) s = ${nc(0)}; if (a <= 0.) return s;
    #if NUM_DIR_LIGHT_SHADOWS > 2
      float b = smoothstep(.41, .49, ${mp(1)}), m = 1.; if (b < 1.) m = ${nc(1)}; if (b > 0.) m = mix(m, ${nc(2)}, b); return mix(s, m, a);
    #else
      return mix(s, ${nc(1)}, a);
    #endif
  }
#endif`;ic.lights_fragment_begin=u_.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]+;/,i=>`
    #if NUM_DIR_LIGHT_SHADOWS > 1
      #if UNROLLED_LOOP_INDEX == 0
        directLight.color *= receiveShadow ? mkCascade() : 1.;
      #endif
    #else
      ${i}
    #endif`);var d_=new I(18,30,12),gp=d_.clone().normalize(),p_=new I(0,1,0).cross(gp).normalize(),dy=gp.clone().cross(p_);var Pr={value:0},vp=i=>{let e=new ri(new Uint8Array(i.flatMap(t=>[t,t,t,255])),i.length,1);return e.needsUpdate=!0,e.minFilter=e.magFilter=Xt,e},xp=vp([110,120,185,215,245,255]),bp=vp([168,172,182,214,246,255,255,255]);function m_(i=.0019){let e=new pn({color:"#3a1c2c",side:sn});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    #ifdef USE_SKINNING
      vec3 oN = normalize(normalMatrix * objectNormal);
    #else
      vec3 oN = normalize(normalMatrix * normal);
    #endif
    gl_Position.xy += normalize((projectionMatrix * vec4(oN, 0.0)).xy + 1e-5) * ${i.toFixed(5)} * min(gl_Position.w, 9.0);`)},e.customProgramCacheKey=()=>"outline"+i,e}function _p(i){i.userData.person||np(i),i.userData.person==="aiko"&&Yd(i,Nt,i.userData.wear);let e=Object.assign({},i.userData,{flow:{value:new I},step:{value:0},flexA:{value:new ot},flexB:{value:new ot},pupil:{value:1},fold:{value:new I},damp:{value:0},swing:{value:new ot}}),t=new Map,n=m_(),s=[],r={skin:bp,world:xp};for(let a of["fold","damp","flexA","flexB","pupil","swing"])Object.defineProperty(i.userData,a,{value:e[a],enumerable:!1,configurable:!0});i.traverse(a=>{a.isMesh&&s.push(a)});for(let a of s){let o=a.material,c=o.name||"",l=/Blush|Lashes|Teeth|Tongue|^Eyes|Petal/.test(c)||/^Gold/.test(c)&&!/^OUTFIT_/.test(a.name)?o:a;if(!t.has(l)){let h;if(/^Gold/.test(c))h=cp(a,o,e),h.emissive=new Ce("#ffb338"),h.emissiveIntensity=.25;else if(!(h=lp(a,o,r,e))){let u=/Blush|Teeth|Tongue/.test(c);h=new ws({name:c,color:o.color.clone(),map:o.map,gradientMap:u?bp:xp,transparent:o.transparent,depthWrite:o.depthWrite,side:o.side,alphaTest:o.alphaTest,vertexColors:o.vertexColors}),h.emissive=new Ce(h.map?"#ffffff":o.color),h.emissiveMap=h.map,h.emissiveIntensity=u?.16:.1}t.set(l,h)}if(a.material=t.get(l),/Skin|Hair|Outfit|Trim|tuft|_Top|_Legs|_Boots|Shoes|Coat|Scarf|Gown|Veil|Armour|Cape|Bag/.test(c)&&!/^Gold/.test(c)||/^OUTFIT_/.test(a.name)&&!/^Gold|Jewel/.test(c)&&e.person==="aiko"){let h=sp(n,a.material,a),u=a.isSkinnedMesh?new En(a.geometry,h):new mt(a.geometry,h);a.isSkinnedMesh&&u.bind(a.skeleton,a.bindMatrix),a.morphTargetInfluences&&(u.morphTargetInfluences=a.morphTargetInfluences),u.frustumCulled=!1,u.userData.outline=!0,u.userData.skinLine=/Skin/.test(c),a.add(u)}}if(e.person==="aiko"){for(let a of s)if(a.isSkinnedMesh&&/^HAIR_/.test(a.name)&&a.material.name==="Hair"){let o=pp(a);o&&(o.visible=su.value>0&&Tr().strands)}}}var ky={uniforms:{tDiffuse:{value:null},sun:{value:new Ne(.5,1.2)},power:{value:0}},vertexShader:dp.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 sun; uniform float power; varying vec2 v;
  void main(){ vec3 c = texture2D(tDiffuse, v).rgb; vec2 p = v, step_ = (sun - v) / 36.; float w = 1.; vec3 acc = vec3(0.);
    for (int i = 0; i < 36; i++) { p += step_; vec3 s = texture2D(tDiffuse, p).rgb; acc += max(s - 1.05, 0.) * w; w *= .94; }
    gl_FragColor = vec4(c + min(acc / 12., vec3(.6)) * power, 1.); }`};var Qe={ru:[.1,.32,-.94],rl:[.35,.1,-.9],lu:[.05,.32,-.94],ll:[.3,.1,-.9]},g_={slash1:[.44,[[0,{...Qe}],[.25,{ru:[-.35,.8,.5],rl:[-.6,.3,.75],lu:[.5,.3,-.6],ll:[.8,-.2,.1],twist:-.65,lean:-.06}],[.5,{ru:[.95,.15,.05],rl:[1,-.35,-.05],lu:[-.3,.6,-.6],ll:[-.2,.4,-.8],twist:.5,lean:.22}],[.7,{ru:[.55,-.6,-.35],rl:[.3,-.95,-.2],lu:[-.4,.6,-.6],ll:[-.3,.3,-.8],twist:.75,lean:.24}],[1,{...Qe}]]],slash2:[.42,[[0,{ru:[.4,-.6,-.2],rl:[.1,-1,0],twist:.6,lean:.15}],[.45,{ru:[.9,.35,.15],rl:[.8,.7,.1],lu:[.2,.5,-.7],ll:[.6,0,-.3],twist:-.35,lean:.18}],[.7,{ru:[.1,1,.15],rl:[-.3,1,.2],lu:[.4,.3,-.7],ll:[.8,-.2,-.1],twist:-.7,lean:.1}],[1,{...Qe}]]],slash3:[.62,[[0,{...Qe}],[.35,{ru:[.1,.25,1],rl:[-.5,0,.9],lu:[.15,.2,1],ll:[-.45,0,.9],lean:-.22,sink:-.03}],[.55,{ru:[1,.1,.1],rl:[1,-.1,-.35],lu:[.95,.05,.05],ll:[1,-.1,-.4],lean:.42,sink:.1,tr:[.5,.1,-.85],cr:[-.1,0,-1],tl:[-.35,.1,-.9],cl:[-.45,0,-.85]}],[.8,{ru:[.7,.05,-.7],rl:[.8,-.1,-.6],lu:[.7,.05,-.7],ll:[.8,-.1,-.6],lean:.46,sink:.12,tr:[.5,.1,-.85],cr:[-.1,0,-1],tl:[-.35,.1,-.9],cl:[-.45,0,-.85]}],[1,{...Qe}]]],thrust:[.4,[[0,{...Qe}],[.3,{ru:[-.55,.4,-.5],rl:[.75,.1,.1],lu:[.9,.1,-.1],ll:[1,-.1,.1],twist:-.55,lean:.02}],[.5,{ru:[1,.05,-.05],rl:[1,0,0],lu:[-.4,.5,-.7],ll:[-.3,.2,-.9],twist:.65,lean:.26,sink:.08,tr:[.6,.05,-.8],cr:[0,0,-1],tl:[-.45,.1,-.85],cl:[-.5,0,-.8]}],[.75,{ru:[1,.05,-.05],rl:[1,0,0],twist:.55,lean:.22,sink:.06}],[1,{...Qe}]]],shoot:[.5,[[0,{...Qe}],[.35,{lu:[1,.05,.1],ll:[1,0,.1],ru:[.2,.9,.15],rl:[.85,-.6,.1],twist:-.45}],[.6,{lu:[1,.05,.1],ll:[1,0,.1],ru:[-.3,1,.1],rl:[-.2,.8,.5],twist:-.6,lean:-.05}],[1,{...Qe}]]],cast:[.8,[[0,{...Qe}],[.3,{ru:[.35,.5,.75],rl:[.3,-.1,1],lu:[.35,.5,.75],ll:[.3,-.1,1],lean:-.16,head:-.2}],[.6,{ru:[.95,.25,.25],rl:[1,.1,.2],lu:[.95,.25,.25],ll:[1,.1,.2],lean:.16}],[1,{...Qe}]]],guard:[1,[[0,{ru:[.75,.15,-.45],rl:[.45,-.7,.75],lu:[.7,.2,-.5],ll:[.55,-.5,.7],lean:.12,sink:.08,tr:[.35,.2,-.9],cr:[-.25,0,-.95],tl:[.2,.3,-.9],cl:[-.3,0,-.95]}],[1,{ru:[.75,.15,-.45],rl:[.45,-.7,.75],lu:[.7,.2,-.5],ll:[.55,-.5,.7],lean:.12,sink:.08,tr:[.35,.2,-.9],cr:[-.25,0,-.95],tl:[.2,.3,-.9],cl:[-.3,0,-.95]}]]],ready:[1,[[0,{ru:[.35,.4,-.75],rl:[.85,-.05,.1],lu:[.4,.35,-.75],ll:[.8,-.35,.15],twist:-.15,lean:.08,sink:.05,tr:[.3,.15,-.93],cr:[-.2,0,-.97],tl:[-.2,.2,-.95],cl:[-.35,0,-.92]}],[1,{ru:[.35,.4,-.72],rl:[.85,-.05,.16],lu:[.4,.35,-.72],ll:[.8,-.35,.2],twist:-.15,lean:.08,sink:.06,tr:[.3,.15,-.93],cr:[-.2,0,-.97],tl:[-.2,.2,-.95],cl:[-.35,0,-.92]}]]],dodge:[.36,[[0,{...Qe}],[.4,{ru:[-.6,.5,-.4],rl:[-.7,.1,-.5],lu:[-.6,.5,-.4],ll:[-.7,.1,-.5],lean:.5,sink:.2,tr:[.75,.1,-.5],cr:[-.6,0,-.8],tl:[.4,.1,-.8],cl:[-.8,0,-.5]}],[1,{...Qe}]]],hit:[.34,[[0,{...Qe}],[.3,{ru:[.5,.7,-.2],rl:[.4,.5,.4],lu:[.5,.7,-.2],ll:[.4,.5,.4],lean:-.36,twist:.3,head:.3,sink:.05}],[1,{...Qe}]]],stagger:[.9,[[0,{...Qe}],[.2,{ru:[-.2,.9,-.1],rl:[.2,.6,-.6],lu:[-.2,.9,-.1],ll:[.2,.6,-.6],lean:-.4,twist:-.35,head:.35}],[.6,{ru:[.4,.3,-.8],rl:[.3,-.1,-.9],lu:[.4,.3,-.8],ll:[.3,-.1,-.9],lean:.45,sink:.14,head:.3,tr:[.4,.2,-.85],cr:[-.4,0,-.9],tl:[.3,.2,-.9],cl:[-.4,0,-.9]}],[1,{...Qe}]]],kneel:[1,[[0,{ru:[.7,.1,-.7],rl:[.35,-.2,-.9],lu:[.3,.35,-.85],ll:[.5,-.4,-.7],lean:.34,head:.32,sink:.46,tr:[.98,.08,-.12],cr:[.05,0,-1],tl:[-.05,.1,-1],cl:[-1,0,-.12]}],[1,{ru:[.7,.1,-.7],rl:[.35,-.2,-.9],lu:[.3,.35,-.85],ll:[.5,-.4,-.7],lean:.37,head:.34,sink:.46,tr:[.98,.08,-.12],cr:[.05,0,-1],tl:[-.05,.1,-1],cl:[-1,0,-.12]}]]],cheer:[1.1,[[0,{...Qe}],[.25,{ru:[.1,.35,1],rl:[0,.05,1],lu:[.2,.5,-.6],ll:[.5,-.5,-.1],lean:-.1,head:-.18}],[.5,{ru:[.25,.4,.9],rl:[.3,.2,1],lu:[.2,.5,-.6],ll:[.5,-.5,-.1],lean:-.04}],[.75,{ru:[.1,.35,1],rl:[0,.05,1],lu:[.2,.5,-.6],ll:[.5,-.5,-.1],lean:-.1,head:-.18}],[1,{...Qe}]]],bow:[1.4,[[0,{...Qe}],[.4,{ru:[.5,.1,-.8],rl:[.5,-.8,-.1],lu:[-.3,.4,-.85],ll:[-.5,.2,-.8],lean:.62,head:.3}],[.7,{ru:[.5,.1,-.8],rl:[.5,-.8,-.1],lu:[-.3,.4,-.85],ll:[-.5,.2,-.8],lean:.62,head:.3}],[1,{...Qe}]]],tiptoe:[1,[[0,{tr:[0,.1,-1],cr:[-.08,0,-1]}],[1,{tr:[.06,.1,-1],cr:[-1,.05,-.3]}]]],plunge:[.5,[[0,{ru:[.1,.25,1],rl:[-.4,0,.95],lu:[.15,.2,1],ll:[-.4,0,.95],lean:-.1,tr:[.7,.1,-.6],cr:[-.5,0,-.85],tl:[.5,.1,-.8],cl:[-.8,0,-.5]}],[1,{ru:[.7,.05,-.7],rl:[.75,-.1,-.65],lu:[.7,.05,-.7],ll:[.75,-.1,-.65],lean:.4,sink:.22,tr:[.7,.15,-.6],cr:[-.4,0,-.9],tl:[.1,.2,-.95],cl:[-.7,0,-.7]}]]],pickup:[1,[[0,{...Qe}],[.35,{ru:[.75,.1,-.65],rl:[.6,-.05,-.8],lu:[.35,.3,-.88],ll:[.7,-.4,-.45],lean:.62,head:.1,sink:.34,tr:[.85,.15,-.5],cr:[-.5,0,-.86],tl:[.1,.15,-.98],cl:[-.92,0,-.4]}],[.62,{ru:[.75,.1,-.65],rl:[.65,-.1,-.75],lu:[.35,.3,-.88],ll:[.7,-.4,-.45],lean:.58,head:.1,sink:.32,tr:[.85,.15,-.5],cr:[-.5,0,-.86],tl:[.1,.15,-.98],cl:[-.92,0,-.4]}],[.85,{ru:[.55,.15,-.8],rl:[.75,-.35,.45],lean:.08,head:.18}],[1,{...Qe}]]],open:[1.3,[[0,{...Qe}],[.25,{ru:[.8,.1,-.6],rl:[.85,0,-.5],lu:[.8,.1,-.6],ll:[.85,0,-.5],lean:.4,sink:.2,tr:[.6,.15,-.78],cr:[-.45,0,-.9],tl:[.3,.15,-.94],cl:[-.7,0,-.7]}],[.55,{ru:[.85,.3,.25],rl:[.6,.2,.75],lu:[.85,.3,.25],ll:[.6,.2,.75],lean:-.04,sink:.03}],[.8,{ru:[.55,.45,-.5],rl:[.75,.25,.5],lu:[.55,.45,-.5],ll:[.75,.25,.5],lean:-.08,head:-.1}],[1,{...Qe}]]],greet:[1.5,[[0,{...Qe}],[.2,{ru:[.2,.8,.35],rl:[.15,.05,1],head:-.06,lean:-.02}],[.35,{ru:[.2,.8,.38],rl:[.15,.45,.9]}],[.5,{ru:[.2,.8,.38],rl:[.15,-.35,.95]}],[.65,{ru:[.2,.8,.38],rl:[.15,.45,.9]}],[.8,{ru:[.2,.75,.3],rl:[.15,-.2,.95]}],[1,{...Qe}]]],give:[1.1,[[0,{...Qe}],[.35,{ru:[.75,.1,-.6],rl:[.95,-.12,.1],lu:[.7,.1,-.65],ll:[.95,-.12,.08],lean:.12,head:.08}],[.7,{ru:[.75,.1,-.6],rl:[.95,-.12,.1],lu:[.7,.1,-.65],ll:[.95,-.12,.08],lean:.12,head:.08}],[1,{...Qe}]]],landing:[.38,[[0,{ru:[.3,.6,-.7],rl:[.45,.2,-.8],lu:[.3,.6,-.7],ll:[.45,.2,-.8],lean:.2,sink:.1}],[.3,{ru:[.45,.55,-.7],rl:[.4,.2,-.85],lu:[.45,.55,-.7],ll:[.4,.2,-.85],lean:.34,sink:.24,tr:[.72,.2,-.7],cr:[-.62,0,-.78],tl:[.62,.2,-.78],cl:[-.68,0,-.73]}],[1,{...Qe}]]],heavy1:[.78,[[0,{...Qe}],[.4,{ru:[-.1,.35,1],rl:[-.75,-.15,.6],lu:[.1,.1,1],ll:[-.7,.3,.65],twist:-.35,lean:-.24,sink:-.02,tr:[-.25,.15,-.95],cr:[-.3,0,-.95],tl:[.35,.1,-.92],cl:[-.1,0,-1]}],[.58,{ru:[.95,-.05,-.3],rl:[1,-.15,-.6],lu:[.95,-.15,-.3],ll:[1,-.1,-.6],twist:.2,lean:.55,sink:.16,tr:[.62,.12,-.76],cr:[-.2,0,-.98],tl:[-.4,.15,-.9],cl:[-.6,0,-.8]}],[.82,{ru:[.7,-.05,-.7],rl:[.85,-.15,-.6],lu:[.7,-.15,-.7],ll:[.85,-.1,-.6],twist:.15,lean:.5,sink:.16,tr:[.62,.12,-.76],cr:[-.2,0,-.98],tl:[-.4,.15,-.9],cl:[-.6,0,-.8]}],[1,{...Qe}]]],heavy2:[.74,[[0,{...Qe}],[.32,{ru:[-.5,.85,-.1],rl:[-.7,.7,.1],lu:[.5,-.4,-.4],ll:[.1,-1,-.1],twist:-1,lean:.12,sink:.08}],[.58,{ru:[.7,-.4,-.2],rl:[.5,-.85,-.1],lu:[.2,.8,-.3],ll:[.6,.7,0],twist:.95,lean:.2,sink:.12,tr:[.4,.3,-.86],cr:[-.2,0,-.98],tl:[-.35,.3,-.9],cl:[-.5,0,-.85]}],[.8,{ru:[.5,-.6,-.3],rl:[.2,-.95,-.2],lu:[0,.85,-.5],ll:[.4,.8,-.2],twist:1.1,lean:.16,sink:.1}],[1,{...Qe}]]],heavy3:[.95,[[0,{...Qe}],[.34,{ru:[0,.3,1],rl:[-.5,0,.9],lu:[.05,.2,1],ll:[-.45,.1,.9],lean:-.18,sink:-.1,tr:[.6,.1,-.7],cr:[-.6,0,-.7],tl:[.3,.1,-.9],cl:[-.9,0,-.4]}],[.55,{ru:[.9,0,-.5],rl:[.8,-.1,-.85],lu:[.9,-.05,-.5],ll:[.8,-.1,-.85],lean:.72,sink:.34,head:-.2,tr:[.9,.2,-.35],cr:[-.35,0,-.94],tl:[.1,.2,-.98],cl:[-.9,0,-.4]}],[.8,{ru:[.85,0,-.55],rl:[.75,-.1,-.85],lu:[.85,-.05,-.55],ll:[.75,-.1,-.85],lean:.66,sink:.32,head:-.15,tr:[.9,.2,-.35],cr:[-.35,0,-.94],tl:[.1,.2,-.98],cl:[-.9,0,-.4]}],[1,{...Qe}]]],stab2:[.38,[[0,{...Qe}],[.28,{ru:[-.6,.3,-.3],rl:[.7,.05,.3],lu:[.85,0,.2],ll:[1,-.15,.2],twist:-.7,lean:-.04,sink:.06}],[.5,{ru:[.95,.1,.25],rl:[1,0,.3],lu:[-.2,.5,-.7],ll:[.1,.3,-.9],twist:.7,lean:.1,sink:.03,tr:[.45,.05,-.88],cr:[0,0,-1],tl:[-.4,.1,-.9],cl:[-.4,0,-.9]}],[1,{...Qe}]]],sweep:[.62,[[0,{...Qe}],[.3,{ru:[-.3,.9,-.35],rl:[-.6,.75,-.2],lu:[.6,-.3,-.6],ll:[.3,-.9,-.3],twist:-1.05,lean:.2,sink:.16}],[.62,{ru:[.8,-.3,-.45],rl:[.55,-.8,-.35],lu:[-.4,.7,-.5],ll:[-.5,.5,-.6],twist:1.1,lean:.26,sink:.2,tr:[.55,.35,-.75],cr:[-.35,0,-.93],tl:[-.2,.5,-.85],cl:[-.3,.1,-.95]}],[1,{...Qe}]]],shoot2:[.55,[[0,{...Qe}],[.35,{lu:[1,.05,.3],ll:[1,0,.3],ru:[.2,.9,.3],rl:[.85,-.6,.3],twist:-.5,sink:.3,tr:[.1,.15,-.98],cr:[-.94,0,-.34],tl:[.9,.1,-.42],cl:[-.15,0,-.98]}],[.62,{lu:[1,.05,.3],ll:[1,0,.3],ru:[-.3,1,.2],rl:[-.2,.8,.6],twist:-.65,sink:.3,lean:-.06,tr:[.1,.15,-.98],cr:[-.94,0,-.34],tl:[.9,.1,-.42],cl:[-.15,0,-.98]}],[1,{...Qe}]]],weave1:[.6,[[0,{...Qe}],[.35,{ru:[.35,.9,.35],rl:[.5,.5,.75],lu:[.4,.2,-.85],ll:[.8,-.5,.1],twist:-.3,head:-.08}],[.6,{ru:[.9,-.2,.25],rl:[.95,-.45,.2],lu:[.4,.2,-.85],ll:[.8,-.5,.1],twist:.35,lean:.1}],[1,{...Qe}]]],weave2:[.6,[[0,{...Qe}],[.35,{lu:[.35,.9,.35],ll:[.5,.5,.75],ru:[.4,.2,-.85],rl:[.8,-.5,.1],twist:.3,head:-.08}],[.6,{lu:[.9,-.2,.25],ll:[.95,-.45,.2],ru:[.4,.2,-.85],rl:[.8,-.5,.1],twist:-.35,lean:.1}],[1,{...Qe}]]],victory:[2.3,[[0,{...Qe}],[.14,{ru:[.2,.5,.9],rl:[0,-.1,1],lu:[.05,.4,-.9],ll:[.2,.1,-1],lean:-.12,head:-.16,twist:-.2}],[.3,{ru:[.6,.75,.1],rl:[.5,.9,-.1],lu:[-.24,.86,-.66],ll:[.34,-.86,-.4],twist:.3,lean:-.02}],[.42,{ru:[.1,.5,-.85],rl:[.1,.45,-.9],lu:[-.24,.86,-.66],ll:[.34,-.86,-.4],twist:.12,lean:-.05,head:-.06}],[.85,{ru:[.1,.5,-.85],rl:[.1,.45,-.9],lu:[-.24,.86,-.66],ll:[.34,-.86,-.4],twist:.12,lean:-.05,head:-.06}],[1,{...Qe}]]],victory2:[2.2,[[0,{...Qe}],[.18,{ru:[.3,.85,.2],rl:[.1,-.55,.95],lu:[.05,.3,-1],ll:[.2,.05,-1],head:.14,twist:-.1}],[.36,{ru:[-.1,1,.25],rl:[-.4,.7,.5],lu:[-.24,.86,-.66],ll:[.34,-.86,-.4],head:-.2,lean:-.1,twist:.2}],[.5,{ru:[.35,.3,-.85],rl:[.7,.15,.75],lu:[-.24,.86,-.66],ll:[.34,-.86,-.4],head:-.04,twist:.05}],[.85,{ru:[.35,.3,-.85],rl:[.7,.15,.75],lu:[-.24,.86,-.66],ll:[.34,-.86,-.4],head:-.04,twist:.05}],[1,{...Qe}]]],point:[1.2,[[0,{...Qe}],[.25,{ru:[1,.1,.1],rl:[1,0,.12],twist:.25,lean:.06}],[.8,{ru:[1,.1,.1],rl:[1,0,.12],twist:.25,lean:.06}],[1,{...Qe}]]]},yp={ru:["upperarm_r","lowerarm_r"],rl:["lowerarm_r","hand_r"],lu:["upperarm_l","lowerarm_l"],ll:["lowerarm_l","hand_l"],tr:["thigh_r","calf_r"],cr:["calf_r","foot_r"],tl:["thigh_l","calf_l"],cl:["calf_l","foot_l"]},x_=["ru","rl","lu","ll","tr","cr","tl","cl"],sc=new I(0,1,0),Ir=new I,li=new I,ba=new I,xi=new Pt,va=new Pt,_a=new Pt,bi=new I,Ps=new I;function Mp(i,e){let t={};for(let E of["spine_01","spine_02","spine_03","pelvis","neck_01","head","hand_r","hand_l","ball_r","ball_l","clavicle_l","clavicle_r",...new Set(Object.values(yp).flat())])t[E]=e.getObjectByName(E);if(!t.upperarm_r||!t.spine_01)return null;let n=[],s=new I,r=!1,a=0,o=(E,y,M)=>{r||(s.copy(e.position),r=!0),e.position.x+=E,e.position.y+=y,e.position.z+=M},c=E=>n.push([E,E.quaternion.clone()]);function l(){for(let E=n.length-1;E>=0;E--)n[E][0].quaternion.copy(n[E][1]);n.length=0,r&&(e.position.copy(s),r=!1)}function h(E,y,M,A){!E||!M||(c(E),E.parent.getWorldQuaternion(va),xi.setFromAxisAngle(y,M*A),_a.copy(va).invert().multiply(xi).multiply(va),E.quaternion.premultiply(_a))}function u(E,y,M,A){!E||!y||(E.updateWorldMatrix(!0,!1),y.updateWorldMatrix(!1,!1),E.getWorldPosition(Ir),y.getWorldPosition(li),li.sub(Ir).normalize(),xi.setFromUnitVectors(li,M),E.parent.getWorldQuaternion(va),E.getWorldQuaternion(_a),_a.premultiply(xi).premultiply(va.invert()),c(E),E.quaternion.slerp(_a,A))}function d(E,y,M=1){let A=g_[E];A&&x(A[1],y,M)}function p(){return i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(xi),bi.set(0,0,1).applyQuaternion(xi).setY(0).normalize(),Ps.set(bi.z,0,-bi.x),a||(t.upperarm_r.updateWorldMatrix(!0,!1),t.upperarm_r.getWorldPosition(Ir),i.getWorldPosition(li),a=Math.sign(Ir.sub(li).dot(Ps))||-1),a}function x(E,y,M){y=Math.max(0,Math.min(1,y));let A=0;for(;A<E.length-2&&y>E[A+1][0];)A++;let[k,C]=E[A],[D,U]=E[A+1],L=Math.max(0,Math.min(1,(y-k)/(D-k||1))),O=L*L*(3-2*L),N=X=>(C[X]||0)+((U[X]||0)-(C[X]||0))*O;p();let Z=N("sink");Z&&(o(0,-Z*M,0),e.updateMatrixWorld(!0));let $=li.copy(Ps).clone();h(t.spine_01,$,N("lean")*.6,M),h(t.spine_02,sc,-a*N("twist"),M),h(t.spine_02,$,N("lean")*.4,M),h(t.neck_01,$,N("head"),M),e.updateMatrixWorld(!0);for(let X of x_){let se=C[X],pe=U[X];if(!se&&!pe)continue;let z=X[1]==="r"||X[0]==="r"?a:-a,te=se||pe,G=pe||se,J=[0,1,2].map(K=>te[K]+(G[K]-te[K])*O);ba.copy(bi).multiplyScalar(J[0]).addScaledVector(Ps,J[1]*z).addScaledVector(sc,J[2]).normalize();let[be,Ee]=yp[X];u(t[be],t[Ee],ba,M*(se&&pe?1:se?1-O:O))}}let g=["index_01_r","pinky_01_r","middle_01_r","middle_03_r","ring_01_r","ring_03_r"].map(E=>e.getObjectByName(E)),m=g.every(Boolean),f=new I,_=new I,b=new I,v=new I,T=(E,y)=>{let M=E.matrixWorld.elements;return y.set(M[12],M[13],M[14])};function S(E){if(E){if(t.lowerarm_r.updateWorldMatrix(!0,!1),t.hand_r.updateWorldMatrix(!1,!0),t.lowerarm_r.getWorldPosition(Ir),t.hand_r.getWorldPosition(li),_.copy(li).sub(Ir).normalize(),i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(xi),bi.set(0,0,1).applyQuaternion(xi),_.multiplyScalar(.8).addScaledVector(bi,.55).normalize(),v.copy(li).addScaledVector(bi,.02),m){let y=()=>T(g[0],f).sub(T(g[1],b)).normalize();y();let M=f.angleTo(_);M>.01&&(b.crossVectors(f,_).normalize(),h(t.hand_r,ba.copy(b),Math.min(.72,M*.75),1),t.hand_r.updateWorldMatrix(!1,!0),y()),_.lerp(f,.55).normalize(),v.set(0,0,0);for(let A=2;A<6;A++)v.add(T(g[A],b));v.multiplyScalar(.25)}i.getWorldQuaternion(xi).invert(),_.applyQuaternion(xi),E.position.copy(i.worldToLocal(v)),E.quaternion.setFromUnitVectors(b.set(0,0,1),_)}}return{play:d,restore:l,hold:S,bone:t,keep:c,shift:o,face:p,point:(E,y,M,A,k=1)=>{ba.copy(bi).multiplyScalar(M[0]).addScaledVector(Ps,M[1]*A*a).addScaledVector(sc,M[2]).normalize(),u(t[E],t[y],ba,k)},turn:(E,y,M,A=1)=>h(t[E],y==="up"?sc:y==="side"?li.copy(Ps).clone():li.copy(bi).clone(),M,A),get f(){return bi},get side(){return Ps},model:e,root:i}}var b_=[6,12,21],rc=24,Yn=null;function wp(){let i=new Float32Array(rc),e=new Float32Array(31),t=new Float32Array(31),n=new Float32Array(31),s=new Float32Array(31),r=new Float32Array(31),a=-1,o=0,c=0,l=!1,h=0,u=0,d=0,p=.016,x=(m,f)=>{let _=Math.floor(m),b=Math.min(Yn.end[_],_+1),v=m-_,T=Yn.F;for(let S=0;S<31;S++)f[S]=T[_*31+S]+(T[b*31+S]-T[_*31+S])*v};function g(m,f){let{X:_,ok:b,kind:v}=Yn,T=m?1:0,S=1e9,w=-1;for(let E=0;E<b.length;E++){let y=b[E];if(v[y]!==T)continue;let M=0,A=y*rc;for(let k=0;k<rc;k++){let C=_[A+k]-i[k];if(M+=C*C,M>S)break}Math.abs(y-f)<4&&(M*=.8),M<S&&(S=M,w=y)}return[w,S]}return{get frame(){return o},get jumps(){return h},stop(){l=!1},step(m,f,_,b,v=null){if(!Yn)return null;let T=f<.12;if(c-=m,v&&l&&Math.abs(v[0]-u)>.7&&(u=v[0],c=0),l&&(o+=m*30*b,o>Yn.end[a]-1&&(o=Yn.end[a]-1,c=0)),!l||c<=0||(T?1:0)!==d){let w=0,E=0,y=0,M=0;for(let C=1;C<=21;C++){let D=Math.exp(-C/5),U=v?v[0]+(f-v[0])*D:f;v?y=v[1]*(1-Math.exp(-C/4)):y+=Math.max(-3.4,Math.min(3.4,_))*Math.exp(-C/9)/30,w+=U*Math.sin(y)/30,E+=U*Math.cos(y)/30,C===b_[M]&&(i.set([w,E,Math.sin(y),Math.cos(y)],M*4),M++)}for(let C=0;C<6;C++)i[12+C]=l?e[C]:0,i[18+C]=l?(e[C]-s[C])/Math.max(.008,p):0;for(let C=0;C<rc;C++)i[C]*=Yn.W[C];let A=Math.floor(o);if(!(T&&l&&d===1&&o<Yn.end[a]-12)){let[C]=g(T,l?A:-99);if(C>=0&&(!l||Math.abs(C-A)>6)){if(l){x(o,r),x(C,s);for(let D=0;D<31;D++)t[D]=e[D]-s[D],n[D]=0}a=C,o=C,h++}l||(l=!0,t.fill(0))}d=T?1:0,c=T?1.2:.13}s.set(e),p=m,x(o,e);let S=13;for(let w=0;w<31;w++){let E=n[w]+t[w]*S,y=Math.exp(-S*m);t[w]=(t[w]+E*m)*y,n[w]=(n[w]-E*S*m)*y,e[w]+=t[w]}return e},pace:()=>Yn&&l?Math.hypot(Yn.F[Math.floor(o)*31+28],Yn.F[Math.floor(o)*31+28+1]):0}}var Bi={RF:0,LF:3,RP:6,LP:7,ARM:8,BODY:20,ROOT:28},Sp=()=>Yn;var At=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Mn=(i,e,t)=>(t=At((t-i)/(e-i)),t*t*(3-2*t)),Et=(i,e,t)=>i+(e-i)*t,Ut=(i,e,t)=>[Et(i[0],e[0],t),Et(i[1],e[1],t),Et(i[2],e[2],t)],hi={eye:new I,glide:!1,hero:null,head:new I,talkTo:null},ac={calm:[[.05,.27,-1],[.24,.02,-1],[.02,.27,-1],[.2,.02,-1]],hip:[[-.24,.86,-.66],[.34,-.86,-.4],[.02,.27,-1],[.2,.02,-1]],crossed:[[.62,.04,-.8],[.32,-1,.22],[.56,.04,-.84],[.44,-.95,.04]],folded:[[.2,.24,-.95],[.62,-.72,-.34],[.2,.24,-.95],[.6,-.74,-.3]],behind:[[-.34,.3,-.9],[-.3,-.72,-.55],[-.34,.3,-.9],[-.32,-.7,-.5]],chin:[[.42,.16,-.88],[.5,-.42,.92],[.46,.2,-.86],[.62,-.92,.02]],hair:[[.2,.9,.1],[.1,-.5,.95],[.02,.27,-1],[.2,.02,-1]],phone:[[.5,.16,-.85],[.72,-.34,.62],[-.24,.86,-.66],[.34,-.86,-.4]],tea:[[.5,.22,-.84],[.55,-.46,.7],[.44,.2,-.88],[.74,-.62,.14]],stretch:[[.05,.34,.95],[-.12,-.42,.92],[.05,.34,.95],[-.12,-.42,.92]],neck:[[.2,.72,.3],[-.35,-.55,.75],[.02,.27,-1],[.2,.02,-1]]},v_={aiko:["calm","hip","folded","hair","chin","phone","tea","stretch","neck"],man:["calm","crossed","behind","chin"],woman:["calm","folded","hip","behind"]},Ep={phone:.36,tea:.1,stretch:-.24,neck:.06,chin:.05},Tp={phone:7,tea:6,stretch:2.2,neck:2.4,hair:2.4};function Ap(i,e,t){if(!t)return{step(){},reflow(){},stop(){},flex(){}};let n=!!e.userData.male,s=e.userData.person==="aiko"?"aiko":n?"man":"woman",r=v_[s],a=t.bone;i.updateWorldMatrix(!0,!1),e.updateMatrixWorld(!0);let o=he=>(a[he].updateWorldMatrix(!0,!1),a[he].getWorldPosition(new I)),c=i.getWorldPosition(new I).y,l=1/(i.getWorldScale(new I).y||1),h=(o("thigh_r").y-c)*l,u=o("thigh_r").distanceTo(o("calf_r"))*l,d=o("calf_r").distanceTo(o("foot_r"))*l,p=e.userData.heel||0,x=Math.asin(p/lu),g=p?(Math.sin(x)*.0965-(1-Math.cos(x))*.0731)*e.scale.y:0,m=(o("foot_r").y-c)*l+g,f=o("thigh_r").distanceTo(o("thigh_l"))/2*l,_=[];for(let he of["l","r"]){let ce=q=>e.getObjectByName(q+"_"+he),Ve=ce("index_01"),Ae=ce("pinky_01"),ze=ce("middle_03");if(!Ve||!Ae||!ze)continue;let Xe=q=>q.getWorldPosition(new I),dt=Xe(Ae).sub(Xe(Ve)).normalize(),at=Xe(ze).sub(Xe(ce("middle_01"))).normalize(),vt=new I().crossVectors(dt,at).normalize(),P=Xe(a.pelvis),B=P.sub(Xe(Ve)).setY(-.4).normalize(),Y=vt.dot(B)>0?1:-1;for(let q of["index","middle","ring","pinky"])for(let W of[1,2,3]){let le=ce(q+"_0"+W);if(!le)continue;let de=dt.clone().multiplyScalar(Y).applyQuaternion(le.getWorldQuaternion(new Pt).invert());_.push({o:le,axis:de,s:he,rest:le.quaternion.clone(),much:(q==="index"?.8:q==="pinky"?1.15:1)*(W===1?.55:W===2?.8:.55)})}}let b=["thigh_l","calf_l","thigh_r","calf_r"].map(he=>e.getObjectByName(he)),v=new Set,T=new Set,S=()=>{T.clear(),v.clear(),e.traverse(he=>{let ce=he.isMesh&&!he.userData.outline&&he.material.userData&&he.material.userData.look;ce&&ce.uFlow&&T.add(ce.uFlow),ce&&ce.uStep&&v.add(ce.uStep)})};S();let w=new I,E=new I,y=new I,M=new I,A=s==="aiko"?Zd(e):null,k=["upperarm","lowerarm","hand","thigh","calf","foot"],C=[1,-1].map(he=>k.map(ce=>a[ce+(he>0?"_r":"_l")])),D=(()=>{let he=null;return e.traverse(ce=>{if(!he&&ce.isSkinnedMesh&&!ce.userData.outline&&/^Body$|_Top$/.test(ce.name)){let Ve=ce.skeleton.bones.findIndex(Ae=>Ae.name==="thigh_r");Ve>=0&&(he=new I().setFromMatrixPosition(ce.skeleton.boneInverses[Ve].clone().invert()).x)}}),he==null||he>0?0:1})(),U=Array.from({length:6},()=>new I);function L(he,ce){let Ve=e.userData.flexA,Ae=e.userData.flexB;if(!Ve||!he||i.position.distanceToSquared(hi.eye)>260&&pe.distanceToSquared(hi.eye)>260)return;i.updateWorldMatrix(!0,!1),e.updateMatrixWorld(!0);let ze=i.matrixWorld.elements[13],Xe=1-Math.exp(-he*16),dt=n?1.3:1;for(let at=0;at<2;at++){let vt=C[at];if(vt.some(oe=>!oe))return;vt.forEach((oe,We)=>U[We].setFromMatrixPosition(oe.matrixWorld));let P=(oe,We,Je)=>(O.subVectors(U[We],U[oe]).normalize(),N.subVectors(U[Je],U[We]).normalize(),Math.acos(At(O.dot(N),-1,1))),B=Mn(.35,2.1,P(0,1,2))+(ce&&at===0?.25:0),Y=Mn(.7,2.3,Math.acos(At((U[0].y-U[1].y)/(U[0].distanceTo(U[1])||1),-1,1))),q=Mn(.25,1.9,P(3,4,5)),W=(U[5].y-ze)*l-m,le=(1-Mn(.03,.12,W))*At(.3+q*.9+G*.12)*Mn(.05,.5,G+q),de=at===D?"x":"y",Me=at===D?"z":"w";Ve.value[de]+=(At(B)*dt-Ve.value[de])*Xe,Ve.value[Me]+=(q*dt-Ve.value[Me])*Xe,Ae.value[de]+=(Y*dt-Ae.value[de])*Xe,Ae.value[Me]+=(le*dt-Ae.value[Me])*Xe}}let O=new I,N=new I,Z=[];for(let he of["l","r"]){let ce=q=>e.getObjectByName(q+"_"+he),Ve=ce("thumb_01"),Ae=ce("thumb_03"),ze=ce("index_01"),Xe=ce("pinky_01"),dt=ce("middle_01"),at=ce("middle_03");if(!Ve||!Ae||!ze||!at)continue;let vt=q=>q.getWorldPosition(new I),P=vt(at).sub(vt(dt)).normalize(),B=vt(Ae).sub(vt(Ve)),Y=new I().crossVectors(P,B).dot(vt(Xe).sub(vt(ze)))>0?1:-1;for(let[q,W]of[[Ve,.55],[ce("thumb_02"),.5],[Ae,.6]])q&&Z.push({o:q,s:he,much:W,rest:q.quaternion.clone(),axis:P.clone().multiplyScalar(Y).applyQuaternion(q.getWorldQuaternion(new Pt).invert())})}let $={};function X(he){if($[he])return $[he];let ce=new Sn,Ve=(ze,Xe=0)=>new Ln({color:ze,roughness:.35,emissive:ze,emissiveIntensity:Xe}),Ae=(ze,Xe,dt,at,vt)=>{let P=new mt(ze,Xe);P.position.set(dt,at,vt),P.castShadow=!0,ce.add(P)};return he==="phone"?(Ae(new Zt(.074,.15,.009),Ve("#2a1c24"),0,.02,0),Ae(new Zt(.066,.138,.002),Ve("#bfe4ff",.55),0,.02,-.0052)):(Ae(new oi(.036,.026,.062,20),Ve("#f6efe6"),0,.01,0),Ae(new oi(.033,.033,.002,20),Ve("#8a4a22"),0,.036,0),Ae(new vr(.02,.005,8,20),Ve("#f6efe6"),.044,.008,0)),ce.visible=!1,i.add(ce),$[he]=ce}let se=new Pt,pe=new I,z=new I,te=!1,G=0,J=0,be=Math.random(),Ee=Math.random()*40,K=0,Le=0,Pe=0,et=0,V=0,lt=1,ke=0,Ye=3+Math.random()*6,Ge=ac.calm,ct=ac.calm,Ue=1,F=0,R=0,j=0,Q=0,ie=0,re=0,Ie=0,ge=null,ne=0,ve=null,me=0,ue=null,xe=0,Te={1:{on:!1,x:0,z:0,ox:0,oz:0},"-1":{on:!1,x:0,z:0,ox:0,oz:0}},we=Math.random()*9,$e=we,Oe=0,qe=[0,0],H=he=>{let ce=e.getObjectByName(he);return ce?Ve=>{let Ae=ce.matrixWorld.elements;return Ve[0]=Ae[12],Ve[1]=Ae[14],Ve}:null},_e=[["pelvis",.22],["neck_01",.3],["head",.08],["lowerarm_l",.05],["lowerarm_r",.05],["calf_l",.13],["calf_r",.13],["foot_l",.02],["foot_r",.02]].map(([he,ce])=>[H(he),ce]).filter(he=>he[0]),ee=["foot_r","foot_l"].map(H),ae=[0,0];function Se(){let he=0,ce=0,Ve=0;for(let[B,Y]of _e)B(ae),he+=ae[0]*Y,ce+=ae[1]*Y,Ve+=Y;if(!Ve||!ee[0]||!ee[1])return null;let Ae=[ve.r[2]>.05,ve.l[2]>.05],ze=0,Xe=0,dt=0;ee.forEach((B,Y)=>{Ae[Y]&&!Ae[1-Y]||(B(ae),ze+=ae[0],Xe+=ae[1],dt++)});let at=t.face(),vt=he/Ve-ze/dt,P=ce/Ve-Xe/dt;return[vt*t.f.x+P*t.f.z,(vt*t.side.x+P*t.side.z)*at]}function ye(he,ce,Ve,Ae,ze){let Xe=he>0?"_r":"_l",dt=ce[0]-Ve[0],at=ce[1]-Ve[1],vt=ce[2]-Ve[2],P=Math.min(Math.hypot(dt,at,vt),(u+d)*.998)||.01,B=[dt,at,vt].map(He=>He/(Math.hypot(dt,at,vt)||1)),Y=At((u*u+P*P-d*d)/(2*u*P),-1,1),q=Math.sqrt(1-Y*Y),W=1-B[0]*B[0],le=.1-B[1]*B[0],de=-B[2]*B[0],Me=Math.hypot(W,le,de)||1;W/=Me,le/=Me,de/=Me;let oe=[B[0]*Y+W*q,B[1]*Y+le*q,B[2]*Y+de*q],We=[oe[0]*u,oe[1]*u,oe[2]*u],Je=[B[0]*P-We[0],B[1]*P-We[1],B[2]*P-We[2]];t.point("thigh"+Xe,"calf"+Xe,oe,he,ze),t.point("calf"+Xe,"foot"+Xe,Je,he,ze),t.point("foot"+Xe,"ball"+Xe,[Math.cos(Ae-x),.1,Math.sin(Ae-x)],he,ze),x&&t.turn("ball"+Xe,"side",-x*Math.max(0,1-Math.max(0,-.49-Ae)*1.3),ze)}function Ze(he,ce,Ve,Ae){let ze=Te[he],Xe=t.face()*he,dt=t.f.x,at=t.f.z,vt=t.side.x*Xe,P=t.side.z*Xe,B=pe.x+(dt*ce[0]+vt*ce[1])/l,Y=pe.z+(at*ce[0]+P*ce[1])/l;if(Ve&&!ze.on&&Math.hypot(ze.ox,ze.oz)<.06&&(ze.on=!0,ze.x=B+ze.ox,ze.z=Y+ze.oz),ze.on){ze.ox=ze.x-B,ze.oz=ze.z-Y;let q=Math.hypot(ze.ox,ze.oz);(!Ve||q>.24)&&(ze.on=!1),q>.24&&(ze.ox*=.24/q,ze.oz*=.24/q)}else{let q=Math.exp(-Ae*11);ze.ox*=q,ze.oz*=q}ce[0]+=(ze.ox*dt+ze.oz*at)*l,ce[1]+=(ze.ox*vt+ze.oz*P)*l}function St(he,ce,Ve,Ae){let ze=he>0?"_r":"_l";t.point("upperarm"+ze,"lowerarm"+ze,ce,he,Ae),t.point("lowerarm"+ze,"hand"+ze,Ve,he,Ae)}let Ot=(he,ce,Ve)=>{let Ae=(Xe,dt=0)=>Xe??dt,ze=(Xe,dt,at)=>Ut(Xe||at,dt||at,Ve);return{arms:[0,1,2,3].map(Xe=>ze(he.arms&&he.arms[Xe],ce.arms&&ce.arms[Xe],ac.calm[Xe])),r:ze(he.r,ce.r,[.035,f+.028,0]),l:ze(he.l,ce.l,[-.03,f+.028,0]),...Object.fromEntries(["hip","drop","sway","turn","lean","tilt","yaw","nod","side","toeR","toeL","bend","back","neck","openR","openL"].map(Xe=>[Xe,Et(Ae(he[Xe]),Ae(ce[Xe]),Ve)])),fist:(Ve<.5?he:ce).fist,walk:(Ve<.5?he:ce).walk}};function _t(he,ce={}){if(!he)return;i.getWorldPosition(pe);let Ve=pe.distanceTo(hi.eye);Ee+=he*(ce.tempo||1);let Ae=ce.exert||0;if($e+=he*(1.55+Ae*2.9),!te||pe.distanceTo(z)>4){z.copy(pe),ie=i.rotation.y,te=!0;for(let fe of[Te[1],Te[-1]])fe.on=!1,fe.ox=fe.oz=0}let ze=(pe.x-z.x)/he,Xe=(pe.z-z.z)/he,dt=(pe.y-z.y)/he,at=Math.hypot(ze,Xe),vt=at>.1?(ze*Math.sin(i.rotation.y)+Xe*Math.cos(i.rotation.y))/at:1;z.copy(pe),G+=(Math.min(at,11)-G)*(1-Math.exp(-he*12)),J+=(dt-J)*(1-Math.exp(-he*25));let P=Math.atan2(Math.sin(i.rotation.y-ie),Math.cos(i.rotation.y-ie))/he;ie=i.rotation.y,Q+=(At(P,-9,9)-Q)*(1-Math.exp(-he*8)),Le=Math.abs(dt)<.06?Le+he:0;let B=pe.y>.14&&Le<.16&&!ce.quiet&&!ce.ground;B?(Pe=Math.min(Pe,dt),dt>1&&(Pe=0)):K>.5&&Pe<-3&&(V=1,et=At(-Pe/13,.35,1),Pe=0),K+=((B?1:0)-K)*(1-Math.exp(-he*(B?16:20))),V=Math.max(0,V-he/.42),Ie+=((B&&hi.glide&&hi.hero===i?1:0)-Ie)*(1-Math.exp(-he*9));let Y=!ce.clip||/^(Idle|Walk|Jump|Talk)$/.test(ce.clip)||G>.5;if(lt+=((Y&&!ce.quiet?1:0)-lt)*(1-Math.exp(-he*9)),T.size&&Ve<40){let fe=At(G*vt,-7,7),tt=At(dt,-8,8);E.set(At(Q*.016,-.07,.07)-Math.sin(be*6.2832)*.012*Mn(.2,1,G),0,-fe*.021-(hi.glide&&hi.hero===i?.06:0)),E.z-=Math.max(0,-tt)*.004;for(let xt=0;xt<2;xt++){let Ft=Math.min(he,.05)/2;y.addScaledVector(M.copy(E).sub(w),85*Ft).multiplyScalar(Math.exp(-Ft*7.5)),w.addScaledVector(y,Ft)}for(let xt of T)xt.value.copy(w);if(v.size&&b.every(Boolean)){let xt=i.matrixWorld.elements,Ft=Bt=>{let jt=b[Bt].matrixWorld.elements,$n=b[Bt+1].matrixWorld.elements,Wt=$n[12]-jt[12],fi=$n[13]-jt[13],wn=$n[14]-jt[14];return(Wt*xt[8]+wn*xt[10])/(Math.hypot(xt[8],xt[10])*Math.hypot(Wt,fi,wn)||1)},on=At((Ft(0)-Ft(2))*1.9,-1,1);for(let Bt of v)Bt.value=on}}if(x&&lt<.98){let fe=1-lt;t.face(),t.shift(0,g*fe,0);for(let tt of["_r","_l"])t.turn("foot"+tt,"side",x,fe),t.turn("ball"+tt,"side",-x,fe)}if(lt<.02||Ve>46)return;if(ce.stance){let fe=ce.stance,tt=fe.loop?(()=>{let xt=fe.loop.length,Ft=Ee/(fe.beat||1)%xt,on=Math.floor(Ft),Bt=Ft-on;return Ot(fe.loop[on],fe.loop[(on+1)%xt],Bt*Bt*(3-2*Bt))})():fe;ve=ve&&ne>.02?Ot(ve,tt,1-Math.exp(-he*(fe.fast||7))):Ot(tt,tt,1),ne+=(1-ne)*(1-Math.exp(-he*7))}else ne*=Math.exp(-he*7);let q=Ve<20,W=(ce.pace||G)*l,le=Mn(.12,.9,W),de=Mn(1.9,4.4,W),Me=Mn(6.2,7.8,W),oe=lt,We=le*(1-K),Je=s==="aiko"||!n,He=ce.mocap?Sp():null,ht=u+d,wt=W/ht,je=null,tn=1;if(He){ue||(ue=wp());let fe=Math.min(4.4,wt<2.2?wt:2.2+(wt-2.2)*.5)*(vt<-.3?0:1),tt=ue.pace(),xt=fe>.3?wt/Math.max(tt,.45):1;tn=At(Math.sqrt(xt),.8,1.32),je=ue.step(he,fe,Q,fe>.3?At(xt/tn,.55,1.75):1,ce.want?[Math.min(4.4,ce.want[0]*l/ht<2.2?ce.want[0]*l/ht:2.2+(ce.want[0]*l/ht-2.2)*.5),At(ce.want[1],-2.6,2.6)]:null)}xe+=((je&&vt>-.3&&K<.5&&!ce.stance&&!ce.talk&&V<=0?1:0)-xe)*(1-Math.exp(-he*9)),je||(xe=0);let pt=1-xe,Fe=Bi.BODY,Kn=r[ke]==="calm"?1:0,yt=(.95+.5*W)*(h/.9),an=Et(.29,.45,de)*(h/.9),On=Math.min(.64,2*an/yt);be=(be+he*Math.max(.7,W)/yt)%1,t.face();let gn=Math.cos(be*12.566),zi=Math.sin(be*6.2832),Rt=Et(-.012*gn,.034*-Math.cos((be-On/2)*12.566),de)*We*pt+(je?At((je[Fe+7]-He.hip)*ht,-.17,.04)*xe:0),An=Math.sin($e)*(1+Ae*2.2),os=Math.sin(Ee*.42+we),xn=(1-le)*(1-K)*os*pt,Zn=V>0?Math.sin(Math.min(1,(1-V)*2.6+.25)*1.57)*Mn(0,.7,V)*.24*et:0,Jn=(Et(.022,.062,de)+Me*.02)*We*pt+Zn*(1-K)+.008*(1-le),Dr=xn*.026+(1-de)*We*-zi*.02*pt,Mt=ne>.01&&ve?ne*(1-le):0,Eu=Mt?ve.drop*Mt:0,Tu=Mt&&ve.drop<.2?Mt:0;for(let fe=0;fe<2;fe++)Tu||(qe[fe]*=Math.exp(-he*6));let Au=Mt?ve.back*Mt-qe[0]:-qe[0],Ru=(Mt?ve.side*Mt:0)+qe[1];t.shift((Dr+Ru)*(t.face()||1),(Rt-Jn-Eu+g)*oe,-Au*oe),e.updateMatrixWorld(!0);let cc=(Et(.035,.19,de)+Me*.13)*We*vt*pt+Zn*.9+K*.06*(1-Ie)-(ce.talk?.02:0),lc=(1-de)*We*(Je?.085:.04)*-zi*pt+xn*(Je?.07:.035);if(t.turn("pelvis","forward",lc*t.face(),oe),t.turn("spine_01","forward",-lc*1.25*t.face(),oe),le>.02&&t.turn("pelvis","up",-Et(.1,.2,de)*Math.sin(be*6.2832+.5)*We*pt*t.face(),oe),je&&xe>.01){let fe=t.face(),tt=oe*xe;t.turn("pelvis","up",-fe*je[Fe+2],tt),t.turn("pelvis","forward",fe*je[Fe+3]*(Je?1.5:1),tt);let xt=je[Fe+4]-je[Fe+2],Ft=je[Fe+5]-je[Fe+3]*(Je?1.5:1),on=At(je[Fe]*(Je?.85:1)+Me*.08,-.2,.5);t.turn("spine_01","up",-fe*xt*.5,tt),t.turn("spine_02","up",-fe*xt*.5,tt),t.turn("spine_01","forward",fe*Ft*.5-fe*je[Fe+1]*.5,tt),t.turn("spine_02","forward",fe*Ft*.5-fe*je[Fe+1]*.3,tt),t.turn("spine_01","side",on*.55,tt),t.turn("spine_02","side",on*.45,tt),t.turn("neck_01","up",fe*je[Fe+4]*.8,tt),t.turn("neck_01","side",-on*.75,tt)}if(Mt&&(t.turn("pelvis","up",ve.hip*Mt*t.face(),oe),t.turn("pelvis","forward",ve.sway*Mt*t.face(),oe),t.turn("spine_01","forward",-ve.sway*1.2*Mt*t.face(),oe),t.turn("spine_02","up",ve.turn*Mt*t.face(),oe),t.turn("spine_01","side",ve.lean*Mt,oe),ve.bend&&(t.turn("pelvis","side",ve.bend*.62*Mt,oe),t.turn("spine_01","side",ve.bend*.24*Mt,oe),t.turn("spine_02","side",ve.bend*.14*Mt,oe))),t.turn("spine_01","side",cc*.55,oe),t.turn("spine_02","side",cc*.45+An*.009*(1-le),oe),le>.02&&t.turn("spine_02","up",Et(.17,.4,de)*Math.sin(be*6.2832+.5)*We*pt*t.face(),oe),Math.abs(Q)>.2&&t.turn("spine_01","forward",At(-Q*.035,-.16,.16)*le,oe),ce.load&&(t.turn("spine_01","side",-ce.load*.2,oe),t.turn("spine_02","side",-ce.load*.12,oe),t.turn("neck_01","side",ce.load*.22,oe)),ce.low||ce.up){let fe=At(ce.low||0),tt=At(ce.up||0);t.turn("spine_02","side",fe*.17-tt*.06,oe),t.turn("neck_01","side",fe*.13-tt*.05,oe);for(let xt of["clavicle_r","clavicle_l"])t.turn(xt,"forward",(xt==="clavicle_r"?-1:1)*t.face()*fe*.12,oe)}if(Ye-=he,Ye<0&&(Ye=4+Math.random()*7,ke=Math.random()<.4?0:Math.floor(Math.random()*r.length),Tp[r[ke]]&&(Ye=Tp[r[ke]]),Ge=Ue<1?Ge.map((fe,tt)=>Ut(fe,ct[tt],Ue)):ct,ct=ac[r[ke]],Ue=0,R=Ep[r[ke]]||Math.random()<.5?0:(Math.random()-.5)*.9),Ue=Math.min(1,Ue+he/.8),Mt&&(t.turn("neck_01","up",ve.yaw*.5*Mt*t.face(),oe),t.turn("head","up",ve.yaw*.5*Mt*t.face(),oe),t.turn("head","side",ve.nod*Mt,oe),ve.neck&&t.turn("neck_01","side",ve.neck*Mt,oe),t.turn("head","forward",ve.tilt*Mt*t.face(),oe),ce.stance&&(R=0)),ce.eye&&!Mt){let fe=ce.eye.x-pe.x,tt=ce.eye.z-pe.z,xt=Math.atan2(fe,tt)-i.rotation.y,Ft=Math.atan2(Math.sin(xt),Math.cos(xt));R=Math.abs(Ft)<1.9?At(Ft,-1.05,1.05):0}F+=(R*(ce.eye?1-le*.35:(1-le)*(ce.talk?.2:1))-F)*(1-Math.exp(-he*(ce.eye?5.5:3))),me+=((le<.2&&!Mt&&K<.1&&!ce.talk&&Ep[r[ke]]||0)-me)*(1-Math.exp(-he*4)),me&&(t.turn("neck_01","side",me*.4,oe),t.turn("head","side",me*.6,oe)),t.turn("neck_01","side",-cc*.7+Ie*-.18,oe),t.turn("neck_01","up",F*.55+At(Q*.05,-.3,.3)*le,oe),t.turn("head","up",F*.45,oe),q&&t.turn("head","forward",Math.sin(Ee*.7+we)*.02+lc*.3,oe),e.updateMatrixWorld(!0);let Ls=h+g+(Rt-Jn)-Eu,Cu=At(J/7,-1,1);for(let fe of[1,-1]){let tt=(be+(fe>0?0:.5))%1,xt=[-Au,f-(Dr+Ru)*fe,Ls],Ft=Et(Et(f*.92+.012,f*.42,de),f+.028,1-le),on,Bt=m,jt=-.49;if(tt<On){let zt=tt/On;on=Et(an,-an,zt);let Fs=Mn(.62,1,zt);Bt+=Fs*Et(.075,.1,de),jt=Et(-.49+.42*(1-Mn(0,.2,zt))*(1-de*.6),-1.25,Fs)}else{let zt=(tt-On)/(1-On),Fs=zt-Math.sin(zt*6.2832)/6.2832*.75;on=Et(-an,an,Fs);let wa=Math.sin(3.1416*Math.pow(zt,.72));Bt+=Et(.1*(1-Mn(0,.5,zt)),0,0)*(1-zt)+wa*Et(.085,.36+Me*.1,de),de>.3&&(on+=(wa*-.1+Math.sin(3.1416*zt)*.06)*de),jt=Et(-1.25,-.07,Mn(.1,.85,zt))}let $n=[fe>0?.035:-.03,Ft,m],Wt=-.49;if(Mt){let zt=fe>0?ve.r:ve.l;$n=Ut($n,[zt[0],zt[1],m+zt[2]],Mt),Wt-=(fe>0?ve.toeR:ve.toeL)*Mt}let fi=[on*vt,Et(Ft,f*.5,de),Bt],wn=Ut($n,fi,le);if(je&&xe>.01){let zt=fe>0?Bi.RF:Bi.LF;wn.splice(0,3,...Ut(wn,[je[zt]*ht*tn,Math.max(.035,je[zt+1]*ht*(Je?.8:.95)),m+Math.max(0,je[zt+2])*ht],xe))}if(K>.01){let zt=fe>0?[.3,f*.8,Ls-(u+d)*.62]:[-.2,f*.8,Ls-(u+d)*.84],Fs=fe>0?[.16,f*1.15,Ls-(u+d)*.88]:[-.16,f*1.1,Ls-(u+d)*.8],wa=[-.2-.07*Math.sin(Ee*1.9+fe)-G*.02,f*.75,Ls-(u+d)*(.93+.02*Math.sin(Ee*2.3+fe*1.6))],Lp=Ut(Ut(Fs,zt,At(Cu*.7+.5)),wa,Ie);wn.splice(0,3,...Ut(wn,Lp,K)),jt=Et(jt,-1.05,K)}let Fr=Et(Wt,jt,Math.max(le,K));je&&xe>.01?(Fr=Et(Fr,-.49+At(je[fe>0?Bi.RP:Bi.LP]-He.flat,-1.15,.75),xe*(1-K)),Ze(fe,wn,je[(fe>0?Bi.RF:Bi.LF)+2]<.032&&K<.1&&xe>.6,he)):Te[fe].on=!1,ye(fe,wn,xt,Fr,oe)}re+=((ce.talk?1:0)-re)*(1-Math.exp(-he*5));let Ma=Ue*Ue*(3-2*Ue);if(ce.arms===!1?0:1)for(let fe of[1,-1]){let tt=fe>0?0:2,xt=-Math.sin(be*6.2832+.35)*fe,Ft=(Et(.32,.92,de)+Me*.15)*xt+de*-.12,on=Et(.24+.16*Math.max(0,xt),1.62,de),Bt=Ut(Ut(Ge[tt],ct[tt],Ma),[Math.sin(Ft),Et(.21,.27,de),-Math.cos(Ft)],le),jt=Ut(Ut(Ge[tt+1],ct[tt+1],Ma),[Math.sin(Ft+on),Et(0,-.34,de),-Math.cos(Ft+on)],le);if(je&&xe>.01){let Wt=Bi.ARM+(fe>0?0:6),fi=xe*Et(Kn?Ma:1-Ma,1,Mn(.05,.4,le));Bt=Ut(Bt,[je[Wt],Math.max(je[Wt+1],.1),je[Wt+2]],fi),jt=Ut(jt,[je[Wt+3],je[Wt+4],je[Wt+5]],fi)}let $n=Mt||(ne>.01&&ve&&ve.walk&&fe>0?ne:0);if($n&&(Bt=Ut(Bt,ve.arms[tt],$n),jt=Ut(jt,ve.arms[tt+1],$n)),Je&&de<1&&le>.1&&(Bt[1]+=.05*(1-de)),re>.02&&le<.4){let Wt=Math.sin(Ee*2.1+we+fe)*.5+.5,fi=Math.sin(Ee*3.4+fe*2+we),wn=fe>0?1:.45+.4*Math.sin(Ee*.6);Bt=Ut(Bt,[.3+Wt*.18,.34,-.86],re*wn),jt=Ut(jt,[.82,-.12+fi*.3,.12+Wt*.42],re*wn)}if(K>.01){let Wt=At(Cu*.5+.5),fi=Ut([.05,.95,.12+.1*Math.sin(Ee*9+fe)],[.35,.7,.3],Wt),wn=Ut([.15,.85,.4],[.3,.3,.85],Wt),Fr=[.18,.42,.95],zt=[.12,-.08,1];Bt=Ut(Bt,Ut(fi,Fr,Ie),K),jt=Ut(jt,Ut(wn,zt,Ie),K)}if(St(fe,Bt,jt,oe),q){let Wt=le>.5?0:An*.012;Wt&&t.turn("clavicle"+(fe>0?"_r":"_l"),"forward",Wt*fe,oe)}}j+=((ce.fist||Mt>.5&&ve.fist||de>.5||Ie>.5?1:0)-j)*(1-Math.exp(-he*8));let Ds=s==="aiko"&&le<.15&&K<.1&&!Mt&&!ce.talk&&!ce.hold&&lt>.9&&Ue>.55&&/phone|tea/.test(r[ke])?r[ke]:"";for(let fe in $)fe!==Ds&&($[fe].visible=!1);if(Ds){let fe=X(Ds),tt=a.hand_r;tt.updateWorldMatrix(!0,!1),i.updateWorldMatrix(!0,!1),fe.position.copy(i.worldToLocal(tt.getWorldPosition(M)));let xt=Ds==="tea",Ft=xt?Math.max(0,Math.sin(Ee*.8)):0;fe.position.x+=xt?-0:.004,fe.position.y+=xt?.045:.05,fe.position.z+=xt?.055:.035,fe.rotation.set(xt?-.1-Ft*.35:-.75,xt?.5:0,0),fe.visible=!0}let ku=fe=>Mt?1-.85*Mt*(fe==="r"?ve.openR:ve.openL):1;if(q)for(let fe of Z){let tt=ku(fe.s)*(ce.hold&&fe.s==="r"?1.2:Ds&&fe.s==="r"?.8:Et(.18,.9,j))*fe.much;t.keep(fe.o),fe.o.quaternion.slerp(se.setFromAxisAngle(fe.axis,tt).premultiply(fe.rest),oe)}if(q)for(let fe of _){let tt=ku(fe.s)*(ce.hold&&fe.s==="r"?1.7:Ds&&fe.s==="r"?1.05:Et(.42,1.25,j)+re*.1*Math.sin(Ee*2+fe.much*5))*fe.much;t.keep(fe.o),fe.o.quaternion.slerp(se.setFromAxisAngle(fe.axis,tt).premultiply(fe.rest),oe)}if(e.updateMatrixWorld(!0),Tu>.4&&Ve<24){let fe=Se();if(fe){en[0]=fe[0],en[1]=fe[1];let tt=1-Math.exp(-he*5);qe[0]=At(qe[0]-(fe[0]-.035)*tt*.8,-.09,.09),qe[1]=At(qe[1]+fe[1]*tt*.8,-.09,.09)}}}let en=[0,0],Un=e.userData.swing&&(()=>{let he=null;if(e.traverse(Ae=>{!he&&Ae.isSkinnedMesh&&(he=Ae)}),!he)return null;let ce=he.skeleton.bones[0].matrixWorld.clone().multiply(he.skeleton.boneInverses[0]).invert(),Ve=[];for(let[Ae,ze,Xe]of[["head",.03,2.6],["spine_03",.06,5]]){let dt=he.skeleton.bones.findIndex(at=>at.name===Ae);if(dt<0)return null;Ve.push({o:he.skeleton.bones[dt],K:he.skeleton.boneInverses[dt].clone().multiply(ce),len:ze,damp:Xe,p:new I,v:new I,a:[0,0],w:[0,0],on:!1})}return Ve})(),Lr=new Ke,ui=new I,Tn=new I,as=new I;function ya(he){if(!Un)return;let ce=e.userData.swing.value,Ve=Math.min(he,.05);Un.forEach((Ae,ze)=>{Lr.multiplyMatrices(Ae.o.matrixWorld,Ae.K);let Xe=Ae.o.matrixWorld.elements;ui.set(Xe[12],Xe[13],Xe[14]),Tn.copy(ui).sub(Ae.p).divideScalar(Math.max(he,.004)),(!Ae.on||Tn.length()>14)&&(Tn.set(0,0,0),Ae.v.set(0,0,0),Ae.on=!0),as.copy(Tn).sub(Ae.v).divideScalar(Math.max(he,.004)).clampLength(0,26),Ae.p.copy(ui),Ae.v.copy(Tn);let at=Lr.elements,vt=Math.hypot(at[0],at[1],at[2])||1,P=Me=>(Me.x*at[0]+Me.y*at[1]+Me.z*at[2])/vt,B=Me=>(Me.x*at[4]+Me.y*at[5]+Me.z*at[6])/vt,Y=Me=>(Me.x*at[8]+Me.y*at[9]+Me.z*at[10])/vt;ui.set(0,-1,0);let q=Math.max(.25,-B(ui)),W=[P(ui)/q,Y(ui)/q],le=[P(as),Y(as)],de=9.8/Ae.len;for(let Me=0;Me<4;Me++)for(let oe=0;oe<2;oe++)Ae.w[oe]+=(-(Ae.a[oe]-W[oe])*de-Ae.w[oe]*Ae.damp-le[oe]/Ae.len*.55)*Ve/4,Ae.a[oe]=At(Ae.a[oe]+Ae.w[oe]*Ve/4,-1.15,1.15),Math.abs(Ae.a[oe])>=1.15&&(Ae.w[oe]*=-.3);ze?(ce.z=Ae.a[0],ce.w=Ae.a[1]):(ce.x=Ae.a[0],ce.y=Ae.a[1])})}return{get debug(){return{stance:ne,fixed:ve,recorded:xe,phase:be,speed:G,air:K,habit:r[ke],pins:Te,balance:qe,error:en,clip:ue&&ue.now?ue.now():""}},mix:Ot,wide:f,hip:h,big:l,step:_t,reflow:S,get cloth(){return A},flex(he,ce){L(he,ce);let Ve=Math.min(i.position.distanceToSquared(hi.eye),pe.distanceToSquared(hi.eye));Ve<150&&ya(he),A&&A.step(he,Ve<900&&Tr().physics)},stop(){for(let he in $)i.remove($[he])},get landed(){return V>.9?et:0},get speed(){return G},get phase(){return be}}}var Rp={calm:{Smile:.1},smile:{Smile:.5},happy:{Smile:.45,HappyEyes:.5},laugh:{Smile:.7,HappyEyes:.9},shy:{Shy:.7,Smile:.22,Blush:.8},think:{Think:.8},sad:{Sad:.8},angry:{Angry:.7},wow:{Wow:.55},tender:{Smile:.32,Shy:.3,Blush:.5},wink:{Wink:1,Smile:.5},focus:{Angry:.28},kiss:{Kiss:.95,HappyEyes:.25,Blush:.3},flirt:{Smile:.42,Blush:.4,HappyEyes:.16},sultry:{Smile:.26,HappyEyes:.3,Blush:.35}},Cp={a:{Talk:.95},e:{Talk:.5,Smile:.35},i:{Talk:.32,Smile:.5},o:{Talk:.5,Wow:.42},u:{Kiss:.55,Talk:.2},w:{Kiss:.6,Talk:.12},m:{},b:{},p:{},f:{Talk:.14},v:{Talk:.16},l:{Talk:.36},r:{Talk:.26,Kiss:.2},s:{Talk:.14,Smile:.3},t:{Talk:.22},n:{Talk:.2},h:{Talk:.4},y:{Talk:.3,Smile:.4}," ":{Talk:.05}},__=["Talk","Smile","Wow","Kiss"],kp=[["Smile",.24],["Think",.32],["Wow",.1],["Angry",.13],["Sad",.12],["Shy",.22],["HappyEyes",.2]],y_=i=>/\bha(ha)+|hehe|joke|funny|laugh/i.test(i)?"laugh":/love|heart|♥|kiss|stay with|beautiful|hold (my|your) hand/i.test(i)?"tender":/sorry|alone|lost|miss(ed)? |cry|goodbye|afraid/i.test(i)?"sad":/never|stop|enough|fight|enemy|careful|danger/i.test(i)?"focus":/\?/.test(i)?"think":/!/.test(i)?"happy":"smile";function Pp(i){let e=X=>i.getObjectByName(X),t=["hair_01","hair_02","hair_03"].map(e),n=["eye_l","eye_r"].map(e),s=e("head"),r=e("spine_02"),a=[],o=[];i.traverse(X=>{let se=X.morphTargetDictionary;!se||X.userData.outline||(o.push([X.morphTargetInfluences,se]),"Blink"in se&&a.push([X.morphTargetInfluences,se.Blink]))});let c=[],l=(X,se)=>{X&&c.push([X,se,X[se]])},h=(X,se)=>{if(se>.004)for(let[pe,z]of o)X in z&&(l(pe,z[X]),pe[z[X]]=Math.min(1,Math.max(pe[z[X]],se)))},u=t.map(()=>({x:0,z:0,vx:0,vz:0})),d={},p={Talk:0,Smile:0,Wow:0,Kiss:0},x="",g=0,m="calm",f="calm",_=0,b=null,v=0,T=0,S=0,w=0,E=1,y=null,M=2+Math.random()*3,A=Math.random()*9,k=2,C=0,D=!1,U=[0,0],L=[0,0],O=1,N=null,Z=0,$=0;return{speak(X){x=X.toLowerCase().replace(/[^a-z ,.!?]/g,""),g=0,f=y_(X),_=Math.min(9,x.length/14)+1.8},mood(X,se){Rp[X]&&(se?(f=X,_=se):m=X)},watch(X){b=X},get talking(){return!!x},set dark(X){w=X},set exert(X){v=X},get feeling(){return _>0?f:m},restore(){for(let X=c.length-1;X>=0;X--)c[X][0][c[X][1]]=c[X][2];c.length=0},apply(X,se){if(!X)return;A+=X;let pe=K=>1-Math.exp(-X*K);if(N){let K=Math.hypot(se.position.x-N.x,se.position.z-N.z)/X,Le=Math.atan2(Math.sin(se.rotation.y-N.r),Math.cos(se.rotation.y-N.r))/X;Z+=(Math.min(9,K)-Z)*Math.min(1,X*6),$+=(Math.max(-8,Math.min(8,Le))-$)*Math.min(1,X*8)}N={x:se.position.x,z:se.position.z,r:se.rotation.y};let z=Math.sin(A*1.7)*.035+Math.sin(A*3.1)*.015;if(u.forEach((K,Le)=>{let Pe=t[Le];if(!Pe)return;let et=Le+1,V=Z*.028*et+z*et+Math.sin(A*9-Le)*Z*.006,lt=$*.024*et+z*.6;for(let ke=0;ke<2;ke++){let Ye=Math.min(X,.05)/2;K.vx+=((V-K.x)*(70-Le*14)-K.vx*8)*Ye,K.vz+=((lt-K.z)*(70-Le*14)-K.vz*8)*Ye,K.x+=K.vx*Ye,K.z+=K.vz*Ye}K.x<-.045*et&&(K.x=-.045*et,K.vx<0&&(K.vx*=-.2)),l(Pe.rotation,"x"),l(Pe.rotation,"z"),Pe.rotation.x+=K.x,Pe.rotation.z+=K.z}),r){l(r.scale,"x"),l(r.scale,"z"),T+=X*(1.9+v*3.4),S=(S+X*(1.05+v*1.15))%1;let K=Math.exp(-S*14)+.6*Math.exp(-Math.pow((S-.24)*16,2)),Le=1+Math.sin(T)*.006*(1+v*1.9)+K*.0016*(.35+v*1.6);r.scale.x*=Le,r.scale.z*=Le}O-=X,O<=0&&(O=b?.5+Math.random()*1.4:.6+Math.random()*2.2,L=b?[(Math.random()-.5)*.05,(Math.random()-.5)*.035]:[(Math.random()-.5)*.3,(Math.random()-.5)*.12]);let te=L[0],G=L[1];if(b&&s){let K=s.matrixWorld.elements,Le=b.x-K[12],Pe=b.y-K[13]-.05,et=b.z-K[14],V=Math.atan2(Le,et)-Math.atan2(Math.sin(se.rotation.y),Math.cos(se.rotation.y)),lt=Math.atan2(Math.sin(V),Math.cos(V)),ke=Math.atan2(Pe,Math.hypot(Le,et));Math.abs(lt)<1.1&&(te+=Math.max(-.42,Math.min(.42,lt*.8)),G-=Math.max(-.2,Math.min(.2,ke*.7)))}U[0]+=(te-U[0])*pe(22),U[1]+=(G-U[1])*pe(22);for(let K of n)K&&(l(K.rotation,"z"),l(K.rotation,"x"),K.rotation.z+=U[0],K.rotation.x+=U[1]);_>0&&(_-=X);let J=Rp[_>0?f:m]||{};for(let K of new Set([...Object.keys(d),...Object.keys(J)]))d[K]=(d[K]||0)+((J[K]||0)*(.92+.08*Math.sin(A*.9+K.length))-(d[K]||0))*pe(J[K]?5:3.4),d[K]<.003&&!J[K]&&delete d[K];let be={};if(x){let K=x[Math.floor(g)]||"",Le=/[,.!?]/.test(K);g+=X*(Le?3.2:14),be=Le?{}:Cp[K]||Cp.t,g>=x.length&&(x="")}for(let K of __)p[K]+=((be[K]||0)-p[K])*pe(K==="Talk"?26:18);let Ee=p.Talk+p.Wow;for(let K in d)h(K,K==="Smile"||K==="Wow"||K==="Kiss"?Math.max(d[K]*(1-Math.min(.6,Ee*.6)),p[K]||0):d[K]);if(h("Talk",p.Talk),h("Wow",p.Wow),h("Kiss",p.Kiss),d.Smile||h("Smile",p.Smile),i.userData.fold&&i.userData.fold.value.set(Math.min(1,Math.max(0,Math.max(d.Smile||0,p.Smile)*1.3-.35+(d.HappyEyes||0)*.4)),Math.min(1,(d.Angry||0)*1.1+(d.Think||0)*.3),Math.min(1,(d.Wow||0)*1.3+(d.Sad||0)*.6+(d.Think||0)*.35)),M-=X,M<=0){let K=kp[Math.floor(Math.random()*kp.length)];y={k:K[0],v:K[1]*(.6+Math.random()*.4),t:0,len:.22+Math.random()*.24},M=1.6+Math.random()*4.2}if(y&&(y.t+=X,y.t>=y.len?y=null:h(y.k,y.v*Math.sin(y.t/y.len*Math.PI))),i.userData.pupil){let K=_>0?f:m,Le=1+w*.3+(/tender|flirt|kiss|sultry|shy/.test(K)?.28:/wow|happy/.test(K)?.1:/angry|focus/.test(K)?-.14:0);E+=(Le-E)*pe(2.2),i.userData.pupil.value=E*(1+Math.sin(A*2.3)*.012)}if(k-=X,k<=0&&(C=.17,D=!D&&Math.random()<.2,k=D?.24:1.8+Math.random()*3.6),C>0){C-=X;let K=Math.sin(Math.max(0,C)/.17*Math.PI);for(let[Le,Pe]of a)l(Le,Pe),Le[Pe]=Math.max(Le[Pe],K)}}}}var oc={idle:["Idle","smile"],listening:["Idle","smile"],happy:["Smile","happy"],excited:["Jump","happy"],wink:["Flirty","wink"],flirty:["Flirty","wink"],spin:["Spin","happy"],dance:["Dance","happy"],laugh:["Laugh","laugh"],clap:["Clap","happy"],namaste:["Namaste","smile"],angry:["Angry","angry"],sad:["Sad","sad"],love:["Blush","shy"],surprised:["Wow","wow"],thinking:["Think","think"],confused:["Think","think"],concerned:["Think","sad"],speaking:["Talk","smile"],wave:["Wave_Hello","happy"]},Ip={full:[1.13,.5],upper:[.62,.74],bust:[.42,.82],face:[.25,.9]},Su=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,M_=async i=>{let e=new Uint8Array(i,0,2);return e[0]===31&&e[1]===139?new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():i},Is=new Map;function w_(i,e,t,n){let s=i+e+".glb",r=s+n;if(Is.has(r))return Is.get(r);let a=typeof DecompressionStream=="function",o=[...a&&n?[s.replace(/\.glb$/,".lite.glbz")]:[],...a?[s+"z"]:[],s],c=(async()=>{let l;for(let h of o)try{let u=await fetch(h+"?v="+t);if(!u.ok)throw new Error("Not found");return await M_(await u.arrayBuffer())}catch(u){l=u}throw l})();for(Is.set(r,c),c.catch(()=>Is.delete(r));Is.size>2;)Is.delete(Is.keys().next().value);return c}function S_(i,e){let t=Object.entries(e||{}).filter(([,r])=>r);if(!t.length)return;let n=new I,s=new I;i.traverse(r=>{let a=r.morphTargetDictionary,o=r.geometry;if(!a||!o||!o.morphAttributes.position)return;let c=t.filter(([u])=>u in a);if(!c.length)return;let l=o.attributes.position,h=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){n.fromBufferAttribute(l,u);for(let[d,p]of c)n.addScaledVector(s.fromBufferAttribute(o.morphAttributes.position[a[d]],u),p);h.set([n.x,n.y,n.z],u*3)}o.setAttribute("position",new ut(h,3))})}async function E_(i,e,t={}){let n=Object.assign({outfit:"casual",hair:"long",morphs:{},paint:{},scale:1,base:"/models/aiko/",rev:6},e),s=()=>[i.clientWidth||200,i.clientHeight||300],r=t.quality?t.quality==="small":Math.max(...s())<430,a;try{a=new fo({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{throw new Error("This browser has 3D graphics switched off")}a.toneMapping=Lo,a.toneMappingExposure=1,a.shadowMap.enabled=!0,a.shadowMap.type=uh,a.setClearColor(0,0);let o=a.domElement;o.style.cssText="display:block;width:100%;height:100%",o.setAttribute("role","img"),o.setAttribute("aria-label","Aiko, a 3D character");let c=new _s,l=new Kt(24,1,.1,60),h=new mr(a);c.environment=h.fromScene(new Go,.04).texture,c.environmentIntensity=.4,h.dispose(),qo.value.set("#f0e6e6"),Xo.value.set("#aebcdf"),xu.value=.5;let u=new es("#fff1e2",2.5),d=new es("#b9d2ff",1.5);u.position.set(1.9,4.1,3.1),d.position.set(-2.4,3,-2.8),u.castShadow=!0,u.shadow.mapSize.setScalar(r?1024:2048),Object.assign(u.shadow.camera,{left:-1.5,right:1.5,top:2.2,bottom:-1.2,near:.5,far:12}),u.shadow.bias=-4e-4,u.shadow.normalBias=.018,u.shadow.radius=3,u.target.position.set(0,.9,0),d.target.position.set(0,1,0);let p=new mt(new ha(1.7,48),new Eo({opacity:.26}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,c.add(u,u.target,d,d.target,new Co("#f4f1ff","#8f7c88",1.35),p);let x=new Ho;x.setMeshoptDecoder(Ad);let g=null,m=t.camera||"full",f=!1,_=!0,b=0,v=0,T="idle",S=0,w=0,E=0,y=0,M=Math.min(Math.max(devicePixelRatio||1,1.5),r?2.5:2),A=0,k=0,C=new I(0,1.5,6);function D(){if(!g)return;let G=n.paint["*"];up(g.m,{hair:n.hair,tone:G||void 0}),g.m.traverse(J=>{let be=J.isMesh&&!J.userData.outline&&n.paint[J.material.name];be&&(!G&&J.userData.own&&(J.material=J.userData.own),tc(J,be))}),g.gait&&g.gait.reflow()}async function U(){let G=++E,J=n.outfit,be=await w_(n.base,Ko(J),n.rev,r),Ee=await new Promise((ke,Ye)=>x.parse(be.slice(0),n.base,ke,Ye));if(f||G!==E)return;let K=Ee.scene;K.userData.wear=J,S_(K,n.morphs),_p(K);let Le=0;K.traverse(ke=>{if(ke.isMesh&&(ke.frustumCulled=!1,ke.userData.outline||(ke.castShadow=ke.receiveShadow=!0),/_hat$/.test(ke.name)&&!ke.userData.outline)){let Ye=new dn().setFromBufferAttribute(ke.geometry.attributes.position).applyMatrix4(Nt(ke));Le=Math.max(Le,Ye.max.y)}}),hp(K);let Pe=new Sn;Pe.add(K),g&&(Pe.rotation.y=0,L()),c.add(Pe),Pe.updateMatrixWorld(!0);let et=Mp(Pe,K),V=new Io(K),lt={};for(let ke of Ee.animations)lt[ke.name]=V.clipAction(ke);g={root:Pe,m:K,rig:et,mix:V,clips:lt,names:Ee.animations.map(ke=>ke.name),gait:Ap(Pe,K,et),life:Pp(K),now:null,tall:Math.max(1.75,Le*K.scale.y+.02)},Pe.rotation.y=w,Pe.scale.setScalar(n.scale||1),D(),O(S&&g.once||T),N();for(let ke=0;ke<24;ke++)Z(1/40)}let L=()=>{c.remove(g.root),g.m.traverse(G=>{G.isMesh&&(G.geometry.dispose(),G.material.dispose(),G.userData.own&&G.userData.own.dispose()),G.isSkinnedMesh&&G.skeleton&&G.skeleton.dispose()}),g.gait.stop()};function O(G){if(!g)return 0;let[J,be]=oc[G]||oc.idle,Ee=g.clips[J]||g.clips.Idle;return g.life.mood(be),Ee&&Ee!==g.now&&(Ee.reset().fadeIn(.25).play(),g.now&&g.now.fadeOut(.25),g.now=Ee,g.clip=J),Ee?Ee.getClip().duration:0}function N(){let[G,J]=s();a.setPixelRatio(M),a.setSize(G,J,!1),l.aspect=G/J;let[be,Ee]=Ip[m]||Ip.full,K=(g?g.tall:1.75)*(n.scale||1),Le=1.75*(n.scale||1),Pe=Math.tan(Oo.degToRad(l.fov/2)),et=(m==="full"?K:Le)*be/2/Pe;m==="full"&&(et=Math.max(et,.98*Le*.5/(Pe*l.aspect)));let V=m==="full"?K*.5:Le*Ee;l.position.set(0,V+(m==="full"?.12:.02),et),l.lookAt(0,V,0),l.updateProjectionMatrix()}function Z(G){g&&(Pr.value+=G,hi.eye.copy(l.position),g.rig.restore(),g.life.restore(),g.mix.update(G),g.root.rotation.y+=(w-g.root.rotation.y)*(1-Math.exp(-G*14)),g.life.watch(C),g.life.apply(G,g.root),g.gait.step(G,{clip:g.clip,talk:g.clip==="Talk"}),g.root.updateMatrixWorld(!0),g.gait.flex(G))}let $=()=>{!f&&g&&a.render(c,l)},X=G=>{if(b=0,f||!_||document.hidden)return;b=requestAnimationFrame(X);let J=(G-v)/1e3;J<.014||(v=G,J<.5&&(A+=J,++k>=80&&(k/A<27&&M>1&&(M=Math.max(1,M-.4),N()),k=A=0)),Z(Math.min(J,.05)),$())},se=()=>{if(!f){if(Su()){for(let G=0;G<30;G++)Z(1/40);$();return}!b&&_&&!document.hidden&&(v=performance.now(),b=requestAnimationFrame(X))}},pe=G=>{let J=o.getBoundingClientRect();J.width&&C.set(Math.max(-1,Math.min(1,(G.clientX-J.left-J.width/2)/innerWidth*2))*3,1.6-Math.max(-1,Math.min(1,(G.clientY-J.top-J.height*.2)/innerHeight*2))*1.2,4)};try{await U()}catch(G){throw f=!0,a.dispose(),a.forceContextLoss(),G}i.appendChild(o),N(),!Su()&&matchMedia("(pointer:fine)").matches&&document.addEventListener("pointermove",pe,{passive:!0});let z=new ResizeObserver(()=>{N(),$(),se()}),te=new IntersectionObserver(G=>{_=G[0].isIntersecting,se()});if(z.observe(i),te.observe(o),document.addEventListener("visibilitychange",se),t.interactive!==!1){let G=null;o.style.touchAction="pan-y",o.style.cursor="grab",o.addEventListener("pointerdown",J=>{G=[J.clientX,w],o.setPointerCapture(J.pointerId)}),o.addEventListener("pointermove",J=>{G&&(w=G[1]+(J.clientX-G[0])*.011,Su()&&se())});for(let J of["pointerup","pointercancel"])o.addEventListener(J,()=>{G=null})}return Z(1/60),$(),se(),{el:o,clips:g.names,bones:[],fileClips:g.names.length,found:{},made:["simulated cloth","real fabrics","expressions, breathing and blinking"],parts:Object.keys(n.paint),get cloth(){return g.gait.cloth},get ready(){return!!g},tune(G){let J=G.morphs&&JSON.stringify(G.morphs)!==JSON.stringify(n.morphs),be=G.outfit&&G.outfit!==n.outfit;Object.assign(n,G),n.paint||(n.paint={}),g.root.scale.setScalar(n.scale||1),g.gait.cloth&&g.gait.cloth.reset(),J||be?(clearTimeout(y),y=setTimeout(()=>U().then(()=>{$(),se()}).catch(()=>{}),140)):D(),N(),$(),se()},cam(G){m=G,N(),$(),se()},mood(G){T=oc[G]?G:"idle",clearTimeout(S),S=0,O(T),se()},gesture(G){if(!oc[G])return;clearTimeout(S),g.once=G;let J=O(G);S=setTimeout(()=>{S=0,f||O(T)},Math.max(1.6,J-.25)*1e3),se()},update(){},snapshot(){return $(),o.toDataURL("image/png")},dispose(){f||(f=!0,clearTimeout(S),clearTimeout(y),cancelAnimationFrame(b),z.disconnect(),te.disconnect(),document.removeEventListener("pointermove",pe),document.removeEventListener("visibilitychange",se),L(),p.geometry.dispose(),p.material.dispose(),c.environment.dispose(),a.dispose(),a.forceContextLoss(),o.remove())}}}window.MKAikoLive={mount:E_};})();
/*! Upscaler after AMD FidelityFX Super Resolution 1.0 (EASU), Copyright (c) 2021 Advanced Micro Devices, Inc., MIT License */
/*! Movement data: mocap.cs.cmu.edu, Carnegie Mellon University. The database was created with funding from NSF EIA-0196217. */
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
