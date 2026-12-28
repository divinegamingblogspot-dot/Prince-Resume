/* People who really fall. When somebody is knocked down, their skeleton is handed to physics: fifteen joints with weight, held together by the
   bones between them, that hit the ground, roll, bump into walls and come to rest. Aiko then gets up again the way she landed (from her back or her
   front). Works on every rigged character (makeRig in moves.js). */
import * as THREE from 'three';
import { MOVES } from '../moves.js';

const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
/* joint: bone, how thick the body is there, how heavy it is */
const JOINT = { pelvis: ['pelvis', .105, 5], hr: ['thigh_r', .095, 3], hl: ['thigh_l', .095, 3], neck: ['neck_01', .085, 3], sr: ['upperarm_r', .075, 2.4], sl: ['upperarm_l', .075, 2.4], head: ['head', .1, 2], er: ['lowerarm_r', .045, 1], wr: ['hand_r', .035, .8], el: ['lowerarm_l', .045, 1], wl: ['hand_l', .035, .8], kr: ['calf_r', .06, 1.8], ar: ['foot_r', .07, 1.1], kl: ['calf_l', .06, 1.8], al: ['foot_l', .07, 1.1] };
const STICK = [['pelvis', 'hr', 1], ['pelvis', 'hl', 1], ['hr', 'hl', 1], ['neck', 'sr', 1], ['neck', 'sl', 1], ['sr', 'sl', 1], ['neck', 'pelvis', .9], ['sr', 'hr', .35], ['sl', 'hl', .35], ['sr', 'hl', .35], ['sl', 'hr', .35], ['neck', 'head', 1], ['head', 'sr', .22], ['head', 'sl', .22], ['sr', 'er', 1], ['er', 'wr', 1], ['sl', 'el', 1], ['el', 'wl', 1], ['hr', 'kr', 1], ['kr', 'ar', 1], ['hl', 'kl', 1], ['kl', 'al', 1]];
/* these may come no closer than this: a share of the length they have when stretched out, or metres */
const APART = [['sr', 'wr', .34, 'er'], ['sl', 'wl', .34, 'el'], ['hr', 'ar', .42, 'kr'], ['hl', 'al', .42, 'kl'], ['kr', 'kl', .15], ['ar', 'al', .13], ['wr', 'pelvis', .17], ['wl', 'pelvis', .17], ['er', 'neck', .2], ['el', 'neck', .2], ['wr', 'neck', .17], ['wl', 'neck', .17], ['kr', 'neck', .5], ['kl', 'neck', .5], ['head', 'kr', .3], ['head', 'kl', .3]];
const LIMB = [['upperarm_r', 'lowerarm_r', 'sr', 'er'], ['lowerarm_r', 'hand_r', 'er', 'wr'], ['upperarm_l', 'lowerarm_l', 'sl', 'el'], ['lowerarm_l', 'hand_l', 'el', 'wl'], ['thigh_r', 'calf_r', 'hr', 'kr'], ['calf_r', 'foot_r', 'kr', 'ar'], ['thigh_l', 'calf_l', 'hl', 'kl'], ['calf_l', 'foot_l', 'kl', 'al']];
const REST = { ru: [.1, .32, -.94], rl: [.35, .1, -.9], lu: [.05, .32, -.94], ll: [.3, .1, -.9] };
const squat = { tr: [.9, .16, -.36], cr: [-.62, 0, -.78], tl: [.62, .2, -.76], cl: [-.8, 0, -.6] };
Object.assign(MOVES, {
  /* sits up with both hands behind her, draws the feet in, stands */
  riseback: [1.25, [[0, { ru: [-.55, .4, -.74], rl: [-.3, .1, -.95], lu: [-.55, .4, -.74], ll: [-.3, .1, -.95], lean: -.2, head: .2, sink: .66, tr: [.93, .14, .34], cr: [.42, 0, -.9], tl: [.96, .16, .22], cl: [.62, 0, -.78] }], [.38, { ru: [-.3, .4, -.86], rl: [-.1, .1, -.99], lu: [.3, .4, -.86], ll: [.5, .1, -.86], lean: .5, head: -.05, sink: .56, tr: [.94, .2, .1], cr: [-.3, 0, -.95], tl: [.9, .2, .2], cl: [-.36, 0, -.93] }], [.66, { ru: [.62, .2, -.76], rl: [.5, -.2, -.84], lu: [.62, .2, -.76], ll: [.5, -.2, -.84], lean: .6, sink: .28, ...squat }], [1, { ...REST }]]],
  /* pushes the ground away with both hands, one knee under her, stands */
  risefront: [1.3, [[0, { ru: [.72, .3, -.62], rl: [.3, .1, -.95], lu: [.72, .3, -.62], ll: [.3, .1, -.95], lean: 1.25, head: -.4, sink: .58, tr: [.1, .12, -.99], cr: [-.99, 0, -.1], tl: [.16, .12, -.98], cl: [-.99, 0, -.1] }], [.4, { ru: [.6, .3, -.74], rl: [.3, .1, -.95], lu: [.66, .2, -.72], ll: [.5, -.2, -.84], lean: .9, head: -.3, sink: .46, tr: [.98, .08, -.12], cr: [-.1, 0, -1], tl: [-.05, .1, -1], cl: [-1, 0, -.12] }], [.7, { ru: [.66, .1, -.74], rl: [.5, -.2, -.84], lu: [.3, .34, -.88], ll: [.4, -.1, -.9], lean: .45, sink: .24, ...squat }], [1, { ...REST }]]]
});

const a = V(), b = V(), c = V(), d1 = V(), q = Q(), q1 = Q(), pq = Q(), m4 = new THREE.Matrix4();
/* the turn that brings the body's own axes to these: up along the spine, side from left to right */
function basis(up, side, out) { a.copy(up).normalize(); b.copy(side).addScaledVector(a, -side.dot(a)).normalize(); c.crossVectors(b, a).normalize(); m4.makeBasis(b, a, c); return out.setFromRotationMatrix(m4); }

export function makeRagdoll(rig, { solids = [], floor = () => 0, touch = null } = {}) {
  const B = rig.bone, P = {}, S = [], A = [], start = {}, chain = ['pelvis', 'spine_01', 'spine_02', 'spine_03'].filter((n) => B[n]); let left = 0, on = false, age = 0, thud = 0, fwd = 1; const up = V(), side = V(), hip0 = Q(), top0 = Q();
  const frame = (hip) => { up.subVectors(P.neck.p, P.pelvis.p); if (hip) side.subVectors(P.hr.p, P.hl.p); else side.subVectors(P.sr.p, P.sl.p); return basis(up, side, Q()); };
  const place = (n, W) => { const o = B[n]; o.parent.updateWorldMatrix(true, false); o.parent.getWorldQuaternion(pq).invert(); o.quaternion.copy(pq.multiply(W)); o.updateWorldMatrix(false, false); };
  function solve(h) {
    for (const k in P) { const o = P[k]; a.copy(o.p); const drag = o.low ? .86 : .994; o.p.x += (o.p.x - o.q.x) * drag; o.p.z += (o.p.z - o.q.z) * drag; o.p.y += (o.p.y - o.q.y) * .996 - 9.81 * 1.25 * h * h; o.q.copy(a); }
    /* a living body: while she goes down the arms reach out to meet the ground. The hands are carried there, not thrown: no speed is added */
    if (age < .8 && P.neck.p.y < P.neck.q.y - .001 && P.neck.p.y > floor() + .3) { const fall = a.subVectors(P.neck.p, P.pelvis.p); fall.y = 0; const w = .07 * Math.min(1, fall.length() * 2.4) * (1 - age / .8); fall.normalize(); for (const [h1, s1] of [['wr', 'sr'], ['wl', 'sl']]) { const o = P[h1], t = b.copy(P[s1].p).addScaledVector(fall, .36); t.y -= .2; t.sub(o.p).multiplyScalar(w); o.p.add(t); o.q.add(t); } }
    for (let i = 0; i < 7; i++) {
      for (const s of S) { const d = a.subVectors(s.b.p, s.a.p), l = d.length() || 1e-4, e = (l - s.l) / l * s.k, w = s.a.w + s.b.w; s.a.p.addScaledVector(d, e * s.a.w / w); s.b.p.addScaledVector(d, -e * s.b.w / w); }
      for (const s of A) { const d = a.subVectors(s.b.p, s.a.p), l = d.length() || 1e-4; if (l >= s.l) continue; const e = (l - s.l) / l * .6, w = s.a.w + s.b.w; s.a.p.addScaledVector(d, e * s.a.w / w); s.b.p.addScaledVector(d, -e * s.b.w / w); }
      /* knees bend forwards, elbows backwards */
      c.crossVectors(a.subVectors(P.neck.p, P.pelvis.p), b.subVectors(P.hr.p, P.hl.p)).normalize().multiplyScalar(fwd);
      for (const [h1, k1, a1, s1] of [['hr', 'kr', 'ar', 1], ['hl', 'kl', 'al', 1], ['sr', 'er', 'wr', -1], ['sl', 'el', 'wl', -1]]) { const e = a.copy(P[k1].p).multiplyScalar(2).sub(P[h1].p).sub(P[a1].p).dot(c) * s1; if (e < .012) { const m = (.012 - e) * .22 * s1; P[k1].p.addScaledVector(c, m); P[h1].p.addScaledVector(c, -m * .4); P[a1].p.addScaledVector(c, -m * .4); } }
      /* legs stay low, also when she rolls over */
      for (const [k, m] of [['kr', .16], ['kl', .16], ['ar', .2], ['al', .2]]) { const e = P[k].p.y - P.pelvis.p.y - m; if (e > 0) P[k].p.y -= e * .5; }
      const g = floor(); for (const k in P) { const o = P[k]; o.low = false; if (o.p.y < g + o.r) { if (i === 0 && o.q.y - o.p.y > .022 && thud < age - .25) { thud = age; if (touch) touch(o.p, Math.min(1, (o.q.y - o.p.y) / h / 6)); } o.p.y = g + o.r; o.low = true; o.p.x += (o.q.x - o.p.x) * .16; o.p.z += (o.q.z - o.p.z) * .16; }
        for (const s of near) { if (s.h != null && s.h < o.p.y || s.lift && s.lift > o.p.y) continue; const dx = o.p.x - s.x, dz = o.p.z - s.z, r = Math.hypot(dx, dz), m = s.r + o.r * .7; if (r < m && r > .001) { o.p.x = s.x + dx / r * m; o.p.z = s.z + dz / r * m; } } }
    }
  }
  let near = [];
  return {
    get on() { return on; }, get age() { return age; }, joints: P, get middle() { return P.pelvis && P.pelvis.p; },
    /* dx, dz: which way the blow drives the body; power about .5 (a push) to 2 (a giant's fist); vx, vz: how she was moving */
    start(dx, dz, power = 1, vx = 0, vz = 0) {
      rig.model.updateWorldMatrix(true, true); const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; let top = 0; for (const k in JOINT) { const o = B[JOINT[k][0]]; if (!o) return false; const p = o.getWorldPosition(V()); if (k === 'head') p.y += .1; P[k] = { p, q: V(), r: JOINT[k][1], w: 1 / JOINT[k][2], low: false }; top = Math.max(top, p.y); }
      const g = floor(), tall = Math.max(.4, top - g), size = tall / 1.6; near = solids.filter((s) => Math.hypot(s.x - P.pelvis.p.x, s.z - P.pelvis.p.z) < s.r + 5);
      S.length = A.length = 0; for (const [i, j, k] of STICK) S.push({ a: P[i], b: P[j], l: P[i].p.distanceTo(P[j].p), k }); for (const [i, j, m, mid] of APART) { const full = mid ? P[i].p.distanceTo(P[mid].p) + P[mid].p.distanceTo(P[j].p) : size; A.push({ a: P[i], b: P[j], l: full * m }); }
      const h = 1 / 120, spin = (Math.random() - .5) * 1.6; for (const k in P) { const o = P[k], y = clamp((o.p.y - g) / tall, 0, 1), lag = /^[aw]/.test(k) ? .55 : 1, vx1 = vx + dx * power * (.7 + 2.7 * y * y) * lag - dz * spin * (y - .5), vz1 = vz + dz * power * (.7 + 2.7 * y * y) * lag + dx * spin * (y - .5), vy1 = power * (.5 + .7 * y); o.q.copy(o.p); o.q.x -= vx1 * h; o.q.z -= vz1 * h; o.q.y -= vy1 * h; }
      /* the legs go soft at once */
      for (const k of ['kr', 'kl']) { rig.face(); P[k].q.addScaledVector(rig.f, -.9 * h); }
      up.subVectors(P.neck.p, P.pelvis.p); side.subVectors(P.hr.p, P.hl.p); fwd = Math.sign(c.crossVectors(up, side).dot(rig.f)) || 1;
      hip0.copy(frame(true)).invert(); top0.copy(frame(false)).invert(); for (const n of chain) start[n] = B[n].getWorldQuaternion(Q()); on = true; age = 0; thud = 0; left = 0; return true;
    },
    step(dt) { if (!on) return; left = Math.min(.05, left + dt); while (left >= 1 / 120) { solve(1 / 120); age += 1 / 120; left -= 1 / 120; } },
    /* how fast it still moves, in metres a second */
    speed() { let m = 0; for (const k in P) m = Math.max(m, P[k].p.distanceTo(P[k].q)); return m * 120; },
    /* which way she looks, and whether she lies on her back */
    lie() { frame(true); const n = c.crossVectors(up, side).multiplyScalar(fwd).normalize(); return { back: n.y > 0, yaw: n.y > 0 ? Math.atan2(-up.x, -up.z) : Math.atan2(up.x, up.z) }; },
    /* lay the skeleton over the joints; w fades it out while she gets up */
    pose(w = 1) {
      if (!on || w <= .001) return; const held = []; const keep = (n) => { rig.keep(B[n]); held.push([B[n], B[n].quaternion.clone()]); };
      for (const n of chain) keep(n); keep('neck_01'); for (const [n] of LIMB) keep(n);
      const D = frame(true).multiply(hip0), T = frame(false).multiply(top0); chain.forEach((n, i) => { q1.copy(D).slerp(T, i / Math.max(1, chain.length - 1)); place(n, q.copy(q1).multiply(start[n])); });
      B.thigh_r.updateWorldMatrix(true, false); B.thigh_l.updateWorldMatrix(true, false); a.setFromMatrixPosition(B.thigh_r.matrixWorld).add(b.setFromMatrixPosition(B.thigh_l.matrixWorld)).multiplyScalar(.5); d1.addVectors(P.hr.p, P.hl.p).multiplyScalar(.5).sub(a); rig.root.updateWorldMatrix(true, false); rig.root.getWorldQuaternion(q).invert(); const s = 1 / (rig.root.getWorldScale(b).y || 1), mv = d1.clone().applyQuaternion(q).multiplyScalar(s); rig.shift(mv.x, mv.y, mv.z); rig.model.updateMatrixWorld(true);
      const point = (n, child, from, to) => { const o = B[n], e = B[child]; if (!o || !e) return; o.updateWorldMatrix(true, false); e.updateWorldMatrix(false, false); a.setFromMatrixPosition(o.matrixWorld); b.setFromMatrixPosition(e.matrixWorld).sub(a).normalize(); d1.subVectors(to, from).normalize(); q.setFromUnitVectors(b, d1); o.getWorldQuaternion(q1); q1.premultiply(q); place(n, q1); };
      point('neck_01', 'head', P.neck.p, b.copy(P.head.p).clone().setY(P.head.p.y)); for (const [n, ch, i, j] of LIMB) point(n, ch, P[i].p, P[j].p);
      if (w < 1) { for (const [o, q0] of held) { q1.copy(o.quaternion); o.quaternion.copy(q0).slerp(q1, w); } rig.shift(mv.x * (w - 1), mv.y * (w - 1), mv.z * (w - 1)); }
      rig.model.updateMatrixWorld(true);
    },
    stop() { on = false; }
  };
}

/* Aiko: knocked down, lies for a moment, gets up. hold = she stays down (she has lost). */
export function createFall({ hero, P, rig, solids, floor, sfx, dust, shake }) {
  let doll = null, st = null, t = 0, w = 0, rise = '', stay = false, hush = 0;
  const free = () => { if (doll) doll.stop(); doll = null; st = null; w = 0; stay = false; };
  return {
    get on() { return !!st; }, get down() { return st === 'fall'; }, free, get doll() { return doll; },
    /* from: where the blow came from */
    fall(fx, fz, power, hold) {
      const r = rig(); if (!r || !r.bone.pelvis || st === 'fall') { if (hold) stay = true; return !!st; } let dx = hero.position.x - fx, dz = hero.position.z - fz; if (Math.hypot(dx, dz) < .05) { dx = -Math.sin(P.face); dz = -Math.cos(P.face); }
      doll = makeRagdoll(r, { solids, floor, touch: (p, k) => { if (k > .2) sfx('step'); if (k > .35) { dust(p.x, p.z); shake(.05 + k * .12); } } }); if (!doll.start(dx, dz, clamp(power, .5, 2.4), (P.vx || 0) * 3, (P.vz || 0) * 3)) { doll = null; return false; } st = 'fall'; t = 0; w = 0; stay = !!hold; return true;
    },
    /* after the walking code, before drawing */
    pose(r, dt) {
      if (!st || !r) return; t += dt; hush = Math.max(0, hush - dt);
      if (st === 'fall') { doll.step(dt); w = Math.min(1, w + dt / .07); const m = doll.middle; hero.position.x = m.x; hero.position.z = m.z; hero.updateMatrixWorld(true); doll.pose(w); P.inv = Math.max(P.inv || 0, .3); if (!stay && t > 1 && (doll.speed() < .45 || t > 2.4)) { const l = doll.lie(); rise = l.back ? 'riseback' : 'risefront'; st = 'rise'; t = 0; P.face = l.yaw; hero.rotation.y = l.yaw; } return; }
      const len = MOVES[rise][0], k = t / len; if (k >= 1) return free(); hero.updateMatrixWorld(true); r.play(rise, k, 1 - ease((k - .82) / .18)); r.model.updateMatrixWorld(true); doll.pose(1 - ease(t / .42)); P.inv = Math.max(P.inv || 0, .3);
    }
  };
}
