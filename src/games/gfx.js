/* Look and lighting for the 3D games: toon shading, outlines, sky, water, particles, bloom and grading, quality levels. */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const rnd = (a, b) => a + Math.random() * (b - a);
export const time = { value: 0 };

/* soft cel shading steps */
const ramp = (steps) => { const t = new THREE.DataTexture(new Uint8Array(steps.flatMap((v) => [v, v, v, 255])), steps.length, 1); t.needsUpdate = true; t.minFilter = t.magFilter = THREE.LinearFilter; return t; };
const WORLD_RAMP = ramp([110, 120, 185, 215, 245, 255]);
const SKIN_RAMP = ramp([175, 180, 195, 240, 255, 255]);

/* a bright edge where the surface turns away from the camera */
function rim(m, color, strength, power = 3) {
  m.onBeforeCompile = (s) => {
    s.uniforms.rimColor = { value: new THREE.Color(color) };
    s.fragmentShader = 'uniform vec3 rimColor;\n' + s.fragmentShader.replace('#include <opaque_fragment>',
      `outgoingLight += rimColor * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${power.toFixed(1)}) * ${strength.toFixed(2)};\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'rim' + strength + '_' + power;
  return m;
}

export function toon(params, flat = true, edge = .22) {
  const m = new THREE.MeshToonMaterial(Object.assign({ gradientMap: WORLD_RAMP }, params));
  m.flatShading = flat;
  return rim(m, '#cfe4ff', edge);
}

/* dark line around a mesh, a constant width on screen */
export function outlineMaterial(width = .0026) {
  const m = new THREE.MeshBasicMaterial({ color: '#2a1426', side: THREE.BackSide });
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

/* anime look for Aiko: cel shading, rim light, glowing eyes, ink outline */
export function styleAiko(model) {
  const made = new Map(), line = outlineMaterial(), meshes = [];
  model.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const old = o.material, name = old.name || '';
    if (!made.has(old)) {
      let m;
      if (/^Gold/.test(name)) { m = old; m.emissive = new THREE.Color('#ffb338'); m.emissiveIntensity = .25; }
      else {
        const face = /Skin|Blush|Teeth|Tongue/.test(name);
        m = new THREE.MeshToonMaterial({ name, color: old.color.clone(), map: old.map, gradientMap: face ? SKIN_RAMP : WORLD_RAMP, transparent: old.transparent, depthWrite: old.depthWrite, side: old.side, alphaTest: old.alphaTest, vertexColors: old.vertexColors });
        if (m.map) m.map.anisotropy = 8;
        /* a little of the texture as its own light keeps colours clean in shade */
        const lift = /Eyes/.test(name) ? .5 : face ? .16 : /Hair/.test(name) ? .12 : .1;
        m.emissive = new THREE.Color(m.map ? '#ffffff' : old.color); m.emissiveMap = m.map; m.emissiveIntensity = lift;
        if (!/Blush|Eyes|Lashes|Teeth|Tongue/.test(name)) rim(m, /Hair/.test(name) ? '#ff9ad5' : '#bfe6ff', /Hair/.test(name) ? .55 : .4, 2.6);
      }
      made.set(old, m);
    }
    o.material = made.get(old);
    if (/Skin|Hair|Outfit|Trim/.test(name) && o.visible) {
      const l = o.isSkinnedMesh ? new THREE.SkinnedMesh(o.geometry, line) : new THREE.Mesh(o.geometry, line);
      if (o.isSkinnedMesh) l.bind(o.skeleton, o.bindMatrix);
      if (o.morphTargetInfluences) l.morphTargetInfluences = o.morphTargetInfluences;
      l.position.copy(o.position); l.quaternion.copy(o.quaternion); l.scale.copy(o.scale); l.frustumCulled = false; l.userData.outline = true; o.parent.add(l);
    }
  }
}

/* gradient sky with sun or moon and, at night, stars */
export function makeSky(low, high, sunColor, night) {
  const uniforms = { low: { value: low }, high: { value: new THREE.Color(high) }, sunColor: { value: new THREE.Color(sunColor) }, sunDir: { value: new THREE.Vector3(-.35, .28, .9).normalize() }, night: { value: night }, time };
  const material = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms,
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 low, high, sunColor, sunDir; uniform float night, time; varying vec3 d;
    float hash(vec3 p){ return fract(sin(dot(p, vec3(12.99,78.23,37.71))) * 43758.55); }
    void main(){
      vec3 n = normalize(d);
      vec3 c = mix(low, high, smoothstep(0., .55, n.y));
      float s = max(dot(n, sunDir), 0.);
      c += sunColor * (pow(s, 900.) * 6. + pow(s, 24.) * .35) * (1. - night * .65);
      vec3 cell = floor(n * 190.);
      float star = step(.9965, hash(cell)) * smoothstep(.02, .3, n.y);
      c += vec3(star * night * (1.2 + sin(time * 2. + hash(cell.zyx) * 30.)));
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  return new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), material);
}

/* moving water with glints */
export function makeWater(radius, deep, shallow) {
  const material = new THREE.ShaderMaterial({ fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { deep: { value: new THREE.Color(deep) }, shallow: { value: new THREE.Color(shallow) }, glint: { value: 1 } }]),
    vertexShader: 'varying vec2 w; uniform float time;\n#include <fog_pars_vertex>\nvoid main(){ vec4 wp = modelMatrix * vec4(position,1.); w = wp.xz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n }',
    fragmentShader: `uniform vec3 deep, shallow; uniform float time, glint; varying vec2 w;
    #include <fog_pars_fragment>
    void main(){
      float a = sin(w.x*.21 + time*1.3) + sin(w.y*.27 - time*1.1) + sin((w.x+w.y)*.13 + time*.7);
      float b = sin(w.x*.9 - time*2.1 + a) * sin(w.y*.8 + time*1.7 + a);
      vec3 c = mix(deep, shallow, smoothstep(-2.5, 2.5, a));
      c += vec3(1.6, 1.7, 1.8) * pow(max(b, 0.), 14.) * glint;
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }` });
  material.uniforms.time = time;
  const m = new THREE.Mesh(new THREE.CircleGeometry(radius, 64), material); m.rotation.x = -Math.PI / 2; return m;
}

/* bend grass in the wind (instanced cones) */
export function windy(color) {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: WORLD_RAMP });
  m.onBeforeCompile = (s) => {
    s.uniforms.time = time;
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

/* final colour pass: richer colour, gentle contrast, vignette */
const Grade = { uniforms: { tDiffuse: { value: null }, sat: { value: 1.2 }, contrast: { value: 1.06 }, tint: { value: new THREE.Color('#ffffff') } },
  vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float sat, contrast; uniform vec3 tint; varying vec2 v;
  void main(){ vec3 c = texture2D(tDiffuse, v).rgb;
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c = (c - .5) * contrast + .5;
    c *= mix(vec3(1.), tint, smoothstep(.3, 1., l));
    vec2 q = v - .5; c *= 1. - dot(q, q) * .42;
    gl_FragColor = vec4(c, 1.); }` };

export const LEVELS = ['ultra', 'high', 'lite'];
/* renders the scene at one of three quality levels and can switch between them */
export function makePipeline(renderer, scene, camera, sun, look) {
  let composer = null, level = 'lite', w = 360, h = 480;
  const drop = () => { if (!composer) return; composer.passes.forEach((p) => p.dispose && p.dispose()); composer.dispose(); composer = null; };
  function set(next) {
    level = next; drop();
    const ratio = Math.min(window.devicePixelRatio || 1, { ultra: 2, high: 1.35, lite: 1 }[level]);
    renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
    const shadows = level !== 'lite', res = level === 'ultra' ? 2048 : 1024;
    sun.castShadow = shadows;
    if (sun.shadow.mapSize.x !== res) { sun.shadow.mapSize.set(res, res); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    scene.traverse((o) => { if (o.userData.outline) o.visible = shadows; });
    if (level === 'lite') return;
    const target = new THREE.WebGLRenderTarget(w * ratio, h * ratio, { type: THREE.HalfFloatType, samples: level === 'ultra' ? 4 : 0 });
    composer = new EffectComposer(renderer, target); composer.setPixelRatio(ratio); composer.setSize(w, h);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), look.bloom, .55, look.threshold));
    composer.addPass(new OutputPass());
    const grade = new ShaderPass(Grade); grade.uniforms.sat.value = look.sat; grade.uniforms.tint.value.set(look.tint); composer.addPass(grade);
  }
  return {
    set,
    get level() { return level; },
    size(nw, nh) { w = nw; h = nh; renderer.setSize(w, h, false); if (composer) composer.setSize(w, h); },
    render() { if (composer) composer.render(); else renderer.render(scene, camera); },
    dispose: drop,
  };
}
