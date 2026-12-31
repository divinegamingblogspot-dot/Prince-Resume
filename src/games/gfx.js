/* Look and lighting for the 3D games: toon shading, outlines, sky, water, particles, bloom and grading, quality levels. */
import * as THREE from 'three';
import { sculpt, lookFor, goldFor, swayLine } from './look.js';
import { bindOf } from './dress.js';
import { weave } from './cloth.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { surface, kindOf, real, fine as grain, wetTime, skyLow, skyHigh, STYLE } from './surface.js';
import { WorldLight, POWER, Grade, Upscale, lutFor } from './post.js';
import { opts, onOpt } from './opts.js';
import { addStrands } from './strands.js';
import { createCascades } from './shadows.js';
import { mirrorSize, seaMirror } from './plus/vivid.js';
/* glowing dots are sized for the picture that is really drawn, not for the one the upscaler makes of it */
export const dots = { value: 1 };

const rnd = (a, b) => a + Math.random() * (b - a);
export const time = { value: 0 };

/* soft cel shading steps */
const ramp = (steps) => { const t = new THREE.DataTexture(new Uint8Array(steps.flatMap((v) => [v, v, v, 255])), steps.length, 1); t.needsUpdate = true; t.minFilter = t.magFilter = THREE.LinearFilter; return t; };
const WORLD_RAMP = ramp([110, 120, 185, 215, 245, 255]);
const SKIN_RAMP = ramp([168, 172, 182, 214, 246, 255, 255, 255]);

/* a bright edge where the surface turns away from the camera */
function rim(m, color, strength, power = 3, kind = 0) {
  const as = m.side === THREE.DoubleSide ? 'leaf' : 'world';
  m.onBeforeCompile = (s) => {
    surface(s, as, kind);
    s.uniforms.rimColor = { value: new THREE.Color(color) };
    s.fragmentShader = 'uniform vec3 rimColor;\n' + s.fragmentShader.replace('#include <opaque_fragment>',
      `outgoingLight += rimColor * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${power.toFixed(1)}) * ${strength.toFixed(2)} * (1. - mkReal * .82);\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => as + 'rim' + strength + '_' + power;
  return m;
}

/* kind: what it is made of, when the colour alone would say the wrong thing (see kindOf) */
export function toon({ kind, ...params }, flat = true, edge = .22) {
  const m = new THREE.MeshToonMaterial(Object.assign({ gradientMap: WORLD_RAMP }, params));
  m.flatShading = flat;
  m.userData.kind = kind != null ? kind : params.color ? kindOf(params.color) : 0; return rim(m, '#cfe4ff', edge, 3, m.userData.kind);
}

/* dark line around a mesh, a constant width on screen */
export function outlineMaterial(width = .0019) {
  const m = new THREE.MeshBasicMaterial({ color: '#3a1c2c', side: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
    #ifdef USE_SKINNING
      vec3 oN = normalize(normalMatrix * objectNormal);
    #else
      vec3 oN = normalize(normalMatrix * normal);
    #endif
    gl_Position.xy += normalize((projectionMatrix * vec4(oN, 0.0)).xy + 1e-5) * ${width.toFixed(5)} * min(gl_Position.w, 9.0);`);
  };
  m.customProgramCacheKey = () => 'outline' + width;
  return m;
}

/* the look of every person: shapes corrected once, then painted materials and a fine ink outline */
export function styleAiko(model) {
  if (!model.userData.person) sculpt(model);
  if (model.userData.person === 'aiko') weave(model, bindOf, model.userData.wear);
  const ctx = Object.assign({}, model.userData, { flow: { value: new THREE.Vector3() }, step: { value: 0 }, flexA: { value: new THREE.Vector4() }, flexB: { value: new THREE.Vector4() }, pupil: { value: 1 }, fold: { value: new THREE.Vector3() }, damp: { value: 0 }, /* earrings (x, z) and pendant (x, z) */ swing: { value: new THREE.Vector4() } }), made = new Map(), line = outlineMaterial(), meshes = [], ramps = { skin: SKIN_RAMP, world: WORLD_RAMP };
  for (const k of ['fold', 'damp', 'flexA', 'flexB', 'pupil', 'swing']) Object.defineProperty(model.userData, k, { value: ctx[k], enumerable: false, configurable: true });
  model.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const old = o.material, name = old.name || '', key = /Blush|Lashes|Teeth|Tongue|^Eyes|Petal/.test(name) || /^Gold/.test(name) && !/^OUTFIT_/.test(o.name) ? old : o;
    if (!made.has(key)) {
      let m;
      if (/^Gold/.test(name)) { m = goldFor(o, old, ctx); m.emissive = new THREE.Color('#ffb338'); m.emissiveIntensity = .25; }
      else if (!(m = lookFor(o, old, ramps, ctx))) {
        const face = /Blush|Teeth|Tongue/.test(name);
        m = new THREE.MeshToonMaterial({ name, color: old.color.clone(), map: old.map, gradientMap: face ? SKIN_RAMP : WORLD_RAMP, transparent: old.transparent, depthWrite: old.depthWrite, side: old.side, alphaTest: old.alphaTest, vertexColors: old.vertexColors });
        m.emissive = new THREE.Color(m.map ? '#ffffff' : old.color); m.emissiveMap = m.map; m.emissiveIntensity = face ? .16 : .1;
      }
      made.set(key, m);
    }
    o.material = made.get(key);
    if (/Skin|Hair|Outfit|Trim|tuft|_Top|_Legs|_Boots|Shoes|Coat|Scarf|Gown|Veil|Armour|Cape|Bag/.test(name) && !/^Gold/.test(name) || /^OUTFIT_/.test(o.name) && !/^Gold|Jewel/.test(name) && ctx.person === 'aiko') {
      const ink = swayLine(line, o.material, o), l = o.isSkinnedMesh ? new THREE.SkinnedMesh(o.geometry, ink) : new THREE.Mesh(o.geometry, ink);
      if (o.isSkinnedMesh) l.bind(o.skeleton, o.bindMatrix);
      if (o.morphTargetInfluences) l.morphTargetInfluences = o.morphTargetInfluences;
      l.frustumCulled = false; l.userData.outline = true; l.userData.skinLine = /Skin/.test(name); o.add(l); /* as a child it hides and shows with its mesh */
    }
  }
  if (ctx.person === 'aiko') for (const o of meshes) if (o.isSkinnedMesh && /^HAIR_/.test(o.name) && o.material.name === 'Hair') { const f = addStrands(o); if (f) f.visible = grain.value > 0 && opts().strands; }
}

/* gradient sky with sun or moon and, at night, stars */
export function makeSky(low, high, sunColor, night) {
  const uniforms = { low: { value: low }, high: { value: new THREE.Color(high) }, sunColor: { value: new THREE.Color(sunColor) }, sunDir: { value: new THREE.Vector3(-.35, .28, .9).normalize() }, night: { value: night }, time };
  const material = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms,
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 low, high, sunColor, sunDir; uniform float night, time; varying vec3 d;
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
      /* now and then a falling star */
      if (night > .5) { float turn = floor(time / 5.), run = fract(time / 5.) * 3.4; vec3 a = normalize(vec3(sin(turn * 12.9), .75 + .3 * sin(turn * 7.3), cos(turn * 5.7))), b = normalize(cross(a, vec3(.3, 1., .2))); vec3 head = normalize(a + b * (run - .4) * .9 - vec3(0., run * .28, 0.)); vec3 back = normalize(b * .9 - vec3(0., .28, 0.)); vec3 rel = n - head; float along = dot(rel, -back), across = length(rel + back * along); c += vec3(1.6, 1.8, 2.2) * smoothstep(.0035, 0., across) * smoothstep(.17, 0., along) * step(0., along) * smoothstep(1., .7, run) * (night - .4); }
      /* northern lights on clear nights */
      if (night > .4 && n.y > .06) { float aw = n.x * 2.4 + fbm(n.xz * 2. + time * .03) * 1.6, ab = pow(max(0., sin(aw * 2.2 + time * .12)), 5.) * smoothstep(.06, .28, n.y) * smoothstep(.95, .4, n.y); c += mix(vec3(.1, .95, .6), vec3(.6, .3, 1.), smoothstep(.15, .6, n.y)) * ab * (.5 + .5 * fbm(vec2(n.x * 34., time * .5))) * (night - .4) * .8; }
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
    }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), material); dome.userData.sky = true; return dome;
}

/* rippled water: sky reflection at a low angle, sun path and foam at the shore */
export function makeWater(radius, deep, shallow) {
  const material = new THREE.ShaderMaterial({ fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { deep: { value: new THREE.Color(deep) }, shallow: { value: new THREE.Color(shallow) }, glint: { value: 1 }, shore: { value: 78 }, mirror: { value: null }, mirrorM: { value: new THREE.Matrix4() }, mirrorOn: { value: 0 } }]),
    vertexShader: 'varying vec3 w; uniform float time;\n#include <fog_pars_vertex>\nvoid main(){ vec4 wp = modelMatrix * vec4(position,1.); w = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n }',
    fragmentShader: `uniform vec3 deep, shallow; uniform float time, glint, shore, mirrorOn; uniform sampler2D mirror; uniform mat4 mirrorM; varying vec3 w;
    #include <fog_pars_fragment>
    vec2 slope(vec2 p, vec2 d, float f, float sp){ return d * cos(dot(p, d) * f + time * sp) * f; }
    float wh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float wn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(wh(i), wh(i + vec2(1, 0)), f.x), mix(wh(i + vec2(0, 1)), wh(i + 1.), f.x), f.y); }
    float wnet(vec2 p){ float t = time * .7; vec2 q = p + vec2(sin(p.y * 1.3 + t), cos(p.x * 1.1 - t * .8)) * .7; float a = sin(q.x * 1.7 + sin(q.y * 1.4 + t) * 1.2) + sin(q.y * 1.9 + sin(q.x * 1.2 - t) * 1.3); return pow(1. - min(1., abs(a)), 4.); }
    void main(){
      vec2 p = w.xz; vec2 g = slope(p, vec2(1.,.3), .35, 1.2) * .25 + slope(p, vec2(-.4,1.), .6, 1.7) * .16 + slope(p, vec2(.7,-.8), 1.5, 2.6) * .07 + slope(p, vec2(-.9,-.5), 2.9, 3.4) * .035;
      float near = smoothstep(70., 8., length(cameraPosition - w)); g += (vec2(wn(p * 2.6 + time * .7), wn(p * 2.6 - time * .6 + 9.)) - .5) * .5 * near + (vec2(wn(p * 7. - time * 1.1), wn(p * 7. + time + 5.)) - .5) * .28 * near;
      vec3 n = normalize(vec3(-g.x, 1., -g.y)), v = normalize(cameraPosition - w), sunD = normalize(vec3(-.35, .28, .9));
      float fres = pow(1. - max(dot(n, v), 0.), 4.), dist = length(p);
      vec3 c = mix(shallow, deep, smoothstep(shore, shore + 45., dist));
      vec3 above = vec3(.55, .75, 1.) * (.25 + .75 * glint); float shine = fres * .75;
      /* a true mirror: the world as seen from under the water, bent by the waves */
      if (mirrorOn > .5) { vec4 mp = mirrorM * vec4(w, 1.); vec2 mu = clamp(mp.xy / mp.w + g * .045, .002, .998); vec3 seen = min(texture2D(mirror, mu).rgb, vec3(6.)); above = mix(above, seen, .92); shine = .05 + .85 * pow(1. - max(dot(n, v), 0.), 3.); }
      c = mix(c, above, shine);
      c += vec3(.5, .8, .7) * wnet(p * .5) * smoothstep(shore + 30., shore, dist) * .55 * glint; float crest = smoothstep(.58, .8, wn(p * .55 + time * .22) * .6 + wn(p * 1.7 - time * .3) * .4); c = mix(c, vec3(.92, .98, 1.), crest * .26 * smoothstep(shore + 4., shore + 26., dist));
      c += vec3(3.2, 2.7, 2.) * pow(max(dot(reflect(-v, n), sunD), 0.), 140.) * glint;
      float foam = smoothstep(2.6, 0., dist - shore + sin(atan(p.y, p.x) * 60. + time * 2.) * .5 + sin(time * 1.3) * .6); foam = max(foam, smoothstep(5.5, 0., abs(dist - shore - 5. - sin(time * .5) * 3.)) * smoothstep(.45, .7, wn(p * 1.9 + time * .25)) * .8);
      c = mix(c, vec3(1.), foam * .8);
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }` });
  material.uniforms.time = time;
  const m = new THREE.Mesh(new THREE.CircleGeometry(radius, 96), material); m.rotation.x = -Math.PI / 2; seaMirror(m, material.uniforms); return m;
}

/* bend grass in the wind (instanced cones) */
export function windy(color) {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: WORLD_RAMP });
  m.onBeforeCompile = (s) => {
    surface(s, 'leaf'); s.uniforms.time = time;
    s.vertexShader = 'uniform float time;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    float sway = sin(time * 2.1 + instanceMatrix[3].x * .45 + instanceMatrix[3].z * .3) * .55 + sin(time * 3.7 + instanceMatrix[3].z) * .2;
    transformed.x += sway * (position.y + .5);`);
  };
  m.customProgramCacheKey = () => 'windy';
  return m;
}

let dot;
function softDot() {
  if (dot) return dot;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#fff'); r.addColorStop(.35, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return (dot = new THREE.CanvasTexture(c));
}

/* drifting petals, embers, fireflies or rain in a box that follows the player */
export function makeDrift({ color, n, size, fall, sway, additive = true, spread = 26, high = 11, bright = 1 }) {
  const pos = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos.set([rnd(-spread, spread), rnd(0, high), rnd(-spread, spread)], i * 3); seed[i] = rnd(0, 100); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: new THREE.Color(color).multiplyScalar(bright), size, map: softDot(), transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  const points = new THREE.Points(geo, mat); points.frustumCulled = false;
  return { points, material: mat, step(dt, center) {
    mat.size = size * dots.value;
    for (let i = 0; i < n; i++) {
      const k = i * 3; let x = pos[k], y = pos[k + 1] - fall * dt, z = pos[k + 2];
      x += Math.sin(time.value * .9 + seed[i]) * sway * dt; z += Math.cos(time.value * .7 + seed[i]) * sway * dt;
      if (y < 0) y += high; if (y > high) y -= high;
      if (x - center.x > spread) x -= spread * 2; if (center.x - x > spread) x += spread * 2;
      if (z - center.z > spread) z -= spread * 2; if (center.z - z > spread) z += spread * 2;
      pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;
  } };
}

/* light shafts: bright sky smeared away from the sun's place on screen */
const Shafts = { uniforms: { tDiffuse: { value: null }, sun: { value: new THREE.Vector2(.5, 1.2) }, power: { value: 0 } },
  vertexShader: Grade.vertexShader,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 sun; uniform float power; varying vec2 v;
  void main(){ vec3 c = texture2D(tDiffuse, v).rgb; vec2 p = v, step_ = (sun - v) / 36.; float w = 1.; vec3 acc = vec3(0.);
    for (int i = 0; i < 36; i++) { p += step_; vec3 s = texture2D(tDiffuse, p).rgb; acc += max(s - 1.05, 0.) * w; w *= .94; }
    gl_FragColor = vec4(c + min(acc / 12., vec3(.6)) * power, 1.); }` };

/* depth effects: soft contact shading in corners and folds, and a camera lens that blurs what is out of focus.
   Contact shading compares opposite neighbours, so flat ground stays clean. */
class LensPass extends Pass {
  constructor(camera, fx) { super(); this.camera = camera; this.fx = fx; this.material = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, near: { value: .1 }, far: { value: 400 }, px: { value: new THREE.Vector2(1, 1) }, ao: { value: .6 }, focus: { value: 0 }, blur: { value: 0 }, ready: { value: fx ? 1 : 0 } },
    vertexShader: Grade.vertexShader,
    fragmentShader: `uniform sampler2D tDiffuse, tDepth; uniform float near, far, ao, focus, blur, ready; uniform vec2 px; varying vec2 v;
    float zAt(vec2 p){ float d = texture2D(tDepth, p).x; if (ready > .5) return d; return near * far / (far - d * (far - near)); }
    void main(){ vec4 c = texture2D(tDiffuse, v); float d = zAt(v); vec2 asp = vec2(px.x / px.y, 1.);
      float spin = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.283;
      if (ao > 0. && d < 55.) { float o = 0., r = clamp(.5 / d, .002, .05);
        for (int i = 0; i < 8; i++) { float a = spin + float(i) * 2.39996; vec2 s = vec2(cos(a), sin(a)) * asp * r * sqrt((float(i) + .6) / 8.); float a1 = d - zAt(v + s), a2 = d - zAt(v - s), k = (a1 + a2) * .5; o += smoothstep(.012 * d * .2, .16, k) * smoothstep(1.3, .45, max(abs(a1), abs(a2))); }
        c.rgb *= 1. - ao * min(1., o / 8. * 1.7) * smoothstep(55., 30., d); }
      if (blur > 0.) { float coc = clamp(abs(d - focus) / max(focus, .4) - .16, 0., 1.) * blur;
        if (coc > .0006) { vec3 sum = c.rgb; float w = 1.; for (int i = 0; i < 30; i++) { float a = spin * .3 + float(i) * 2.39996; vec2 s = v + vec2(cos(a), sin(a)) * asp * coc * sqrt((float(i) + .5) / 30.); vec3 q = texture2D(tDiffuse, s).rgb; float far_ = step(d - .5, zAt(s)), k = far_ * (1. + 1.6 * smoothstep(.8, 1.8, dot(q, vec3(.333)))); sum += q * k; w += k; } c.rgb = sum / w; } }
      gl_FragColor = c; }` }); this.quad = new FullScreenQuad(this.material); }
  render(renderer, write, read) { const u = this.material.uniforms; u.tDiffuse.value = read.texture; u.tDepth.value = this.fx ? this.fx.Z.texture : read.depthTexture; u.near.value = this.camera.near; u.far.value = this.camera.far; u.px.value.set(1 / read.width, 1 / read.height); renderer.setRenderTarget(this.renderToScreen ? null : write); this.quad.render(renderer); }
  dispose() { this.material.dispose(); this.quad.dispose(); }
}
/* the order in which a slow device steps down. "Extreme" is only ever chosen by hand */
export const LEVELS = ['extreme', 'max', 'ultra', 'high', 'lite'];
/* the level to begin with, from the graphics chip. Laptops with a built-in chip start lower and stay smooth; strong cards start at the top */
export function firstLevel(renderer, touch) {
  if (touch) return navigator.deviceMemory >= 8 && navigator.hardwareConcurrency >= 8 ? 'ultra' : 'high';
  let chip = ''; try { const gl = renderer.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); chip = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch (e) { /* unknown chip */ }
  if (/swiftshader|llvmpipe|software|basic render/i.test(chip)) return 'lite';
  if (/rtx|radeon(\(tm\))? rx|apple m\d|gtx 1[06]|arc\W+[ab]\d/i.test(chip)) return 'max';
  return /intel|uhd|iris|vega|radeon\(tm\) graphics|mali|adreno/i.test(chip) ? 'high' : 'ultra';
}
/* renders the scene at one of five quality levels and can switch between them */
export function makePipeline(renderer, scene, camera, sun, look) {
  let composer = null, shafts = null, gradePass = null, lens = null, bloom = null, fx = null, big = null, smooth = null, extra = 0, haze = 1, focus = [0, 0], level = 'lite', w = 360, h = 480, hd = false, fine = 1, last = 0, calm = false, filmed = false, drops = 0; const soft = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
  const sunAt = new THREE.Vector3(), ahead = new THREE.Vector3(), air = { mist: .35, beam: 1, under: false, sea: false, day: 1 }, dome = () => scene.children.find((o) => o.userData.sky) || null;
  const drop = () => { if (!composer) return; composer.passes.forEach((p) => p.dispose && p.dispose()); composer.dispose(); composer = null; fx = big = null; };
  /* the size the player sees, and the size that is really drawn: the upscaler makes up the difference */
  const shown = () => { const d = window.devicePixelRatio || 1; return level === 'extreme' ? Math.min(Math.max(d * 1.6, 2.4), 4) : hd || level === 'max' ? Math.min(Math.max(d, 2), 3) : level === 'ultra' ? Math.min(Math.max(d, 1.5), 2.5) : Math.min(d, level === 'high' ? (soft ? 2 : 1.5) : 1); };
  const ups = () => opts().upscale && level !== 'lite', drawn = () => shown() * fine * (ups() && !hd ? (level === 'high' ? .86 : .77) : 1), ratioNow = () => (ups() ? shown() : drawn());
  /* only the size of the picture changes: no effect is built again, so there is no visible hitch */
  const resize = () => { const r = ratioNow(), d = drawn(); if (Math.abs(r - renderer.getPixelRatio()) > .001) renderer.setPixelRatio(r); renderer.setSize(w, h, false); if (composer) { composer._width = w; composer._height = h; composer.setPixelRatio(d); gradePass.uniforms.px.value.set(1 / (w * d), 1 / (h * d)); if (smooth) smooth.uniforms.resolution.value.copy(gradePass.uniforms.px.value); if (big) { big.enabled = d < r * .985; big.uniforms.src.value.set(Math.floor(w * d), Math.floor(h * d)); } } dots.value = composer ? d / r : 1; };
  let built = ''; const shade = createCascades(scene, sun, renderer.capabilities.maxTextureSize);
  /* switches that need no new effects */
  const light = () => { const o = opts(); real.value = STYLE[o.style]; grain.value = level === 'lite' || level === 'high' || soft && level === 'ultra' ? 0 : 1; renderer.toneMapping = { filmic: THREE.ACESFilmicToneMapping, agx: THREE.AgXToneMapping, neutral: THREE.NeutralToneMapping }[o.tone]; if (gradePass) { const u = gradePass.uniforms; u.tLut.value = lutFor(o.lut); u.lut.value = o.lut === 'natural' ? 0 : 1; } };
  const hairs = () => { const on = opts().strands && grain.value > 0; scene.traverse((q) => { if (q.userData.strand) q.visible = on; }); };
  function set(next) {
    mirrorSize.value = soft || !opts().mirror ? 0 : { extreme: .75, max: .55, ultra: .4 }[next] || 0;
    level = next; const o = opts(), top = level === 'max' || level === 'extreme', power = soft && !top ? null : POWER[level], kind = [level, top || hd, o.smooth, o.light || o.fog || o.mirror || o.expo || o.flare || o.blur, o.fog, o.upscale].join(); light();
    if (composer && kind === built) { hairs(); return resize(); }
    built = kind; drop(); renderer.setPixelRatio(ratioNow()); renderer.setSize(w, h, false); const ratio = drawn();
    const shadows = level !== 'lite'; if (look.cascades) shade.set(soft && !top ? 'one' : level, shadows); else { const res = top || level === 'ultra' ? 4096 : 2048; sun.castShadow = shadows; if (sun.shadow.mapSize.x !== res) { sun.shadow.mapSize.set(res, res); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } }
    scene.traverse((q) => { if (q.userData.outline) q.visible = shadows; });
    hairs();
    if (level === 'lite') return;
    const wants = power && (o.light || o.fog || o.mirror || o.expo || o.flare || o.blur || o.smooth === 'taa'), many = o.smooth === 'msaa' && (level === 'ultra' || top || soft);
    const target = new THREE.WebGLRenderTarget(w * ratio, h * ratio, { type: THREE.HalfFloatType, samples: many ? (level === 'extreme' ? Math.min(8, renderer.capabilities.maxSamples) : 4) : 0 });
    composer = new EffectComposer(renderer, target); composer.setPixelRatio(ratio); composer.setSize(w, h);
    composer.addPass(new RenderPass(scene, camera)); lens = null;
    if (top || hd || wants) for (const t of [composer.renderTarget1, composer.renderTarget2]) { t.depthTexture = new THREE.DepthTexture(t.width, t.height); t.depthTexture.type = THREE.UnsignedIntType; }
    if (wants) { fx = new WorldLight(renderer, camera, sun, power, dome()); composer.addPass(fx); }
    if (top || hd) { lens = new LensPass(camera, fx); lens.material.uniforms.ao.value = fx && o.light ? 0 : top ? .62 : .4; composer.addPass(lens); }
    bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), look.bloom * (1 + extra), .55, look.threshold); composer.addPass(bloom);
    shafts = null; if (look.shafts && !(fx && o.fog)) { shafts = new ShaderPass(Shafts); composer.addPass(shafts); }
    composer.addPass(new OutputPass());
    smooth = null; if (o.smooth === 'fxaa' || o.smooth === 'msaa' && !many || o.smooth === 'taa' && !fx) { smooth = new ShaderPass(FXAAShader); composer.addPass(smooth); }
    const grade = new ShaderPass(Grade); grade.uniforms.sat.value = look.sat; grade.uniforms.tint.value.set(look.tint); composer.addPass(grade); gradePass = grade;
    big = null; if (ups()) { big = new ShaderPass(Upscale); composer.addPass(big); } light(); resize();
  }
  const forget = onOpt((k) => { if (/^(camera|physics|weather|body|rails)$/.test(k)) return; set(level); });
  return {
    set,
    cine(on) { if (hd !== !!on) { hd = !!on; set(level); } },
    get level() { return level; }, get power() { return !!fx; }, get lens() { return !!lens; },
    /* render resolution within a level: 1 is full, lowered in small steps before anything else is switched off */
    get fine() { return fine; }, sharpness(k) { fine = Math.max(.6, Math.min(1, k)); resize(); },
    /* what the air is like: mist 0 to 1, how strong the sun beams are, under water, whether the sea can be seen, how bright the day is */
    air(o) { Object.assign(air, o); }, quiet(on) { calm = !!on; }, film(on) { filmed = !!on; }, splash(k) { drops = k; },
    /* builds every shader before it is first needed, so nothing stutters later */
    warm() { return renderer.compileAsync && renderer.extensions.has('KHR_parallel_shader_compile') ? renderer.compileAsync(scene, camera).catch(() => {}) : Promise.resolve(); },
    /* a stronger glow for tender moments, and the lens focus: distance and strength */
    grade(sat, tint, contrast) { if (!gradePass) return; const u = gradePass.uniforms; u.sat.value = sat; u.tint.value.copy(tint); u.contrast.value = contrast; },
    glow(k) { extra = k; if (bloom) bloom.strength = look.bloom * (1 + k); }, focus(at, k) { focus = [at, k]; }, haze(k) { haze = k; },
    size(nw, nh) { if (nw === w && nh === h && renderer.domElement.width > 1) return; w = nw; h = nh; resize(); },
    render() {
      const now = performance.now(), dt = Math.min(.1, Math.max(.001, (now - last) / 1000)), o = opts(), d = dome(); last = now; wetTime.value = time.value; if (d) { skyLow.value.copy(d.material.uniforms.low.value); skyHigh.value.copy(d.material.uniforms.high.value); }
      if (shafts) { camera.getWorldDirection(ahead); sunAt.set(-.35, .28, .9).normalize(); const facing = Math.max(0, ahead.dot(sunAt)); sunAt.multiplyScalar(200).add(camera.position).project(camera); shafts.uniforms.sun.value.set(sunAt.x * .5 + .5, sunAt.y * .5 + .5); shafts.uniforms.power.value = look.shafts * facing * haze; shafts.enabled = facing * haze > .04; }
      if (fx) { Object.assign(fx.state, air, { haze, dt }); fx.dome = d; fx.wide = look.cascades ? shade.wide : sun; }
      if (lens) { lens.material.uniforms.focus.value = focus[0]; lens.material.uniforms.blur.value = focus[1]; lens.enabled = focus[1] > 0 || lens.material.uniforms.ao.value > 0; }
      if (gradePass) { const u = gradePass.uniforms, rich = level !== 'high' && !soft; u.clock.value = time.value; u.grain.value = o.grain && rich ? (filmed ? .03 : .016) : 0; u.fringe.value = o.lens && rich && !calm ? (filmed ? .008 : .0035) : 0; u.bend.value = o.lens && rich && !calm ? (filmed ? .035 : .018) : 0; u.drops.value = o.lens && !calm && !filmed ? drops : 0; }
      if (composer) { const j = fx && o.smooth === 'taa'; if (j) fx.jitter(true); composer.render(); if (j) fx.jitter(false); } else renderer.render(scene, camera); },
    /* the sun walks with the player; up is the height of the ground there */
    follow(p, up) { shade.follow(p, up, camera); }, get cascades() { return shade.count; },
    dispose() { forget(); shade.dispose(); drop(); },
  };
}
