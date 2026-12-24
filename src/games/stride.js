/* How everyone moves. One system for Aiko, companions and townspeople: feet land where they should and stay there, hips and arms follow,
   and standing still has its own small habits. It reads how fast the person really travels, so nothing slides. */
import * as THREE from 'three';
import { FOOT } from './dress.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), step = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k, mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
/* where the camera is (people far away keep the simple clip) and whether the hero is gliding */
export const stage = { eye: new THREE.Vector3(), glide: false, hero: null, head: new THREE.Vector3(), talkTo: null };
/* standing: right upper, right lower, left upper, left lower arm, each [forward, outward, up] */
const ARMS = {
  calm: [[.05, .27, -1], [.24, .02, -1], [.02, .27, -1], [.2, .02, -1]], hip: [[-.24, .86, -.66], [.34, -.86, -.4], [.02, .27, -1], [.2, .02, -1]], crossed: [[.62, .04, -.8], [.32, -1, .22], [.56, .04, -.84], [.44, -.95, .04]],
  folded: [[.2, .24, -.95], [.62, -.72, -.34], [.2, .24, -.95], [.6, -.74, -.3]], behind: [[-.34, .3, -.9], [-.3, -.72, -.55], [-.34, .3, -.9], [-.32, -.7, -.5]], chin: [[.42, .16, -.88], [.5, -.42, .92], [.46, .2, -.86], [.62, -.92, .02]], hair: [[.2, .9, .1], [.1, -.5, .95], [.02, .27, -1], [.2, .02, -1]],
  phone: [[.5, .16, -.85], [.72, -.34, .62], [-.24, .86, -.66], [.34, -.86, -.4]], tea: [[.5, .22, -.84], [.55, -.46, .7], [.44, .2, -.88], [.74, -.62, .14]], stretch: [[.05, .34, .95], [-.12, -.42, .92], [.05, .34, .95], [-.12, -.42, .92]], neck: [[.2, .72, .3], [-.35, -.55, .75], [.02, .27, -1], [.2, .02, -1]],
};
const HABITS = { aiko: ['calm', 'hip', 'folded', 'hair', 'chin', 'phone', 'tea', 'stretch', 'neck'], man: ['calm', 'crossed', 'behind', 'chin'], woman: ['calm', 'folded', 'hip', 'behind'] };

/* how the head sits with a habit, and how long it lasts */
const NOD = { phone: .36, tea: .1, stretch: -.24, neck: .06, chin: .05 }, LONG = { phone: 7, tea: 6, stretch: 2.2, neck: 2.4, hair: 2.4 };
export function makeStride(root, model, rig) {
  if (!rig) return { step() {}, reflow() {}, stop() {} };
  const male = !!model.userData.male, who = model.userData.person === 'aiko' ? 'aiko' : male ? 'man' : 'woman', habits = HABITS[who], b = rig.bone;
  root.updateWorldMatrix(true, false); model.updateMatrixWorld(true); const at = (n) => { b[n].updateWorldMatrix(true, false); return b[n].getWorldPosition(new THREE.Vector3()); }, base = root.getWorldPosition(new THREE.Vector3()).y, big = 1 / (root.getWorldScale(new THREE.Vector3()).y || 1);
  const hipY = (at('thigh_r').y - base) * big, L1 = at('thigh_r').distanceTo(at('calf_r')) * big, L2 = at('calf_r').distanceTo(at('foot_r')) * big, heel = model.userData.heel || 0, tilt = Math.asin(heel / FOOT), raise = heel ? (Math.sin(tilt) * .0965 - (1 - Math.cos(tilt)) * .0731) * model.scale.y : 0, ankle = (at('foot_r').y - base) * big + raise, wide = at('thigh_r').distanceTo(at('thigh_l')) / 2 * big;
  /* fingers curl towards the palm, whichever way each hand was modelled */
  const fingers = []; for (const s of ['l', 'r']) { const n = (x) => model.getObjectByName(x + '_' + s), i1 = n('index_01'), p1 = n('pinky_01'), i3 = n('middle_03'); if (!i1 || !p1 || !i3) continue; const P = (o) => o.getWorldPosition(new THREE.Vector3()), across = P(p1).sub(P(i1)).normalize(), along = P(i3).sub(P(n('middle_01'))).normalize(), palm = new THREE.Vector3().crossVectors(across, along).normalize(), centre = P(b.pelvis), toBody = centre.sub(P(i1)).setY(-.4).normalize(), sign = palm.dot(toBody) > 0 ? 1 : -1;
    for (const f of ['index', 'middle', 'ring', 'pinky']) for (const j of [1, 2, 3]) { const o = n(f + '_0' + j); if (!o) continue; const axis = across.clone().multiplyScalar(sign).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion()).invert()); fingers.push({ o, axis, s, rest: o.quaternion.clone(), much: (f === 'index' ? .8 : f === 'pinky' ? 1.15 : 1) * (j === 1 ? .55 : j === 2 ? .8 : .55) }); } }
  /* cloth and hair trail behind the way she moves */
  const legs = ['thigh_l', 'calf_l', 'thigh_r', 'calf_r'].map((x) => model.getObjectByName(x)), leans = new Set(), flows = new Set(), reflow = () => { flows.clear(); leans.clear(); model.traverse((o) => { const u = o.isMesh && !o.userData.outline && o.material.userData && o.material.userData.look; if (u && u.uFlow) flows.add(u.uFlow); if (u && u.uStep) leans.add(u.uStep); }); }; reflow(); const drag = new THREE.Vector3(), pull = new THREE.Vector3(), vel = new THREE.Vector3(), tmp = new THREE.Vector3();
  /* thumbs fold across the palm when a hand closes */
  const thumbs = []; for (const s of ['l', 'r']) { const n = (x) => model.getObjectByName(x + '_' + s), a = n('thumb_01'), c = n('thumb_03'), i1 = n('index_01'), p1 = n('pinky_01'), m1 = n('middle_01'), m3 = n('middle_03'); if (!a || !c || !i1 || !m3) continue; const P = (o) => o.getWorldPosition(new THREE.Vector3()), along = P(m3).sub(P(m1)).normalize(), v = P(c).sub(P(a)), sign = new THREE.Vector3().crossVectors(along, v).dot(P(p1).sub(P(i1))) > 0 ? 1 : -1; for (const [o, much] of [[a, .55], [n('thumb_02'), .5], [c, .6]]) if (o) thumbs.push({ o, s, much, rest: o.quaternion.clone(), axis: along.clone().multiplyScalar(sign).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion()).invert()) }); }
  /* things she holds while she waits */
  const props = {}; function prop(kind) { if (props[kind]) return props[kind]; const g = new THREE.Group(), m = (c, e = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: .35, emissive: c, emissiveIntensity: e }), put = (geo, mt, x, y, z) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.castShadow = true; g.add(o); }; if (kind === 'phone') { put(new THREE.BoxGeometry(.074, .15, .009), m('#2a1c24'), 0, .02, 0); put(new THREE.BoxGeometry(.066, .138, .002), m('#bfe4ff', .55), 0, .02, -.0052); } else { put(new THREE.CylinderGeometry(.036, .026, .062, 20), m('#f6efe6'), 0, .01, 0); put(new THREE.CylinderGeometry(.033, .033, .002, 20), m('#8a4a22'), 0, .036, 0); put(new THREE.TorusGeometry(.02, .005, 8, 20), m('#f6efe6'), .044, .008, 0); } g.visible = false; root.add(g); return (props[kind] = g); }
  const q = new THREE.Quaternion(), spot = new THREE.Vector3(), last = new THREE.Vector3(); let known = false, speed = 0, vy = 0, phase = Math.random(), t = Math.random() * 40, air = 0, still = 0, drop = 0, land = 0, landing = 0,  own = 1, habit = 0, next = 3 + Math.random() * 6, from = ARMS.calm, to = ARMS.calm, blend = 1, look = 0, lookTo = 0, grip = 0, turnRate = 0, lastR = 0, chat = 0, gl = 0, st = null, stw = 0, fixed = null, nod = 0;
  const seed = Math.random() * 9;

  /* thigh, calf and foot from where the ankle should be, relative to the middle of the hips: [forward, outward, height above ground] */
  function leg(s, foot, hip, pitch, w) {
    const n = s > 0 ? '_r' : '_l', dx = foot[0] - hip[0], dy = foot[1] - hip[1], dz = foot[2] - hip[2], d = Math.min(Math.hypot(dx, dy, dz), (L1 + L2) * .998) || .01, u = [dx, dy, dz].map((v) => v / (Math.hypot(dx, dy, dz) || 1)), c = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1), si = Math.sqrt(1 - c * c);
    let px = 1 - u[0] * u[0], py = .1 - u[1] * u[0], pz = -u[2] * u[0]; const pl = Math.hypot(px, py, pz) || 1; px /= pl; py /= pl; pz /= pl;
    const T = [u[0] * c + px * si, u[1] * c + py * si, u[2] * c + pz * si], K = [T[0] * L1, T[1] * L1, T[2] * L1], C = [u[0] * d - K[0], u[1] * d - K[1], u[2] * d - K[2]];
    rig.point('thigh' + n, 'calf' + n, T, s, w); rig.point('calf' + n, 'foot' + n, C, s, w); rig.point('foot' + n, 'ball' + n, [Math.cos(pitch - tilt), .1, Math.sin(pitch - tilt)], s, w); if (tilt) rig.turn('ball' + n, 'side', -tilt * Math.max(0, 1 - Math.max(0, -.49 - pitch) * 1.3), w);
  }
  function arm(s, up, low, w) { const n = s > 0 ? '_r' : '_l'; rig.point('upperarm' + n, 'lowerarm' + n, up, s, w); rig.point('lowerarm' + n, 'hand' + n, low, s, w); }

  /* o.clip: the clip playing underneath; o.quiet: arms are used by something else (a scene); o.sprint; o.talk */
  const lerpS = (a, b, k) => { const n = (x, d = 0) => x == null ? d : x, L = (p, q, d) => mix3(p || d, q || d, k); return { arms: [0, 1, 2, 3].map((i) => L(a.arms && a.arms[i], b.arms && b.arms[i], ARMS.calm[i])), r: L(a.r, b.r, [.035, wide + .028, 0]), l: L(a.l, b.l, [-.03, wide + .028, 0]), ...Object.fromEntries(['hip', 'drop', 'sway', 'turn', 'lean', 'tilt', 'yaw', 'nod', 'side', 'toeR', 'toeL'].map((x) => [x, mix(n(a[x]), n(b[x]), k)])), fist: (k < .5 ? a : b).fist }; };
  function tick(dt, o = {}) {
    if (!dt) return; root.getWorldPosition(spot); const far = spot.distanceTo(stage.eye); t += dt;
    if (!known || spot.distanceTo(last) > 4) { last.copy(spot); lastR = root.rotation.y; known = true; }
    const vx = (spot.x - last.x) / dt, vz = (spot.z - last.z) / dt, rise = (spot.y - last.y) / dt, now = Math.hypot(vx, vz), ahead = now > .1 ? (vx * Math.sin(root.rotation.y) + vz * Math.cos(root.rotation.y)) / now : 1; last.copy(spot);
    speed += (Math.min(now, 11) - speed) * (1 - Math.exp(-dt * 12)); vy += (rise - vy) * (1 - Math.exp(-dt * 25)); const spin = Math.atan2(Math.sin(root.rotation.y - lastR), Math.cos(root.rotation.y - lastR)) / dt; lastR = root.rotation.y; turnRate += (clamp(spin, -9, 9) - turnRate) * (1 - Math.exp(-dt * 8));
    still = Math.abs(rise) < .06 ? still + dt : 0; const flying = spot.y > .14 && still < .16 && !o.quiet && !o.ground; if (flying) { drop = Math.min(drop, rise); if (rise > 1) drop = 0; } else if (air > .5 && drop < -3) { landing = 1; land = clamp(-drop / 13, .35, 1); drop = 0; }
    air += ((flying ? 1 : 0) - air) * (1 - Math.exp(-dt * (flying ? 16 : 20))); landing = Math.max(0, landing - dt / .42); gl += ((flying && stage.glide && stage.hero === root ? 1 : 0) - gl) * (1 - Math.exp(-dt * 9));
    const plain = !o.clip || /^(Idle|Walk|Jump|Talk)$/.test(o.clip) || speed > .5; own += ((plain && !o.quiet ? 1 : 0) - own) * (1 - Math.exp(-dt * 9));
    if (flows.size && far < 40) { const fw = clamp(speed * ahead, -7, 7), up = clamp(rise, -8, 8); pull.set(clamp(turnRate * .016, -.07, .07) - Math.sin(phase * 6.2832) * .012 * step(.2, 1, speed), 0, -fw * .021 - (stage.glide && stage.hero === root ? .06 : 0)); pull.z -= Math.max(0, -up) * .004; for (let i = 0; i < 2; i++) { const h = Math.min(dt, .05) / 2; vel.addScaledVector(tmp.copy(pull).sub(drag), 85 * h).multiplyScalar(Math.exp(-h * 7.5)); drag.addScaledVector(vel, h); } for (const f of flows) f.value.copy(drag);
      if (leans.size && legs.every(Boolean)) { const e = root.matrixWorld.elements, ahead2 = (i) => { const a = legs[i].matrixWorld.elements, c = legs[i + 1].matrixWorld.elements, x = c[12] - a[12], y = c[13] - a[13], z = c[14] - a[14]; return (x * e[8] + z * e[10]) / (Math.hypot(e[8], e[10]) * Math.hypot(x, y, z) || 1); }, d = clamp((ahead2(0) - ahead2(2)) * 1.9, -1, 1); for (const l of leans) l.value = d; } }
    if (tilt && own < .98) { const w0 = 1 - own; rig.face(); rig.shift(0, raise * w0, 0); for (const n of ['_r', '_l']) { rig.turn('foot' + n, 'side', tilt, w0); rig.turn('ball' + n, 'side', -tilt, w0); } }
    if (own < .02 || far > 46) return;
    /* a held pose for photographs and scenes, eased in and out; it can also be a loop of poses */
    if (o.stance) { const S = o.stance, now2 = S.loop ? (() => { const n = S.loop.length, u = (t / (S.beat || 1)) % n, i = Math.floor(u), k = u - i; return lerpS(S.loop[i], S.loop[(i + 1) % n], k * k * (3 - 2 * k)); })() : S; fixed = fixed && stw > .02 ? lerpS(fixed, now2, 1 - Math.exp(-dt * 7)) : lerpS(now2, now2, 1); stw += (1 - stw) * (1 - Math.exp(-dt * 7)); } else stw *= Math.exp(-dt * 7);
    const near = far < 20, v = (o.pace || speed) * big, go = step(.12, .9, v), run = step(1.9, 4.4, v), dash = step(6.2, 7.8, v), w = own, wg = go * (1 - air), hero = who === 'aiko' || !male;
    const S = (.95 + .5 * v) * (hipY / .9), reach = mix(.29, .45, run) * (hipY / .9), duty = Math.min(.64, 2 * reach / S); phase = (phase + dt * Math.max(.7, v) / S) % 1;
    rig.face();
    /* body: bob, lean, sway */
    const c2 = Math.cos(phase * 12.566), s1 = Math.sin(phase * 6.2832), bob = mix(-.012 * c2, .034 * -Math.cos((phase - duty / 2) * 12.566), run) * wg, breathe = Math.sin(t * 1.55 + seed), settle = Math.sin(t * .42 + seed), shiftIdle = (1 - go) * (1 - air) * settle;
    const squat = landing > 0 ? Math.sin(Math.min(1, (1 - landing) * 2.6 + .25) * 1.57) * step(0, .7, landing) * .24 * land : 0, crouch = (mix(.022, .062, run) + dash * .02) * wg + squat * (1 - air) + .008 * (1 - go);
    const sideShift = shiftIdle * .026 + (1 - run) * wg * -s1 * .02; const sf = stw > .01 && fixed ? stw * (1 - go) : 0; const low = sf ? fixed.drop * sf : 0; rig.shift((sideShift + (sf ? fixed.side * sf : 0)) * (rig.face() || 1), (bob - crouch - low + raise) * w, 0); model.updateMatrixWorld(true);
    const lean = (mix(.035, .19, run) + dash * .13) * wg * ahead + squat * .9 + air * .06 * (1 - gl) - (o.talk ? .02 : 0), sway = (1 - run) * wg * (hero ? .085 : .04) * -s1 + shiftIdle * (hero ? .07 : .035);
    rig.turn('pelvis', 'forward', sway * rig.face(), w); rig.turn('spine_01', 'forward', -sway * 1.25 * rig.face(), w); if (go > .02) rig.turn('pelvis', 'up', -mix(.1, .2, run) * Math.sin(phase * 6.2832 + .5) * wg * rig.face(), w);
    if (sf) { rig.turn('pelvis', 'up', fixed.hip * sf * rig.face(), w); rig.turn('pelvis', 'forward', fixed.sway * sf * rig.face(), w); rig.turn('spine_01', 'forward', -fixed.sway * 1.2 * sf * rig.face(), w); rig.turn('spine_02', 'up', fixed.turn * sf * rig.face(), w); rig.turn('spine_01', 'side', fixed.lean * sf, w); }
    rig.turn('spine_01', 'side', lean * .55, w); rig.turn('spine_02', 'side', lean * .45 + breathe * .009 * (1 - go), w); if (go > .02) rig.turn('spine_02', 'up', mix(.17, .4, run) * Math.sin(phase * 6.2832 + .5) * wg * rig.face(), w); if (Math.abs(turnRate) > .2) rig.turn('spine_01', 'forward', clamp(-turnRate * .035, -.16, .16) * go, w);
    /* head stays level and looks around */
    next -= dt; if (next < 0) { next = 4 + Math.random() * 7; habit = Math.random() < .4 ? 0 : Math.floor(Math.random() * habits.length); if (LONG[habits[habit]]) next = LONG[habits[habit]]; from = blend < 1 ? from.map((x, i) => mix3(x, to[i], blend)) : to; to = ARMS[habits[habit]]; blend = 0; lookTo = NOD[habits[habit]] || Math.random() < .5 ? 0 : (Math.random() - .5) * .9; }
    blend = Math.min(1, blend + dt / .8); if (sf) { rig.turn('neck_01', 'up', fixed.yaw * .5 * sf * rig.face(), w); rig.turn('head', 'up', fixed.yaw * .5 * sf * rig.face(), w); rig.turn('head', 'side', fixed.nod * sf, w); rig.turn('head', 'forward', fixed.tilt * sf * rig.face(), w); if (o.stance) lookTo = 0; } look += (lookTo * (1 - go) * (o.talk ? .2 : 1) - look) * (1 - Math.exp(-dt * 3)); nod += (((go < .2 && !sf && air < .1 && !o.talk && NOD[habits[habit]]) || 0) - nod) * (1 - Math.exp(-dt * 4)); if (nod) { rig.turn('neck_01', 'side', nod * .4, w); rig.turn('head', 'side', nod * .6, w); } rig.turn('neck_01', 'side', -lean * .7 + gl * -.18, w); rig.turn('neck_01', 'up', look * .55 + clamp(turnRate * .05, -.3, .3) * go, w); rig.turn('head', 'up', look * .45, w); if (near) rig.turn('head', 'forward', Math.sin(t * .7 + seed) * .02 + sway * .3, w);
    model.updateMatrixWorld(true);
    /* legs */
    const hipH = hipY + raise + (bob - crouch) - low, rise01 = clamp(vy / 7, -1, 1);
    for (const s of [1, -1]) {
      const p = (phase + (s > 0 ? 0 : .5)) % 1, hip = [0, wide - (sideShift + (sf ? fixed.side * sf : 0)) * s, hipH], out = mix(mix(wide * .92 + .012, wide * .42, run), wide + .028, 1 - go);
      let x, y = ankle, pitch = -.49;
      if (p < duty) { const k = p / duty; x = mix(reach, -reach, k); const off = step(.62, 1, k); y += off * mix(.075, .1, run); pitch = mix(-.49 + .42 * (1 - step(0, .2, k)) * (1 - run * .6), -1.25, off); }
      else { const k = (p - duty) / (1 - duty), e = k - Math.sin(k * 6.2832) / 6.2832 * .75; x = mix(-reach, reach, e); const kick = Math.sin(3.1416 * Math.pow(k, .72)); y += mix(.1 * (1 - step(0, .5, k)), 0, 0) * (1 - k) + kick * mix(.085, .36 + dash * .1, run); if (run > .3) x += (kick * -.1 + Math.sin(3.1416 * k) * .06) * run; pitch = mix(-1.25, -.07, step(.1, .85, k)); }
      let idle = [s > 0 ? .035 : -.03, out, ankle], toe = -.49; if (sf) { const f = s > 0 ? fixed.r : fixed.l; idle = mix3(idle, [f[0], f[1], ankle + f[2]], sf); toe -= (s > 0 ? fixed.toeR : fixed.toeL) * sf; } const walk = [x * ahead, mix(out, wide * .5, run) , y], g = mix3(idle, walk, go);
      /* in the air: one knee up while rising, legs trailing on the way down, hanging loosely from the glider */
      if (air > .01) { const up = s > 0 ? [.3, wide * .8, hipH - (L1 + L2) * .62] : [-.2, wide * .8, hipH - (L1 + L2) * .84], down = s > 0 ? [.16, wide * 1.15, hipH - (L1 + L2) * .88] : [-.16, wide * 1.1, hipH - (L1 + L2) * .8], hang = [-.2 - .07 * Math.sin(t * 1.9 + s) - speed * .02, wide * .75, hipH - (L1 + L2) * (.93 + .02 * Math.sin(t * 2.3 + s * 1.6))], a = mix3(mix3(down, up, clamp(rise01 * .7 + .5)), hang, gl); g.splice(0, 3, ...mix3(g, a, air)); pitch = mix(pitch, -1.05, air); }
      const flat = mix(toe, pitch, Math.max(go, air)); leg(s, g, hip, flat, w);
    }
    /* arms */
    chat += ((o.talk ? 1 : 0) - chat) * (1 - Math.exp(-dt * 5)); const b0 = blend * blend * (3 - 2 * blend), free = o.arms === false ? 0 : 1;
    if (free) for (const s of [1, -1]) {
      const i = s > 0 ? 0 : 2, sw = -Math.sin(phase * 6.2832 + .35) * s, ang = (mix(.32, .92, run) + dash * .15) * sw + run * -.12, bend = mix(.24 + .16 * Math.max(0, sw), 1.62, run);
      let up = mix3(mix3(from[i], to[i], b0), [Math.sin(ang), mix(.21, .27, run), -Math.cos(ang)], go), low = mix3(mix3(from[i + 1], to[i + 1], b0), [Math.sin(ang + bend), mix(.0, -.34, run), -Math.cos(ang + bend)], go);
      if (sf) { up = mix3(up, fixed.arms[i], sf); low = mix3(low, fixed.arms[i + 1], sf); }
      if (hero && run < 1 && go > .1) up[1] += .05 * (1 - run);
      if (chat > .02 && go < .4) { const a = Math.sin(t * 2.1 + seed + s) * .5 + .5, c = Math.sin(t * 3.4 + s * 2 + seed), lead = s > 0 ? 1 : .45 + .4 * Math.sin(t * .6); up = mix3(up, [.3 + a * .18, .34, -.86], chat * lead); low = mix3(low, [.82, -.12 + c * .3, .12 + a * .42], chat * lead); }
      if (air > .01) { const lift = clamp(rise01 * .5 + .5), a = mix3([.05, .95, .12 + .1 * Math.sin(t * 9 + s)], [.35, .7, .3], lift), a2 = mix3([.15, .85, .4], [.3, .3, .85], lift), h = [.18, .42, .95], h2 = [.12, -.08, 1]; up = mix3(up, mix3(a, h, gl), air); low = mix3(low, mix3(a2, h2, gl), air); }
      arm(s, up, low, w); if (near) { const y = go > .5 ? 0 : breathe * .012; if (y) rig.turn('clavicle' + (s > 0 ? '_r' : '_l'), 'forward', y * s, w); }
    }
    grip += ((o.fist || sf > .5 && fixed.fist || run > .5 || gl > .5 ? 1 : 0) - grip) * (1 - Math.exp(-dt * 8)); const busy = who === 'aiko' && go < .15 && air < .1 && !sf && !o.talk && !o.hold && own > .9 && blend > .55 && /phone|tea/.test(habits[habit]) ? habits[habit] : ''; for (const k in props) if (k !== busy) props[k].visible = false; if (busy) { const g = prop(busy), h = b.hand_r; h.updateWorldMatrix(true, false); root.updateWorldMatrix(true, false); g.position.copy(root.worldToLocal(h.getWorldPosition(tmp))); const cup = busy === 'tea', sip = cup ? Math.max(0, Math.sin(t * .8)) : 0; g.position.x += cup ? -.0 : .004; g.position.y += cup ? .045 : .05; g.position.z += cup ? .055 : .035; g.rotation.set(cup ? -.1 - sip * .35 : -.75, cup ? .5 : 0, 0); g.visible = true; }
    if (near) for (const f of thumbs) { const m = (o.hold && f.s === 'r' ? 1.2 : busy && f.s === 'r' ? .8 : mix(.18, .9, grip)) * f.much; rig.keep(f.o); f.o.quaternion.slerp(q.setFromAxisAngle(f.axis, m).premultiply(f.rest), w); }
    if (near) for (const f of fingers) { const m = (o.hold && f.s === 'r' ? 1.7 : busy && f.s === 'r' ? 1.05 : mix(.42, 1.25, grip) + chat * .1 * Math.sin(t * 2 + f.much * 5)) * f.much; rig.keep(f.o); f.o.quaternion.slerp(q.setFromAxisAngle(f.axis, m).premultiply(f.rest), w); }
    model.updateMatrixWorld(true);
  }
  return { step: tick, reflow, stop() { for (const k in props) root.remove(props[k]); }, get landed() { return landing > .9 ? land : 0; }, get speed() { return speed; }, get phase() { return phase; } };
}
