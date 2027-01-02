// One render pipeline for every quality level: scene (HDR) -> occlusion + contact shadows -> air, shafts, focus, motion -> bloom -> lens and film.
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { life } from './sdf.js';

export const PRESETS = {
  Low: { tex: 128, leaf: .45, cell: .019, shadow: 1024, msaa: 0, ao: 0, rays: 0, bloom: 0, dof: 0, mb: 0, mirror: 0, dpr: 1 },
  Medium: { tex: 256, leaf: .75, cell: .0155, shadow: 2048, msaa: 4, ao: 0, rays: 1, bloom: 1, dof: 1, mb: 0, mirror: 0, dpr: 1.4 },
  High: { tex: 512, leaf: 1.35, cell: .012, vol: 10, shadow: 2048, msaa: 4, ao: 1, gi: 1, rays: 1, bloom: 1, dof: 1, mb: 1, mirror: .5, dpr: 1.5 },
  Ultra: { tex: 1024, leaf: 2.1, cell: .0095, vol: 18, shadow: 4096, msaa: 4, ao: 2, gi: 1, rays: 1, bloom: 1, dof: 1, mb: 1, mirror: 1, dpr: 2 },
};
const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const REC = 'uniform sampler2D tD; uniform mat4 iP; vec3 vp(vec2 u){ float d=texture2D(tD,u).x; vec4 p=iP*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; } float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }';

/** colour grade of each place: shadows, highlights, saturation, contrast */
const TC = new THREE.Color(), GRADE = { mohalla: [[.95, 1, 1.05], [1.05, 1, .93], 1.05, 1.05], bazaar: [[1, .97, 1.03], [1.07, 1, .9], 1.1, 1.06], ghat: [[.93, 1, 1.08], [1.08, .99, .92], 1.04, 1.03], khet: [[.97, 1.02, .97], [1.06, 1.02, .88], 1.1, 1.04], haveli: [[.92, 1, 1.1], [1.02, 1, .96], .92, 1.1], pahaad: [[.93, .99, 1.09], [1, 1, 1.03], .98, 1.05], station: [[.96, .99, 1.05], [1.05, 1, .94], 1.02, 1.07], beach: [[.94, 1.01, 1.08], [1.05, 1.01, .95], 1.12, 1.03], desert: [[1.04, .97, .96], [1.08, 1, .87], 1.08, 1.06], jungle: [[.92, 1.04, .98], [1.04, 1.03, .88], 1.08, 1.08], chai: [[.93, 1.02, 1], [1.04, 1.03, .9], 1.1, 1.05], metro: [[.95, .96, 1.12], [1.05, .97, 1.04], 1.15, 1.1], jwala: [[1.05, .95, .95], [1.1, .98, .86], 1.1, 1.1], sky: [[.98, .99, 1.08], [1.05, 1.01, 1], 1.1, 1.02], room: [[1, .98, 1], [1.05, 1, .92], 1.04, 1.04] };
export class Pipeline {
  constructor(renderer, scene, camera, Q) {
    Object.assign(this, { r: renderer, scene, camera, Q }); this.scale = 1; this.ms = 16; this.t = 0; this.prev = new THREE.Matrix4(); this.first = true; this.dofK = 0; this.exp = 1; this.fade = 0;
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.fsScene = new THREE.Scene(); this.fsScene.add(this.quad); this.fsCam = new THREE.Camera();
    const M = (fs, u, d = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, defines: d, depthTest: false, depthWrite: false });
    this.aoM = M(`varying vec2 vUv; uniform mat4 P; uniform vec3 sunV; uniform vec2 px; uniform float sunOn; uniform sampler2D tD; uniform mat4 iP; vec3 vpi(ivec2 t){ t=clamp(t,ivec2(0),textureSize(tD,0)-1); vec4 q=iP*vec4(vec3((vec2(t)+.5)*px,texelFetch(tD,t,0).x)*2.-1.,1.); return q.xyz/q.w; } vec3 vp(vec2 u){ return vpi(ivec2(u/px)); } float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){ ivec2 t0=ivec2(gl_FragCoord.xy)*2; if(texelFetch(tD,t0,0).x>.99999){ gl_FragColor=vec4(1.); return; } vec3 p=vpi(t0); vec2 c0=(vec2(t0)+.5)*px;
 vec3 a=vpi(t0+ivec2(1,0))-p,b=p-vpi(t0-ivec2(1,0)),c=vpi(t0+ivec2(0,1))-p,d=p-vpi(t0-ivec2(0,1)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
 float j=ign(gl_FragCoord.xy)*6.283, occ=0., R=.55; float rs=min(R*P[1][1]/-p.z*.5,.18);
 for(int i=0;i<NS;i++){ float f=(float(i)+.6)/float(NS), an=j+float(i)*2.39996; vec2 o=vec2(cos(an),sin(an))*rs*f*vec2(px.x/px.y,1.); vec3 q=vp(c0+o)-p; float l=max(length(q),1e-4); occ+=max(0.,dot(q/l,n)-.09-.0012*-p.z)*smoothstep(R*1.6,R*.2,l); }
 float ao=clamp(1.-occ/float(NS)*2.5,0.,1.);
 float cs=1.; if(sunOn>.01&&dot(n,sunV)>.02){ float jt=ign(gl_FragCoord.xy+7.); for(int i=0;i<9;i++){ vec3 q=p+n*.008+sunV*(float(i)+jt)*.024; vec4 s=P*vec4(q,1.); vec2 u=s.xy/s.w*.5+.5; vec3 oc=vp(u); float z=oc.z-q.z; if(z>.01&&z<.15&&dot(oc-p,n)>.012+.0022*-p.z){ cs=.45; break; } } }
 gl_FragColor=vec4(ao,cs,0.,1.); }`, { tD: { value: null }, iP: { value: camera.projectionMatrixInverse }, P: { value: camera.projectionMatrix }, sunV: { value: new THREE.Vector3() }, px: { value: new THREE.Vector2() }, sunOn: { value: 1 } }, { NS: Q.ao > 1 ? 18 : 11 });
    // one bounce of colour gathered from what is on screen: a red wall tints the floor beside it
    this.giM = M(`varying vec2 vUv; uniform sampler2D tC; uniform mat4 P; uniform vec2 px; ${REC}
void main(){ if(texture2D(tD,vUv).x>.99999){ gl_FragColor=vec4(0.); return; } vec3 p=vp(vUv), a=vp(vUv+vec2(px.x,0.))-p, b=p-vp(vUv-vec2(px.x,0.)), c=vp(vUv+vec2(0.,px.y))-p, d=p-vp(vUv-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)), g=vec3(0.); float j=ign(gl_FragCoord.xy)*6.283, R=1.7, rs=min(R*P[1][1]/-p.z*.5,.32);
 for(int i=0;i<14;i++){ float f=(float(i)+.5)/14., an=j+float(i)*2.39996; vec2 u=vUv+vec2(cos(an),sin(an))*rs*f*vec2(px.x/px.y,1.); if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) continue; vec3 q=vp(u)-p; float l=length(q); vec3 k=texture2D(tC,u).rgb; if(!(k.r+k.g+k.b<1e5)) continue; g+=min(k,vec3(2.5))*max(0.,dot(q/max(l,1e-3),n)-.06)*smoothstep(R*1.2,.1,l); }
 gl_FragColor=vec4(g/14.*2.2,1.); }`, { tC: { value: null }, tD: { value: null }, iP: { value: camera.projectionMatrixInverse }, P: { value: camera.projectionMatrix }, px: { value: new THREE.Vector2() } });
    this.rayM = M(`varying vec2 vUv; uniform sampler2D tC,tD; uniform vec2 sun; uniform float k; float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){ vec2 d=(sun-vUv)/22.; vec2 u=vUv+d*ign(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.; for(int i=0;i<22;i++){ if(texture2D(tD,u).x>.99999) { vec3 q=texture2D(tC,u).rgb; if(q.r+q.g+q.b<1e5) s+=min(q,vec3(3.))*w; } w*=.94; u+=d; } gl_FragColor=vec4(s/22.*k,1.); }`, { tC: { value: null }, tD: { value: null }, sun: { value: new THREE.Vector2() }, k: { value: 0 } });
    // volumetric light and fog: walk along every view ray through drifting mist and ask the sun's shadow map which steps are lit
    this.volM = M(`varying vec2 vUv; uniform sampler2D sm; uniform mat4 iV,sMat; uniform vec3 cam,sunW,sunC,amb; uniform float t,dens,on; ${REC}
#include <packing>
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ vec3 p=vp(vUv); float far=texture2D(tD,vUv).x>.99999?30.:min(length(p),30.); vec3 v=normalize((iV*vec4(normalize(p),0.)).xyz); float j=ign(gl_FragCoord.xy+fract(t*7.)*31.), L=0., A=0., T=1., st=far/float(VS); float g=dot(v,sunW), ph=.28+1.5*pow(max(g,0.),6.)+.35*g*g;
 for(int i=0;i<VS;i++){ vec3 w=cam+v*(float(i)+j)*st; float d=dens*exp(-max(w.y-cam.y+1.2,0.)*.22)*(.35+1.3*n3(w*.42+vec3(t*.12,-t*.03,t*.07))); vec4 q=sMat*vec4(w,1.); q.xyz/=q.w; float lit=1.; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.) lit=step(q.z-.0012,unpackRGBAToDepth(texture2D(sm,q.xy))); T*=exp(-d*st); L+=lit*d*st*T; A+=d*st*T; }
 gl_FragColor=vec4(sunC*L*ph*on+amb*A,1.-T); }`, { sm: { value: null }, sMat: { value: new THREE.Matrix4() }, iV: { value: camera.matrixWorld }, cam: { value: new THREE.Vector3() }, sunW: { value: new THREE.Vector3() }, sunC: { value: new THREE.Color() }, amb: { value: new THREE.Color() }, t: { value: 0 }, dens: { value: .02 }, on: { value: 1 }, tD: { value: null }, iP: { value: camera.projectionMatrixInverse } }, { VS: Q.vol || 8 });
    this.compM = M(`varying vec2 vUv; uniform sampler2D tC,tA,tR,tG,tV; uniform mat4 iV,prev; uniform vec3 fog,sunC,sunW,cam; uniform float dens,focus,dof,mb,aspect,uWet; uniform vec2 px; ${REC}
float lz(vec2 u){ return -vp(u).z; }
vec3 raw(vec2 u){ vec3 c=texture2D(tC,u).rgb; if(any(isnan(c))||any(isinf(c))||!(c.r+c.g+c.b<1e5)) return vec3(0.); return clamp(c,0.,16.); } // one bad pixel must never reach the bloom
vec3 shade(vec2 u){ vec3 c=raw(u); float d=texture2D(tD,u).x; if(d>.99999) return c; vec3 p=vp(u);
#ifdef AO
 float z=-p.z, ws=0.,ao=0.,cs=0.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 q=u+vec2(float(x),float(y))*px*2.; float w=1./(.02+abs(lz(q)-z)/z*8.); vec2 a=texture2D(tA,q).rg; ao+=a.r*w; cs+=a.g*w; ws+=w; } ao/=ws; cs/=ws; float L=dot(c,vec3(.3,.6,.1)); c*=mix(ao,1.,smoothstep(.8,5.,L)*.6)*mix(vec3(1.),vec3(.98,.93,.88),1.-ao); c*=cs;
#endif
#ifdef GI
 { float zz=-p.z, gw=0.; vec3 g=vec3(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 q=u+vec2(float(x),float(y))*px*5.; float w=1./(.02+abs(lz(q)-zz)/zz*8.); g+=texture2D(tG,q).rgb*w; gw+=w; } g/=gw; float l=max(c.r,max(c.g,c.b)); c+=g*(c/(l+.12))*.8; }
#endif
 vec3 w=(iV*vec4(p,1.)).xyz, v=w-cam; float D=length(v); v/=D; float hf=exp(-max(0.,(w.y+cam.y)*.5)*.09); float f=1.-exp(-D*dens*hf); float g=pow(max(dot(v,sunW),0.),5.); return mix(c,fog+sunC*g*.55,f); }
float coc(float z){ return clamp(abs(z-focus)/z*1.7-.12,0.,1.)*dof; }
void main(){ float z=lz(vUv); vec3 c=shade(vUv);
#ifdef DOF
 if(dof>.01){ float r=coc(z)*.0105, W=1.; vec3 s=c; float j=ign(gl_FragCoord.xy)*6.283; for(int i=0;i<20;i++){ float f=sqrt((float(i)+.5)/20.), a=float(i)*2.39996+j; vec2 o=vec2(cos(a),sin(a)*aspect)*f*.0105*dof; float zz=lz(vUv+o), cc=coc(zz)*.0105; float w=smoothstep(f*.0105*dof-.0012,f*.0105*dof+.0008,zz>z-.2?min(cc,max(r,.0001)):cc); vec3 k=min(shade(vUv+o),vec3(5.)); w*=1.+min(dot(k,vec3(.12)),1.); s+=k*w; W+=w; } c=s/W; }
#endif
#ifdef MB
 if(mb>.001&&dof<.02){ vec4 wp=iV*vec4(vp(vUv),1.); vec4 q=prev*wp; vec2 vel=(vUv-(q.xy/q.w*.5+.5))*mb*smoothstep(4.5,8.,z); float l=length(vel); vel*=min(1.,.03/max(l,1e-5)); if(l>.0008){ vec3 s=c; float j=ign(gl_FragCoord.xy); for(int i=0;i<6;i++) s+=raw(vUv-vel*((float(i)+j)/6.)); vec3 m=s/7.; c=mix(c,m+(c-raw(vUv)),smoothstep(.0008,.004,l)); } }
#endif
#ifdef VOL
 { vec4 s=vec4(0.); float ws=0.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 q=vUv+vec2(float(x),float(y))*px*5.; float w=1./(.02+abs(lz(q)-z)/z*6.); s+=texture2D(tV,q)*w; ws+=w; } s/=ws; if(!any(isnan(s))) c=c*(1.-s.a)+s.rgb; }
#endif
#ifdef RAYS
 c+=texture2D(tR,vUv).rgb;
#endif
 if(any(isnan(c))) c=vec3(0.); gl_FragColor=vec4(c,1.); }`, { tC: { value: null }, tA: { value: null }, tR: { value: null }, tG: { value: null }, tV: { value: null }, tD: { value: null }, iP: { value: camera.projectionMatrixInverse }, iV: { value: camera.matrixWorld }, prev: { value: this.prev }, fog: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunW: { value: new THREE.Vector3() }, cam: { value: new THREE.Vector3() }, dens: { value: .01 }, focus: { value: 5 }, dof: { value: 0 }, mb: { value: 0 }, aspect: { value: 1 }, px: { value: new THREE.Vector2() }, uWet: life.uWet }, { ...(Q.vol ? { VOL: 1 } : {}), ...(Q.ao ? { AO: 1 } : {}), ...(Q.gi ? { GI: 1 } : {}), ...(Q.dof ? { DOF: 1 } : {}), ...(Q.mb ? { MB: 1 } : {}), ...(Q.rays ? { RAYS: 1 } : {}) });
    this.outM = M(`varying vec2 vUv; uniform sampler2D tC; uniform float expo,t,lens,fade,sat,hit,flare,dark,asp,con; uniform vec2 res,sunP; uniform vec3 gLo,gHi;
float disc(vec2 p,float r,float s){ return smoothstep(r,r-s,length(p)); }
vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
void main(){ vec2 q=vUv-.5; float r2=dot(q,q); vec2 u=.5+q*(1.-lens*.09*(.5-r2)); vec2 ca=q*r2*.0055*lens; vec3 c=vec3(texture2D(tC,u+ca).r,texture2D(tC,u).g,texture2D(tC,u-ca).b);
 vec3 bl=(texture2D(tC,u+vec2(1.,0.)/res).rgb+texture2D(tC,u-vec2(1.,0.)/res).rgb+texture2D(tC,u+vec2(0.,1.)/res).rgb+texture2D(tC,u-vec2(0.,1.)/res).rgb)*.25; c=max(c+(c-bl)*.22,0.);
 if(flare>.01){ vec2 a=vec2(asp,1.), q0=(vUv-sunP)*a, m=(vec2(.5)-sunP); vec3 f=vec3(1.,.8,.5)*(.05/(length(q0)*7.+.12))*.5+vec3(1.,.7,.4)*exp(-abs(q0.y)*70.)*exp(-abs(q0.x)*3.2)*.16; f+=vec3(.5,.9,.6)*disc((vUv-sunP-m*.62)*a,.035,.02)*.05+vec3(.9,.5,.3)*disc((vUv-sunP-m*1.35)*a,.075,.01)*.035+vec3(.4,.6,1.)*disc((vUv-sunP-m*1.8)*a,.05,.03)*.05+vec3(1.,.6,.8)*disc((vUv-sunP-m*2.3)*a,.13,.015)*.022; c+=f*flare; }
 c=aces(c*expo*1.45); float L=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(L),c,sat); c*=mix(vec3(1.),gLo,(1.-smoothstep(0.,.45,L))*.8); c*=mix(vec3(1.),gHi,smoothstep(.35,1.,L)*.8); c=mix(vec3(.18),c,con);
 c*=1.-r2*.62; c=mix(c,vec3(.75,.06,.05),hit*r2*1.4); c*=mix(1.,.03+.5*smoothstep(.16,.0,r2),dark); c=mix(c,vec3(0.),fade); c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
 float g=fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9898,78.233)))*43758.5453); c+=(g-.5)*.022; gl_FragColor=vec4(c,1.); }`, { tC: { value: null }, expo: { value: 1 }, t: { value: 0 }, lens: { value: 1 }, fade: { value: 0 }, sat: { value: 1.03 }, con: { value: 1.04 }, gLo: { value: new THREE.Color(.95, 1, 1.05) }, gHi: { value: new THREE.Color(1.04, 1, .95) }, hit: { value: 0 }, flare: { value: 0 }, dark: { value: 0 }, asp: { value: 1 }, sunP: { value: new THREE.Vector2() }, res: { value: new THREE.Vector2() } });
    if (Q.bloom) { this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .26, .62, 1.15); }
    this.size(1, 1);
  }
  size(w, h) {
    this.w = w; this.h = h; const Q = this.Q, d = Math.min(devicePixelRatio || 1, Q.dpr) * this.scale, W = Math.max(2, Math.round(w * d)), H = Math.max(2, Math.round(h * d)); this.r.setPixelRatio(1); this.r.setSize(W, H, false);
    for (const k of ['rtS', 'rtA', 'rtR', 'rtG', 'rtV', 'rtC']) { this[k]?.depthTexture?.dispose(); this[k]?.dispose(); }
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }; this.rtS = new THREE.WebGLRenderTarget(W, H, { ...o, samples: Q.msaa, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) }); this.rtC = new THREE.WebGLRenderTarget(W, H, { ...o, depthBuffer: false });
    if (Q.ao) this.rtA = new THREE.WebGLRenderTarget(W >> 1, H >> 1, { depthBuffer: false }); if (Q.gi) { this.rtG = new THREE.WebGLRenderTarget(W >> 2 || 1, H >> 2 || 1, { ...o, depthBuffer: false }); this.giM.uniforms.px.value.set(2 / W, 2 / H); } if (Q.vol) this.rtV = new THREE.WebGLRenderTarget(W >> 2 || 1, H >> 2 || 1, { ...o, depthBuffer: false }); if (Q.rays) this.rtR = new THREE.WebGLRenderTarget(W >> 2 || 1, H >> 2 || 1, { ...o, depthBuffer: false }); this.bloom?.setSize(W, H);
    this.aoM.uniforms.px.value.set(1 / W, 1 / H); this.compM.uniforms.px.value.set(1 / W, 1 / H); this.compM.uniforms.aspect.value = W / H; this.outM.uniforms.res.value.set(W, H); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  pass(m, rt) { this.quad.material = m; this.r.setRenderTarget(rt); this.r.render(this.fsScene, this.fsCam); }
  /** adaptive resolution: hold the frame rate by trading pixels */
  adapt(dt) { this.ms += (dt * 1000 - this.ms) * .04; this.wait = (this.wait || 0) + dt; if (this.wait < 1.6 || this.lock) return; this.wait = 0; let s = this.scale; if (this.ms > 24) s = Math.max(.5, s * .86); else if (this.ms < 17.6 && s < 1) s = Math.min(1, s * 1.08); if (Math.abs(s - this.scale) > .02) { this.scale = s; this.size(this.w, this.h); } this.slow = this.ms > 34 && this.scale <= .5; }
  /** drop the costliest feature that is still on */
  lighten() { const Q = this.Q, d = this.compM.defines; if (Q.mirror || Q.gi) { Q.mirror = Q.gi = 0; delete d.GI; this.rtG?.dispose(); this.rtG = null; } else if (Q.ao) { Q.ao = 0; delete d.AO; this.rtA?.dispose(); this.rtA = null; } else if (Q.msaa) { Q.msaa = 0; Q.mb = 0; delete d.MB; } else return false; this.compM.needsUpdate = true; this.scale = .7; this.slow = false; this.ms = 20; this.wait = -2; this.size(this.w, this.h); return true; }
  render(dt, W, o) {
    const { r, camera: cam, Q } = this; this.t += dt; cam.updateMatrixWorld(); const c = this.compM.uniforms, sun = W.skyU.sun.value; r.setRenderTarget(this.rtS); r.render(this.scene, cam);
    const D = this.rtS.depthTexture; if (Q.ao) { const a = this.aoM.uniforms; a.tD.value = D; a.sunV.value.copy(sun).transformDirection(cam.matrixWorldInverse); a.sunOn.value = W.sun.intensity > .3 ? 1 : 0; this.pass(this.aoM, this.rtA); }
    if (Q.gi) { const g = this.giM.uniforms; g.tC.value = this.rtS.texture; g.tD.value = D; this.pass(this.giM, this.rtG); }
    if (Q.vol) { const u = this.volM.uniforms, L = W.sun, sm = L.shadow.map?.texture, day = Math.min(1, Math.max(0, W.sun.intensity / 2)); u.tD.value = D; u.sm.value = sm || null; u.sMat.value.copy(L.shadow.matrix); u.cam.value.copy(cam.position); u.sunW.value.copy(sun); u.sunC.value.copy(L.color).multiplyScalar(1.15 * day); u.amb.value.copy(W.fog).multiplyScalar(.55); u.on.value = sm && L.intensity > .05 ? 1 : 0; u.t.value = this.t; u.dens.value = o.indoor ? .03 : (.009 + (W.over || 0) * .016 + W.night * .006) * Math.min(2.4, o.haze ?? 1); this.pass(this.volM, this.rtV); }
    if (Q.rays) { const p = new THREE.Vector3().copy(cam.position).addScaledVector(sun, 100).project(cam), f = new THREE.Vector3(); cam.getWorldDirection(f); const k = Math.max(0, f.dot(sun)); const u = this.rayM.uniforms; u.tC.value = this.rtS.texture; u.tD.value = D; u.sun.value.set(p.x * .5 + .5, p.y * .5 + .5); u.k.value = k * k * .42 * (1 - W.night) * (1 - (W.over || 0)); if (u.k.value > .003) this.pass(this.rayM, this.rtR); else { r.setRenderTarget(this.rtR); r.clear(); } }
    c.tC.value = this.rtS.texture; c.tA.value = this.rtA?.texture; c.tR.value = this.rtR?.texture; c.tG.value = this.rtG?.texture; c.tV.value = this.rtV?.texture; c.tD.value = D; c.fog.value.copy(W.fog); c.sunC.value.copy(W.skyU.sunC.value).multiplyScalar(.55 * (1 - W.night * .8)); c.sunW.value.copy(sun); c.cam.value.copy(cam.position); c.dens.value = (.0075 + (W.over || 0) * .014 + W.night * .004) * (o.haze ?? 1) * (Q.vol ? .5 : 1); this.dofK += ((o.dof || 0) - this.dofK) * Math.min(1, dt * 5); c.dof.value = this.dofK; c.focus.value += ((o.focus || 5) - c.focus.value) * (o.cut ? 1 : Math.min(1, dt * 7)); if (o.cut) this.dofK = c.dof.value = o.dof || 0; c.mb.value = this.first || o.cut ? 0 : .5 * Math.min(1.5, .016 / Math.max(dt, .004));
    this.pass(this.compM, this.rtC); this.prev.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.first = false;
    if (this.bloom) { this.bloom.strength = .24 + W.night * .22; r.autoClear = true; this.bloom.render(r, null, this.rtC, dt, false); }
    const u = this.outM.uniforms; this.exp += ((o.indoor ? W.expo * 1.55 : W.expo) - this.exp) * Math.min(1, dt * 1.8); u.expo.value = this.exp; u.tC.value = this.rtC.texture; u.t.value = this.t; this.fade += ((o.fade || 0) - this.fade) * Math.min(1, dt * 7); u.fade.value = this.fade; u.hit.value = o.hit || 0; { const G0 = GRADE[W.R.kind === 'room' ? 'room' : W.id] || GRADE.mohalla, k = o.cut ? 1 : Math.min(1, dt * 2), nt = W.night, a = G0[0], b = G0[1]; TC.setRGB(a[0] * (1 - nt * .1), a[1], a[2] * (1 + nt * .1)); u.gLo.value.lerp(TC, k); TC.setRGB(b[0], b[1], b[2] * (1 + nt * .06)); u.gHi.value.lerp(TC, k); u.sat.value += (G0[2] - u.sat.value) * k; u.con.value += (G0[3] - u.con.value) * k; } u.flare.value = o.flare || 0; u.dark.value = o.dark || 0; u.asp.value = this.w / this.h; if (o.sunP) u.sunP.value.set(o.sunP.x * .5 + .5, o.sunP.y * .5 + .5); this.pass(this.outM, null);
  }
}

/** Standing water: a true mirrored render of the street, seen through a puddle mask, with ripples. */
export function puddles(Q) {
  const m = new Reflector(new THREE.PlaneGeometry(9.6, 52), { textureWidth: 1024 * Q.mirror, textureHeight: 1024 * Q.mirror, clipBias: .003, multisample: 0, shader: {
    name: 'puddle', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uWet: { value: 0 }, uTime: { value: 0 } },
    vertexShader: 'uniform mat4 textureMatrix; varying vec4 vU; varying vec3 vW; void main(){ vU=textureMatrix*vec4(position,1.); vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uWet,uTime; varying vec4 vU; varying vec3 vW; float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
void main(){ float pud=smoothstep(.52,.68,n2(vW.xz*.55)*.65+n2(vW.xz*1.9)*.35)*uWet; if(vW.x<-2.55||vW.x>6.7||(vW.x>2.6&&(vW.z<2.6||vW.z>8.5))) discard; vec2 rp=vW.xz*7.,id=floor(rp),f=fract(rp)-.5; float ph=fract(uTime*1.3+h21(id)),d=length(f),ring=sin((d-ph*.5)*50.)*smoothstep(.06,0.,abs(d-ph*.5))*(1.-ph); vec2 o=f/max(d,.01)*ring*.035+(vec2(n2(vW.xz*3.+uTime),n2(vW.xz*3.1-uTime))-.5)*.02*(1.-pud*.6); vec3 v=normalize(cameraPosition-vW); float fr=.06+.94*pow(1.-max(v.y,0.),4.); vec4 u=vU; u.xy+=o*u.w; vec3 c=texture2DProj(tDiffuse,u).rgb; float film=uWet*.22; gl_FragColor=vec4(c,clamp(fr*(pud+film)*1.15,0.,.92)); }` } });
  m.rotation.x = -Math.PI / 2; m.position.set(2.2, .02, 1.5); m.material.transparent = true; m.material.depthWrite = false; m.renderOrder = 2; m.visible = false; m.material.uniforms.uWet = life.uWet; m.material.uniforms.uTime = life.uTime; return m;
}
