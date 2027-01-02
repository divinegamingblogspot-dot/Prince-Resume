// Shared stage: game state handle, clock, camera shots, conversation, choice lists, the matka timing ring.
import * as THREE from 'three';
import { rayBlock } from './world.js';
import { Sound } from './audio.js';
import { CAST } from './bodies.js';
import { DEX } from './dex.js';

export const $ = (s) => document.querySelector(s), v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt)), show = (e, v) => (typeof e === 'string' ? $(e) : e).classList.toggle('hide', !v), esc = (s) => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), pickOf = (a) => a[Math.random() * a.length | 0];
export const angD = (a, b) => { let d = (b - a) % 6.28318; if (d > 3.14159) d -= 6.28318; if (d < -3.14159) d += 6.28318; return d; };
export const testing = location.hash === '#test', touch = () => document.body.classList.contains('touch') || matchMedia('(pointer:coarse)').matches;
/** everything live: S save, W world, P pipeline, hero, people, fx, mode … filled in by main.js */
export const G = { mode: 'boot', people: {}, B: null, T: 0 };
/** other modules add themselves here: every frame, things to do nearby, on arriving, on leaving, when something happens */
export const H = { tick: [], acts: [], enter: [], leave: [], did: [] }; G.did = (k, x) => H.did.forEach(f => f(k, x));

// ---------- clock: every wait runs on game time, so pausing the game pauses the story
let timers = []; export const wait = (s) => new Promise(r => timers.push({ t: s, r })), over = (s, f) => new Promise(r => timers.push({ t: s, L: s, f, r })), hurry = () => timers.forEach(t => t.t = 0);
export function tickTimers(dt) { for (const t of timers.slice()) { t.t -= dt; t.f?.(clamp(1 - t.t / t.L, 0, 1)); if (t.t <= 0) { timers.splice(timers.indexOf(t), 1); t.r(); } } }
const tr = (t) => G.tr ? G.tr(t) : t;
export const toast = (t, s = 2.6) => { const e = $('#toast'); e.textContent = tr(t); e.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => e.classList.remove('on'), s * 1000); };

// ---------- camera
export const C = { pos: v3(), look: v3(), fov: 56, shot: null, cut: true, dof: 0, focus: 4 };
/** an upright phone sees only a narrow slice of a picture made for a wide screen, so the lens opens up. tall: 1 means the shot was made for both */
export const upright = () => innerHeight > innerWidth, lens = (f) => { const a = innerWidth / innerHeight; if (a >= 1) return f; const k = clamp(1 + (1 - a) * .85, 1, 1.5); return Math.min(Math.max(f, 72), 2 * Math.atan(Math.tan(f * Math.PI / 360) * k) * 180 / Math.PI); };
/** cut to a framing: from, at, slow push-in. Walls in between pull the camera forward. */
export function shot(from, at, o = {}) { const W = G.W, d = from.clone().sub(at), l = d.length(); d.divideScalar(l); const b = o.free ? l : rayBlock(W.solid, at, d, l); C.shot = { p: at.clone().addScaledVector(d, Math.max(.6, b < l ? b - .1 : l)), l: at.clone(), fov: o.tall ? o.fov || 38 : lens(o.fov || 38), push: o.push ?? .05, t: 0, sway: o.sway || 0, side: v3(-d.z, 0, d.x), dof: o.dof ?? 1, to: o.to, lto: o.lto, dur: o.dur || 1 }; if (W.height) C.shot.p.y = Math.max(C.shot.p.y, W.height(C.shot.p.x, C.shot.p.z) + .3); if (!o.soft) C.cut = true; G.heroShow(true); return C.shot; }
export function runShot(dt) { const s = C.shot; s.t += dt; const u = Math.min(1, s.t / s.dur), e = u * u * (3 - 2 * u), p = s.to ? s.p.clone().lerp(s.to, e) : s.p.clone().lerp(s.l, Math.min(.16, s.t * s.push)).addScaledVector(s.side, Math.sin(s.t * .5) * s.sway), l = s.lto ? s.l.clone().lerp(s.lto, e) : s.l; if (C.cut) { C.pos.copy(p); C.look.copy(l); C.fov = s.fov; } else { const k = 1 - Math.exp(-5 * dt); C.pos.lerp(p, s.to ? 1 : k); C.look.lerp(l, s.lto ? 1 : k); C.fov = damp(C.fov, s.fov, 5, dt); } C.dof = s.dof; C.focus = C.pos.distanceTo(C.look); }
export const headOf = (p) => p.head.getWorldPosition(v3()).add(v3(0, .1 * p.s, 0));
/** the first camera spot with a clear view of everything that matters; otherwise the clearest one. When something solid
    stands close behind the camera it widens the lens instead of pushing its nose into the monster */
const clearTo = (at0, p) => { const d = p.clone().sub(at0), l = d.length(); return l < .01 ? 1 : Math.min(1, rayBlock(G.W.solid, at0, d.divideScalar(l), l) / l); };
export const choose1 = (at0, spots, also = [], skip) => { let best = spots[0], bv = -1; for (const p of spots) { const v = Math.min(clearTo(at0, p), ...also.map(a => clearTo(a, p))) * (skip ? inWay(at0, p, skip) : 1); if (v > bv + .04) { bv = v; best = p; } if (v > .97) break; } return [best, bv]; };
/** the others in a battle are not walls, but they fill the picture all the same: 1 is a free view, less when somebody stands in it */
const inWay = (at0, p, skip) => { let k = 1; const dx = p.x - at0.x, dy = p.y - at0.y, dz = p.z - at0.z, L2 = dx * dx + dz * dz || 1e-6; for (const [q, r, h] of G.actors?.(skip) || []) { const cd = Math.hypot(p.x - q.x, p.z - q.z); if (cd < r + .7 && p.y < q.y + h + .5) { k = Math.min(k, .12 + .3 * clamp(cd / (r + .7), 0, 1)); continue; } const u = clamp(((q.x - at0.x) * dx + (q.z - at0.z) * dz) / L2, 0, 1), m = Math.hypot(at0.x + dx * u - q.x, at0.z + dz * u - q.z), y = at0.y + dy * u; if (m < r * .9 && y < q.y + h && y > q.y - .1) k = Math.min(k, .45 + .3 * m / (r * .9)); } return k; };
export const viewOf = (at0, p, skip) => clearTo(at0, p) * (skip ? inWay(at0, p, skip) : 1);
/** is q (a point on the ground) between the camera and what it shows? */
export const between = (q, a, b, r = 1.2) => { const dx = b.x - a.x, dz = b.z - a.z, u = clamp(((q.x - a.x) * dx + (q.z - a.z) * dz) / (dx * dx + dz * dz || 1e-6), 0, 1); return Math.hypot(a.x + dx * u - q.x, a.z + dz * u - q.z) < r; };
export const framed = (at0, spots, o, also) => { const [best, bv] = choose1(at0, spots, also, o.skip); if (o.or && bv < .62) return o.or(); const d = best.clone().sub(at0), l = d.length(), v = clearTo(at0, best), got = Math.max(.9, l * v - .12); d.divideScalar(l); if (v > .97) return shot(best, at0, { ...o, free: 1, tall: 1 }); const f0 = (o.fov || 40) * Math.PI / 180, f = Math.min(86, 2 * Math.atan(Math.tan(f0 / 2) * l / got) * 180 / Math.PI); return shot(at0.clone().addScaledVector(d, got), at0, { ...o, fov: f, free: 1, push: 0, tall: 1 }); };
/** two people talking. Upright: far enough back to see the speaker from the waist up, with the street around them */
function frameTalk(sp, li) { const a = headOf(li), b = headOf(sp), d = b.clone().sub(a); d.y = 0; const L = d.length() || 1; d.divideScalar(L); const s = v3(-d.z, 0, d.x), near = Math.min(1, L); if (upright()) { const at0 = b.clone().add(v3(0, -.34, 0)), go = (r, q, y) => b.clone().addScaledVector(d, -r).addScaledVector(s, q).add(v3(0, y + (a.y - b.y) * .15, 0)), q = Math.max(.72, .36 + .2 * (2.7 - L)); return framed(at0, [go(2.7, q, .1), go(2.7, -q, .1), go(2.5, q * 1.7, .15), go(2.5, -q * 1.7, .15), go(2.2, q * 2.4, .2), go(2.2, -q * 2.4, .2), go(2.5, q, .7), go(2.5, -q, .7), go(1.9, q, .1), go(1.9, -q, .1)], { fov: 42, push: .015 }, [b]); } shot(b.clone().addScaledVector(d, -Math.max(1.15, Math.min(L * .9, 1.9))).addScaledVector(s, .62 * near).add(v3(0, .1 + (a.y - b.y) * .25, 0)), b.clone().addScaledVector(s, .05).add(v3(0, -.17, 0)), { fov: 36, push: .02 }); }

// ---------- conversation
export const talk = { on: false, next() { }, with: null };
const isMon = (w) => w && w.def; const PITCH = (c) => !c ? 1 : c.kid ? 1.7 : c.female ? 1.45 : 1;
/** who: 'hero', the id of a person in this area, or a Monster */
export async function say(who, text, o = {}) {
  text = tr(text); if (who === 'hero' && G.heroText) text = G.heroText(text);
  const mon = isMon(who), hero = G.hero, sp = mon ? who : who === 'hero' ? hero : G.people[who] || talk.with, li = who === 'hero' ? talk.with : hero, cfg = sp?.cfg || {}; $('#talk b').textContent = o.name || (mon ? DEX[who.id].name : who === 'hero' ? G.S.name : sp?.title || cfg.name || '');
  if (!o.keep && sp) { if (mon) { const p = sp.root.position, d = hero.root.position.clone().sub(p).normalize(), H = sp.height; if (upright()) { const w = Math.max(H, sp.width || 0), r = Math.max(1.9, w * 3.1), go = (k, q, y) => p.clone().addScaledVector(d, r * k).add(v3(-d.z * q, H * .95 + y, d.x * q)); framed(p.clone().add(v3(0, H * .5 + (sp.float || 0) * sp.scale, 0)), [go(1, .9, .1), go(1, -.9, .1), go(.8, 1.7, .1), go(.8, -1.7, .1), go(.9, .9, .9), go(.9, -.9, .9)], { fov: 42, push: .015 }); } else shot(p.clone().addScaledVector(d, 1.2 + H * 1.7).add(v3(-d.z * .9, H * 1.05, d.x * .9)), p.clone().add(v3(0, H * .7 + (sp.float || 0) * sp.scale, 0)), { fov: 38, push: .02 }); } else if (li) frameTalk(sp, li); }
  if (sp && !mon) { sp.talk = 1; sp.setExpression(o.mood ?? cfg.smile ?? .3); } show('#talk', true); talk.on = true; const el = $('#talk p'); el.textContent = ''; let i = 0, done = false; $('#talk small').textContent = touch() ? 'Tap to continue' : 'E or click to continue'; const pitch = mon ? .6 : PITCH(cfg); if (mon) G.cry?.(who.id); else G.speak?.(who, text);
  await new Promise(res => { talk.next = () => { if (i < text.length) { i = text.length; el.textContent = text; if (sp && !mon) sp.talk = 0; } else if (!done) { done = true; Sound.play('ui'); res(); } }; talk.type = (dt) => { if (i >= text.length) { if (testing) talk.next(); return; } talk.acc = (talk.acc || 0) + dt * (testing ? 900 : 46); while (talk.acc > 1 && i < text.length) { talk.acc--; i++; if (i % 3 === 0 && text[i] !== ' ') Sound.play('talk', pitch); } el.textContent = text.slice(0, i); if (i >= text.length && sp && !mon) sp.talk = 0; }; });
  G.hush?.(); if (sp && !mon) sp.talk = 0; talk.on = false; talk.type = null; show('#talk', false);
}
$('#talk').addEventListener('click', () => talk.next());
export const ask = (list) => new Promise(res => { const o = $('#opts'); o.innerHTML = list.map(t => `<button>${esc(tr(t))}</button>`).join(''); show(o, true); [...o.children].forEach((b, i) => b.onclick = () => { show(o, false); Sound.play('ui'); res(i); }); o.children[0].focus?.({ preventScroll: true }); if (testing) o.children[window.galiAsk?.(list) ?? 0].click(); });
/** a sheet of choices with pictures; resolves to an index, or -1 when closed */
export const sheet = (title, list, o = {}) => new Promise(res => {
  const e = $('#sheet'); e.querySelector('h2').textContent = tr(title); e.querySelector('.note').textContent = tr(o.note || ''); const L = e.querySelector('.list'); L.innerHTML = list.map((q, i) => `<button data-i="${i}" ${q.off ? 'disabled' : ''}>${q.img ? `<img src="${q.img}" alt="">` : q.dot ? `<i style="background:${q.dot}"></i>` : ''}<span><b>${esc(tr(q.t))}</b>${q.s ? `<small>${esc(tr(q.s))}</small>` : ''}${q.hp !== undefined ? `<u><i style="width:${q.hp * 100}%;background:${q.hp > .5 ? '#57c94c' : q.hp > .22 ? '#ffb81f' : '#e8412f'}"></i></u>` : ''}</span>${q.r ? `<em>${esc(q.r)}</em>` : ''}</button>`).join('') || `<p>${esc(o.empty || 'Nothing here yet.')}</p>`; show(e, true); G.sheetOn = true; const end = (i) => { show(e, false); G.sheetOn = false; G.sheetEnd = null; res(i); }; G.sheetEnd = () => { Sound.play('back'); end(-1); };
  L.onclick = (ev) => { const b = ev.target.closest('button'); if (b && !b.disabled) { Sound.play('ui'); end(+b.dataset.i); } }; const x = e.querySelector('.x'); show(x, !o.must); x.textContent = o.close || 'Close'; x.onclick = () => G.sheetEnd(); e.scrollTop = 0; (L.querySelector('button:not(:disabled)') || x).focus?.({ preventScroll: true }); if (testing) setTimeout(() => end(window.galiSheet?.(title, list) ?? (o.must ? list.findIndex(q => !q.off) : -1)), 0);
});
let bub = null; export const bubble = (p, t, s = 2.6) => { bub = { p, t: s }; $('#bub').textContent = tr(t); show('#bub', true); }; export const tickBubble = (dt, pin) => { if (bub) { bub.t -= dt; pin($('#bub'), typeof bub.p === 'function' ? bub.p() : bub.p); if (bub.t < 0) { bub = null; show('#bub', false); } } };

// ---------- the matka ring: press as the ring meets the band
export const ring = { on: false, hit() { }, r: 120, t: 0 };
export const timing = (text, note = (q) => q > .85 ? 'Perfect!' : q > .5 ? 'Achha hai!' : 'Thoda jaldi…') => new Promise(res => { ring.on = true; show('#fight', true); show('#ring', true); ring.t = 0; const m = $('#fmsg'); show(m, true); m.textContent = text || (touch() ? 'Tap when the ring meets the band' : 'Press Space when the ring meets the band'); let done = false; ring.hit = () => { if (done) return; done = true; const q = clamp(1 - Math.max(0, Math.abs(ring.r - 46) - 5) / 34, 0, 1); ring.on = false; show('#ring', false); m.textContent = note(q); Sound.play(q > .5 ? 'buff' : 'back'); wait(.5).then(() => { show(m, false); if (!G.B) show('#fight', false); res(q); }); }; });
$('#ring').addEventListener('pointerdown', (e) => { e.preventDefault(); ring.hit(); });
export function tickRing(dt) { if (!ring.on) return; ring.t += dt; const u = (ring.t % 1.25) / 1.25; ring.r = 122 - u * 112; $('#shrink').setAttribute('r', ring.r); if (testing && Math.abs(ring.r - 46) < 9) ring.hit(); }

/** wraps every conversation: turns people to face each other, letterbox, returns control after */
export async function scene(who, fn) {
  const hero = G.hero, p = who ? G.people[who] : null; G.mode = 'talk'; document.body.classList.add('cine'); show('#hud', false); talk.with = p; G.halt(); if (p) { const d = hero.root.position.clone().sub(p.root.position); d.y = 0; const L = d.length(), m = p.sit ? 1.25 : 1.15; if (L < m) { d.setLength(m || 1); hero.root.position.x = p.root.position.x + d.x; hero.root.position.z = p.root.position.z + d.z; G.unstick(); } hero.faceTo = Math.atan2(p.root.position.x - hero.root.position.x, p.root.position.z - hero.root.position.z); if (!p.sit) p.faceTo = hero.faceTo + Math.PI; p.want = {}; p.busy = true; } hero.want = {};
  try { return await fn(p); } finally { if (p) { p.busy = false; p.faceTo = p.home && !p.walk ? p.home.ry : null; } hero.faceTo = null; talk.with = null; document.body.classList.remove('cine'); if (G.mode === 'talk') { G.mode = 'play'; C.shot = null; C.cut = true; } show('#hud', G.mode === 'play'); G.look.dist = 1.2; G.hud(); G.save(); }
}
export { Sound };
