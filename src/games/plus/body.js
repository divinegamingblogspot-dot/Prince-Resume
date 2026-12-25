/* Moving where there is no ground: swimming and diving off the beach, and climbing rocks and towers.
   The engine asks step() first in every frame; when it answers true, the ordinary walk is skipped. */
import * as THREE from 'three';
import { MOVES } from '../moves.js';
import { ZONES } from '../realm.js';
import { daylight } from '../life.js';
import { add, bake, glow, clamp, el, box, seeded } from './kit.js';
import { createDeep, bed, SURF, SHORE, EDGE } from './deep.js';

const flip = (p) => { const o = {}; for (const k in p) o[{ ru: 'lu', rl: 'll', lu: 'ru', ll: 'rl', tr: 'tl', cr: 'cl', tl: 'tr', cl: 'cr' }[k] || k] = p[k]; return o; };
const loop = (a, b, len) => [len, [[0, a], [.25, b], [.5, flip(a)], [.75, flip(b)], [1, a]]];
Object.assign(MOVES, {
  swim: loop({ ru: [1, .08, .12], rl: [1, 0, .02], lu: [-1, .14, -.2], ll: [-1, .04, -.08], tr: [-1, .07, -.24], cr: [-1, .04, .12], tl: [-1, .07, .16], cl: [-1, .04, -.16] }, { ru: [.3, .16, -.95], rl: [.1, 0, -1], lu: [-.2, .7, .7], ll: [.35, .3, .1], tr: [-1, .07, .16], cr: [-1, .04, -.16], tl: [-1, .07, -.24], cl: [-1, .04, .12] }, 1.3),
  tread: loop({ ru: [.45, .8, -.3], rl: [.8, .25, .05], lu: [.45, .8, -.3], ll: [.8, .25, .05], tr: [.45, .3, -.85], cr: [-.35, .1, -.95], tl: [-.1, .25, -1], cl: [-.75, .1, -.7] }, { ru: [.35, .9, -.1], rl: [.6, .7, -.15], lu: [.35, .9, -.1], ll: [.6, .7, -.15], tr: [.15, .3, -.95], cr: [-.55, .1, -.85], tl: [.15, .3, -.95], cl: [-.55, .1, -.85] }, 1.6),
  climb: loop({ ru: [.45, .22, .9], rl: [.4, -.1, .92], lu: [.6, .42, .15], ll: [.55, -.1, .8], tr: [.62, .4, -.6], cr: [.08, 0, -1], tl: [.2, .28, -.95], cl: [-.05, 0, -1], head: -.28 }, { ru: [.55, .32, .5], rl: [.45, -.1, .88], lu: [.55, .32, .5], ll: [.45, -.1, .88], tr: [.42, .34, -.8], cr: [.02, 0, -1], tl: [.42, .34, -.8], cl: [.02, 0, -1], head: -.28 }, 1.1)
});

export function createBody(x) {
  const { scene, hero, P, solids, d, say, sfx, cloud, vfx, keep, reward, tally, places, root, story, dome, life } = x, p = hero.position;
  let mode = null, deep = null, zone = 'home', ph = 0, air = 45, stam = 100, vx = 0, vz = 0, vy = 0, wall = null, pull = 0, lean = 0, told = {}, splash = 0; const climbs = [];
  const bar = el('div', 'px-air'), fill = el('i'), name = el('span'); bar.append(name, box('', fill)); bar.hidden = true; root.append(bar);
  const show = (t, k) => { bar.hidden = !t; if (!t) return; if (name.textContent !== t) name.textContent = t; fill.style.width = Math.max(0, k * 100) + '%'; bar.classList.toggle('low', k < .25); };
  const tell = (k, t) => { if (told[k]) return; told[k] = 1; say(t, 5); };
  const r = () => Math.hypot(p.x, p.z), wetZone = () => zone === 'home' && !x.away();
  const peaks = d.peaks || (d.peaks = {});

  /* ---------- rocks to climb: two in every region, with something on top ---------- */
  function spire(id, i) {
    const s = seeded('spire' + id + i), at = places.spot(id, s, id === 'home' ? 26 : 16, id === 'home' ? 58 : 41, 3), h = 9 + i * 4 + s() * 2, g = new THREE.Group(), c = { home: ['#8d8a96', '#5f9a4e'], sand: ['#c98f52', '#e2bc74'], frost: ['#9fb6cc', '#f4faff'], neon: ['#2f3560', '#4ff0ff'], cove: ['#9a8a72', '#6fae54'], ember: ['#4a2a26', '#ff6a2a'], grove: ['#6b5a48', '#4f8a4a'], skyreach: ['#d9d5ea', '#9fb4ff'], moon: ['#7f88c0', '#c9d2ff'], reef: ['#5f7f96', '#ff8fab'] }[id] || ['#8d8a96', '#5f9a4e'], rad = 1.7;
    for (let k = 0; k < h / 1.25; k++) { const w = rad * (1.06 + Math.sin(k * 2.1) * .05); add(g, 'column', c[0], [w * 2, 1.3, w * 2], [Math.sin(k * 1.7) * .08, .62 + k * 1.25, Math.cos(k * 1.7) * .08], [0, k * .9, 0]); if (k % 2) add(g, 'rock', c[0], [.9, .5, .7], [Math.sin(k * 2.4) * rad, .7 + k * 1.25, Math.cos(k * 2.4) * rad], [k, k, 0]); if (k % 3 === 0) add(g, 'ball', c[1], [1.1, .3, .6], [Math.sin(k * 1.9 + 1) * rad * .92, 1.2 + k * 1.25, Math.cos(k * 1.9 + 1) * rad * .92], [0, k * 1.9 + 1, .5]); }
    add(g, 'column', c[1], [rad * 2.16, .24, rad * 2.16], [0, h - .11, 0]); add(g, 'cyl', '#7a5a3a', [.09, 2.4, .09], [-.9, h + 1.2, -.6]); add(g, 'box', '#ff7a9e', [.9, .55, .03], [-.42, h + 2.05, -.6]);
    const chest = new THREE.Group(); add(chest, 'box', '#8a4a9a', [.9, .55, .6], [0, .28, 0]); add(chest, 'box', '#ffd166', [.95, .12, .65], [0, .58, 0]); add(chest, 'oct', glow('#ffd166', 1.6), .24, [0, .45, .32]); chest.position.set(.45, h, .3); chest.visible = !peaks[id + i]; bake(g); g.add(chest); g.position.set(at[0], 0, at[1]); scene.add(g); solids.push({ x: at[0], z: at[1], r: rad, h }); climbs.push({ x: at[0], z: at[1], r: rad, h, zone: id, key: id + i, chest, name: 'Climbing rock' });
  }
  const seen = {}; function arrive(id) { zone = id; leave(); if (!ZONES[id] || ZONES[id].house || seen[id]) return; seen[id] = 1; if (id === 'home') climbs.push({ x: -24, z: -20, r: 2.55, h: 9.5, zone: 'home', key: 'tower', name: 'Old tower' }); spire(id, 0); spire(id, 1); }
  function leave() { mode = null; wall = null; show(''); hero.rotation.x = 0; }

  /* the height Aiko can stand on here */
  function floor() { if (x.away()) return 0; for (const c of climbs) if (c.zone === zone && p.y >= c.h - .4 && Math.hypot(p.x - c.x, p.z - c.z) < c.r + .12) return c.h; if (zone === 'home') { const q = r(); if (q > SHORE) return SURF; if (q > 74) return -.15 * Math.min(1, q - 74); } return 0; }

  function step(dt, i) {
    if (x.away() || zone !== 'home' && mode === 'swim') { if (mode) leave(); return false; }
    if (mode === 'swim') return swim(dt, i); if (mode === 'climb') return climb(dt, i);
    if (stam < 100 && p.y <= floor() + .01) { stam = Math.min(100, stam + dt * 38); show(stam < 100 ? 'Stamina' : '', stam / 100); }
    if (wetZone() && r() > SHORE && p.y <= SURF + .04) { if (x.riding()) x.dismount(); mode = 'swim'; vx = P.vx * 5; vz = P.vz * 5; vy = Math.min(0, (P.vy || 0) * .3); air = 45; P.plunge = false; sfx('drip'); cloud.emit(p.x, -.2, p.z, { n: 34, color: '#e6fbff', speed: 3.4, up: 5, size: .26, life: .8 }); vfx.ring(p.x, -.3, p.z, '#dff6ff', 2.6, .6); tell('swim', 'Swimming. Hold Dodge to dive, hold Jump to come up. Chests and pearls are waiting on the sea bed.'); tally('swims'); return true; }
    if (!i.moving || x.riding() || P.dodge > .3) return false;
    for (const c of climbs) { if (c.zone !== zone || p.y > c.h - .5) continue; const dx = c.x - p.x, dz = c.z - p.z, q = Math.hypot(dx, dz); if (q > c.r + .62 || q < .01 || (dx * i.dir.x + dz * i.dir.z) / q < .72) continue; pull += dt; if (pull < .12) return false; pull = 0; if (stam < 12) return false; wall = c; mode = 'climb'; P.vy = 0; P.plunge = false; sfx('step'); tell('climb', 'Climbing. Push forward to go up, Jump to leap off. Watch your stamina.'); return true; } pull = 0; return false;
  }

  function swim(dt, i) {
    const q = r(), ground = bed(q) + .5, sp = i.fast ? 7 : 4.8, k = 1 - Math.exp(-dt * 3.4), under = p.y < SURF - .5; vx += (i.dir.x * sp - vx) * k; vz += (i.dir.z * sp - vz) * k; p.x += vx * dt; p.z += vz * dt;
    if (air <= 0) i.jump = true; vy += ((i.jump ? 3.6 : i.dive ? -3.8 : under ? .15 : 0) - vy) * (1 - Math.exp(-dt * 4)); p.y += vy * dt; if (p.y > SURF) { p.y = SURF; vy = Math.min(0, vy); } if (p.y < ground) { p.y = Math.min(SURF, ground); vy = Math.max(0, vy); }
    const n = r(); if (n > EDGE) { p.x *= EDGE / n; p.z *= EDGE / n; tell('edge', 'The open sea is too strong here.'); } if (n < SHORE - .15 && !under) { mode = null; p.y = -.15; P.vx = vx / 5.6; P.vz = vz / 5.6; P.vy = 0; hero.rotation.x = 0; show(''); sfx('drip'); cloud.emit(p.x, .6, p.z, { n: 16, color: '#dff6ff', speed: 1.6, up: 2, size: .14, life: .6 }); return true; }
    if (n < SHORE + 1 && under && bed(n) > SURF - .6) p.y = SURF;
    const v = Math.hypot(vx, vz); ph = (ph + dt * (v > .8 ? .55 + v * .09 : .62)) % 1; if (i.moving) P.face = Math.atan2(i.dir.x, i.dir.z); hero.rotation.order = 'YXZ'; hero.rotation.y += Math.atan2(Math.sin(P.face - hero.rotation.y), Math.cos(P.face - hero.rotation.y)) * (1 - Math.exp(-dt * 7)); hero.rotation.z = 0;
    lean += ((v > .8 || under && Math.abs(vy) > .8 ? clamp(1.42 - vy * .16, .8, 2.1) : .12) - lean) * (1 - Math.exp(-dt * 5)); hero.rotation.x = lean;
    if (under) { air = Math.max(0, air - dt); if (deep) for (const o of deep.vents) if (Math.hypot(o.p.x - p.x, o.p.z - p.z) < 1.6 && p.y - o.p.y < 7) air = Math.min(45, air + dt * 26); if (Math.random() < dt * 4) cloud.emit(p.x + Math.sin(P.face) * .8, p.y + .4, p.z + Math.cos(P.face) * .8, { n: 1, color: '#e6fbff', speed: .3, up: 2, grav: -2, size: .13, life: 1.6 }); if (air < 10) tell('air' + Math.floor(Date.now() / 6e4), 'Running out of air. Swim up, or over the bubbles of a vent.'); show('Air', air / 45); } else { air = Math.min(45, air + dt * 30); show(air < 45 ? 'Air' : '', air / 45); splash -= dt; if (v > 1.4 && splash <= 0) { splash = .34; vfx.ring(p.x, -.33, p.z, '#dff6ff', .9, .6); cloud.emit(p.x + Math.sin(P.face) * .7, -.3, p.z + Math.cos(P.face) * .7, { n: 4, color: '#f0fdff', speed: 1.2, up: 1.6, size: .13, life: .4 }); } }
    return true;
  }

  function climb(dt, i) {
    const c = wall, a = Math.atan2(p.x - c.x, p.z - c.z), ox = Math.sin(a), oz = Math.cos(a);
    if (c.up != null) { c.up += dt / .5; const k = Math.min(1, c.up), y0 = c.h - 1.25, q = c.r + .34 - Math.max(0, k - .45) / .55 * .95; p.y = y0 + Math.min(1, k * 1.5) * 1.25; p.x = c.x + ox * q; p.z = c.z + oz * q; if (k >= 1) { c.up = null; p.y = c.h; mode = null; P.vx = P.vz = P.vy = 0; top(c); } return true; }
    const up = -(i.dir.x * ox + i.dir.z * oz), side = i.dir.x * oz - i.dir.z * ox, go = Math.hypot(up, side) > .15; stam -= dt * (go ? 7.5 : 1.6);
    if (i.acts.jump || i.acts.dodge || stam <= 0) { mode = null; if (stam <= 0) say('Out of strength! Rest a moment.', 2); p.x += ox * .5; p.z += oz * .5; P.face = a; P.vx = ox * .9; P.vz = oz * .9; P.vy = i.acts.jump ? 7 : 0; i.acts.jump = i.acts.dodge = false; show('Stamina', stam / 100); return true; }
    if (go) { p.y += up * 2.7 * dt; const b = a + side * 1.7 * dt / c.r; p.x = c.x + Math.sin(b) * (c.r + .34); p.z = c.z + Math.cos(b) * (c.r + .34); const was = ph; ph = (ph + dt * 1.15) % 1; if ((was < .5) !== (ph < .5)) { sfx('tick'); cloud.emit(p.x - ox * .3, p.y + 1.5, p.z - oz * .3, { n: 3, color: '#d9cdb4', speed: .6, up: .6, size: .1, life: .5, bright: .8 }); } } else { p.x = c.x + ox * (c.r + .34); p.z = c.z + oz * (c.r + .34); }
    P.face = hero.rotation.y = a + Math.PI; hero.rotation.x = hero.rotation.z = 0; if (p.y >= c.h - 1.25 && up > 0) { c.up = 0; p.y = c.h - 1.25; } if (p.y <= 0) { p.y = 0; if (up < 0) { mode = null; p.x += ox * .2; p.z += oz * .2; } } show('Stamina', stam / 100); return true;
  }
  function top(c) { sfx('chime'); tally('climbs'); if (c.chest && c.chest.visible) { c.chest.visible = false; peaks[c.key] = 1; cloud.emit(c.x, c.h + .6, c.z, { n: 36, color: '#ffd166', speed: 3, up: 5, size: .24 }); vfx.ring(c.x, c.h + .1, c.z, '#ffd166', 2.4); reward({ dust: 120, books: 5 }, 'Summit reached'); keep(); } else if (!peaks[c.key]) { peaks[c.key] = 1; reward({ dust: 120 }, c.name); keep(); } tell('top', 'What a view. Jump off and hold Jump to glide.'); }

  return {
    step, floor, arrive, limit: (n) => (wetZone() ? EDGE : n), on: () => !!mode, swimming: () => mode === 'swim', climbing: () => mode === 'climb', under: () => mode === 'swim' && p.y < SURF - .5, leave,
    pose(rig) { if (!mode || !rig) return; if (mode === 'climb') { rig.play('climb', ph, 1); return; } const k = clamp((lean - .3) / .7, 0, 1); rig.shift(0, -.95 * k - (1 - k) * .35, 0); rig.model.updateMatrixWorld(true); if (k > .5) rig.play('swim', ph, k); else rig.play('tread', ph, 1 - k); },
    tick(dt, t) { if (!deep && zone === 'home' && r() > 60) deep = createDeep(x); if (deep) { if (zone === 'home') deep.tick(dt, t, mode === 'swim'); else deep.group.visible = false; } for (const c of climbs) if (c.chest && c.chest.visible && c.zone === zone) c.chest.rotation.y = t * .6; },
    pre: (cam) => !!deep && zone === 'home' && !x.away() && deep.pre(cam, dome, daylight(life().hour())), post: () => { if (deep) deep.post(dome); }, fresh: () => deep && deep.fresh(),
    marks: () => climbs.filter((c) => c.zone === zone).map((c) => ({ x: c.x, z: c.z, icon: '🧗', name: c.name })), peaks: () => Object.keys(peaks).length, climbs
  };
}
