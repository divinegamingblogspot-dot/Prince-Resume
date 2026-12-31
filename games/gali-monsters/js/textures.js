// Physically based surface textures (colour, normal, roughness), painted by code at load. No image files.
import * as THREE from 'three';
import { life } from './sdf.js';
const H = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const N = (x, y, p) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const m = (a) => ((a % p) + p) % p, a = H(m(i), m(j)), b = H(m(i + 1), m(j)), c = H(m(i), m(j + 1)), d = H(m(i + 1), m(j + 1)); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const F = (u, v, f, o = 4) => { let s = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { s += a * N(u * f, v * f, f); t += a; f *= 2; a *= .5; } return s / t; };
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mx = (a, b, t) => a + (b - a) * t;

const R = { // u,v -> [height, r, g, b, roughness]
  plaster(u, v) { const n = F(u, v, 5), f = F(u, v, 40, 3), p = ss(.665, .7, F(u + .3, v, 7, 5)) * .8, st = F(u * 1, v * .12 + .2, 24, 2), c = .92 + .1 * n - .1 * ss(.5, .9, st); return [.6 + f * .12 - p * .28 + n * .1, mx(c, .74 + f * .16, p), mx(c, .67 + f * .14, p), mx(c, .59 + f * .12, p), .78 + .16 * f + .05 * p]; },
  brick(u, v) { const r = Math.floor(v * 12), x = u * 5 + (r % 2) * .5, i = Math.floor(x), fx = x - i, fy = v * 12 - r, e = Math.min(ss(0, .05, fx) * ss(1, .95, fx), ss(0, .13, fy) * ss(1, .87, fy)), k = H(((i % 5) + 5) % 5, r), n = F(u, v, 32, 3), g = .75 + k * .4 + n * .2 - .1; return [e * .7 + n * .2, mx(.62, .62 * g, e), mx(.57, .29 * g, e), mx(.5, .2 * g, e), .85 + n * .1]; },
  paver(u, v) { const r = Math.floor(v * 4), w = 3 + (r % 2), x = u * w + (r % 2) * .37, i = Math.floor(x), fx = x - i, fy = v * 4 - r, a = .018 * w / 3, e = Math.min(ss(0, a, fx) * ss(1, 1 - a, fx), ss(0, .024, fy) * ss(1, .976, fy)), k = H(((i % w) + w) % w, r + 7), n = F(u, v, 24, 4), m = F(u, v, 6, 3), g = .8 + k * .28 + n * .24 - .12; return [e * .55 + n * .22 + k * .08, mx(.24, (.58 + k * .06) * g, e), mx(.2, (.45 + k * .03) * g, e), mx(.16, .37 * g, e) + m * .02, .7 + n * .2 - m * .12]; },
  tile(u, v) { const x = u * 4, y = v * 4, i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, e = Math.min(ss(0, .02, fx) * ss(1, .98, fx), ss(0, .02, fy) * ss(1, .98, fy)), n = F(u, v, 30, 3), d = Math.abs(fx - .5) + Math.abs(fy - .5), pat = d < .2 ? 2 : d < .27 ? 1 : (i + j) % 2 ? 0 : 3, C = [[.62, .2, .13], [.93, .87, .74], [.12, .33, .36], [.86, .78, .62]][pat], g = .86 + n * .22; return [e * .5 + n * .04, mx(.3, C[0] * g, e), mx(.27, C[1] * g, e), mx(.23, C[2] * g, e), .3 + n * .22 + (1 - e) * .4]; },
  wood(u, v) { const q = Math.floor(u * 5), fu = u * 5 - q, e = ss(0, .03, fu) * ss(1, .97, fu), g = N(u * 60 + F(u, v, 4, 2) * 5, v * 5 + q * 3, 1e6 | 0), n = F(u, v, 48, 2), k = .75 + H(q, 3) * .35, c = k * (.7 + g * .35 + n * .1); return [e * .4 + g * .22 + n * .1, c * .95, c * .9, c * .85, .52 + g * .25]; },
  metal(u, v) { const w = Math.sin(u * Math.PI * 24) * .5 + .5, n = F(u, v, 6, 5), r = ss(.56, .68, n), f = F(u, v, 50, 2); return [w * .8 + r * .06, mx(.9 + f * .08, .45, r), mx(.9 + f * .08, .27, r), mx(.9 + f * .08, .16, r), mx(.42 + f * .1, .85, r)]; },
  concrete(u, v) { const n = F(u, v, 5, 5), f = F(u, v, 60, 2), c = .62 + n * .26 + f * .08, k = ss(.012, .0, Math.abs(F(u + .1, v, 4, 5) - .5)) * .5; return [.5 + f * .2 + n * .15 - k * .4, c - k * .3, c * .97 - k * .3, c * .91 - k * .3, .8 + f * .15]; },
  sand(u, v) { const n = F(u, v, 5, 4), f = F(u, v, 90, 2), r = .5 + .5 * Math.sin((v * 26 + n * 5) * 6.283); return [r * .5 * (.4 + n) + f * .3, .80 + .14 * n + .08 * f - .05 * r, .72 + .14 * n + .08 * f - .05 * r, .60 + .12 * n + .07 * f - .05 * r, .93]; },
  ground(u, v) { const n = F(u, v, 6, 5), f = F(u, v, 60, 3), g = ss(.42, .58, n); return [n * .4 + f * .4, mx(.46, .27, g) * (.75 + f * .5), mx(.35, .36, g) * (.75 + f * .5), mx(.22, .13, g) * (.75 + f * .5), .95]; },
  weave(u, v) { const x = u * 16, y = v * 16, i = Math.floor(x), j = Math.floor(y), o = (i + j) % 2, a = Math.sin((x - i) * Math.PI), b = Math.sin((y - j) * Math.PI), h = o ? a * .7 + b * .3 : b * .7 + a * .3, c = .55 + h * .4, s = Math.floor(i / 4) % 2 ? 1 : 0; return [h, s ? c * .95 : c, s ? c * .84 : c * .42, s ? c * .64 : c * .22, .85]; },
  bark(u, v) { const g = N(u * 14 + F(u, v, 5, 3) * 3, v * 3, 14), n = F(u, v, 40, 3), c = .32 + g * .4 + n * .15; return [g * .8 + n * .2, c * .95, c * .8, c * .64, .92]; },
  smooth(u, v) { const n = F(u, v, 12, 4); const c = .94 + n * .08; return [.5 + n * .1, c, c, c, .8 + n * .15]; },
};
export const SCALE = { plaster: 3.2, brick: 1.25, paver: 2.6, tile: 1.7, wood: 1.3, metal: 1.1, concrete: 2.6, ground: 3.4, sand: 2.8, weave: .75, bark: 1.4, smooth: 1.5 };
const NS = { plaster: 1.3, brick: 2.4, paver: 2.6, tile: .9, wood: 1.1, metal: 2.2, concrete: 1.1, ground: 2, sand: .9, weave: 1.7, bark: 3, smooth: .3 };
const BASE = { smooth: { roughness: .62 }, tile: { envMapIntensity: 1.1 }, metal: { metalness: .55 } };

export function makeTex(name, size) {
  const f = R[name], n = size * size, h = new Float32Array(n), c = new Uint8Array(n * 4), nm = new Uint8Array(n * 4), rg = new Uint8Array(n * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x, q = f((x + .5) / size, (y + .5) / size); h[i] = q[0]; for (let a = 0; a < 3; a++) c[i * 4 + a] = Math.min(255, Math.max(0, q[a + 1] * 255)); c[i * 4 + 3] = 255; rg[i * 4 + 1] = Math.min(255, q[4] * 255); rg[i * 4 + 3] = 255; rg[i * 4] = 255; }
  const k = NS[name] * size / 256;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x, X = (a) => (a + size) % size, dx = (h[y * size + X(x - 1)] - h[y * size + X(x + 1)]) * k, dy = (h[X(y - 1) * size + x] - h[X(y + 1) * size + x]) * k, l = 1 / Math.hypot(dx, dy, 1); nm[i * 4] = (dx * l * .5 + .5) * 255; nm[i * 4 + 1] = (dy * l * .5 + .5) * 255; nm[i * 4 + 2] = (l * .5 + .5) * 255; nm[i * 4 + 3] = Math.max(0, Math.min(255, (h[i] - .1) / .85 * 255)); }
  const T = (d, s) => { const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (s) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  return { map: T(c, 1), normalMap: T(nm), roughnessMap: T(rg) };
}

// Weather and ageing shared by every building surface: rain darkens and glosses, dust climbs the walls, corners pick up dirt.
export function worldFX(m, { grime = 1, deep = 0 } = {}) {
  m.onBeforeCompile = (s) => {
    s.uniforms.uWet = life.uWet; s.uniforms.uTime = life.uTime; s.uniforms.uSnow = life.uSnow; s.uniforms.uHome = life.uHome;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; varying vec3 vWn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz; vWn=normalize(mat3(modelMatrix)*normal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWp; varying vec3 vWn; uniform float uWet,uTime,uSnow,uHome;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float indoor(vec3 p){ float a=step(-15.,p.x)*step(p.x,-9.6)*step(-4.9,p.z)*step(p.z,6.9); float b=step(-9.6,p.x)*step(p.x,-2.95)*step(-4.9,p.z)*step(p.z,-1.6); return clamp(a+b,0.,1.)*step(p.y,3.05)*uHome; }
float gWet,gPud;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
{ float up=clamp(vWn.y,0.,1.), nn=n2(vWp.xz*1.3+vWp.y)*.6+n2(vWp.xz*4.+vWp.y*3.)*.4; gWet=uWet*(1.-indoor(vWp)); gPud=gWet*smoothstep(.52,.68,n2(vWp.xz*.55)*.65+n2(vWp.xz*1.9)*.35)*step(.9,up);
  ${grime ? `float wall=1.-abs(vWn.y); float splash=smoothstep(.95,.0,vWp.y+nn*.55-.1)*wall*step(-.1,vWp.y); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.5,.42,.34),splash*.6);
  float streak=n2(vec2((vWp.x+vWp.z)*3.2,vWp.y*.22))*n2(vec2((vWp.x+vWp.z)*9.,vWp.y*.5)); diffuseColor.rgb*=1.-wall*smoothstep(.28,.6,streak)*.28;
  diffuseColor.rgb*=mix(1.,.86+.24*nn,up);` : ''}
  float w=gWet*(.55+.45*up); diffuseColor.rgb*=1.-.42*w; roughnessFactor=mix(roughnessFactor,roughnessFactor*.38,w); roughnessFactor=mix(roughnessFactor,.05,gPud); diffuseColor.rgb*=1.-.35*gPud;
  if(uSnow>0.){ float sn=smoothstep(.45,.72,vWn.y+(n2(vWp.xz*2.3)-.5)*.35+(n2(vWp.xz*11.)-.5)*.15)*uSnow; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.96)*(.93+.1*n2(vWp.xz*7.)),sn); roughnessFactor=mix(roughnessFactor,.72,sn); gWet*=1.-sn; } }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 flatN=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); vec2 rp=vWp.xz*7.; vec2 id=floor(rp),f=fract(rp)-.5; float ph=fract(uTime*1.3+h21(id)),d=length(f); float ring=sin((d-ph*.5)*50.)*smoothstep(.06,0.,abs(d-ph*.5))*(1.-ph);
  normal=normalize(mix(normal,flatN,gPud)+(viewMatrix*vec4(vec3(f.x,0.,f.y)/max(d,.01)*ring*.35*gPud*uWet,0.)).xyz); }`);
    if (deep) { // parallax: march the view ray into the height map kept in the normal map's alpha
      const C = THREE.ShaderChunk, sub = (n) => C[n].replace(/v(Map|NormalMap|RoughnessMap)Uv/g, 'pUv'); s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `vec2 pUv=vMapUv; { vec3 an=abs(vWn), V=normalize(vWp-cameraPosition); vec3 d3=an.x>an.y&&an.x>an.z?vec3(V.z,V.y,an.x>0.?abs(V.x):0.):an.y>an.z?vec3(V.x,V.z,abs(V.y)):vec3(V.x,V.y,abs(V.z)); float dist=length(vWp-cameraPosition), k=${deep.toFixed(4)}*smoothstep(9.,3.,dist); if(k>.0003){ vec2 st=d3.xy/max(d3.z,.28)*k/8.; float h=1.,l=1.; for(int i=0;i<8;i++){ h=texture2D(normalMap,pUv).a; if(h>=l) break; l-=.125; pUv+=st; } } }\n` + sub('map_fragment')).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', sub('normal_fragment_maps')).replace('#include <roughnessmap_fragment>', sub('roughnessmap_fragment')); }
  };
  m.customProgramCacheKey = () => 'world' + grime + deep; return m;
}
export function makeMaterials(size, deep) {
  const DEEP = deep ? { brick: .022, paver: .016 } : {};
  const M = {}; for (const k in R) { M[k] = worldFX(new THREE.MeshStandardMaterial({ vertexColors: true, ...makeTex(k, k === 'smooth' ? 128 : size), envMapIntensity: .8, ...BASE[k] }), { deep: DEEP[k] || 0 }); if (BASE[k]?.roughness) M[k].roughness = BASE[k].roughness; }
  M.steel = worldFX(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: .24 }), { grime: 0 });
  M.clay = worldFX(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, normalMap: M.concrete.normalMap }), { grime: 0 });
  M.gloss = worldFX(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .35, clearcoat: .6, clearcoatRoughness: .15 }), { grime: 0 });
  M.glass = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .06, metalness: .1, envMapIntensity: 1.8, clearcoat: 1 });
  M.lamp = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: '#fff', roughness: .5 }); M.lamp.onBeforeCompile = (s) => { s.uniforms.uNight = M.lamp.userData.night; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance=vColor.rgb*uNight;'); }; M.lamp.userData.night = { value: 0 };
  return M;
}
