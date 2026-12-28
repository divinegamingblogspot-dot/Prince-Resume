/* Landmarks and ambient life that turn each arena into a place. Everything is built from simple shapes. */
import * as THREE from 'three';
import { toon } from './gfx.js';
import { makeRock, plan } from './realism.js';
import { buildScenery, taken } from './scenery.js';
import { glass } from './plus/glass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const rnd = (a, b) => a + Math.random() * (b - a);

export function buildWorld(mode, scene, solids, lite) {
  const beasts = [], ticks = [], mats = {}; if (mode !== 'quest') plan.on.value = 0;
  const mat = (c) => mats[c] || (mats[c] = toon({ color: c }));
  const glow = (c, k = 1.6) => mats[c + k] || (mats[c + k] = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k }));
  const soft = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const geo = { box: new RoundedBoxGeometry(1, 1, 1, 2, .06), cyl: new THREE.CylinderGeometry(.5, .5, 1, 20), cone: new THREE.ConeGeometry(.5, 1, 20), ball: new THREE.SphereGeometry(.5, 20, 14), roof: new THREE.ConeGeometry(.72, 1, 4), ico: new THREE.IcosahedronGeometry(.5, 0) };
  const add = (g, m, sx, sy, sz, x, y, z, parent = scene) => { const o = new THREE.Mesh(geo[g] || g, typeof m === 'string' ? mat(m) : m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); o.castShadow = !lite; o.receiveShadow = true; parent.add(o); return o; };
  const group = (x, z, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return g; };
  const block = (x, z, r, h) => solids.push({ x, z, r, h });

  function crystal(x, z, c, s = 1) { const g = group(x, z), clear = glass(new THREE.Color(c).lerp(new THREE.Color('#ffffff'), .3), { thick: .6 * s, ior: 1.6, inner: .4, dense: .8 }); for (let i = 0; i < 4; i++) { const o = add('ico', clear, rnd(.3, .7) * s, rnd(1.1, 2.4) * s, rnd(.3, .7) * s, rnd(-.6, .6) * s, rnd(.4, .9) * s, rnd(-.6, .6) * s, g); o.rotation.set(rnd(-.35, .35), rnd(0, 6), rnd(-.35, .35)); o.castShadow = false; o.renderOrder = 2; } block(x, z, .8 * s); return g; }
  function birds(n, r, h, color) {
    const flock = [];
    for (let i = 0; i < n; i++) { const g = new THREE.Group(); const l = add('box', color, .8, .03, .22, -.4, 0, 0, g), rr = add('box', color, .8, .03, .22, .4, 0, 0, g); l.castShadow = rr.castShadow = false; scene.add(g); flock.push({ g, l, rr, a: rnd(0, 6), r: r + rnd(-8, 8), h: h + rnd(-2, 3), v: rnd(.12, .2), p: rnd(0, 6) }); }
    ticks.push((dt, t) => { for (const b of flock) { b.a += dt * b.v; b.g.position.set(Math.cos(b.a) * b.r, b.h + Math.sin(t + b.p), Math.sin(b.a) * b.r); b.g.rotation.y = -b.a; const f = Math.sin(t * 7 + b.p) * .55; b.l.rotation.z = -f; b.rr.rotation.z = f; } });
  }
  function banners(list, h = 3.4) { for (const [x, z, c] of list) { add('cyl', '#5b4636', .14, h, .14, x, h / 2, z); const f = add(new THREE.PlaneGeometry(1.1, 1.8, 8, 1), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: .8 }), 1, 1, 1, x + .65, h - 1, z); const base = Float32Array.from(f.geometry.attributes.position.array); ticks.push((dt, t) => { const p = f.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const u = (base[i * 3] + .55) / 1.1; p.setZ(i, Math.sin(t * 3 + u * 4 + x) * .16 * u); } p.needsUpdate = true; }); } }

  if (mode === 'quest') {
    const land = buildScenery(scene, solids, lite); beasts.push(...land.beasts); const centre = new THREE.Vector3(); ticks.push((dt, t, o) => land.step(dt, t, o ? o.night : 0, o ? o.hero : centre));
    /* shrine gate on the road north, to the Titan */
    const gate = group(0, -26); for (const s of [-2.6, 2.6]) { add('cyl', '#c0392b', .55, 5.4, .55, s, 2.7, 0, gate); block(s, -26, .45); } add('box', '#c0392b', 7.4, .45, .7, 0, 5.3, 0, gate); add('box', '#2d2a32', 8.2, .3, .9, 0, 5.75, 0, gate); add('box', '#c0392b', 5.8, .25, .4, 0, 4.4, 0, gate);
    /* spirit tree with lantern fruit */
    const tree = group(34, -28); add('cyl', '#6d4c35', 2.6, 8, 2.6, 0, 4, 0, tree); for (const [x, y, z, r] of [[0, 10, 0, 8], [3, 8.6, 1, 5], [-3, 8.8, -1, 5.4], [0, 12.4, -1, 5]]) add('ico', '#ff9ec4', r, r * .75, r, x, y, z, tree); block(34, -28, 1.6, 8);
    const lamps = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; lamps.push(add('ball', glow('#fff0a8', 2), .28, .36, .28, Math.cos(a) * 3.4, rnd(5, 7.4), Math.sin(a) * 3.4, tree)); }
    ticks.push((dt, t) => lamps.forEach((l, i) => { l.position.y += Math.sin(t * 1.5 + i) * .003; }));
    /* broken temple ruins */
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, x = -38 + Math.cos(a) * 7, z = 26 + Math.sin(a) * 7, h = i % 3 === 0 ? 1.4 : rnd(3, 5.2); add('cyl', '#d8cdb4', 1.1, h, 1.1, x, h / 2, z); add('box', '#c4b798', 1.5, .3, 1.5, x, h + .1, z); block(x, z, .7, h); }
    crystal(-38, 26, '#6ecbff', 1.4);
    banners([[5, -9, '#e5484d'], [-5, -9, '#5b4be0'], [13, -5, '#22a06b']]); birds(lite ? 5 : 11, 36, 17, '#ffffff');
  }
  if (mode === 'survival') {
    /* the wreck that brought you here */
    const w = group(26, 30, .7); add('box', '#7b5335', 7, 1.8, 2.8, 0, .7, 0, w).rotation.z = .16; add('cone', '#7b5335', 2.6, 3, 2.6, 4.6, 1.4, 0, w).rotation.z = -1.4; add('cyl', '#5b3d28', .3, 6, .3, -.5, 3.8, 0, w).rotation.z = .35; add('box', '#e9e2d0', .06, 2.6, 2.4, -1.4, 4, 0, w).rotation.z = .35; block(26, 30, 3.2, 3);
    /* old beacon */
    const b = group(-30, -26); add('cyl', '#e9e2d0', 3.4, 9, 3.4, 0, 4.5, 0, b); add('cyl', '#c0392b', 3.5, 1.4, 3.5, 0, 4, 0, b); add('cyl', glow('#ffd166', 2.4), 2.2, 1.3, 2.2, 0, 9.7, 0, b); add('cone', '#c0392b', 3.4, 1.6, 3.4, 0, 11.2, 0, b); block(-30, -26, 1.9, 10);
    const beam = new THREE.Group(); beam.position.set(0, 9.7, 0); b.add(beam); const cone = new THREE.Mesh(new THREE.ConeGeometry(2.6, 26, 24, 1, true), soft('#ffe9a8', .1)); cone.rotation.z = Math.PI / 2; cone.position.x = 13; beam.add(cone); ticks.push((dt) => { beam.rotation.y += dt * .6; });
    /* abandoned camp */
    for (const [x, z, c] of [[-9, -7, '#c8553d'], [-12, -2, '#3f6f8f']]) { add('roof', c, 3, 2, 3, x, 1, z).rotation.y = .5; block(x, z, 1.4, 2); }
    banners([[-7, -3, '#ffd166']]); birds(lite ? 4 : 8, 30, 14, '#f4f1ea');
  }
  if (mode === 'dungeon') {
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + .5, x = Math.sin(a) * 12, z = Math.cos(a) * 12; add('box', '#4a3f70', 2, .6, 2, x, .3, z); add('cyl', '#5a4d86', 1.2, 6, 1.2, x, 3, z); add('box', '#4a3f70', 1.8, .5, 1.8, x, 6.1, z); add('ico', glow(i % 2 ? '#8b6cff' : '#ff6fa8', 2.2), .7, .9, .7, x, 7, z); block(x, z, .9, 6); }
    crystal(-15, -4, '#8b6cff'); crystal(15, 5, '#44e0ff'); crystal(3, 16, '#ff5dd1', .8);
    const heart = add('ico', glow('#c58bff', 2), 2.6, 3.4, 2.6, 0, 9, -22), halo = add(new THREE.TorusGeometry(2.6, .09, 8, 48), glow('#8b6cff', 2), 1, 1, 1, 0, 9, -22);
    ticks.push((dt, t) => { heart.rotation.y += dt * .5; heart.scale.setScalar(2.6 + Math.sin(t * 2.4) * .18); halo.rotation.x += dt * .7; halo.rotation.y += dt * .4; });
  }
  if (mode === 'arena') {
    /* stands full of fans */
    const fan = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.35, .5, 4, 8), mat('#ffffff'), lite ? 90 : 260), d = new THREE.Object3D(), cols = ['#ff6fd8', '#6ef3d6', '#ffd166', '#8b6cff', '#ff8a5c'].map((c) => new THREE.Color(c)), seats = [];
    for (let i = 0; i < fan.count; i++) { const row = i % 3, a = i / fan.count * 6.283 * 3 + row * .03, r = 30 + row * 2.2; seats.push({ x: Math.sin(a) * r, y: 3 + row * 1.6, z: Math.cos(a) * r, p: rnd(0, 6) }); fan.setColorAt(i, cols[i % 5]); }
    scene.add(fan); ticks.push((dt, t) => { seats.forEach((s, i) => { d.position.set(s.x, s.y + Math.max(0, Math.sin(t * 4 + s.p)) * .4, s.z); d.updateMatrix(); fan.setMatrixAt(i, d.matrix); }); fan.instanceMatrix.needsUpdate = true; });
    for (const r of [30, 32.2, 34.4]) add(new THREE.TorusGeometry(r, .5, 6, 90), '#2e2350', 1, 1, 1, 0, 2 + (r - 30) / 2.2 * 1.6, 0).rotation.x = Math.PI / 2;
    const halos = [[11, '#6ef3d6', 11], [15, '#ff5dd1', 13]].map(([r, c, y]) => { const h = add(new THREE.TorusGeometry(r, .12, 8, 100), glow(c, 2), 1, 1, 1, 0, y, 0); h.castShadow = false; return h; });
    ticks.push((dt, t) => halos.forEach((h, i) => { h.rotation.x = Math.PI / 2 + Math.sin(t * .4 + i * 2) * .14; h.rotation.y = Math.cos(t * .3 + i) * .14; }));
    for (let i = 0; i < 4; i++) { const g = group(Math.sin(i * 1.57 + .78) * 24, Math.cos(i * 1.57 + .78) * 24); const c = new THREE.Mesh(new THREE.ConeGeometry(2.4, 16, 20, 1, true), soft(i % 2 ? '#ff5dd1' : '#6ef3d6', .07)); c.position.y = 8; g.add(c); ticks.push((dt, t) => { g.rotation.z = Math.sin(t * .8 + i) * .22; g.rotation.x = Math.cos(t * .6 + i) * .22; }); }
  }
  if (mode === 'city') {
    const f = group(0, -11); add('cyl', '#d9d2c5', 7, .8, 7, 0, .4, 0, f); add('cyl', glow('#59c9ff', .7), 6.2, .1, 6.2, 0, .82, 0, f); add('cyl', '#c9c0ae', 1.1, 2.6, 1.1, 0, 1.8, 0, f); add('cyl', '#d9d2c5', 2.8, .35, 2.8, 0, 3.1, 0, f); block(0, -11, 3.7, 2);
    const drops = []; for (let i = 0; i < (lite ? 30 : 70); i++) drops.push({ m: add('ball', glow('#bfeaff', 1.2), .13, .13, .13, 0, 3, 0, f), a: rnd(0, 6.28), p: rnd(0, 1), r: rnd(1.4, 2.8) });
    ticks.push((dt) => { for (const d of drops) { d.p = (d.p + dt * .8) % 1; d.m.position.set(Math.cos(d.a) * d.r * d.p, 3.3 + Math.sin(d.p * 3.14) * 1.5 - d.p * 2.4, Math.sin(d.a) * d.r * d.p); } });
    for (const [x, z] of [[7, 7], [-7, 7], [7, -7], [-7, -7], [18, 7], [-18, 7], [7, 18], [7, -20]]) { add('cyl', '#3d4352', .18, 3.6, .18, x, 1.8, z); add('ball', glow('#ffe2a0', 1.8), .55, .55, .55, x, 3.8, z); block(x, z, .25); }
    for (const [x, z, ry] of [[-6, -15, .5], [6, -15, -.5], [0, 9, 0]]) { const g = group(x, z, ry); add('box', '#9a6b42', 2.6, .18, .8, 0, .6, 0, g); add('box', '#9a6b42', 2.6, .7, .14, 0, 1.05, -.36, g); for (const s of [-1.1, 1.1]) add('box', '#3d4352', .14, .6, .7, s, .3, 0, g); block(x, z, 1.1, .8); }
    for (let i = 0; i < 9; i++) { const c = ['#e5484d', '#5b4be0', '#e2a400', '#22a06b'][i % 4], x = rnd(-34, 34), z = rnd(-34, 34), g = group(x, z); const b = add('ball', c, 1.5, 1.8, 1.5, 0, 9, 0, g), s = add('cyl', '#666666', .03, 3, .03, 0, 6.8, 0, g); b.castShadow = s.castShadow = false; ticks.push((dt, t) => { g.position.y = Math.sin(t * .7 + i) * .8; }); }
    birds(lite ? 4 : 9, 34, 16, '#4a5066');
  }
  if (mode === 'drive') {
    /* other traffic, billboards and search beams */
    const cars = []; for (let i = 0; i < (lite ? 14 : 30); i++) { const lane = (i % 11) - 5, along = i % 2 === 0, dir = i % 4 < 2 ? 1 : -1, g = new THREE.Group(); add('box', ['#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#e5e7eb'][i % 5], 1.7, .6, 3.2, 0, .65, 0, g); add('box', '#10162a', 1.45, .5, 1.5, 0, 1.15, -.2, g); add('box', glow('#fff1b8', 2), 1.3, .14, .08, 0, .7, 1.62, g); add('box', glow('#ff1f4f', 2), 1.3, .12, .08, 0, .72, -1.62, g); g.rotation.y = along ? (dir > 0 ? 0 : Math.PI) : (dir > 0 ? Math.PI / 2 : -Math.PI / 2); scene.add(g); cars.push({ g, along, dir, at: rnd(-110, 110), v: rnd(7, 13), off: lane * 22 - dir * (along ? 2 : -2) }); }
    ticks.push((dt) => { for (const c of cars) { c.at += c.dir * c.v * dt; if (c.at > 115) c.at = -115; if (c.at < -115) c.at = 115; c.g.position.set(c.along ? c.off : c.at, 0, c.along ? c.at : c.off); } });
    const sign = (text, color) => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#0b0f24'; g.fillRect(0, 0, 512, 256); g.strokeStyle = color; g.lineWidth = 12; g.strokeRect(14, 14, 484, 228); g.fillStyle = color; g.font = '700 76px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 130, 440); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }); };
    [['MARKETERR', '#6ef3d6'], ['OPEN 24/7', '#ff5dd1'], ['SEO DINER', '#ffd166'], ['AUTOMATE', '#8b9dff'], ['AIKO ♥', '#ff6b8a'], ['NOVA FM', '#7ce38b']].forEach(([t, c], i) => { const m = sign(t, c); for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.5), m); b.position.set(((i + k * 2) % 9 - 4) * 22 + 5.4, 6.5, ((i * 2 + k * 3) % 9 - 4) * 22 + 11); b.rotation.y = -Math.PI / 2; scene.add(b); } });
    for (let i = 0; i < 4; i++) { const g = group((i % 2 ? 1 : -1) * 55, (i < 2 ? 1 : -1) * 55); const c = new THREE.Mesh(new THREE.ConeGeometry(5, 70, 20, 1, true), soft('#9db4ff', .05)); c.position.y = 35; c.rotation.x = Math.PI; g.add(c); ticks.push((dt, t) => { g.rotation.z = Math.sin(t * .35 + i * 1.7) * .5; g.rotation.x = Math.cos(t * .28 + i) * .4; }); }
  }
  for (let i = 0; i < 18 && (mode === 'quest' || mode === 'survival'); i++) { const a = rnd(0, 6.28), d = rnd(12, mode === 'quest' ? 64 : 46), k = makeRock(); if (mode === 'quest' && taken(Math.cos(a) * d, Math.sin(a) * d, 1)) continue; k.position.set(Math.cos(a) * d, .1, Math.sin(a) * d); k.scale.setScalar(rnd(.3, .7)); scene.add(k); }
  return { beasts, step(dt, t, o) { for (const f of ticks) f(dt, t, o); } };
}
