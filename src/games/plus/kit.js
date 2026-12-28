/* Small shared parts for the newer systems: shapes, materials, a particle cloud drawn in one go, and short-lived effects. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { toon, dots } from '../gfx.js';
import { hillCode } from '../hill.js';

export const G = { box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(.5, 20, 14), globe: new THREE.SphereGeometry(.5, 32, 22), column: new THREE.CylinderGeometry(.5, .5, 1, 40), cone: new THREE.ConeGeometry(.5, 1, 7), cyl: new THREE.CylinderGeometry(.5, .5, 1, 20), taper: new THREE.CylinderGeometry(.34, .5, 1, 12), rock: new THREE.DodecahedronGeometry(.5), ico: new THREE.IcosahedronGeometry(.5, 0), oct: new THREE.OctahedronGeometry(.5, 0), ring: new THREE.RingGeometry(.84, 1, 56), disc: new THREE.CircleGeometry(1, 40), tor: new THREE.TorusGeometry(1, .06, 8, 44), plane: new THREE.PlaneGeometry(1, 1) };
const M = {};
export const mat = (c) => M[c] || (M[c] = toon({ color: c }));
export const glow = (c, k = 1.6) => M['g' + c + k] || (M['g' + c + k] = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k }));
/* a glow that keeps its colour even over snow: it covers a little of what is behind it */
export const GLOW = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
export const light = (c, o = .6, bright = 1.6) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(.55 + bright * .4), transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide });
/* one part of a build: shape, material (or colour), size, place, turn */
export function add(parent, geo, m, s, p = [0, 0, 0], r) {
  const o = new THREE.Mesh(typeof geo === 'string' ? G[geo] : geo, typeof m === 'string' ? mat(m) : m); if (typeof s === 'number') o.scale.setScalar(s); else o.scale.set(...s); o.position.set(...p); if (r) o.rotation.set(...r);
  o.castShadow = o.receiveShadow = !(o.material.transparent); parent.add(o); return o;
}
/* many small parts of one build become one mesh per material, so the graphics card has far less to do. Parts in keep (and what
   hangs on them) stay as they are, because they move; so do see-through parts. */
export function bake(root, keep = []) {
  root.updateMatrixWorld(true); const back = root.matrixWorld.clone().invert(), sets = new Map(), old = [];
  (function walk(o) { for (const c of o.children) { if (keep.includes(c)) continue; if (c.isMesh && !c.isInstancedMesh && !c.isSkinnedMesh && !c.material.transparent && !c.material.isShaderMaterial && !c.children.length) { const k = c.material.uuid + c.castShadow; if (!sets.has(k)) sets.set(k, []); sets.get(k).push(c); } else walk(c); } })(root);
  for (const list of sets.values()) { if (list.length < 2) continue; const geos = list.map((m) => { const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), t = back.clone().multiply(m.matrixWorld); for (const a of Object.keys(q.attributes)) if (!/^(position|normal|uv)$/.test(a)) q.deleteAttribute(a); q.applyMatrix4(t); if (t.determinant() < 0) for (const a of Object.values(q.attributes)) { const n = a.itemSize, v = a.array; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < n; j++) { const s = v[(i + 1) * n + j]; v[(i + 1) * n + j] = v[(i + 2) * n + j]; v[(i + 2) * n + j] = s; } } return q; }), geo = mergeGeometries(geos); for (const q of geos) q.dispose(); if (!geo) continue; const m = new THREE.Mesh(geo, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = list[0].receiveShadow; old.push(...list); root.add(m); }
  for (const m of old) m.parent.remove(m); return root;
}
export const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (k) => k * k * (3 - 2 * k), pick = (a) => a[Math.floor(Math.random() * a.length)];
/* the same numbers every time for the same seed, so finds stay where they were */
export function seeded(text) { let h = 2166136261; for (const c of String(text)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; let s = (h % 2147483646) + 1; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
/* a small picture that always faces the camera */
export function sign(draw, w = 128, h = 128) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export const btn = (c, x, fn) => { const b = el('button', c, x); b.type = 'button'; b.onclick = fn; return b; };
export const box = (c, ...kids) => { const e = el('div', c); e.append(...kids.filter((k) => k != null && k !== false)); return e; };

/* hundreds of soft lights in one draw call */
export function createCloud(scene, renderer, max = 900) {
  const pos = new Float32Array(max * 3), col = new Float32Array(max * 3), dat = new Float32Array(max * 2), geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('tone', new THREE.BufferAttribute(col, 3)); geo.setAttribute('dat', new THREE.BufferAttribute(dat, 2)); geo.setDrawRange(0, 0);
  const m = new THREE.ShaderMaterial({ ...GLOW, uniforms: { h: { value: 480 } },
    vertexShader: hillCode() + 'attribute vec3 tone; attribute vec2 dat; varying vec3 c; varying float a; uniform float h; void main(){ c = tone; a = dat.y; vec4 p = viewMatrix * vec4(position + vec3(0., mkHill(position.xz), 0.), 1.); gl_Position = projectionMatrix * p; gl_PointSize = clamp(dat.x * h / max(.4, -p.z), 1., 90.); }',
    fragmentShader: 'varying vec3 c; varying float a; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q) * 2.; float k = pow(max(0., 1. - d), 1.7) + .5 * smoothstep(.34, 0., d); k = min(k, 1.); gl_FragColor = vec4((c + vec3(.7) * smoothstep(.4, 0., d)) * k * a, k * a * .8); }' });
  const mesh = new THREE.Points(geo, m); mesh.frustumCulled = false; mesh.renderOrder = 6; scene.add(mesh); const live = [], tint = new THREE.Color(), size = new THREE.Vector2();
  /* o: color, n, speed, up, size, life, grav, drag, spread, dir [x,y,z], to (a point that pulls), bright */
  function emit(x, y, z, o = {}) {
    const n = o.n || 8; tint.set(o.color || '#ffffff').multiplyScalar(o.bright || 1.25);
    for (let i = 0; i < n; i++) { if (live.length >= max) live.shift(); const a = Math.random() * 6.283, v = (o.speed ?? 3) * (.4 + Math.random() * .6), s = o.spread || 0, d = o.dir || [0, 0, 0]; live.push({ x: x + rnd(-s, s), y: y + rnd(-s, s) * .6, z: z + rnd(-s, s), vx: Math.cos(a) * v * (o.flat ?? 1) + d[0], vy: (o.up ?? 2) * (.3 + Math.random() * .7) + d[1], vz: Math.sin(a) * v * (o.flat ?? 1) + d[2], r: tint.r, g: tint.g, b: tint.b, s: (o.size || .22) * (.6 + Math.random() * .7), t: 0, l: (o.life || .6) * (.6 + Math.random() * .6), q: o.grav ?? 6, d: o.drag ?? 1.6, to: o.to || null }); }
  }
  function tick(dt) {
    if (!live.length) { if (geo.drawRange.count) geo.setDrawRange(0, 0); return; } renderer.getDrawingBufferSize(size); m.uniforms.h.value = size.y * dots.value;
    for (let i = live.length - 1; i >= 0; i--) { const p = live[i]; p.t += dt; if (p.t >= p.l) { live.splice(i, 1); continue; } const k = Math.exp(-p.d * dt); p.vx *= k; p.vz *= k; p.vy = p.vy * k - p.q * dt; if (p.to) { const u = p.t / p.l * dt * 9; p.x += (p.to.x - p.x) * u; p.y += (p.to.y + 1 - p.y) * u; p.z += (p.to.z - p.z) * u; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < .03 && p.vy < 0) { p.y = .03; p.vy *= -.35; } }
    const n = live.length; for (let i = 0; i < n; i++) { const p = live[i], k = p.t / p.l; pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z; col[i * 3] = p.r; col[i * 3 + 1] = p.g; col[i * 3 + 2] = p.b; dat[i * 2] = p.s * (1 - k * .5); dat[i * 2 + 1] = Math.min(1, k * 8) * (1 - k); }
    geo.setDrawRange(0, n); for (const a of ['position', 'tone', 'dat']) geo.attributes[a].needsUpdate = true;
  }
  return { emit, tick, count: () => live.length };
}
/* things that live for a moment: play(object, seconds, (k, dt) => ...) */
export function createStage(scene) {
  const live = [];
  function play(o, life, fn, end) { scene.add(o); live.push({ o, life, t: 0, fn, end }); fn(0, 0); return o; }
  function tick(dt) { for (let i = live.length - 1; i >= 0; i--) { const e = live[i]; e.t += dt; const k = Math.min(1, e.t / e.life); e.fn(k, dt); if (k >= 1) { scene.remove(e.o); e.o.traverse((m) => { if (m.material && m.material.transparent && m.material.isMeshBasicMaterial) m.material.dispose(); }); live.splice(live.indexOf(e), 1); if (e.end) e.end(); } } }
  return { play, tick };
}
