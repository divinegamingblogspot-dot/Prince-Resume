/* The people of the village think for themselves. Everybody has a character (from bonds.js), a mood with a reason, a plan for the hour and an eye for
   what goes on around them. They look for shelter in the rain or dance in it, sit on benches, read, doze at night, talk to each other in turns, let
   themselves be interrupted, answer Aiko's emotes, and greet her the way their history with her suggests.
   Nothing here moves the body directly: it only fills person.mind, which romance.js (walking), saga.js (standing) and stride.js (posing) read. */
import * as THREE from 'three';
import { add, el, pick as any, rnd } from './kit.js';
import { AGE } from '../conf.js';
import { tr, hers, WOMEN } from './lang.js';
import { DOWN, BACK, CHIN, MOUTH, UP, L, SEAT, BENCHES } from './emotes.js';
import { TOPICS, COLOUR, CLOSE, GREET, NOTICE, HUM } from './talks.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/* walking speed, how upright, how lively, how readily they talk, how long they hold a look (0 to 1), umbrella */
const CHARACTER = {
  shy: { pace: .84, low: .3, up: 0, tempo: .85, talk: .45, gaze: .4, joy: .05, dry: 1 }, reserved: { pace: .95, low: 0, up: .4, tempo: .8, talk: .4, gaze: .75, joy: .05, dry: 1 },
  warm: { pace: 1, low: 0, up: .15, tempo: 1, talk: 1, gaze: .8, joy: .3, dry: 1 }, playful: { pace: 1.28, low: 0, up: .35, tempo: 1.35, talk: 1, gaze: .6, joy: .4, dry: 0 }, bold: { pace: 1.14, low: 0, up: .65, tempo: 1.05, talk: .75, gaze: 1, joy: .15, dry: 0 }
};
/* never the same line twice within a short while */
const said = []; const pick = (list) => { const left = list.filter((t) => !said.includes(t)), t = any(left.length ? left : list); if (typeof t === 'string') { said.push(t); if (said.length > 34) said.shift(); } return t; };
const ACT = {
  chilly: L([[.42, .2, -.86], [.62, -1, .3]], [[.42, .2, -.86], [.62, -1, .3]], { bend: .07, nod: .12 }), fold: L([[.4, .12, -.9], [.56, -1.05, .14]], [[.42, .08, -.9], [.5, -1, .02]], { side: .02, sway: .04 }), behind: L(BACK, BACK, { lean: -.03 }),
  read: L([[.3, .12, -.92], [.9, -.42, .3]], [[.3, .12, -.92], [.9, -.42, .3]], { nod: .34 }), umbrella: L([[.26, .14, -.94], [.5, -.2, .9]], DOWN, { fist: true, walk: true, tilt: -.03 }), cover: L([[.5, .55, .5], [.05, -.9, .7]], DOWN, { nod: .2, bend: .1, walk: true }),
  splash: { beat: .8, loop: [L([[.15, .95, .1], [.15, .9, .55]], [[.15, .95, .1], [.15, .9, .55]], { nod: -.4, sway: .09, side: .04 }), L([[.15, .95, .25], [.1, .8, .75]], [[.15, .95, -.05], [.2, .95, .35]], { nod: -.36, sway: -.09, side: -.04, tilt: .1 })] },
  sky: L(BACK, BACK, { nod: -.4, neck: -.1 }), stretch: L(UP, UP, { nod: -.2, back: .03 }), yawn: L(MOUTH, DOWN, { nod: -.16, tilt: .05 }), doze: { beat: 2.6, loop: [L([[.42, .14, -.88], [.6, -1, .1]], [[.42, .12, -.88], [.55, -1, .02]], { nod: .4, bend: .04 }), L([[.42, .14, -.88], [.6, -1, .1]], [[.42, .12, -.88], [.55, -1, .02]], { nod: .52, bend: .07, tilt: .08 })] },
  think: L(CHIN, [[.4, .1, -.9], [.55, -.95, .1]], { tilt: .1, nod: .04 }), sip: { beat: 2.4, loop: [L([[.3, .16, -.92], [.8, -.4, .3]], DOWN, {}), L([[.45, .2, -.78], [.4, -.55, .95]], DOWN, { nod: -.05 })] },
  guard: L([[.5, .3, -.78], [.6, -.5, .5]], [[.5, .3, -.78], [.6, -.5, .5]], { bend: .12, lean: .04, r: [-.12, .13, 0], l: [.14, .13, 0] }), scared: L([[.5, .25, -.75], [.35, -.55, .95]], [[.5, .25, -.75], [.35, -.55, .95]], { lean: -.07, nod: .06 }),
  cheer: { beat: .34, loop: [L(UP, UP, { nod: -.15 }), L([[.25, .5, .7], [.2, .2, 1]], [[.25, .5, .7], [.2, .2, 1]], { drop: .05 })] }, wave: { beat: .3, loop: [L([[.2, .85, .34], [.12, .5, .95]], DOWN, { tilt: .08 }), L([[.2, .85, .34], [.12, -.35, .95]], DOWN, { tilt: .04 })] }, small: { beat: .34, loop: [L([[.3, .3, -.8], [.35, .1, .95]], DOWN, { nod: .08 }), L([[.3, .3, -.8], [.35, -.2, .95]], DOWN, { nod: .02 })] },
  open: L([[.35, .75, -.35], [.6, .55, .2]], [[.35, .75, -.35], [.6, .55, .2]], { lean: .05, openR: 1, openL: 1 }), bow: L([[.3, .2, -.9], [.5, -1, -.1]], BACK, { bend: .38, nod: .2 }), clap: { beat: .2, loop: [L([[.5, .3, -.7], [.7, -.55, .4]], [[.5, .3, -.7], [.7, -.55, .4]]), L([[.5, .3, -.7], [.7, -.15, .4]], [[.5, .3, -.7], [.7, -.15, .4]])] },
  groove: { beat: .42, loop: [L([[.4, .4, -.7], [.7, -.5, .5]], [[.4, .4, -.7], [.7, .1, .5]], { sway: .13, side: .05, drop: .03 }), L([[.4, .4, -.7], [.7, .1, .5]], [[.4, .4, -.7], [.7, -.5, .5]], { sway: -.13, side: -.05 })] }, turnaway: L([[.4, .12, -.9], [.56, -1.05, .14]], [[.42, .08, -.9], [.5, -1, .02]], { yaw: .6, turn: .15 })
};
/* under these roofs and trees the rain does not reach: [x, z, how many fit] */
const ROOFS = [[23.1, 11.2, 3], [22.9, 15.2, 3], [22.1, -6.2, 2]];
const GOOD_ACTS = { shy: ['read', 'behind', 'sky'], reserved: ['behind', 'read', 'fold', 'sky'], warm: ['sip', 'think', 'sky'], playful: ['groove', 'stretch', 'sip'], bold: ['fold', 'stretch', 'think'] };

export function createMinds(x) {
  const { scene, hero, P, cam, box, life, story, audio, foes } = x, V = () => new THREE.Vector3(), all = new Map(), talks = []; let seen = '', zone = 'home', clock = 0, nextTalk = 6, turn = 0, joyNews = 0, hadFoe = 0, danced = 0;

  /* ---------- what they hold ---------- */
  const PROP = {
    umbrella: (g, i) => { const c = ['#c0392b', '#2f6f9f', '#e0a030', '#3f8f6a', '#7a4fa8'][i % 5]; add(g, 'cyl', '#5a3d28', [.026, .82, .026], [0, .28, 0]); add(g, new THREE.ConeGeometry(.62, .3, 10, 1, true), new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, flatShading: true }), 1, [0, .72, 0]); add(g, 'ball', '#5a3d28', .05, [0, .89, 0]); add(g, 'tor', '#5a3d28', [.05, .05, .05], [0, -.12, .02]); },
    read: (g, i) => { const c = ['#8c2f45', '#2c5a6b', '#6a5a2c'][i % 3]; for (const s of [-1, 1]) { add(g, 'box', c, [.15, .012, .21], [s * .072, 0, 0], [0, 0, s * -.24]); add(g, 'box', '#f6efdf', [.135, .016, .195], [s * .07, .012, 0], [0, 0, s * -.24]); } },
    sip: (g) => { add(g, 'cyl', '#f6efe6', [.075, .085, .075], [0, 0, 0]); add(g, 'cyl', '#8a4a22', [.066, .004, .066], [0, .042, 0]); }
  };
  function hold(m, kind) {
    if (m.held === kind) return; if (m.prop) m.prop.visible = false; m.held = kind; m.prop = null; if (!kind) return; const store = m.props || (m.props = {}); if (!store[kind]) { store[kind] = new THREE.Group(); PROP[kind](store[kind], m.seed); store[kind].traverse((o) => { if (o.isMesh && kind !== 'umbrella') o.castShadow = false; }); scene.add(store[kind]); } m.prop = store[kind];
  }
  const h1 = V(), h2 = V();
  function carry(m) {
    if (!m.prop) return; const r = m.n.m && m.n.m.rig, a = r && r.bone && r.bone.hand_r; m.prop.visible = !!a && m.n.g.visible && m.posed > .6; if (!m.prop.visible) return; a.getWorldPosition(h1); m.prop.rotation.set(0, m.n.g.rotation.y, 0); const f = m.n.g.rotation.y;
    if (m.held === 'read') { const b = r.bone.hand_l; if (b) { b.getWorldPosition(h2); h1.lerp(h2, .5); } h1.y += .045; h1.x += Math.sin(f) * .05; h1.z += Math.cos(f) * .05; m.prop.rotation.x = -.62; } else if (m.held === 'sip') { h1.y += .05; h1.x += Math.sin(f) * .05; h1.z += Math.cos(f) * .05; } else { m.prop.rotation.x = -.12; m.prop.rotation.z = Math.sin(clock * .9 + m.seed) * .03; }
    m.prop.position.copy(h1);
  }

  /* ---------- words above their heads ---------- */
  const pool = Array.from({ length: 4 }, () => { const e = el('div', 'px-bubble'); e.hidden = true; box.append(e); return { e, m: null, t: 0 }; }), at = V();
  function say(m, text, feel = 'smile', secs, cut) {
    if (!text) return 0; const body = m.n.m && m.n.m.model, whole = body && !body.userData.male ? hers(tr(text)) : tr(text), /* somebody else breaks in */ line = cut ? whole.replace(/[.!?।]$/, '').split(' ').slice(0, -1).join(' ') + '—' : whole; let b = pool.find((q) => q.m === m) || pool.find((q) => !q.m) || pool.reduce((a, q) => (q.t < a.t ? q : a)); b.m = m; b.t = secs || 1.1 + line.length / 15; b.e.textContent = line; b.e.dataset.feel = feel; b.e.hidden = false; b.e.classList.remove('on'); void b.e.offsetWidth; b.e.classList.add('on');
    if (m.n.m && m.n.m.life) { m.n.m.life.speak(text); m.n.m.life.mood(feel, b.t + .6); } m.says = b.t; if (audio.babble) audio.babble(x.nameOf(m.id), line, m.n.g.position, feel); return b.t;
  }
  function bubbles(dt, quiet) {
    const w = box.clientWidth, h = box.clientHeight;
    for (const b of pool) { if (!b.m) continue; b.t -= dt; const g = b.m.n.g, far = g.position.distanceTo(hero.position); if (b.t <= 0 || !g.visible || quiet) { b.m = null; b.e.hidden = true; continue; } at.set(g.position.x, g.position.y + (b.m.seated ? 1.62 : 2.05), g.position.z).project(cam); const on = at.z < 1 && far < 17; b.e.style.opacity = on ? String(clamp(Math.min(b.t * 4, (17 - far) / 5), 0, 1)) : '0'; if (on) b.e.style.transform = 'translate(-50%,-100%) translate(' + Math.round(clamp((at.x * .5 + .5) * w, 70, w - 70)) + 'px,' + Math.round(clamp((-at.y * .5 + .5) * h, 60, h - 40)) + 'px)'; }
  }

  /* ---------- who is there ---------- */
  const headOf = (m) => { const o = m.n.g.position; m.head.set(o.x, o.y + (m.seated ? 1.1 : 1.5), o.z); return m.head; }, dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), toward = (m, p) => Math.atan2(p.x - m.n.g.position.x, p.z - m.n.g.position.z);
  function meet() {
    const now = x.people(); for (const m of all.values()) m.here = false;
    for (const { id, n, walks } of now) { let m = all.get(id); if (!m || m.n !== n) { const T = CHARACTER[x.temper(id)] || CHARACTER.warm; m = { id, n, T, seed: [...id].reduce((a, c) => a + c.charCodeAt(0), 0), joy: T.joy, why: '', act: '', until: 0, head: V(), greeted: -99, met: 0, posed: 0, away: 0, says: 0, body: { eye: null, stance: null, tempo: T.tempo, low: T.low, up: T.up, exert: 0 }, spot: null, exact: 0, stay: false, face: null, look: null, pace: T.pace }; all.set(id, m); n.mind = m; } m.here = n.g.visible; m.walks = walks; if (!m.known && n.m) { m.known = true; if (!n.m.model.userData.male) WOMEN.add(x.nameOf(id)); } }
    for (const m of all.values()) if (!m.here) let_go(m);
  }
  const let_go = (m) => { leave(m); hold(m, null); m.body.stance = null; m.body.eye = null; m.spot = null; m.stay = false; m.face = null; m.look = null; m.act = ''; if (m.talk) end(m.talk, true); };
  /* the bench they sat on is free again */
  function leave(m) { if (m.bench) { m.bench.who = null; m.bench = null; } if (m.seated) { const g = m.n.g; g.position.x += Math.sin(g.rotation.y) * .5; g.position.z += Math.cos(g.rotation.y) * .5; } m.seated = 0; }
  function act(m, name, secs) { if (m.act !== name) { m.act = name; if (name !== 'sit') leave(m); hold(m, PROP[name] ? name : null); } m.until = clock + secs; }

  /* ---------- a plan for the next while ---------- */
  function plan(m) {
    const w = x.weather(), h = life.hour(), T = m.T, temper = x.temper(m.id), d = dist(m.n.g.position, hero.position), night = h >= 22.6 || h < 5;
    m.spot = null; m.stay = false; m.exact = 0;
    if (w === 'rain') {
      if (T.dry) return act(m, 'umbrella', rnd(10, 18)); if (temper === 'playful' && Math.random() < .6) { m.why = 'rain'; return act(m, 'splash', rnd(7, 12)); }
      const roof = m.walks && ROOFS.map((r, i) => [dist({ x: r[0], z: r[1] }, m.n.g.position), r, i]).filter(([, r, i]) => [...all.values()].filter((o) => o !== m && o.roof === i).length < r[2]).sort((a, b) => a[0] - b[0])[0]; if (roof) { m.roof = roof[2]; m.spot = [roof[1][0] - ((m.seed % 3) - 1) * .9, roof[1][1] + ((m.seed % 2) - .5) * .5]; m.exact = .3; return act(m, roof[0] > 2 ? 'cover' : 'fold', roof[0] > 2 ? 4 : rnd(8, 14)); } return act(m, 'cover', rnd(6, 10));
    } m.roof = null;
    if (w === 'snow' && Math.random() < (temper === 'playful' ? .2 : .55)) return act(m, 'chilly', rnd(7, 14));
    if (night) { if (d < 4.2) return act(m, '', 5); return act(m, 'doze', rnd(14, 26)); }
    if (h < 7.6 && Math.random() < .5) return act(m, Math.random() < .5 ? 'stretch' : 'yawn', 3.4);
    /* a free bench nearby */
    if (m.walks && Math.random() < .5) { const q = BENCHES.map((b) => [dist(b, m.n.g.position), b]).filter(([r, b]) => r < 14 && !b.who && !(x.seat() && dist(b, hero.position) < .8)).sort((a, b) => a[0] - b[0])[0]; if (q) { act(m, 'sit', rnd(24, 45)); m.bench = q[1]; q[1].who = m.id; return; } }
    act(m, Math.random() < .55 ? pick(GOOD_ACTS[temper] || GOOD_ACTS.warm) : '', rnd(8, 18));
  }
  /* the way to the bench, sitting down, and sitting */
  function sitting(m, dt) {
    const b = m.bench, side = .46, sx = b.x + Math.cos(b.ry) * side, sz = b.z - Math.sin(b.ry) * side, s = Math.sin(b.ry), c = Math.cos(b.ry), g = m.n.g, fx = sx + s * .62, fz = sz + c * .62;
    if (!m.seated) { m.spot = [fx, fz]; m.exact = .12; m.body.stance = null; if (dist(g.position, { x: fx, z: fz }) < .3) { m.seated = .001; m.stay = true; m.face = b.ry; } return; }
    m.seated += dt; m.stay = true; m.face = b.ry; m.spot = [g.position.x, g.position.z]; const k = clamp((m.seated - .35) / .8, 0, 1), e = k * k * (3 - 2 * k), G = m.n.m && m.n.m.gait; g.position.x = fx + (sx + s * .16 - fx) * e; g.position.z = fz + (sz + c * .16 - fz) * e; g.rotation.y += Math.atan2(Math.sin(b.ry - g.rotation.y), Math.cos(b.ry - g.rotation.y)) * Math.min(1, dt * 6);
    if (G) { const pose = SEAT[Math.floor(m.seated / 9 + m.seed) % SEAT.length]; m.body.stance = { ...G.mix(pose, pose, 1), drop: Math.max(0, G.hip - (b.h + .1) * (G.big || 1)) * e, fast: 9 }; if (m.body.eye) m.body.stance.yaw = clamp(turnTo(m, m.body.eye), -.9, .9); }
  }
  const turnTo = (m, p) => { const a = toward(m, p) - m.n.g.rotation.y; return Math.atan2(Math.sin(a), Math.cos(a)); };

  /* ---------- moods ---------- */
  function feel(m) {
    const w = x.weather(), h = life.hour(), near = life.closeness(m.id), temper = x.temper(m.id); let j = m.T.joy, why = '';
    const by = (n, r) => { j += n; if (Math.abs(n) > .12) why = r; }; if (w === 'rain') by(temper === 'playful' ? .2 : -.25, 'rain'); if (w === 'snow') by(.1, 'snow'); if (w === 'petals') by(.12, 'petals'); if (near.cold) by(-.55, 'aiko'); else if (near.last === life.state.day) by(.22, 'aiko'); if (m.tiff) by(-.45, 'tiff'); if (x.feast()) by(.3, 'feast'); if (joyNews > 0) by(.25, 'won');
    m.goal = clamp(j, -1, 1); m.why = why; m.tired = h > 21 ? (h - 21) / 3 : h < 6 ? .8 : 0;
  }
  function wear(m, dt) {
    m.joy += ((m.goal || 0) - m.joy) * (1 - Math.exp(-dt * .5)); const b = m.body; b.low = clamp(m.T.low + Math.max(0, -m.joy) * .7 + (m.tired || 0) * .4); b.up = clamp(m.T.up + Math.max(0, m.joy) * .5 - (m.tired || 0) * .3); b.tempo = m.T.tempo * (1 + m.joy * .2 - (m.tired || 0) * .25); m.pace = m.T.pace * (1 + m.joy * .12 - (m.tired || 0) * .2) * (m.act === 'cover' ? 1.7 : 1);
    const f = m.act === 'doze' ? 'calm' : m.joy > .5 ? 'happy' : m.joy > .12 ? 'smile' : m.joy < -.3 ? (m.T.up > .5 ? 'focus' : 'sad') : 'calm'; if (f !== m.base && m.n.m && m.n.m.life) { m.base = f; m.n.m.life.mood(f); }
  }

  /* ---------- talking to each other ---------- */
  function topic(a, b, key) {
    const w = x.weather(), h = life.hour(), list = []; if (life.state.tiff && life.state.tiff[key]) return life.state.tiff[key] < life.state.day ? 'mend' : 'tiff';
    if (w === 'rain' || w === 'snow') list.push(w, w); if (w === 'petals') list.push('petals'); if (joyNews > 0) list.push('won', 'won', 'won'); if (danced > 0) list.push('dance', 'dance', 'dance'); if (P.hp < P.max * .4) list.push('tired', 'tired'); if (x.feast()) list.push('feast', 'feast'); if (x.lastBuilt() && Math.random() < .4) list.push('built');
    if (!AGE.minor && [a, b].some((m) => (life.state.mem[m.id] || []).some((e) => e.kind === 'saw' && life.state.day - e.day < 3))) list.push('saw'); list.push(h < 9 ? 'morning' : h >= 21 || h < 5 ? 'night' : h >= 17 ? 'evening' : 'day'); return pick(list);
  }
  function begin(a, b) {
    const key = [a.id, b.id].sort().join('|'), bond = life.bond(a.id, b.id), t = topic(a, b, key), [ask, answer, f] = TOPICS[t], cut = Math.random() < .16; const thing = t === 'built' ? x.lastBuilt().replace(/^an? /, '') : '', L1 = (m, s, fl, o) => ({ m, s: s.replace('{}', thing ? tr(thing) : ''), f: fl, ...o });
    if (a.T.talk < b.T.talk && Math.random() < .4) [a, b] = [b, a]; const list = [L1(a, pick(ask), f, { cut }), L1(b, pick(answer), t === 'tiff' ? 'sad' : t === 'mend' ? 'tender' : 'smile')]; if (t === 'tiff') { life.befriend(a.id, b.id, -3); a.tiff = b.tiff = true; } else { list.push(L1(a, pick(COLOUR[x.temper(a.id)] || COLOUR.warm), 'smile'), L1(b, pick(CLOSE[bond < 25 ? 0 : bond < 60 ? 1 : 2]), bond < 25 ? 'calm' : bond < 60 ? 'happy' : 'tender')); if (t === 'mend') { delete life.state.tiff[key]; a.tiff = b.tiff = false; life.befriend(a.id, b.id, 9); x.news('mend', a.id, b.id); } else life.befriend(a.id, b.id, 2); }
    const T = { a, b, key, t, list, i: -1, wait: .5, near: false, held: 0 }; a.talk = b.talk = T; talks.push(T); life.note('chat', a.id, b.id); return T;
  }
  function end(T, cut) { const i = talks.indexOf(T); if (i >= 0) talks.splice(i, 1); for (const m of [T.a, T.b]) { m.talk = null; m.says = 0; m.look = null; m.body.eye = null; if (!m.bench) { m.face = null; m.stay = false; m.spot = null; } m.until = clock + (cut ? 1 : rnd(1, 4)); } }
  function converse(T, dt) {
    const { a, b } = T, pa = a.n.g.position, pb = b.n.g.position, d = dist(pa, pb); if (!a.here || !b.here || d > 9) return end(T, true); T.age = (T.age || 0) + dt; if (T.age > 60) return end(T, true);
    /* walk up to each other first */
    if (!T.near) { if (d > 1.75) { const [w, s] = a.walks && !a.seated ? [a, b] : b.walks && !b.seated ? [b, a] : [null, null]; if (!w) { T.near = d < 3.2; if (!T.near) return end(T, true); } else { const p = s.n.g.position, q = w.n.g.position, k = 1.35 / (d || 1); w.stay = false; w.spot = [p.x + (q.x - p.x) * k, p.z + (q.z - p.z) * k]; w.exact = .15; w.face = null; s.look = headOf(w); if (T.age > 14) end(T, true); return; } } T.near = true; }
    for (const [m, o] of [[a, b], [b, a]]) { m.stay = true; if (!m.seated) m.face = toward(m, o.n.g.position); headOf(o); /* a look is held for a while and then let go: how long is a matter of character */ m.gazeT = (m.gazeT || 0) - dt; if (m.gazeT <= 0) { m.off = !m.off && Math.random() > m.T.gaze * (m.says > 0 ? .75 : 1); m.gazeT = m.off ? rnd(.5, 1.3) : rnd(1.6, 4); } m.look = m.off ? null : o.head; m.body.eye = m.off ? null : o.n.g.position; }
    const hd = Math.min(dist(pa, hero.position), dist(pb, hero.position));
    if (story.busy()) { if (hd < 4.5) T.held = 1; return; }
    if (T.held === 1) { T.held = 2; T.wait = 1.1 + say(a, pick(NOTICE.resume), 'smile'); return; }
    /* Aiko walks up in the middle of it: they break off, greet her, and go on */
    if (hd < 2.7 && !T.broke && T.i >= 0 && T.i < T.list.length - 1) { T.broke = 1; for (const q of pool) if (q.m === a || q.m === b) q.t = Math.min(q.t, .12); const g = dist(pa, hero.position) < dist(pb, hero.position) ? a : b; g.gazeT = b.gazeT = 2.4; g.face = g.seated ? g.face : toward(g, hero.position); g.look = x.head; g.greeted = clock; T.wait = 1 + say(g, pick(NOTICE.broke), 'smile'); T.after = 1; return; }
    T.wait -= dt; if (T.wait > 0) { const cur = T.list[T.i]; /* the listener nods along */ if (cur && !cur.hum && cur.s.length > 34 && T.wait < 1.4 && Math.random() < dt * .5) { cur.hum = 1; const o = cur.m === a ? b : a; if (o.T.talk > .6) say(o, pick(HUM), 'smile', .9); } return; }
    if (T.after) { T.after = 0; T.wait = .8 + say(a, pick(NOTICE.resume), 'smile'); return; }
    T.i++; if (T.i >= T.list.length) return end(T); const q = T.list[T.i]; const t = say(q.m, q.s, q.f, 0, q.cut); T.wait = q.cut ? t * .55 : t * .92 + rnd(.15, .6);
  }
  /* who could talk now: close to each other, awake, not too shy today */
  function match() {
    const free = [...all.values()].filter((m) => m.here && !m.talk && m.act !== 'doze' && m.act !== 'splash' && !m.n.move && !m.n.ally && m.n.pose === 'idle' && dist(m.n.g.position, hero.position) < 26 && !(story.busy() && dist(m.n.g.position, hero.position) < 5)); let best = null, bs = 0;
    for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) { const a = free[i], b = free[j], d = dist(a.n.g.position, b.n.g.position); if (d > 8 || !(a.walks || b.walks) && d > 3.2) continue; const s = (a.T.talk + b.T.talk) * (.5 + life.bond(a.id, b.id) / 100) * (1 - d / 12) * (life.state.last === [a.id, b.id].sort().join('|') ? .2 : 1) * rnd(.6, 1.3); if (s > bs) { bs = s; best = [a, b]; } }
    if (best) { life.state.last = [best[0].id, best[1].id].sort().join('|'); return begin(...best); } return null;
  }

  /* ---------- meeting Aiko ---------- */
  function greet(m) {
    const near = life.closeness(m.id), s = near.stage, day = life.state.day, since = day - near.first; m.greeted = clock; m.met = day;
    const line = near.cold ? pick(NOTICE.cold) : P.hp < P.max * .35 ? pick(NOTICE.hurt) : x.weather() === 'rain' && m.T.dry && s > 0 ? pick(NOTICE.soaked) : s > 1 && day - near.last > 4 ? NOTICE.long[0].replace('#', day - near.last) : (() => { const old = s > 1 && Math.random() < .4 && ['gift', 'helped'].map((k) => life.past(m.id, k)[0]).find((e) => e && day - e[0] > 2); return old ? pick(NOTICE[old[2]]).replace('#', day - old[0]) : s > 0 && since > 2 && Math.random() < .12 ? NOTICE.met[0].replace('#', since) : pick(GREET[s]); })();
    say(m, line, near.cold ? 'sad' : s > 2 ? (AGE.minor ? 'happy' : 'tender') : s > 0 ? 'happy' : 'smile'); if (!m.seated && m.act !== 'umbrella') { const t = x.temper(m.id); m.now = near.cold ? 'turnaway' : s === 0 ? (t === 'reserved' ? 'bow' : 'small') : s < 3 ? (t === 'shy' ? 'small' : 'wave') : t === 'shy' || t === 'reserved' ? 'wave' : 'open'; m.nowT = 2.2; }
  }
  /* she waves, dances or claps: those who see it answer in their own way */
  function emoted(id, page) {
    if (page === 'dance') danced = 60; for (const m of all.values()) { if (!m.here || m.talk && m.says > 0 || m.seated) continue; const d = dist(m.n.g.position, hero.position); if (d > 9 || Math.abs(turnTo(m, hero.position)) > 2.2) continue; const t = x.temper(m.id), cold = life.closeness(m.id).cold; setTimeout(() => { if (!m.here) return; m.now = cold ? 'turnaway' : page === 'dance' ? (t === 'playful' || t === 'warm' ? 'groove' : t === 'shy' ? 'small' : 'clap') : page === 'flirt' ? (t === 'shy' ? 'scared' : 'small') : id === 'cheer' || id === 'clap' ? 'clap' : t === 'reserved' ? 'bow' : 'wave'; m.nowT = page === 'dance' ? 5 : 2; if (m.n.m) m.n.m.life.mood(cold ? 'focus' : page === 'flirt' ? 'shy' : 'happy', m.nowT + 1); }, 250 + Math.random() * 700); }
  }
  const danger = (m) => { let best = null, bd = 12; for (const f of foes) { if (f.person && f.kind !== 'rival') continue; const d = dist(f.g.position, m.n.g.position); if (d < bd) { bd = d; best = f; } } return best; };

  return {
    emoted, all, say: (id, text, f) => all.has(id) && say(all.get(id), text, f), talks, begin: (a, b) => all.get(a) && all.get(b) && begin(all.get(a), all.get(b)), plan: (id, what, secs = 20) => { const m = all.get(id); if (m) { if (what === 'sit') { act(m, 'sit', secs); m.bench = BENCHES[1]; BENCHES[1].who = id; } else act(m, what, secs); } },
    /* somebody won a fight nearby */
    won(big) { joyNews = big ? 180 : Math.max(joyNews, 40); for (const m of all.values()) if (m.here && dist(m.n.g.position, hero.position) < 16 && !m.talk) { m.now = m.T.up > .3 || m.T.joy > .2 ? 'cheer' : 'clap'; m.nowT = 2.4; if (big && Math.random() < .5) say(m, pick(NOTICE.cheer), 'happy'); } },
    tick(dt, t, on) {
      clock += dt; joyNews = Math.max(0, joyNews - dt); danced = Math.max(0, danced - dt); if (!on) { if (zone) { zone = ''; for (const m of all.values()) let_go(m); bubbles(9, true); } return; } zone = 'home';
      if ((turn -= dt) <= 0) { turn = .4; meet(); const now = x.weather() + (life.hour() >= 22.6 || life.hour() < 5) + life.period(); if (now !== seen) { seen = now; for (const m of all.values()) if (!m.talk) m.until = Math.min(m.until, clock + rnd(.2, 2.5)); } for (const m of all.values()) if (m.here) feel(m); }
      const quiet = story.cine(), busy = story.busy(), list = [...all.values()]; let talkTo = null; if (busy) { let bd = 4; for (const m of list) if (m.here) { const d = dist(m.n.g.position, hero.position); if (d < bd) { bd = d; talkTo = m; } } }
      for (const m of list) {
        if (!m.here) continue; const n = m.n, p = n.g.position, d = dist(p, hero.position), b = m.body; m.says = Math.max(0, m.says - dt); wear(m, dt); if (n.ally || n.pose !== 'idle' || n.move) { if (m.act || m.talk) let_go(m); b.stance = null; b.eye = null; m.face = null; continue; }
        const foe = danger(m); if (foe) { if (m.talk) end(m.talk, true); if (m.bench) act(m, '', 1); hold(m, null); m.stay = true; m.face = toward(m, foe.g.position); b.eye = foe.g.position; b.stance = ACT[m.T.up > .3 ? 'guard' : 'scared']; m.fled = 1; if (d < 12 && clock - (m.warned || -99) > 25 && Math.random() < dt * .3) { m.warned = clock; say(m, pick(NOTICE.danger), 'wow'); } continue; } if (m.fled) { m.fled = 0; m.stay = false; m.until = 0; }
        if (m.talk) { if (!m.seated && !m.held) b.stance = null; else if (m.held === 'umbrella') b.stance = ACT.umbrella; if (m.bench) sitting(m, dt); } else if (m === talkTo) { m.look = null; b.eye = null; if (!m.bench) { m.face = null; b.stance = m.held === 'umbrella' ? ACT.umbrella : null; } else sitting(m, dt); }
        else {
          if (clock > m.until) plan(m); if (m.act === 'doze' && d < 3.6) { act(m, 'yawn', 2.6); say(m, pick(NOTICE.woke), 'think'); m.greeted = clock; }
          if (m.bench) sitting(m, dt); else b.stance = m.nowT > 0 && ACT[m.now] || ACT[m.act] || null; if (m.nowT > 0) m.nowT -= dt;
          /* eyes: on Aiko when she is close, on whoever is talking nearby, otherwise anywhere */
          const other = !m.off2 && list.find((o) => o !== m && o.here && o.says > 0 && dist(o.n.g.position, p) < 6.5); m.off2T = (m.off2T || 0) - dt; if (m.off2T <= 0) { m.off2 = Math.random() < .55; m.off2T = rnd(1.2, 3.5); }
          const watch = talkTo && dist(talkTo.n.g.position, p) < 8 && !m.off2; if (m.act === 'read' || m.act === 'doze' || m.act === 'sky') { b.eye = null; m.look = null; if (!m.bench) m.face = m.face == null ? n.g.rotation.y : m.face; } else if (d < 5.5 * (.6 + m.T.gaze * .5)) { b.eye = m.off2 && Math.random() > .02 ? b.eye : hero.position; m.look = null; if (!m.bench) m.face = null; } else if (watch) { b.eye = talkTo.n.g.position; m.look = headOf(talkTo); if (!m.bench) m.face = n.g.rotation.y; } else if (other) { b.eye = other.n.g.position; m.look = headOf(other); if (!m.bench) m.face = n.g.rotation.y; } else { b.eye = null; m.look = null; if (!m.bench) m.face = d < 7 ? n.g.rotation.y : null; }
          if (!busy && d < (life.closeness(m.id).stage > 1 ? 7.5 : 4.5) && clock - m.greeted > 100 && clock > 4 && m.act !== 'doze' && !talks.some((q) => q.broke === 1 && q.age < 2) && !pool.some((q) => q.m) && Math.abs(turnTo(m, hero.position)) < 2) greet(m);
          /* nobody stands inside somebody else */
          if (!m.seated && d < .62 && !busy && !x.seat()) { const k = (.62 - d) * Math.min(1, dt * 7) / (d || 1); p.x -= (hero.position.x - p.x) * k; p.z -= (hero.position.z - p.z) * k; if (clock - (m.bumped || -99) > 30) { m.bumped = clock; say(m, pick(NOTICE.bump), 'shy'); } }
        }
        m.posed += ((b.stance ? 1 : 0) - m.posed) * (1 - Math.exp(-dt * 6)); carry(m);
      }
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const a = list[i], b = list[j]; if (!a.here || !b.here || a.seated || b.seated) continue; const p = a.n.g.position, q = b.n.g.position, d = dist(p, q); if (d < .75 && d > .001) { const k = (.75 - d) * Math.min(1, dt * 3) / d / 2; if (a.walks) { p.x -= (q.x - p.x) * k; p.z -= (q.z - p.z) * k; } if (b.walks) { q.x += (q.x - p.x) * k; q.z += (q.z - p.z) * k; } } }
      for (const T of talks.slice()) converse(T, dt); nextTalk -= dt; if (nextTalk <= 0 && !quiet) { nextTalk = talks.length < 2 && match() ? rnd(9, 20) : rnd(3, 7); }
      bubbles(dt, quiet);
    },
    dispose() { for (const m of all.values()) { hold(m, null); for (const k in m.props || {}) scene.remove(m.props[k]); m.n.mind = null; } for (const b of pool) b.e.remove(); }
  };
}
