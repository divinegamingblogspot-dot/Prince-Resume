/* Fights with some thought behind them: bosses that mark the ground before they strike, characters who duel with real moves,
   and friends who fight beside Aiko. One bar at the top shows whoever matters most. */
import * as THREE from 'three';
import { toon } from './gfx.js';
import { makePerson, give3D, CAST } from './saga.js';
import { ROSTER, person as sheet } from './party.js';
import { weaponMesh } from './arms.js';
import { moveLength } from './moves.js';
import { CONF } from './conf.js';
import { opts } from './opts.js';
import { makeRagdoll } from './plus/ragdoll.js';

const rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
const EL = ['#ff6b35', '#6ecbff', '#c58bff', '#3f8cff', '#5ff0c0', '#e0b04a'];
const WIELDS = { kael: 'pike', rin: 'codex', vex: 'dawn', isolde: 'titan', nyx: 'dawn', ren: 'comet', caspian: 'codex', mira: 'chorus', bram: 'cleaver', kazan: 'cleaver', orin: 'comet', sora: 'dawn', ashen: 'dawn', garron: 'cleaver', taro: 'pike', rhea: 'pike' };
const TAUNT = ['Come on, then!', 'Too slow!', 'Is that all?', 'Watch your left!', 'Good. Again!', 'You leave yourself open.'];
const CHEERS = ['I have this one!', 'Behind you!', 'Together!', 'Keep going!', 'Got your back!'];

export function createFights(x) {
  const { scene, hero, foes, foe, P, damage, burst, hurt, story, box, load3d, audio, solids } = x;
  /* ---------- marked ground: every heavy attack is shown before it lands ---------- */
  const warns = [], disc = new THREE.CircleGeometry(1, 48), edge = new THREE.RingGeometry(.94, 1, 48), plane = new THREE.PlaneGeometry(1, 1);
  const paint = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide });
  function warn(o) {
    const g = new THREE.Group(), c = o.color || '#ff2d3d', line = o.len != null, fill = new THREE.Mesh(line ? plane : disc, paint(c, .38)), rim = new THREE.Mesh(line ? plane : edge, paint(c, line ? .16 : .9));
    fill.rotation.x = rim.rotation.x = -Math.PI / 2; g.add(fill, rim); g.position.set(o.x, .07, o.z); if (line) g.rotation.y = o.ang; scene.add(g);
    const w = Object.assign({ t: 0, T: 1, g, fill, rim, dmg: 10 }, o); warns.push(w); shape(w, 0); return w;
  }
  function shape(w, k) {
    if (w.len != null) { w.rim.scale.set(w.w, w.len, 1); w.rim.position.z = w.len / 2; w.fill.scale.set(w.w, Math.max(.01, w.len * k), 1); w.fill.position.z = w.len * k / 2; }
    else { w.rim.scale.setScalar(w.r); w.fill.scale.setScalar(Math.max(.01, w.r * k)); }
  }
  const inside = (w) => { const dx = hero.position.x - w.x, dz = hero.position.z - w.z; if (w.len == null) return Math.hypot(dx, dz) < w.r; const s = Math.sin(w.ang), c = Math.cos(w.ang), along = dx * s + dz * c, off = dx * c - dz * s; return along > -.3 && along < w.len && Math.abs(off) < w.w / 2 + .25; };
  const wipe = (w) => { scene.remove(w.g); w.fill.material.dispose(); w.rim.material.dispose(); };
  function warnings(dt) {
    for (let i = warns.length - 1; i >= 0; i--) { const w = warns[i]; w.t += dt; if (w.t < 0) { w.g.visible = false; continue; } w.g.visible = true; const k = Math.min(1, w.t / w.T); shape(w, k); w.fill.material.opacity = .28 + .3 * k;
      if (k < 1) continue; warns.splice(i, 1); wipe(w); const c = w.color || '#ff2d3d';
      if (w.len != null) for (let n = 1; n < 9; n++) burst(w.x + Math.sin(w.ang) * w.len * n / 9, .6, w.z + Math.cos(w.ang) * w.len * n / 9, c, 2); else { const n = Math.min(26, 8 + Math.round(w.r * 3)); for (let j = 0; j < n; j++) { const a = j / n * 6.28; burst(w.x + Math.sin(a) * w.r * .8, .5, w.z + Math.cos(a) * w.r * .8, c, 1); } }
      if (inside(w) && hero.position.y < 1.2) damage(w.dmg); if (w.done) w.done(); }
  }
  const quiet = () => { for (const w of warns) wipe(w); warns.length = 0; };

  /* ---------- bosses ---------- */
  const PATTERNS = {
    slam: (f) => { f.busy = 1.2; warn({ x: hero.position.x, z: hero.position.z, r: 3.6, T: 1.1, dmg: f.power, color: f.tint }); },
    nova: (f) => { f.busy = 1.5; warn({ x: f.g.position.x, z: f.g.position.z, r: 7, T: 1.4, dmg: f.power * 1.1, color: f.tint }); },
    rain: (f) => { f.busy = 1.3; for (let i = 0; i < 6; i++) { const a = rnd(0, 6.28), r = i ? rnd(1.5, 6) : 0; warn({ x: hero.position.x + Math.sin(a) * r, z: hero.position.z + Math.cos(a) * r, r: 2.1, T: .95, t: -i * .16, dmg: f.power * .7, color: f.tint }); } },
    charge: (f) => { const p = f.g.position, dx = hero.position.x - p.x, dz = hero.position.z - p.z, d = Math.min(16, Math.hypot(dx, dz) + 3), ang = Math.atan2(dx, dz); f.busy = 1.4; warn({ x: p.x, z: p.z, len: d, w: 2.8, ang, T: 1, dmg: f.power * 1.15, color: f.tint, done: () => { f.dash = { t: .22, x: Math.sin(ang) * (d - 2), z: Math.cos(ang) * (d - 2) }; } }); },
    cross: (f) => { f.busy = 1.6; const p = f.g.position, a = Math.atan2(hero.position.x - p.x, hero.position.z - p.z); for (let i = 0; i < 4; i++) warn({ x: p.x, z: p.z, len: 15, w: 1.9, ang: a + i * Math.PI / 2, T: 1.4, dmg: f.power, color: f.tint }); },
    rings: (f) => { f.busy = 1.8; for (let i = 0; i < 3; i++) warn({ x: f.g.position.x, z: f.g.position.z, r: 3.4 + i * 2.6, T: .8, t: -i * .55, dmg: f.power * .7, color: f.tint }); },
    call: (f) => { if (foes.length > 4) return PATTERNS.slam(f); f.busy = .9; for (let i = 0; i < 2; i++) { const a = rnd(0, 6.28), m = foe(pick(['wisp', 'hollow']), f.g.position.x + Math.sin(a) * 4, f.g.position.z + Math.cos(a) * 4, .8); m.tag = 'called'; m.zone = f.zone; } }
  };
  const SETS = { titan: ['slam', 'nova', 'charge'], queen: ['rain', 'cross', 'call'], king: ['charge', 'rain', 'cross', 'rings', 'nova'], sand: ['slam', 'rings', 'nova'], frost: ['charge', 'rain', 'slam'], neon: ['cross', 'rain', 'call'], cove: ['slam', 'charge', 'cross'], ember: ['rain', 'nova', 'charge'], grove: ['rings', 'call', 'rain'], skyreach: ['cross', 'charge', 'rings', 'rain'], moon: ['rings', 'rain', 'cross', 'nova'], reef: ['slam', 'rings', 'rain', 'cross', 'call'] };
  const TINT = { titan: '#a45cff', queen: '#ff3d9a', king: '#37e0ff', sand: '#ffb040', frost: '#59c9ff', neon: '#ff3d9a', cove: '#3fd0c0', ember: '#ff5a1f', grove: '#8fe04f', skyreach: '#8f7cff', moon: '#8fb4ff', reef: '#7a5cff' };
  function boss(f, id, name, power) { f.ai = 'boss'; f.set = SETS[id] || SETS.titan; f.tint = TINT[id] || '#ff2d3d'; f.name = name; f.max = f.hp; f.power = power || f.dmg * .85; f.dmg *= .4; f.think = 2.2; f.busy = 0; dress(f, id); return f; }
  /* the three story bosses get bodies of their own; world bosses keep the shape made for their region */
  const parts = { box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(.5, 22, 16), cone: new THREE.ConeGeometry(.5, 1, 7), rock: new THREE.DodecahedronGeometry(.5), tor: new THREE.TorusGeometry(1, .06, 8, 40), robe: new THREE.CylinderGeometry(.28, .62, 1, 12, 1, true) };
  function dress(f, id) {
    if (!/^(titan|queen|king)$/.test(id)) return;
    const g = f.g, add = (geo, c, sx, sy, sz, px, py, pz, glow) => { const m = new THREE.Mesh(parts[geo], glow ? new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: glow }) : toon({ color: c, side: THREE.DoubleSide })); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = true; g.add(m); return m; };
    const mark = f.mark; g.clear(); g.add(mark); mark.position.y = id === 'king' ? 7 : 6.4; f.spin = [];
    if (id === 'titan') { add('rock', '#5b2f9e', 3.6, 3.6, 2.8, 0, 3.4, 0); add('rock', '#7440c4', 1.9, 1.7, 1.7, 0, 5.7, .4); for (const s of [-1, 1]) { add('rock', '#4a2585', 1.7, 1.7, 1.7, s * 2.2, 4.6, 0); add('rock', '#3b1d6b', 1.3, 2.6, 1.3, s * 2.6, 2.7, .3); add('rock', '#5b2f9e', 1.6, 1.5, 1.6, s * 2.7, 1.2, .5); add('rock', '#3b1d6b', 1.4, 1.8, 1.4, s * 1, .9, 0); add('cone', '#ffd166', .5, 1.7, .5, s * .7, 7, .3).rotation.z = -s * .35; add('ball', '#fff2a8', .3, .22, .2, s * .38, 5.8, 1.18, 3); }
      add('rock', '#d49bff', 1.1, 1.4, .8, 0, 3.6, 1.25, 2.4); for (let i = 0; i < 5; i++) add('cone', '#b57cff', .5, 1.5 - i * .15, .5, (i - 2) * .55, 5.1 - Math.abs(i - 2) * .3, -1.2, 1).rotation.x = -.5; }
    if (id === 'queen') { add('robe', '#3a0f33', 4.4, 4, 4.4, 0, 2, 0); add('ball', '#5c1a50', 1.6, 2, 1.2, 0, 4.4, 0); add('ball', '#f3dbe6', 1, 1.15, 1, 0, 5.9, .1); add('ball', '#1b0a1d', 1.3, 1.3, 1.2, 0, 6.05, -.18); for (const s of [-1, 1]) { add('ball', '#ff3d9a', .16, .1, .1, s * .2, 5.92, .58, 4); add('box', '#5c1a50', .35, 1.9, .35, s * 1.1, 4, .2).rotation.z = s * .5; }
      for (let i = 0; i < 7; i++) add('cone', '#ff7ac0', .22, 1.1 + (i === 3 ? .6 : 0), .22, (i - 3) * .24, 6.9 + (i === 3 ? .25 : 0), 0, 1.6).rotation.z = -(i - 3) * .14; for (let i = 0; i < 6; i++) f.spin.push([add('rock', '#ff3d9a', .5, .9, .5, 0, 4, 0, 2.4), i / 6 * 6.28, 2.7, 3.6]); }
    if (id === 'king') { add('robe', '#0f1b33', 4.6, 4.6, 4.6, 0, 2.3, 0); add('robe', '#1c3157', 3.4, 2.6, 3.4, 0, 3.9, 0); add('ball', '#0a0f1f', 1.25, 1.5, 1.2, 0, 6.1, 0); for (const s of [-1, 1]) { add('rock', '#c7d6ea', 1.5, 1, 1.5, s * 1.3, 5, 0); add('box', '#0f1b33', .42, 2.3, .42, s * 1.7, 3.9, .3).rotation.z = s * .25; add('ball', '#37e0ff', .2, .13, .12, s * .24, 6.15, .56, 5); }
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; add('cone', '#e8f4ff', .18, i % 3 ? .7 : 1.2, .18, Math.sin(a) * .56, 7.05, Math.cos(a) * .56, 1.2); } add('tor', '#37e0ff', 1.8, 1.8, 1.8, 0, 5.6, -1.1, 2.4); for (let i = 0; i < 5; i++) f.spin.push([add('box', '#9fefff', .16, 2.6, .34, 0, 4, 0, 2), i / 5 * 6.28, 3.3, 3.4]); }
  }
  function bossTick(f, dt, t) {
    if (f.spin) for (const [m, a, r, y] of f.spin) { const k = a + t * 1.1; m.position.set(Math.sin(k) * r, y + Math.sin(t * 2 + a) * .4, Math.cos(k) * r); m.rotation.y = k; }
    if (f.dash) { const k = Math.min(dt, f.dash.t) / .22; f.g.position.x += f.dash.x * k; f.g.position.z += f.dash.z * k; f.dash.t -= dt; if (f.dash.t <= 0) f.dash = null; return true; }
    if (f.busy > 0) { f.busy -= dt; f.g.rotation.y = Math.atan2(hero.position.x - f.g.position.x, hero.position.z - f.g.position.z); f.g.position.y = Math.abs(Math.sin(t * 9)) * .12; return true; }
    /* half way down every boss turns the fight up */
    if (!f.rage && f.hp < f.max * .5) { f.rage = true; f.v *= 1.25; f.power *= 1.15; f.think = .1; f.last = null; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; burst(f.g.position.x + Math.sin(a) * 3, 1.5, f.g.position.z + Math.cos(a) * 3, f.tint, 1); } if (x.rage) x.rage(f); PATTERNS.nova(f); return true; }
    f.think -= dt; if (f.think <= 0 && f.g.position.distanceTo(hero.position) < 24) { const low = f.rage; f.think = (low ? 1.3 : 2.3) + Math.random() * .8; let p = pick(f.set); if (p === f.last) p = pick(f.set); f.last = p; PATTERNS[p](f); if (audio) audio.sfx('skill'); }
    return false;                                   // between attacks it walks after Aiko like any other enemy
  }

  /* ---------- characters who fight ---------- */
  const lookOf = (id) => CAST[id] || (sheet(id) && sheet(id).look) || CAST.vex;
  function body(id) { const p = makePerson(lookOf(id)); give3D(p, (ROSTER[id] && ROSTER[id].body) || id, load3d, ROSTER[id] && ROSTER[id].tint); return p; }
  function arm(p, id) { if (p.blade) return p.blade; const m = weaponMesh(WIELDS[id] || (ROSTER[id] && { hit: 'dawn', heal: 'codex', shield: 'cleaver', buff: 'pike', freeze: 'codex', turret: 'pike' }[ROSTER[id].role]) || 'dawn'); m.scale.setScalar(.85); m.position.set(.36, .92, .1); m.rotation.x = .85; p.g.add(m); return (p.blade = m); }
  const disarm = (p) => { if (p.blade) { p.g.remove(p.blade); p.blade = null; } };
  /* play one frame: the walking clip underneath, the move on top, and the weapon in the hand */
  function animate(p, dt, clip, move, k, w) {
    if (p.m) { p.m.step(dt, clip, move, k, w); if (p.blade && p.m.rig) p.m.rig.hold(p.blade); return; }
    const s = move ? Math.sin(Math.min(1, k) * Math.PI) : 0; p.arms.forEach((q) => { q.sh.rotation.set(q.s > 0 ? -2.2 * s : -.4 * s, 0, q.s * .14); q.el.rotation.set(-.3 - s * .4, 0, 0); });
  }
  const to = (f, p) => Math.atan2(p.x - f.x, p.z - f.z);
  const face = (g, a, k) => { g.rotation.y += Math.atan2(Math.sin(a - g.rotation.y), Math.cos(a - g.rotation.y)) * Math.min(1, k); };

  function duelist(id, px, pz, boost, o = {}) {
    const f = foe('rival', px, pz, boost), p = o.person || body(id), mark = f.mark; if (o.person) { p.ally = true; p.move = null; p.g.visible = true; p.g.rotation.y = 0; f.g.rotation.y = Math.atan2(hero.position.x - px, hero.position.z - pz); } f.g.clear(); f.g.add(mark); f.g.add(p.g); mark.position.y = 2.4; p.g.position.set(0, 0, 0); arm(p, id);
    return Object.assign(f, { ai: 'duel', id, person: p, name: o.name || (sheet(id) ? sheet(id).name : id), max: f.hp, tint: o.tint || EL[(ROSTER[id] || {}).elem || 2], power: o.power || f.dmg * 1.25, st: p.m ? 'move' : 'wait', k: 0, wait: 6, next: 1.4, dodge: 2, poise: 0, side: 1, r: .6, on: o.on || [], seen: f.hp }, o.tag ? { tag: o.tag } : {});
  }
  const start = (f, st, move, len) => { f.st = st; f.move = move; f.k = 0; f.len = len || moveLength(move); f.did = false; };
  function duelTick(f, dt) {
    const g = f.g, h = hero.position, dx = h.x - g.position.x, dz = h.z - g.position.z, d = Math.hypot(dx, dz) || 1, a = Math.atan2(dx, dz), low = f.hp < f.max * .5; let clip = 'Idle';
    /* wait for the real body to arrive before the fight starts */
    if (f.st === 'wait') { f.wait -= dt; f.inv = 1; f.person.g.visible = false; face(g, a, 1); if (!f.person.m && f.wait > 0) return; f.st = 'move'; f.inv = 0; f.person.g.visible = true; burst(g.position.x, 1.1, g.position.z, f.tint, 16); }
    /* what a hit does to them */
    f.calm = (f.calm || 0) - dt; f.poise = Math.max(0, f.poise - dt * .02);
    if (f.hp < f.seen) { f.poise += (f.seen - f.hp) / f.max; f.seen = f.hp;
      if (f.st === 'guard') { f.guard = 0; f.hits = 1; start(f, 'swing', 'thrust'); }                                                        // a blocked hit is answered at once
      else if (f.poise > .3 && f.calm <= 0 && f.st !== 'dodge') { f.poise = 0; f.guard = 0; f.calm = 4; f.next = .3; start(f, 'hurt', 'stagger'); }     // enough pressure opens them up
      else if (f.st === 'move') { f.next = Math.min(f.next, .3); if (f.calm <= 0) { f.calm = 2.4; start(f, 'flinch', 'hit'); } } }
    while (f.on.length && f.hp < f.max * f.on[0][0]) f.on.shift()[1](f);
    if (f.gone) return;
    f.dodge -= dt; f.next -= dt;
    if (f.st === 'move') {
      face(g, a, dt * 8); const want = d > 2.5 ? 1 : d < 1.5 ? -.6 : 0, v = (low ? 4.6 : 3.8) * dt; g.position.x += dx / d * v * want + Math.cos(a) * f.side * v * .45; g.position.z += dz / d * v * want - Math.sin(a) * f.side * v * .45; clip = 'Walk';
      if (P.swing > .12 && d < 3.4 && f.dodge <= 0 && Math.random() < .55) { f.dodge = 2.6; f.side *= -1; f.inv = .32; f.leap = [Math.cos(a) * f.side * 9 - dx / d * 7, -Math.sin(a) * f.side * 9 - dz / d * 7]; start(f, 'dodge', 'dodge'); }
      else if (f.next <= 0) { const r = Math.random(); f.side = Math.random() < .5 ? 1 : -1;
        if (d < 3.2 && r < .62) { f.hits = low ? 3 : 2; start(f, 'swing', 'slash1', .62); }
        else if (d < 3.4 && r < .8) { f.guard = .75; start(f, 'guard', 'guard', 1.1); }
        else if (d < 15 && r < .55) { const len = Math.min(13, d + 2.5); start(f, 'lunge', 'ready', .75); f.ang = a; f.run = len - 1.5; warn({ x: g.position.x, z: g.position.z, len, w: 1.6, ang: a, T: .75, dmg: f.power * 1.1, color: f.tint }); }
        else if (d < 18) { start(f, 'cast', 'cast', 1); for (let i = 0; i < (low ? 3 : 1); i++) warn({ x: h.x + (i ? rnd(-4, 4) : 0), z: h.z + (i ? rnd(-4, 4) : 0), r: 2.3, T: 1, t: -i * .2, dmg: f.power, color: f.tint }); }
        else f.next = .5;
        if (Math.random() < .3) story.shout(f.name, f.lines ? pick(f.lines) : pick(TAUNT)); }
    } else {
      f.k += dt / f.len;
      if (f.st === 'swing') { if (f.k < .4) face(g, a, dt * 6); if (f.k > .32 && f.k < .55 && d > 1.4) { g.position.x += Math.sin(g.rotation.y) * dt * 5; g.position.z += Math.cos(g.rotation.y) * dt * 5; }
        if (!f.did && f.k > .5) { f.did = true; if (audio) audio.sfx('attack'); for (let i = -2; i < 3; i++) burst(g.position.x + Math.sin(g.rotation.y + i * .4) * 1.8, 1.1, g.position.z + Math.cos(g.rotation.y + i * .4) * 1.8, f.tint, 1); if (d < 2.7 && Math.cos(a - g.rotation.y) > .35 && h.y < 1.3) damage(f.power * .8); } }
      if (f.st === 'lunge' && f.k >= 1) { f.leap = [Math.sin(f.ang) * f.run / .2, Math.cos(f.ang) * f.run / .2]; start(f, 'fly', 'thrust', .4); }
      if (f.leap && (f.st === 'dodge' ? f.k < .8 : f.k < .5)) { g.position.x += f.leap[0] * dt; g.position.z += f.leap[1] * dt; }
      if (f.k >= 1) { f.leap = null; f.guard = 0;
        if (f.st === 'swing' && --f.hits > 0) start(f, 'swing', f.hits === 1 ? 'slash3' : 'slash2', f.hits === 1 ? .8 : .55);
        else { const soon = f.st === 'flinch' || f.st === 'hurt' || f.st === 'dodge'; f.st = 'move'; f.move = null; f.next = soon ? .25 : (low ? .6 : 1) + Math.random() * .7; } }
    }
    if (f.inv > 0) f.inv -= dt;
    keepIn(g.position); g.position.y = 0;
    animate(f.person, dt, clip, f.st === 'move' ? 'ready' : f.move, f.st === 'move' ? (performance.now() / 900) % 1 : f.k, f.st === 'move' ? .75 : 1);
  }
  let pen = null;                                    // fights in a hall stay on its floor
  const keepIn = (p) => { if (pen) { const dx = p.x - pen.x, dz = p.z - pen.z, r = Math.hypot(dx, dz); if (r > pen.r) { p.x = pen.x + dx * pen.r / r; p.z = pen.z + dz * pen.r / r; } } for (const s of solids) { const dx = p.x - s.x, dz = p.z - s.z, r = Math.hypot(dx, dz), m = .5 + s.r; if (r < m && r > .001) { p.x = s.x + dx / r * m; p.z = s.z + dz / r * m; } } };

  /* the loser is knocked off their feet, gets back up on one knee, and leaves */
  const fallen = [];
  /* a story person goes back to standing on their own */
  function release(f) { const p = f.person; if (!p || !p.ally) return; p.ally = false; disarm(p); if (p.m && p.m.rig) p.m.rig.restore(); scene.add(p.g); p.g.position.copy(f.g.position); p.g.rotation.y = f.g.rotation.y; }
  function defeat(f) { if (!f.person) return false; quiet(); if (f.leave) { f.leave(f); return true; } const o = { f, t: 2.2, w: 0 }, r = f.person.m && f.person.m.rig; if (r && opts().body) { o.doll = makeRagdoll(r, { solids }); if (o.doll.start(f.g.position.x - hero.position.x, f.g.position.z - hero.position.z, 1.35)) o.t = 4.2; else o.doll = null; } fallen.push(o); return true; }
  function fallTick(o, dt) {
    const p = o.f.person, d = o.doll, g = o.f.g; if (!d) return animate(p, dt, 'Idle', o.t > 1.6 ? 'stagger' : 'kneel', o.t > 1.6 ? (2.2 - o.t) / .6 : 1);
    if (o.t > 2) { animate(p, dt, 'Idle'); d.step(dt); o.w = Math.min(1, o.w + dt / .07); d.pose(o.w); if (p.blade) p.m.rig.hold(p.blade); return; }
    if (!o.up) { o.up = d.lie(); g.position.x = d.middle.x; g.position.z = d.middle.z; g.rotation.y = o.up.yaw; g.updateMatrixWorld(true); } const k = Math.min(1, (2 - o.t) / .8); animate(p, dt, 'Idle', 'kneel', 1); d.pose(1 - k * k * (3 - 2 * k)); if (p.blade) p.m.rig.hold(p.blade);
  }

  /* ---------- friends at Aiko's side ---------- */
  const allies = [];
  function join(id, n, at) {
    if (!n || allies.some((a) => a.n === n)) return; n.ally = true; n.g.visible = true; n.pose = 'idle'; if (at) n.g.position.set(at[0], 0, at[1]); arm(n, id);
    allies.push({ id, n, t: rnd(.2, 1), k: 1, move: null, spot: allies.length, say: rnd(3, 8), heal: 9 });
  }
  function dismiss() { for (const a of allies) { a.n.ally = false; disarm(a.n); if (a.n.m && a.n.m.rig) a.n.m.rig.restore(); if (a.n.home) { a.n.g.position.set(a.n.home[0], 0, a.n.home[1]); a.n.g.rotation.y = a.n.home[2]; } } allies.length = 0; }
  function allyTick(a, dt, still) {
    const g = a.n.g, foesNear = foes.filter((f) => f.hp > 0 && f.g.position.distanceTo(hero.position) < 24).sort((p, q) => p.g.position.distanceTo(g.position) - q.g.position.distanceTo(g.position)), f = !still && foesNear[a.spot % Math.max(1, Math.min(2, foesNear.length))];
    let clip = 'Idle'; a.t -= dt; a.say -= dt; a.heal -= dt;
    const ang = hero.rotation.y + Math.PI + (a.spot % 2 ? .9 : -.9) * (1 + a.spot * .3), goal = f ? f.g.position : { x: hero.position.x + Math.sin(ang) * 2.4, z: hero.position.z + Math.cos(ang) * 2.4 }, reach = f ? f.r + 1.5 : .5, dx = goal.x - g.position.x, dz = goal.z - g.position.z, d = Math.hypot(dx, dz);
    if (!still && d > 30) { g.position.set(goal.x, 0, goal.z); }
    else if (!still && a.k >= 1 && d > reach) { const v = Math.min(d - reach, dt * (f ? 5.2 : Math.min(6, 2 + d))); g.position.x += dx / d * v; g.position.z += dz / d * v; face(g, Math.atan2(dx, dz), dt * 9); clip = 'Walk'; }
    else if (f) face(g, Math.atan2(dx, dz), dt * 9);
    if (f && a.k >= 1 && d < reach + .5 && a.t <= 0) { a.t = 1.1 + Math.random() * .5; a.k = 0; a.did = false; a.move = pick(['slash1', 'slash2', 'slash3', 'thrust']); }
    if (a.k < 1) { a.k += dt / (moveLength(a.move) * 1.15); if (!a.did && a.k > .5) { a.did = true; if (f && foes.includes(f)) hurt(f, P.atk * .5, null, true); if (a.id === 'rin' && a.heal <= 0) { a.heal = 9; P.hp = Math.min(P.max, P.hp + P.max * .12); burst(hero.position.x, 1.4, hero.position.z, '#7dffa8', 10); } } }
    if (f && a.say <= 0) { a.say = rnd(9, 16); story.shout(a.n.name || sheet(a.id).name, pick(CHEERS)); }
    keepIn(g.position); animate(a.n, dt, clip, a.k < 1 ? a.move : f ? 'ready' : null, a.k < 1 ? a.k : (performance.now() / 900 + a.spot * .3) % 1, a.k < 1 ? 1 : .6);
  }

  /* ---------- the bar at the top ---------- */
  const bar = document.createElement('div'), title = document.createElement('b'), rail = document.createElement('div'), fill = document.createElement('i'); bar.className = 'w3-boss'; rail.append(fill); bar.append(title, rail); bar.hidden = true; box.append(bar);
  function show() { const f = foes.filter((f) => f.name && f.g.position.distanceTo(hero.position) < 45).sort((a, b) => b.max - a.max)[0]; bar.hidden = !f; box.classList.toggle('w3-bossing', !!f); if (!f) return; const pct = Math.max(0, f.hp / f.max * 100); if (title.textContent !== f.name) title.textContent = f.name; fill.style.width = pct + '%'; fill.style.background = f.tint || ''; }

  return {
    warn, boss, duelist, defeat, release, join, dismiss, quiet, animate, arm, disarm, body, bar: show, keepIn,
    pen: (p) => { pen = p; }, allies: () => allies.map((a) => a.id), hasAlly: (n) => allies.some((a) => a.n === n),
    /* true when this enemy has already moved itself this frame */
    drive(f, dt, t) { if (f.ai === 'duel') { duelTick(f, dt); return true; } return f.ai === 'boss' ? bossTick(f, dt, t) : false; },
    /* the marks fall, friends act and the beaten kneel; still = a scene is playing */
    tick(dt, still) {
      if (!still) warnings(dt); for (const a of allies) allyTick(a, dt, still);
      if (still) for (const f of foes) if (f.person) animate(f.person, dt, 'Idle', 'ready', .5, .75);
      for (let i = fallen.length - 1; i >= 0; i--) { const o = fallen[i]; o.t -= dt; fallTick(o, dt); if (o.t <= 0) { burst(o.f.g.position.x, 1, o.f.g.position.z, o.f.tint, 14); scene.remove(o.f.g); fallen.splice(i, 1); } }
      show();
    },
    clear() { quiet(); for (const o of fallen) scene.remove(o.f.g); fallen.length = 0; }
  };
}
