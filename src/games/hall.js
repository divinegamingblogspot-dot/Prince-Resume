/* The endgame has a place of its own: one floating floor that dresses itself for the Spiral Abyss, the arena, boss fights and
   sparring, and three gates in the village that lead to it. */
import * as THREE from 'three';
import { toon } from './gfx.js';
import { groundMaterial } from './realism.js';
import { glass } from './plus/glass.js';

export const HALL = { x: 1200, z: 0, r: 17 };
const THEMES = {
  abyss: { sky: '#120b2e', floor: '#3d3470', glow: '#8b6cff', trim: '#5ad8ff', spiral: true }, arena: { sky: '#3a1538', floor: '#6a4a72', glow: '#ff5dd1', trim: '#ffd166', crowd: true },
  raid: { sky: '#1c1233', floor: '#4a4066', glow: '#ff9a3c', trim: '#c58bff', spiral: true }, rush: { sky: '#2a0710', floor: '#5a2a30', glow: '#ff3d4d', trim: '#ffb347' },
  domain: { sky: '#102a40', floor: '#3a5a78', glow: '#6ecbff', trim: '#8dffe6' }, spar: { sky: '#8ec8f5', floor: '#8fae6a', glow: '#ffd166', trim: '#ffffff', crowd: true }
};
export function createHall(scene, lite) {
  const g = new THREE.Group(), glow = new THREE.MeshStandardMaterial({ color: '#8b6cff', emissive: '#8b6cff', emissiveIntensity: 1.8 }), trim = glow.clone(), floor = groundMaterial('#3d3470', 'hall'), stone = toon({ color: '#2b2550', kind: 2 }), gems = ['#b9a8ff', '#a8eaff'].map((c) => glass(c, { thick: .5, ior: 1.6, inner: .55, dense: .7 }));
  g.position.set(HALL.x, 0, HALL.z); g.visible = false; scene.add(g);
  const add = (geo, m, px, py, pz, parent = g) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.receiveShadow = true; parent.add(o); return o; };
  add(new THREE.CylinderGeometry(19, 15, 3, 64), stone, 0, -1.56, 0); add(new THREE.CircleGeometry(18.6, 96), floor, 0, .01, 0).rotation.x = -Math.PI / 2;
  for (const [r, w, m] of [[17.6, .16, glow], [11, .07, trim], [5, .07, glow]]) { const o = add(new THREE.TorusGeometry(r, w, 8, 96), m, 0, .06, 0); o.rotation.x = Math.PI / 2; }
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; add(new THREE.PlaneGeometry(.12, 6), trim, Math.sin(a) * 8, .03, Math.cos(a) * 8).rotation.set(-Math.PI / 2, 0, a); }
  const tall = new THREE.CylinderGeometry(.55, .8, 7, 10), cap = new THREE.OctahedronGeometry(.7); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28 + .31; const p = add(tall, stone, Math.sin(a) * 20.4, 2.4, Math.cos(a) * 20.4); p.castShadow = !lite; add(cap, gems[i % 2], Math.sin(a) * 20.4, 6.9, Math.cos(a) * 20.4).renderOrder = 2; }
  /* steps that climb away around the hall, floor above floor */
  const spiral = new THREE.Group(); g.add(spiral); const slab = new THREE.BoxGeometry(4, .5, 2.2); for (let i = 0; i < 54; i++) { const a = i * .3, r = 27 + i * .12; const s = add(slab, i % 6 ? stone : trim, Math.sin(a) * r, -6 + i * .95, Math.cos(a) * r, spiral); s.rotation.y = a; }
  const core = add(new THREE.CylinderGeometry(.5, .5, 60, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#8b6cff', transparent: true, opacity: .2, depthWrite: false, side: THREE.DoubleSide }), 0, 34, -34, spiral); core.scale.set(4, 1, 4);
  /* rows of people watching */
  const crowd = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.35, .6, 4, 8), new THREE.MeshLambertMaterial({ color: '#ffffff' }), lite ? 80 : 180), d = new THREE.Object3D(), seats = []; g.add(crowd);
  for (let i = 0; i < crowd.count; i++) { const row = i % 3, a = i / crowd.count * 6.283 * 3; seats.push([Math.sin(a) * (23 + row * 2), 1.4 + row * 1.5, Math.cos(a) * (23 + row * 2), Math.random() * 6]); crowd.setColorAt(i, new THREE.Color(['#ff6fd8', '#6ef3d6', '#ffd166', '#8b6cff', '#ff8a5c'][i % 5])); }
  const stands = new THREE.Group(); g.add(stands); for (let r = 0; r < 3; r++) { const o = add(new THREE.TorusGeometry(23 + r * 2, .6, 6, 80), stone, 0, .5 + r * 1.5, 0, stands); o.rotation.x = Math.PI / 2; }
  const stars = (() => { const n = lite ? 260 : 700, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = 32 + Math.random() * 34; p[i * 3] = Math.sin(a) * r; p[i * 3 + 1] = Math.random() * 46 - 8; p[i * 3 + 2] = Math.cos(a) * r; } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); const o = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#cfe0ff', size: .22, transparent: true, opacity: .85, depthWrite: false })); g.add(o); return o; })();
  return {
    show(theme) { const t = THEMES[theme] || THEMES.domain; g.visible = true; floor.color.set(t.floor); for (const [m, c] of [[glow, t.glow], [trim, t.trim]]) { m.color.set(c); m.emissive.set(c); } core.material.color.set(t.glow); gems[0].uniforms.color.value.set(t.glow).lerp(new THREE.Color('#ffffff'), .35); gems[1].uniforms.color.value.set(t.trim).lerp(new THREE.Color('#ffffff'), .35); spiral.visible = !!t.spiral; crowd.visible = stands.visible = !!t.crowd; stars.visible = theme !== 'spar'; return t.sky; },
    hide() { g.visible = false; }, floor, get on() { return g.visible; },
    tick(dt, t) { if (!g.visible) return; spiral.rotation.y += dt * .05; stars.rotation.y += dt * .01; if (crowd.visible) { seats.forEach((s, i) => { d.position.set(s[0], s[1] + Math.max(0, Math.sin(t * 4 + s[3])) * .35, s[2]); d.updateMatrix(); crowd.setMatrixAt(i, d.matrix); }); crowd.instanceMatrix.needsUpdate = true; } }
  };
}

/* gates on the edge of the village green */
export const GATES = [
  { id: 'abyss', name: 'Spiral Abyss', icon: '🌀', x: -25, z: 0, c: '#8b6cff', hint: 'Enter the Spiral Abyss' },
  { id: 'arena', name: 'Arena', icon: '⚔️', x: 26, z: 5, c: '#ff5dd1', hint: 'Enter the Arena' },
  { id: 'boss', name: 'Boss Gate', icon: '👹', x: 4, z: 27, c: '#ff5a3c', hint: 'Challenge a boss' }
];
export function createGates(scene, hero, solids, clear) {
  const all = GATES.map((o) => {
    const g = new THREE.Group(), glow = new THREE.MeshStandardMaterial({ color: o.c, emissive: o.c, emissiveIntensity: 1.8 }), stone = toon({ color: '#4a4468' }); g.position.set(o.x, 0, o.z); g.rotation.y = Math.atan2(-o.x, -o.z); clear(solids, o.x, o.z); clear(solids, o.x * .86, o.z * .86);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, .2, 10, 48), glow), inner = new THREE.Mesh(new THREE.CircleGeometry(2, 40), new THREE.MeshBasicMaterial({ color: o.c, transparent: true, opacity: .4, side: THREE.DoubleSide, depthWrite: false })), base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3, .4, 32), stone);
    ring.position.y = inner.position.y = 2.6; base.position.y = .2; base.receiveShadow = true; g.add(ring, inner, base); const orbs = [0, 1, 2, 3].map((i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.2), glow); g.add(m); return [m, i * 1.57]; });
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.28, .4, 3.4, 8), stone); p.position.set(s * 2.7, 1.7, 0); p.castShadow = true; g.add(p); solids.push({ x: o.x + Math.cos(g.rotation.y) * s * 2.7, z: o.z - Math.sin(g.rotation.y) * s * 2.7, r: .4, h: 4 }); }
    scene.add(g); return { ...o, p: g.position, inner, orbs };
  });
  const near = () => all.find((o) => Math.hypot(hero.position.x - o.x, hero.position.z - o.z) < 3.6);
  return { near, list: () => all, tick(dt, t) { for (const o of all) { o.inner.material.opacity = .32 + Math.sin(t * 2 + o.x) * .1; o.inner.rotation.z += dt * .8; for (const [m, a] of o.orbs) m.position.set(Math.cos(t + a) * 2.5, 2.6 + Math.sin(t + a) * 2.5, 0); } } };
}
