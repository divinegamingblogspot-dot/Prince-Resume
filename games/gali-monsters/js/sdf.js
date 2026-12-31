// Turns sculpted data into meshes and gives every living thing one physically based material.
import * as THREE from 'three';
import { sculptData, mergeData } from './core.js';
export { cap, ell, box, cyl, tor, hex } from './core.js';

export function toGeometry(d) {
  const g = new THREE.BufferGeometry(), A = (n, a, s) => a && g.setAttribute(n, new THREE.BufferAttribute(a, s)); A('position', d.pos, 3); A('normal', d.nor, 3); A('color', d.col, 3); A('aData', d.data, 3); A('aRest', d.rest, 3); A('aT', d.aT, 4); A('skinIndex', d.si, 4); A('skinWeight', d.sw, 4); g.setIndex(new THREE.BufferAttribute(d.idx, 1));
  if (d.morph) { g.morphTargetsRelative = true; g.morphAttributes.position = d.morph.map(a => new THREE.BufferAttribute(a, 3)); } return g;
}
export const sculpt = (prims, cell, idx, colorFn) => toGeometry(sculptData(prims, cell, idx, colorFn));

// One physically based material for every living thing: skin scatter, pores, weave, folds, glow.
export const life = { uTime: { value: 0 }, uWet: { value: 0 }, uSnow: { value: 0 }, uHome: { value: 1 } };
export function livingMaterial(opts = {}) {
  const { hair = false, cloth = false, bump = 1, ...rest } = opts;
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .72, sheen: hair ? 0 : .35, sheenRoughness: .5, sheenColor: new THREE.Color(.5, .42, .38), envMapIntensity: .8, ...rest });
  if (hair) { m.roughness = .62; m.envMapIntensity = .45; m.defines = { ...m.defines, HAIR: 1 }; }
  if (cloth) m.defines = { ...m.defines, CLOTH: 1 };
  m.userData.glow = { value: 1 }; m.userData.hue = { value: 0 };
  m.onBeforeCompile = (s) => {
    s.uniforms.uWet = life.uWet; s.uniforms.uGlow = m.userData.glow; s.uniforms.uHue = m.userData.hue; s.uniforms.uBump = { value: bump };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aData; attribute vec3 aRest; varying vec3 vData; varying vec3 vRest;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvData=aData; vRest=aRest;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vData; varying vec3 vRest; uniform float uWet,uGlow,uBump,uHue;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
#ifdef CLOTH
float rg(float v,float k){ return pow(1.-abs(v*2.-1.),k); }
float fd(vec3 p){ float lo=smoothstep(.93,.80,p.y), w=vn(p*5.)*1.6, m=smoothstep(.40,.70,vn(p*vec3(6.,4.,6.)+3.)), up=0., dn=0.; if(lo<1.) up=rg(vn(vec3(p.x*15.+w,p.y*10.+w*.6,p.z*15.+w)),3.)*.35*m+rg(vn(vec3(p.x*24.-p.y*18.,p.y*15.+p.x*12.,p.z*22.)+w),4.)*.35*m; if(lo>0.) dn=rg(vn(vec3(p.x*30.+w,p.y*2.4,p.z*30.+w)),2.5)*.75; return mix(up,dn,lo); }
#endif
vec3 gn(vec3 p){float a=vn(p);return vec3(vn(p+vec3(.35,0,0))-a,vn(p+vec3(0,.35,0))-a,vn(p+vec3(0,0,.35))-a);}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness; float skin=vData.x, gloss=vData.z;
#ifdef CLOTH
if(uHue!=0.&&vData.x<.5){
#else
if(uHue!=0.){
#endif
 vec3 k=vec3(.57735); float c=cos(uHue),s=sin(uHue); diffuseColor.rgb=max(diffuseColor.rgb*c+cross(k,diffuseColor.rgb)*s+k*dot(k,diffuseColor.rgb)*(1.-c),0.)*1.1; }
#ifndef HAIR
 roughnessFactor=mix(roughnessFactor,.46+.16*vn(vRest*90.),skin); roughnessFactor=mix(roughnessFactor,.22,gloss);
 diffuseColor.rgb*=mix(1.,.93+.12*vn(vRest*14.)+.04*vn(vRest*160.),skin);            // tone variation, tiny marks
 diffuseColor.rgb*=mix(.93+.12*vn(vRest*vec3(210.,60.,210.)),1.,max(skin,gloss));     // woven thread
 #ifdef CLOTH
 float fd0=fd(vRest); diffuseColor.rgb*=mix(.93+.12*fd0,1.,max(skin,gloss));
 #endif
#else
 float st=vn(vec3(vRest.x*260.,vRest.y*9.,vRest.z*260.)); diffuseColor.rgb*=.82+.36*st; roughnessFactor+=.2*(st-.5);
#endif
 roughnessFactor=mix(roughnessFactor,roughnessFactor*.55,uWet); diffuseColor.rgb*=mix(1.,.8,uWet*(1.-skin));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ float nearF=smoothstep(9.,1.5,length(vViewPosition));
  vec3 fine=gn(vRest*mix(130.,330.,skin))*mix(.13,.13,skin)*nearF; vec3 fold=gn(vRest*vec3(13.,7.,13.))*.42*(1.-skin)*(1.-gloss);
  #ifdef CLOTH
  { float e=.004; vec3 g3=vec3(fd(vRest+vec3(e,0.,0.))-fd0,fd(vRest+vec3(0.,e,0.))-fd0,fd(vRest+vec3(0.,0.,e))-fd0)/e; fold=clamp(g3*.013,-.5,.5)*(1.-skin)*(1.-gloss); }
  #endif
  #ifdef HAIR
  fine=gn(vec3(vRest.x*240.,vRest.y*7.,vRest.z*240.))*.8*nearF; fold=vec3(0.);
  #endif
  normal=normalize(normal-(viewMatrix*vec4((fine+fold)*uBump,0.)).xyz); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*vData.y*uGlow;')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
#ifdef HAIR
{ vec3 L=directionalLights[0].direction, Hv=normalize(L+normalize(vViewPosition)), Tn=normalize((viewMatrix*vec4(0.,-1.,.25,0.)).xyz); Tn=normalize(Tn-normal*dot(Tn,normal)+normal*(vn(vec3(vRest.x*260.,vRest.y*9.,vRest.z*260.))-.5)*.35);
  float th=dot(Tn,Hv), lit=smoothstep(-.1,.5,dot(normal,L)); float sp=pow(sqrt(max(0.,1.-th*th)),90.)*.05+pow(sqrt(max(0.,1.-(th+.12)*(th+.12))),24.)*.012; reflectedLight.directSpecular+=sp*lit*directionalLights[0].color*vec3(1.,.86,.7); }
#else
{ float ndl=dot(normal,directionalLights[0].direction); float wrap=smoothstep(-.45,.5,ndl)-clamp(ndl,0.,1.);
  reflectedLight.directDiffuse+=max(wrap,0.)*skin*directionalLights[0].color*diffuseColor.rgb*vec3(.15,.055,.035); // blood-red light bleed
  float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.)*clamp(dot(-normalize(vViewPosition),directionalLights[0].direction)*.5+.5,0.,1.);
  reflectedLight.directDiffuse+=rim*skin*directionalLights[0].color*vec3(.12,.05,.035); }
#endif
#endif`);
  };
  m.customProgramCacheKey = () => 'life' + hair + cloth;
  return m;
}

/** Skinned creature from bones [name,parent,x,y,z] + shapes. */
export function creature({ bones, prims, cell, mat, colorFn, parts, geo: ready }) {
  const idx = {}, list = bones.map(([n], i) => { idx[n] = i; const b = new THREE.Bone(); b.name = n; return b; });
  bones.forEach(([n, p, x, y, z], i) => { const par = p ? bones[idx[p]] : null; list[i].position.set(x - (par ? par[2] : 0), y - (par ? par[3] : 0), z - (par ? par[4] : 0)); if (par) list[idx[p]].add(list[i]); });
  const geo = ready || toGeometry(mergeData((parts || [{ prims, cell, colorFn }]).map(p => sculptData(p.prims, p.cell, idx, p.colorFn)))), mesh = new THREE.SkinnedMesh(geo, mat || livingMaterial());
  mesh.add(list[0]); mesh.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(list)); mesh.castShadow = mesh.receiveShadow = true;
  geo.computeBoundingSphere(); mesh.boundingSphere = geo.boundingSphere.clone(); mesh.boundingSphere.radius *= 1.6; // cheap culling volume
  const rest = Object.fromEntries(bones.map(([n, , x, y, z]) => [n, new THREE.Vector3(x, y, z)]));
  return { mesh, bones: Object.fromEntries(list.map(b => [b.name, b])), rest };
}

/** Strand material: strand-level highlight, wind, damp darkening. */
export function strandMaterial({ sway = .12, spec = 1 } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6, side: THREE.DoubleSide, envMapIntensity: .5 }); m.userData.hue = { value: 0 };
  m.onBeforeCompile = (s) => { s.uniforms.uTime = life.uTime; s.uniforms.uWet = life.uWet; s.uniforms.uHue = m.userData.hue; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aT; uniform float uTime,uWet; varying float vT; varying vec3 vDir;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvT=aT.x; vDir=normalize(normalMatrix*aT.yzw); { float w=sin(uTime*2.3+position.x*30.+position.y*20.)*.6+sin(uTime*5.1+position.z*50.)*.4; transformed+=vec3(.7,.1,.4)*w*aT.x*aT.x*${(sway * .03).toFixed(5)}*(1.-uWet*.8); transformed-=normal*aT.x*uWet*.006; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vT; varying vec3 vDir; uniform float uWet,uHue;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(uHue!=0.){ vec3 k=vec3(.57735); float c=cos(uHue),q=sin(uHue); diffuseColor.rgb=max(diffuseColor.rgb*c+cross(k,diffuseColor.rgb)*q+k*dot(k,diffuseColor.rgb)*(1.-c),0.)*1.1; } diffuseColor.rgb*=1.-.35*uWet; roughnessFactor*=1.-.45*uWet;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 L=directionalLights[0].direction, H=normalize(L+normalize(vViewPosition)); float t=dot(normalize(vDir),H), sp=pow(sqrt(max(0.,1.-t*t)),70.)*smoothstep(-.1,.5,dot(normal,L)); reflectedLight.directSpecular+=sp*${(.09 * spec).toFixed(3)}*directionalLights[0].color*(vec3(.5)+diffuseColor.rgb)*(1.+uWet); }
#endif`); }; m.customProgramCacheKey = () => 'strand' + sway + spec; return m;
}
