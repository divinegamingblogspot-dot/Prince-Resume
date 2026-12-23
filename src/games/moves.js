/* Keyframed fighting moves for every rigged character. A move is a length in seconds and a list of frames [time 0-1, pose].
   In a pose, ru/rl/lu/ll aim the right and left upper and lower arm, tr/cr/tl/cl the thighs and calves, each as
   [forward, outward, up] seen from the character. twist turns the shoulders, lean bends forward, sink lowers the body. */
import * as THREE from 'three';

const REST = { ru: [.1, .32, -.94], rl: [.35, .1, -.9], lu: [.05, .32, -.94], ll: [.3, .1, -.9] };
export const MOVES = {
  slash1: [.44, [[0, { ...REST }], [.25, { ru: [-.35, .8, .5], rl: [-.6, .3, .75], lu: [.5, .3, -.6], ll: [.8, -.2, .1], twist: -.65, lean: -.06 }], [.5, { ru: [.95, .15, .05], rl: [1, -.35, -.05], lu: [-.3, .6, -.6], ll: [-.2, .4, -.8], twist: .5, lean: .22 }], [.7, { ru: [.55, -.6, -.35], rl: [.3, -.95, -.2], lu: [-.4, .6, -.6], ll: [-.3, .3, -.8], twist: .75, lean: .24 }], [1, { ...REST }]]],
  slash2: [.42, [[0, { ru: [.4, -.6, -.2], rl: [.1, -1, 0], twist: .6, lean: .15 }], [.45, { ru: [.9, .35, .15], rl: [.8, .7, .1], lu: [.2, .5, -.7], ll: [.6, 0, -.3], twist: -.35, lean: .18 }], [.7, { ru: [.1, 1, .15], rl: [-.3, 1, .2], lu: [.4, .3, -.7], ll: [.8, -.2, -.1], twist: -.7, lean: .1 }], [1, { ...REST }]]],
  slash3: [.62, [[0, { ...REST }], [.35, { ru: [.1, .25, 1], rl: [-.5, 0, .9], lu: [.15, .2, 1], ll: [-.45, 0, .9], lean: -.22, sink: -.03 }], [.55, { ru: [1, .1, .1], rl: [1, -.1, -.35], lu: [.95, .05, .05], ll: [1, -.1, -.4], lean: .42, sink: .1, tr: [.5, .1, -.85], cr: [-.1, 0, -1], tl: [-.35, .1, -.9], cl: [-.45, 0, -.85] }], [.8, { ru: [.7, .05, -.7], rl: [.8, -.1, -.6], lu: [.7, .05, -.7], ll: [.8, -.1, -.6], lean: .46, sink: .12, tr: [.5, .1, -.85], cr: [-.1, 0, -1], tl: [-.35, .1, -.9], cl: [-.45, 0, -.85] }], [1, { ...REST }]]],
  thrust: [.4, [[0, { ...REST }], [.3, { ru: [-.55, .4, -.5], rl: [.75, .1, .1], lu: [.9, .1, -.1], ll: [1, -.1, .1], twist: -.55, lean: .02 }], [.5, { ru: [1, .05, -.05], rl: [1, 0, 0], lu: [-.4, .5, -.7], ll: [-.3, .2, -.9], twist: .65, lean: .26, sink: .08, tr: [.6, .05, -.8], cr: [0, 0, -1], tl: [-.45, .1, -.85], cl: [-.5, 0, -.8] }], [.75, { ru: [1, .05, -.05], rl: [1, 0, 0], twist: .55, lean: .22, sink: .06 }], [1, { ...REST }]]],
  shoot: [.5, [[0, { ...REST }], [.35, { lu: [1, .05, .1], ll: [1, 0, .1], ru: [.2, .9, .15], rl: [.85, -.6, .1], twist: -.45 }], [.6, { lu: [1, .05, .1], ll: [1, 0, .1], ru: [-.3, 1, .1], rl: [-.2, .8, .5], twist: -.6, lean: -.05 }], [1, { ...REST }]]],
  cast: [.8, [[0, { ...REST }], [.3, { ru: [.35, .5, .75], rl: [.3, -.1, 1], lu: [.35, .5, .75], ll: [.3, -.1, 1], lean: -.16, head: -.2 }], [.6, { ru: [.95, .25, .25], rl: [1, .1, .2], lu: [.95, .25, .25], ll: [1, .1, .2], lean: .16 }], [1, { ...REST }]]],
  guard: [1, [[0, { ru: [.75, .15, -.45], rl: [.45, -.7, .75], lu: [.7, .2, -.5], ll: [.55, -.5, .7], lean: .12, sink: .08, tr: [.35, .2, -.9], cr: [-.25, 0, -.95], tl: [.2, .3, -.9], cl: [-.3, 0, -.95] }], [1, { ru: [.75, .15, -.45], rl: [.45, -.7, .75], lu: [.7, .2, -.5], ll: [.55, -.5, .7], lean: .12, sink: .08, tr: [.35, .2, -.9], cr: [-.25, 0, -.95], tl: [.2, .3, -.9], cl: [-.3, 0, -.95] }]]],
  ready: [1, [[0, { ru: [.35, .4, -.75], rl: [.85, -.05, .1], lu: [.4, .35, -.75], ll: [.8, -.35, .15], twist: -.15, lean: .08, sink: .05, tr: [.3, .15, -.93], cr: [-.2, 0, -.97], tl: [-.2, .2, -.95], cl: [-.35, 0, -.92] }], [1, { ru: [.35, .4, -.72], rl: [.85, -.05, .16], lu: [.4, .35, -.72], ll: [.8, -.35, .2], twist: -.15, lean: .08, sink: .06, tr: [.3, .15, -.93], cr: [-.2, 0, -.97], tl: [-.2, .2, -.95], cl: [-.35, 0, -.92] }]]],
  dodge: [.36, [[0, { ...REST }], [.4, { ru: [-.6, .5, -.4], rl: [-.7, .1, -.5], lu: [-.6, .5, -.4], ll: [-.7, .1, -.5], lean: .5, sink: .2, tr: [.75, .1, -.5], cr: [-.6, 0, -.8], tl: [.4, .1, -.8], cl: [-.8, 0, -.5] }], [1, { ...REST }]]],
  hit: [.34, [[0, { ...REST }], [.3, { ru: [.5, .7, -.2], rl: [.4, .5, .4], lu: [.5, .7, -.2], ll: [.4, .5, .4], lean: -.36, twist: .3, head: .3, sink: .05 }], [1, { ...REST }]]],
  stagger: [.9, [[0, { ...REST }], [.2, { ru: [-.2, .9, -.1], rl: [.2, .6, -.6], lu: [-.2, .9, -.1], ll: [.2, .6, -.6], lean: -.4, twist: -.35, head: .35 }], [.6, { ru: [.4, .3, -.8], rl: [.3, -.1, -.9], lu: [.4, .3, -.8], ll: [.3, -.1, -.9], lean: .45, sink: .14, head: .3, tr: [.4, .2, -.85], cr: [-.4, 0, -.9], tl: [.3, .2, -.9], cl: [-.4, 0, -.9] }], [1, { ...REST }]]],
  kneel: [1, [[0, { ru: [.7, .1, -.7], rl: [.35, -.2, -.9], lu: [.3, .35, -.85], ll: [.5, -.4, -.7], lean: .34, head: .32, sink: .46, tr: [.98, .08, -.12], cr: [.05, 0, -1], tl: [-.05, .1, -1], cl: [-1, 0, -.12] }], [1, { ru: [.7, .1, -.7], rl: [.35, -.2, -.9], lu: [.3, .35, -.85], ll: [.5, -.4, -.7], lean: .37, head: .34, sink: .46, tr: [.98, .08, -.12], cr: [.05, 0, -1], tl: [-.05, .1, -1], cl: [-1, 0, -.12] }]]],
  cheer: [1.1, [[0, { ...REST }], [.25, { ru: [.1, .35, 1], rl: [0, .05, 1], lu: [.2, .5, -.6], ll: [.5, -.5, -.1], lean: -.1, head: -.18 }], [.5, { ru: [.25, .4, .9], rl: [.3, .2, 1], lu: [.2, .5, -.6], ll: [.5, -.5, -.1], lean: -.04 }], [.75, { ru: [.1, .35, 1], rl: [0, .05, 1], lu: [.2, .5, -.6], ll: [.5, -.5, -.1], lean: -.1, head: -.18 }], [1, { ...REST }]]],
  bow: [1.4, [[0, { ...REST }], [.4, { ru: [.5, .1, -.8], rl: [.5, -.8, -.1], lu: [-.3, .4, -.85], ll: [-.5, .2, -.8], lean: .62, head: .3 }], [.7, { ru: [.5, .1, -.8], rl: [.5, -.8, -.1], lu: [-.3, .4, -.85], ll: [-.5, .2, -.8], lean: .62, head: .3 }], [1, { ...REST }]]],
  tiptoe: [1, [[0, { tr: [0, .1, -1], cr: [-.08, 0, -1] }], [1, { tr: [.06, .1, -1], cr: [-1, .05, -.3] }]]],
  plunge: [.5, [[0, { ru: [.1, .25, 1], rl: [-.4, 0, .95], lu: [.15, .2, 1], ll: [-.4, 0, .95], lean: -.1, tr: [.7, .1, -.6], cr: [-.5, 0, -.85], tl: [.5, .1, -.8], cl: [-.8, 0, -.5] }], [1, { ru: [.7, .05, -.7], rl: [.75, -.1, -.65], lu: [.7, .05, -.7], ll: [.75, -.1, -.65], lean: .4, sink: .22, tr: [.7, .15, -.6], cr: [-.4, 0, -.9], tl: [.1, .2, -.95], cl: [-.7, 0, -.7] }]]],
  point: [1.2, [[0, { ...REST }], [.25, { ru: [1, .1, .1], rl: [1, 0, .12], twist: .25, lean: .06 }], [.8, { ru: [1, .1, .1], rl: [1, 0, .12], twist: .25, lean: .06 }], [1, { ...REST }]]]
};
const LIMBS = { ru: ['upperarm_r', 'lowerarm_r'], rl: ['lowerarm_r', 'hand_r'], lu: ['upperarm_l', 'lowerarm_l'], ll: ['lowerarm_l', 'hand_l'], tr: ['thigh_r', 'calf_r'], cr: ['calf_r', 'foot_r'], tl: ['thigh_l', 'calf_l'], cl: ['calf_l', 'foot_l'] };
const ORDER = ['ru', 'rl', 'lu', 'll', 'tr', 'cr', 'tl', 'cl'], UP = new THREE.Vector3(0, 1, 0);
const a = new THREE.Vector3(), b = new THREE.Vector3(), dir = new THREE.Vector3(), q = new THREE.Quaternion(), pq = new THREE.Quaternion(), bq = new THREE.Quaternion(), f = new THREE.Vector3(), side = new THREE.Vector3();

/* root is the group that turns with the character (facing its own +z); model is the loaded body inside it */
export function makeRig(root, model) {
  const bone = {}; for (const n of ['spine_01', 'spine_02', 'neck_01', 'hand_r', 'hand_l', ...new Set(Object.values(LIMBS).flat())]) bone[n] = model.getObjectByName(n);
  if (!bone.upperarm_r || !bone.spine_01) return null;
  const saved = []; let base = null, sideR = 0;
  const keep = (n) => saved.push([n, n.quaternion.clone()]);
  function restore() { for (let i = saved.length - 1; i >= 0; i--) saved[i][0].quaternion.copy(saved[i][1]); saved.length = 0; if (base !== null) { model.position.y = base; base = null; } }
  function turn(n, axis, angle, w) { if (!n || !angle) return; keep(n); n.parent.getWorldQuaternion(pq); q.setFromAxisAngle(axis, angle * w); bq.copy(pq).invert().multiply(q).multiply(pq); n.quaternion.premultiply(bq); }
  function aim(n, child, to, w) {
    if (!n || !child) return; n.updateWorldMatrix(true, false); child.updateWorldMatrix(false, false); n.getWorldPosition(a); child.getWorldPosition(b); b.sub(a).normalize();
    q.setFromUnitVectors(b, to); n.parent.getWorldQuaternion(pq); n.getWorldQuaternion(bq); bq.premultiply(q).premultiply(pq.invert()); keep(n); n.quaternion.slerp(bq, w);
  }
  /* k runs 0 to 1 through the move; w fades the whole thing in or out over the walking animation */
  function play(name, k, w = 1) {
    const move = MOVES[name]; if (!move) return; const fr = move[1]; k = Math.max(0, Math.min(1, k)); let i = 0; while (i < fr.length - 2 && k > fr[i + 1][0]) i++;
    const [t0, p0] = fr[i], [t1, p1] = fr[i + 1], u = Math.max(0, Math.min(1, (k - t0) / (t1 - t0 || 1))), s = u * u * (3 - 2 * u), num = (key) => (p0[key] || 0) + ((p1[key] || 0) - (p0[key] || 0)) * s;
    root.updateWorldMatrix(true, false); root.getWorldQuaternion(q); f.set(0, 0, 1).applyQuaternion(q).setY(0).normalize(); side.set(f.z, 0, -f.x);
    if (!sideR) { bone.upperarm_r.updateWorldMatrix(true, false); bone.upperarm_r.getWorldPosition(a); root.getWorldPosition(b); sideR = Math.sign(a.sub(b).dot(side)) || -1; }
    const sink = num('sink'); if (sink) { base = model.position.y; model.position.y -= sink * w; model.updateMatrixWorld(true); }
    const right = b.copy(side).clone(); turn(bone.spine_01, right, num('lean') * .6, w); turn(bone.spine_02, UP, -sideR * num('twist'), w); turn(bone.spine_02, right, num('lean') * .4, w); turn(bone.neck_01, right, num('head'), w);
    model.updateMatrixWorld(true);
    for (const key of ORDER) { const from = p0[key], to = p1[key]; if (!from && !to) continue; const x = key[1] === 'r' || key[0] === 'r' ? sideR : -sideR, A = from || to, B = to || from, d = [0, 1, 2].map((n) => A[n] + (B[n] - A[n]) * s);
      dir.copy(f).multiplyScalar(d[0]).addScaledVector(side, d[1] * x).addScaledVector(UP, d[2]).normalize(); const [n, c] = LIMBS[key]; aim(bone[n], bone[c], dir, w * (from && to ? 1 : from ? 1 - s : s)); }
  }
  /* put a weapon (blade along +z) in the right hand; it lives in root so it is easy to add and remove */
  function hold(mesh) {
    if (!mesh) return; bone.lowerarm_r.updateWorldMatrix(true, false); bone.hand_r.updateWorldMatrix(false, false); bone.lowerarm_r.getWorldPosition(a); bone.hand_r.getWorldPosition(b); dir.copy(b).sub(a).normalize();
    root.updateWorldMatrix(true, false); root.getWorldQuaternion(q); f.set(0, 0, 1).applyQuaternion(q); dir.multiplyScalar(.8).addScaledVector(f, .55).normalize(); q.invert(); dir.applyQuaternion(q);
    mesh.position.copy(root.worldToLocal(b.addScaledVector(f, .02))); mesh.quaternion.setFromUnitVectors(f.set(0, 0, 1), dir);
  }
  return { play, restore, hold };
}
export const moveLength = (name) => (MOVES[name] ? MOVES[name][0] : .4);
