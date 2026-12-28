/* A house that can be used: a door between the rooms, cupboards and drawers with things in them, a light for every room, cushions that give way
   under whoever sits on them, and small things that can be picked up and stay where they are put. Everything is remembered in save.house. */
import * as THREE from 'three';
import { toon } from './gfx.js';

const lerp = (a, b, k) => a + (b - a) * k, spring = (s, to, dt, stiff = 120, damp = 14) => { for (let i = 0; i < 2; i++) { const h = Math.min(dt, .05) / 2; s.v += ((to - s.p) * stiff - s.v * damp) * h; s.p += s.v * h; } return s.p; };
/* things that can be carried about: [name, how it is made, how high its middle is above what it stands on] */
const SMALL = {
  mug: ['mug', [['cyl', '#e4572e', .11, .13, .11, 0, 0, 0], ['tor', '#e4572e', .09, .09, .09, .07, 0, 0], ['cyl', '#5a3422', .095, .01, .095, 0, .062, 0]], .065],
  bear: ['teddy bear', [['ball', '#b98a5a', .24, .26, .2, 0, .02, 0], ['ball', '#b98a5a', .2, .18, .18, 0, .2, .01], ['ball', '#8a6238', .07, .07, .05, -.075, .28, 0], ['ball', '#8a6238', .07, .07, .05, .075, .28, 0], ['ball', '#e6c79c', .09, .07, .06, 0, .18, .085], ['ball', '#2a1c16', .025, .025, .02, 0, .2, .115], ['ball', '#b98a5a', .09, .09, .14, -.08, -.09, .08], ['ball', '#b98a5a', .09, .09, .14, .08, -.09, .08]], .13],
  vase: ['vase', [['taper', '#4f8fc0', .15, .24, .15, 0, 0, 0], ['cyl', '#4f8f46', .015, .24, .015, .01, .2, 0], ['cyl', '#4f8f46', .015, .2, .015, -.03, .18, .02], ['ball', '#ff7a9e', .1, .08, .1, .01, .33, 0], ['ball', '#ffd166', .09, .07, .09, -.04, .29, .02]], .12],
  book: ['book', [['box', '#2c5a6b', .17, .035, .24, 0, 0, 0], ['box', '#f6efdf', .155, .026, .225, .006, 0, 0]], .02],
  cushion: ['cushion', [['ball', '#8c6bd6', .44, .17, .44, 0, 0, 0]], .085],
  radio: ['music box', [['box', '#8a5a34', .26, .15, .15, 0, 0, 0], ['box', '#ffd98a', .1, .08, .01, -.05, .01, .078], ['cyl', '#ffd166', .03, .02, .03, .08, .02, .08]], .075]
};
const START = [['mug', .3, .8, 0], ['bear', .8, -2.4, .4], ['vase', 9.7, -4.36, 0], ['book', -.25, .95, .5], ['cushion', -.9, -2.45, .2], ['radio', 11.2, -6.4, -.4]];

export function createLivein(x) {
  const { g, d, hero, solids, audio, say, keep, base, walls } = x, box = new THREE.BoxGeometry(1, 1, 1), geo = { box, ball: new THREE.SphereGeometry(.5, 20, 14), cyl: new THREE.CylinderGeometry(.5, .5, 1, 20), taper: new THREE.CylinderGeometry(.36, .5, 1, 18), tor: new THREE.TorusGeometry(.5, .16, 8, 20) };
  const mats = {}, mat = (c) => mats[c] || (mats[c] = toon({ color: c })), put = (o, k, c, sx, sy, sz, px, py, pz) => { const m = new THREE.Mesh(geo[k], typeof c === 'string' ? mat(c) : c); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; o.add(m); return m; };
  const open = d.open || (d.open = { door: 1 }), lit = d.rooms || (d.rooms = { living: 1, bedroom: 1, kitchen: 1 }), things = d.things || (d.things = START.map(([k, px, pz, r]) => ({ k, x: px, z: pz, r }))), leafs = [], seats = []; let held = null, glow = 1;
  const at = () => [hero.position.x - base.x, hero.position.z - base.z], dist = (px, pz) => { const [a, b] = at(); return Math.hypot(a - px, b - pz); }, sound = (k, px, pz) => audio.sfx(k, { x: base.x + px, z: base.z + pz });

  /* ---------- things that open: a leaf turns on a hinge, a drawer slides ---------- */
  function leaf(id, name, px, pz, o, move, near, sounds) { const s = { p: open[id] ? 1 : 0, v: 0 }; const e = { id, name, px, pz, o, s, move, near, sounds }; leafs.push(e); move(s.p); return e; }
  function toggle(e) { open[e.id] = open[e.id] ? 0 : 1; sound(open[e.id] ? e.sounds[0] : e.sounds[1], e.px, e.pz); if (e.after) e.after(!!open[e.id]); keep(); }
  /* the door between living room and bedroom, set into the wall */
  { const w = (z0, z1, h = 2.4, y = 0) => { const m = put(g, 'box', '#efe3cf', .3, h, z1 - z0, -4.5, y + h / 2, (z0 + z1) / 2); m.material = toon({ color: walls[0].material.color.clone() }); walls.push(m); return m; }; w(-1.4, -.2); w(1.2, 2.6); w(-.2, 1.2, .3, 2.1);
    for (const z of [-.2, 1.2]) put(g, 'box', '#6b4428', .36, 2.12, .08, -4.5, 1.06, z); put(g, 'box', '#6b4428', .36, .08, 1.48, -4.5, 2.12, .5);
    const hinge = new THREE.Group(); hinge.position.set(-4.5, 0, -.16); g.add(hinge); put(hinge, 'box', '#a8713d', .07, 2.04, 1.3, 0, 1.03, .66); for (const y of [.55, 1.45]) put(hinge, 'box', '#8a5a34', .09, .66, .9, 0, y, .66); for (const s of [-1, 1]) put(hinge, 'ball', '#ffd166', .08, .08, .08, s * .08, 1, 1.18);
    const block = { x: base.x - 4.5, z: base.z + .5, r: .5, h: 2.3 }; const e = leaf('door', 'door', -4.5, .5, hinge, (k) => { hinge.rotation.y = -k * 1.75; }, 1.5, ['creak', 'latch']); e.after = (o) => { const i = solids.indexOf(block); if (o && i >= 0) solids.splice(i, 1); if (!o && i < 0) solids.push(block); }; e.after(!!open.door);
    for (let z = -6.8; z < 6.9; z += .55) if (z < -.45 || z > 1.45) solids.push({ x: base.x - 4.5, z: base.z + z, r: .32, h: 2.3 }); for (let px = -12.8; px < 13; px += .7) solids.push({ x: base.x + px, z: base.z - 7.1, r: .42, h: 2.3 }); for (let z = -6.6; z < 14.6; z += .7) for (const s of [-13.1, 13.1]) solids.push({ x: base.x + s, z: base.z + z, r: .42, h: 2.3 }); }
  /* five cupboards under the kitchen counter, each with something inside */
  const INSIDE = [[['cyl', '#f6efe6', .3, .03, .3, 0, .28, 0], ['cyl', '#f6efe6', .28, .03, .28, 0, .32, 0], ['cyl', '#e8dcc4', .26, .03, .26, 0, .36, 0]], [['cyl', '#4a4e5a', .36, .2, .36, 0, .36, 0], ['box', '#2c2f3a', .3, .03, .05, .28, .42, 0]], [['taper', '#c26a3f', .2, .3, .2, -.2, .4, 0], ['taper', '#7fbf5a', .18, .26, .18, .1, .38, .05], ['taper', '#ffd166', .16, .22, .16, .32, .36, -.05]], [['ball', '#e4572e', .15, .15, .15, -.15, .32, 0], ['ball', '#ffd166', .15, .15, .15, .05, .32, .05], ['ball', '#7fbf5a', .15, .15, .15, .22, .32, -.03]], [['box', '#8c6bd6', .4, .16, .26, 0, .33, 0], ['box', '#ffd166', .3, .1, .2, .02, .46, 0]]];
  for (let i = 0; i < 5; i++) { const px = 6.5 + i * 1.2, hinge = new THREE.Group(), side = i % 2 ? -1 : 1; hinge.position.set(px - side * .55, .44, -5.94); g.add(hinge); put(hinge, 'box', '#8f6fa6', 1.1, .66, .04, side * .55, 0, 0); put(hinge, 'box', '#ffd166', .05, .2, .05, side * .98, .1, .04); const inner = new THREE.Group(); inner.position.set(px, 0, -6.32); g.add(inner); for (const q of INSIDE[i]) put(inner, ...q); leaf('cup' + i, 'cupboard', px, -5.5, hinge, (k) => { hinge.rotation.y = -side * k * 1.9; inner.visible = k > .02; }, 1, ['latch', 'knock']); }
  /* three drawers in the island */
  const DRAWER = [[['box', '#cfd8e3', .04, .02, .3, -.14, .06, 0], ['box', '#cfd8e3', .04, .02, .3, 0, .06, 0], ['box', '#cfd8e3', .04, .02, .3, .14, .06, 0]], [['box', '#fff6e2', .24, .02, .3, -.08, .06, 0], ['box', '#e4572e', .14, .03, .2, .16, .07, 0]], [['cyl', '#d9a56a', .13, .04, .13, -.12, .07, 0], ['cyl', '#d9a56a', .13, .04, .13, .04, .07, .06], ['cyl', '#d9a56a', .13, .04, .13, .17, .07, -.05]]];
  for (let i = 0; i < 3; i++) { const px = 8.1 + i * .9, o = new THREE.Group(); o.position.set(px, .62, -4.73); g.add(o); put(o, 'box', '#a98abf', .8, .24, .04, 0, 0, -.02); put(o, 'box', '#ffd166', .24, .03, .04, 0, .02, -.06); const tray = new THREE.Group(); o.add(tray); put(tray, 'box', '#d9c2a0', .7, .02, .5, 0, -.08, .25); for (const s of [-.34, .34]) put(tray, 'box', '#d9c2a0', .02, .14, .5, s, -.02, .25); const inn = new THREE.Group(); inn.position.set(0, -.12, .22); tray.add(inn); for (const q of DRAWER[i]) put(inn, ...q);
    const e = leaf('draw' + i, 'drawer', px, -5.25, o, (k) => { o.position.z = -4.73 - k * .42; tray.visible = k > .02; }, .75, ['slide', 'slide']); if (i === 2) e.after = (o2) => { if (o2 && d.biscuit !== x.day()) { d.biscuit = x.day(); x.heal(); say('A biscuit! Aiko feels better at once.', 3); } }; }

  /* ---------- a light for every room ---------- */
  const ROOM = { living: [0, 4.5, 1, 1], bedroom: [-8.8, 4, -.5, .85], kitchen: [9, 4, -3.6, 1], balcony: [0, 4.2, 10, .5] }, roomOf = (px, pz) => (pz > 7.2 ? 'balcony' : px < -4.5 ? 'bedroom' : px > 5 ? 'kitchen' : 'living');
  const plates = [['living', -4.3, 1.7], ['bedroom', -4.7, -.7], ['kitchen', 12.8, -3]].map(([id, px, pz]) => { put(g, 'box', '#fbf8f2', .03, .16, .12, px, 1.25, pz); const b = put(g, 'box', '#ffd166', .02, .06, .05, px + (px < 0 && id === 'living' ? .02 : -.02), 1.25, pz); return { id, px, pz, b }; });
  const spot = new THREE.Vector3(0, 4.5, 1); let level = 0;
  function lights(dt, lamp, tone, lamps) {
    const [px, pz] = at(), room = roomOf(px, pz), on = room === 'balcony' ? lit.living : lit[room], R = ROOM[room], day = x.daylight(); let to = R, k = on ? R[3] : .035;
    /* when the big light is off, a floor lamp that is on makes the room */
    if (!on || day < .3) { let best = null, bd = 5; for (const m of lamps) if (m.it.on !== 0) { const q = Math.hypot(m.it.x - px, m.it.z - pz); if (q < bd) { bd = q; best = m; } } if (best && !on) { to = [best.it.x, 1.9, best.it.z]; k = .55; } }
    spot.set(lerp(spot.x, to[0], Math.min(1, dt * 4)), lerp(spot.y, to[1], Math.min(1, dt * 4)), lerp(spot.z, to[2], Math.min(1, dt * 4))); lamp.position.copy(spot); level = lerp(level, k, Math.min(1, dt * 7)); lamp.intensity = tone * level * (1.15 - day * .5);
    for (const m of lamps) { const s = m.shade; if (!s) continue; const v = m.it.on !== 0 ? 1 : 0; s.material.emissive.set('#ffb45e'); s.material.emissiveIntensity = lerp(s.material.emissiveIntensity || 0, v * 1.15, Math.min(1, dt * 8)); }
    for (const p of plates) p.b.position.y = lit[p.id] ? 1.27 : 1.23; glow = day; for (const w of x.panes) { w.material.emissive.set('#8fc8ff'); w.material.emissiveIntensity = .12 + day * .55; }
  }

  /* ---------- soft things ---------- */
  /* a cushion made of many small pieces; dents are pushed in by the graphics card. Sizes in metres */
  function soft(o, w, h, dp, px, py, pz, c) {
    const q = new THREE.BoxGeometry(w, h, dp, Math.round(w * 12), 3, Math.round(dp * 12)), P = q.attributes.position; for (let i = 0; i < P.count; i++) { /* rounded edges */ const ex = Math.max(0, Math.abs(P.getX(i)) / (w / 2) - .86) / .14, ez = Math.max(0, Math.abs(P.getZ(i)) / (dp / 2) - .86) / .14; P.setY(i, P.getY(i) * (1 - .16 * Math.min(1, ex * ex + ez * ez))); } q.computeVertexNormals();
    const m = toon({ color: c }), dent = { value: [new THREE.Vector4(), new THREE.Vector4()] }, first = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s, r) => { if (first) first.call(m, s, r); s.uniforms.dent = dent; s.vertexShader = `uniform vec4 dent[2];\nfloat sag(vec2 p){ float y = 0.; for (int i = 0; i < 2; i++) { float r = dent[i].z, q = distance(p, dent[i].xy); y += dent[i].w * (exp(-q * q / (r * r)) - .22 * exp(-(q - r * 1.7) * (q - r * 1.7) / (r * r * .3))); } return y; }\n` + s.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n if (position.y > 0.) { float e = .03, a = sag(position.xz); objectNormal = normalize(objectNormal + vec3(sag(position.xz + vec2(e, 0.)) - a, 0., sag(position.xz + vec2(0., e)) - a) / e * objectNormal.y); }`).replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed.y -= sag(position.xz) * smoothstep(${(-h / 2).toFixed(3)}, ${(h / 2).toFixed(3)}, position.y);`); }; m.customProgramCacheKey = () => (key ? key.call(m) : '') + 'soft' + h.toFixed(3);
    const e = new THREE.Mesh(q, m); e.position.set(px, py, pz); e.castShadow = e.receiveShadow = true; o.add(e); const st = [{ p: 0, v: 0 }, { p: 0, v: 0 }]; seats.push({ e, o, w, dp, top: py + h / 2, dent: dent.value, st }); return e;
  }
  const local = new THREE.Vector3();
  /* sitters: [place, how heavy]; the cushion under them gives way and comes back slowly */
  function press(dt, sitters, mine) {
    for (const s of seats) { const got = []; for (const [p, kg] of sitters) { local.copy(p); s.e.worldToLocal(local); if (Math.abs(local.x) < s.w / 2 + .05 && Math.abs(local.z) < s.dp / 2 + .3) got.push([Math.max(-s.w / 2 + .2, Math.min(s.w / 2 - .2, local.x)), Math.max(-s.dp / 2 + .22, Math.min(s.dp / 2 - .2, local.z)), kg]); }
      for (let i = 0; i < 2; i++) { const t = got[i], v = spring(s.st[i], t ? .075 + t[2] * .055 : 0, dt, t ? 130 : 46, t ? 11 : 8); if (t) { s.dent[i].x = t[0]; s.dent[i].y = t[1]; } s.dent[i].z = .27; s.dent[i].w = Math.max(-.02, v); } }
    /* wood gives a little as well */
    for (const m of mine) { if (!m.sway) m.sway = { p: 0, v: 0 }; let load = 0; for (const [p, kg] of sitters) if (Math.hypot(p.x - base.x - m.it.x, p.z - base.z - m.it.z) < .8 && /sofa|chair|bed/.test(m.it.t)) load = Math.max(load, kg); const k = spring(m.sway, load, dt, 210, 9); m.g.scale.y = 1 - k * .012; m.g.rotation.x = -k * (m.it.t === 'chair' ? .018 : .005); }
  }
  const drop = () => { seats.length = 0; };

  /* ---------- small things ---------- */
  const made = new Map(); function build(t) { const o = new THREE.Group(); for (const q of SMALL[t.k][1]) put(o, ...q); g.add(o); made.set(t, o); return o; }
  /* the highest flat place at a point: table, counter, bed, sofa or the floor */
  function top(px, pz) { let y = .05; if (px > 5.7 && px < 12.1 && pz < -5.9) y = .925; if (Math.abs(px - 9) < 1.5 && Math.abs(pz + 4.36) < .45) y = .92; for (const m of x.mine) { const dx = px - m.it.x, dz = pz - m.it.z, c = Math.cos(m.it.r), s = Math.sin(m.it.r), lx = dx * c - dz * s, lz = dx * s + dz * c, q = { table: [.65, .65, .67], sofa: [1.1, .5, .63], bed: [1.05, 1.4, .68], chair: [.35, .35, .55], trophy: [.7, .25, 1], piano: [.95, .35, 1.3], shelf: [.9, .22, 2.2] }[m.it.t]; if (q && Math.abs(lx) < q[0] && Math.abs(lz) < q[1]) y = Math.max(y, q[2]); } return y; }
  const rest = (t) => { const o = made.get(t) || build(t); o.position.set(t.x, top(t.x, t.z) + SMALL[t.k][2], t.z); o.rotation.set(0, t.r, 0); }; for (const t of things) if (SMALL[t.k]) rest(t);
  const closest = () => { let best = null, bd = 1.35; for (const t of things) { if (!SMALL[t.k]) continue; const q = dist(t.x, t.z); if (q < bd) { bd = q; best = t; } } return best; };
  function lift(t) { held = t; sound('cloth', t.x, t.z); if (t.k === 'radio') [0, 7, 4, 12, 9].forEach((n, i) => setTimeout(() => audio.note(n, .12), i * 210)); say('Use again to put the ' + SMALL[t.k][0] + ' down.', 2.4); }
  function lay() { const t = held, [a, b] = at(), f = hero.rotation.y; held = null; let px = a + Math.sin(f) * .85, pz = b + Math.cos(f) * .85; for (const q of [.6, .85, 1.1]) { const c = a + Math.sin(f) * q, e = b + Math.cos(f) * q; if (top(c, e) > .2) { px = c; pz = e; break; } } t.x = Math.max(-12.6, Math.min(12.6, Math.round(px * 50) / 50)); t.z = Math.max(-6.6, Math.min(14.3, Math.round(pz * 50) / 50)); t.r = Math.round(f * 100) / 100; rest(t); sound(t.k === 'mug' || t.k === 'vase' ? 'clink' : t.k === 'book' ? 'knock' : 'cloth', t.x, t.z); keep(); }

  /* ---------- what Use does here ---------- */
  function target() {
    if (held) return { hint: 'Put the ' + SMALL[held.k][0] + ' down', go: lay, d: 0 }; const list = [];
    for (const e of leafs) { const q = dist(e.px, e.pz); if (q < e.near) list.push({ hint: (open[e.id] ? 'Close' : 'Open') + ' the ' + e.name, go: () => toggle(e), d: q * (e.id === 'door' ? .9 : .8) }); }
    for (const p of plates) { const q = dist(p.px, p.pz); if (q < 1.05) list.push({ hint: lit[p.id] ? 'Light off' : 'Light on', go: () => { lit[p.id] = lit[p.id] ? 0 : 1; sound('switch', p.px, p.pz); keep(); }, d: q * .7 }); }
    const t = closest(); if (t) list.push({ hint: 'Pick up the ' + SMALL[t.k][0], go: () => lift(t), d: dist(t.x, t.z) * .95 }); return list.sort((a, b) => a.d - b.d)[0] || null;
  }
  return {
    seats, soft, press, lights, target, drop, holding: () => !!held, settle: () => { for (const t of things) if (t !== held && made.has(t)) rest(t); }, open, lit, things,
    tick(dt, hand) { for (const e of leafs) { const to = open[e.id] ? 1 : 0; if (Math.abs(e.s.p - to) > .001 || Math.abs(e.s.v) > .001) e.move(spring(e.s, to, dt, 60, 9)); } if (held) { const o = made.get(held); if (hand) { local.copy(hand); g.worldToLocal(local); o.position.set(local.x, local.y + SMALL[held.k][2] * .7, local.z); } o.rotation.y = hero.rotation.y; } }
  };
}
