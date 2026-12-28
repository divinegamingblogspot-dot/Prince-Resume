/* Detail that the graphics card makes by itself: a carpet of grass that follows Aiko, tens of thousands of drifting lights whose
   paths are worked out in the shader, and footprints. How much of it there is depends on the graphics level. */
import * as THREE from 'three';
import { time, dots } from '../gfx.js';
import { hillCode } from '../hill.js';
import { NOISE, heroPos, plan, snowfall } from '../realism.js';

/* [blades of grass, drifting lights] for each graphics level */
export const AMOUNT = { extreme: [150000, 130000], max: [60000, 45000], ultra: [26000, 20000], high: [12000, 8000], lite: [0, 900] };
/* colour, second colour, size, way of moving [sideways, up, wobble], blinks, how bright, how high the box is */
const AIR = {
  day: ['#fff6cf', '#ffffff', .03, [.25, .06, .5], .3, .4, 9], night: ['#d8ff7a', '#8fffb0', .075, [.1, .05, 1.3], 1, 1.5, 4], sand: ['#ffd98a', '#fff0c8', .032, [2.6, .05, .5], .1, .6, 8], frost: ['#bfe4ff', '#8fc8ff', .03, [.3, -.7, .6], .95, .5, 12], neon: ['#4ff0ff', '#ff5dc8', .05, [0, 1.1, .1], .5, 1.6, 14], cove: ['#f2ffff', '#bfeaff', .035, [.8, .12, .5], .4, .8, 8],
  ember: ['#ffb35a', '#ff5a1f', .05, [.3, 1.5, 1.1], .75, 1.3, 12], grove: ['#eaff9a', '#8fffb0', .06, [.15, .16, 1], .8, 1.2, 10], skyreach: ['#fff2d0', '#cfd9ff', .035, [1.2, .1, .9], .6, .42, 14], moon: ['#cfe0ff', '#ffe9b0', .05, [.1, .22, .8], .9, 1.4, 12], reef: ['#dffcff', '#7ff3e0', .05, [.08, .7, .5], .4, 1, 14], under: ['#dffcff', '#a8f0e0', .035, [.12, .1, .7], .3, .8, 12], hall: ['#c9b8ff', '#8fd8ff', .06, [.1, .3, .8], .8, 1.3, 16], dungeon: ['#ffb36b', '#c9a4ff', .05, [.1, .3, .8], .7, 1.2, 9], arena: ['#6ef3d6', '#ff5dd1', .05, [.1, .5, .8], .6, 1.5, 12], survival: ['#fff6cf', '#ffffff', .035, [.3, .06, .5], .3, .7, 9]
};
const GRASS = { home: ['#4f9a3a', '#b4e66a', .34, 73], grove: ['#2f6f36', '#8fd86f', .42, 47], moon: ['#4a5fb8', '#a9bcff', .36, 45], survival: ['#4f9a3a', '#b4e66a', .3, 50], cove: ['#8fa04a', '#dfe08a', .24, 30] };
const PRINT = { sand: '#a8814a', frost: '#b9cde0', moon: '#7f8cc4', reef: '#a89c78', cove: '#bfa871', beach: '#c9b07a' };

export function createRich(x) {
  const { scene, hero, renderer, lite, mode, calm } = x;
  const box = { value: new THREE.Vector3(34, 9, 34) }, size = new THREE.Vector2(); let level = '', air = null, grass = null, kind = '', wait = 0;
  const off = mode === 'drive' || mode === 'city';
  /* ---------- drifting lights ---------- */
  const am = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time, box, at: { value: new THREE.Vector3() }, a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, way: { value: new THREE.Vector3() }, big: { value: .05 }, blink: { value: .5 }, power: { value: 0 }, low: { value: 0 }, px: { value: 500 } },
    vertexShader: `attribute vec4 seed; uniform float time, big, blink, power, low, px; uniform vec3 box, at, way; varying float k; varying float t; ${hillCode()}
    void main(){ float w = seed.w * 6.283; vec3 p = seed.xyz * box; p.x += way.x * time * (.5 + seed.w) + sin(time * (.4 + seed.w * .7) + w) * way.z; p.y += way.y * time * (.5 + seed.x); p.z += cos(time * (.35 + seed.x * .6) + w * 2.) * way.z + way.x * time * .3; p.y += sin(time * .8 + w) * way.z * .25;
      vec3 o = vec3(at.x - box.x * .5, low, at.z - box.z * .5); p = o + mod(p - o, box); vec4 v = viewMatrix * vec4(p + vec3(0., mkHill(p.xz), 0.), 1.); gl_Position = projectionMatrix * v; float d = max(.3, -v.z);
      float edge = 1. - smoothstep(box.x * .3, box.x * .5, length(p.xz - at.xz)); float h = (p.y - low) / box.y; k = power * edge * smoothstep(0., .08, h) * smoothstep(1., .8, h) * mix(1., pow(.5 + .5 * sin(time * (1.4 + seed.y * 2.6) + w * 3.), 3.), blink) * smoothstep(.4, 1.6, d);
      t = step(.6, seed.z); gl_PointSize = clamp(big * (.5 + seed.y) * px / d, 1.1, 26.); }`,
    fragmentShader: 'uniform vec3 a, b; varying float k; varying float t; void main(){ float d = length(gl_PointCoord - .5) * 2.; float s = pow(max(0., 1. - d), 1.6); gl_FragColor = vec4(mix(a, b, t) * s * k, 1.); }' });
  /* ---------- the carpet of grass ---------- */
  const blade = () => { const g = new THREE.InstancedBufferGeometry(), pos = [], idx = []; for (let i = 0; i < 4; i++) { const t = i / 3, w = .026 * (1 - t * t) + .001; pos.push(-w, t, t * t * .34, w, t, t * t * .34); if (i < 3) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g; };
  const gm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { root: { value: new THREE.Color() }, tip: { value: new THREE.Color() }, tall: { value: .3 }, edge: { value: 73 }, mid: { value: new THREE.Vector2() }, span: { value: 30 }, sunny: { value: 1 }, planOn: { value: 0 }, road: { value: 0 } }]),
    vertexShader: `attribute vec4 seed; uniform float time, tall, edge, span, planOn, mkSnow, road; uniform vec2 mid; uniform vec3 heroPos; uniform sampler2D mkPlan; varying float h; varying float tone; varying float shade; varying float lie;
    #include <fog_pars_vertex>
    ${NOISE}${hillCode()}
    void main(){ vec2 c = heroPos.xz, w = (seed.xy - .5) * span; vec2 p = c + mod(w - c + span * .5, span) - span * .5; float far = length(p - c) / (span * .5);
      float n = mkF(p * .16), keep = smoothstep(.2, .42, n) * (1. - smoothstep(.72, 1., far)) * smoothstep(edge, edge - 3., length(p - mid)); vec3 pl = texture2D(mkPlan, (p - mid) / 160. + .5).rgb * planOn; keep *= 1. - smoothstep(.04, .3, max(pl.r, max(pl.g, pl.b)));
      vec2 lo = p - mid; if (road > 0.) keep *= max(smoothstep(road, road + 1., abs(lo.x)), step(lo.y, -13.)) * smoothstep(7.4, 8.4, length(lo - vec2(0., 17.))) * smoothstep(15.4, 16.6, length(lo + vec2(0., 27.)));
      float a = seed.z * 6.283, s = (.55 + seed.w * .8) * tall * (.6 + n * .8) * keep; vec3 q = position; q.x *= (.8 + far * 1.6); q.y *= s; q.z *= s; float k = position.y * position.y;
      vec3 g = vec3(q.x * cos(a) + q.z * sin(a), q.y, q.z * cos(a) - q.x * sin(a)); float gust = sin(time * 1.6 + p.x * .22 + p.y * .17) * .5 + sin(time * 3.3 + p.x * .9 + p.y * .7) * .22 + sin(time * 5.1 + p.x * 2.3) * .08; g.x += gust * k * s * .6; g.z += cos(time * 1.2 + p.y * .3) * k * s * .25;
      vec2 aw = p - c; float d = length(aw), push = smoothstep(.95, 0., d) * step(heroPos.y, .8); g.xz += aw / max(d, .05) * push * k * s * .9; g.y *= 1. - push * .6;
      h = position.y; tone = seed.w * .4 + n * .6; lie = mkSnow; shade = 1. - .24 * smoothstep(.5, .66, mkF(p * .022 + time * vec2(.02, .012))); vec4 mvPosition = viewMatrix * vec4(p.x + g.x, g.y - .015 + mkHill(p), p.y + g.z, 1.); if (s < .02) mvPosition = vec4(0., 0., 9., 1.); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
    fragmentShader: `uniform vec3 root, tip; uniform float sunny; varying float h; varying float tone; varying float shade; varying float lie;
    #include <fog_pars_fragment>
    void main(){ vec3 c = mix(root * .62, mix(root, tip, .45 + tone * .55), h); c += tip * pow(h, 4.) * .16; c = mix(c, vec3(.82, .9, 1.) * (.6 + h * .5), clamp(lie * 1.1 * smoothstep(.15, .7, h), 0., .95)); gl_FragColor = vec4(c * sunny * shade, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }` }); Object.assign(gm.uniforms, { time, heroPos, mkPlan: plan.map, mkSnow: snowfall });
  function make(l) {
    level = l; for (const o of [air, grass]) if (o) { scene.remove(o); o.geometry.dispose(); } air = grass = null; if (off) return; let [ng, na] = AMOUNT[l] || AMOUNT.high; if (matchMedia('(pointer:coarse)').matches) { ng = Math.round(ng * .5); na = Math.round(na * .5); }
    const seeds = (n) => { const s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); return s; };
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(na * 3), 3)); g.setAttribute('seed', new THREE.BufferAttribute(seeds(na), 4)); air = new THREE.Points(g, am); air.frustumCulled = false; air.renderOrder = 5; scene.add(air); }
    if (ng) { const g = blade(); g.instanceCount = ng; g.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds(ng), 4)); grass = new THREE.Mesh(g, gm); grass.frustumCulled = false; grass.visible = false; scene.add(grass); gm.uniforms.span.value = l === 'extreme' ? 46 : l === 'max' ? 36 : 28; } kind = '';
  }
  /* ---------- footprints ---------- */
  const N = 90, prints = new THREE.InstancedMesh(new THREE.CircleGeometry(.5, 14), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), N), o = new THREE.Object3D(), tint = new THREE.Color(); prints.frustumCulled = false; let at = 0, side = 1; o.scale.setScalar(0); o.updateMatrix(); for (let i = 0; i < N; i++) { prints.setMatrixAt(i, o.matrix); prints.setColorAt(i, tint); } scene.add(prints);
  function foot(zone, y = 0) { const a = hero.rotation.y; side = -side; if (x.tracks && x.tracks.on && zone !== 'beach') return x.tracks.foot(hero.position.x + Math.cos(a) * side * .09 + Math.sin(a) * .1, hero.position.z - Math.sin(a) * side * .09 + Math.cos(a) * .1, a + side * .1); const c = PRINT[zone]; if (!c || lite) return; o.position.set(hero.position.x + Math.cos(a) * side * .1, y + .035, hero.position.z - Math.sin(a) * side * .1); o.rotation.set(-Math.PI / 2, 0, a, 'YXZ'); o.rotation.set(-Math.PI / 2, a, 0, 'YXZ'); o.scale.set(.15, .32, 1); o.updateMatrix(); prints.setMatrixAt(at, o.matrix); prints.setColorAt(at, tint.set(c)); at = (at + 1) % N; prints.instanceMatrix.needsUpdate = true; prints.instanceColor.needsUpdate = true; }
  return {
    level: () => level, foot, set(l) { if (l !== level) make(l); },
    tick(dt, t, w) {
      if (off || !air) return; const zone = w.zone, k = w.hall ? 'hall' : w.inside ? '' : w.under ? 'under' : /^(home|survival)$/.test(zone) ? (w.day > .45 ? 'day' : 'night') : AIR[zone] ? zone : 'day', q = AIR[k];
      if (k !== kind) { kind = k; if (q) { const u = am.uniforms; u.a.value.set(q[0]); u.b.value.set(q[1]); u.big.value = q[2]; u.way.value.set(...q[3]); u.blink.value = q[4]; box.value.set(level === 'extreme' ? 52 : 40, q[6], level === 'extreme' ? 52 : 40); u.power.value = 0; } }
      air.visible = !!q && !(w.state === 'rain' && k === 'day'); if (q) { const u = am.uniforms; u.power.value += ((calm() ? .5 : 1) * q[5] * .62 - u.power.value) * Math.min(1, dt * 1.4); u.at.value.copy(hero.position); u.low.value = k === 'under' ? hero.position.y - 6 : Math.max(0, hero.position.y - q[6] * .4); renderer.getDrawingBufferSize(size); u.px.value = size.y * dots.value; }
      if (grass) { const g = GRASS[zone], u = gm.uniforms, on = !!g && !w.hall && !w.inside && !w.under && hero.position.y < 9; grass.visible = on; if (on) { u.root.value.set(g[0]); u.tip.value.set(g[1]); u.tall.value = g[2]; u.edge.value = g[3]; u.mid.value.set(w.x || 0, w.z || 0); u.planOn.value = zone === 'home' ? 1 : 0; u.road.value = zone === 'moon' ? 3.1 : 0; u.sunny.value = .3 + .78 * w.day; } }
    },
    pre() {}
  };
}
