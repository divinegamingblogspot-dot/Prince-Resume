import { aikoMotion } from './aiko-fx.js';
/* Aiko's Quest: characters, a ten-step quest line, choices and affectionate scenes (hugs and a kiss between adults). */
import { AGE } from './conf.js';
import * as THREE from 'three';
import { toon } from './gfx.js';
import { makeRig } from './moves.js';
import { recolor } from './look.js';
import { makeStride, stage } from './stride.js';
import { use, stepFor } from './lod.js';
import { opts } from './opts.js';
import { actTwo } from './act2.js';
import { actThree } from './act3.js';
import { posePair } from './poses.js';
import { createScenes } from './scenes.js';
import { actFour } from './act4.js';
import { actFive } from './plus/act5.js';
import { actSix } from './plus/act6.js';
import { actSeven } from './plus/act7.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

/* a proper 3D body for some characters: loads over the simple figure, which stays until it arrives */
const BODY3D = { rin: 1.72, kael: 1.86, vex: 1.76, taro: 1.84, nila: 1.7, bram: 1.95, sora: 1.75, ashen: 1.73, lumi: 1.71, orin: 1.9, zia: 1.68, marisol: 1.78, kazan: 1.96, rhea: 1.73, dorian: 1.85, mei: 1.66, suri: 1.69 };
/* townspeople share a cast body, with their own hair and clothes: [body, height, hair, top, legs] */
const FOLK = { mira: ['mei', 1.62, '#d9d4e8', '#4a69bd', '#32406e'], nadim: ['bram', 1.8, '#2a1a10', '#c58a3d', '#5a3d22'], elin: ['suri', 1.68, '#e8d7a8', '#3a6ea5', '#2a4466'],
  juno: ['zia', 1.7, '#46e0ff', '#1d1f3a', '#10131f'], garron: ['kazan', 1.94, '#d8d8d8', '#3a2620', '#20120e'], willow: ['rhea', 1.7, '#7fbf6a', '#4c7a3a', '#3b2f22'], oriel: ['orin', 1.86, '#f4f0ff', '#2c4a86', '#1c2440'],
  pia: ['lumi', 1.6, '#c4562c', '#e8b23a', '#4a3322'], samir: ['dorian', 1.78, '#1a1210', '#2f7f74', '#2b2118'], hale: ['taro', 1.8, '#7b7f8a', '#6b4a8a', '#2a2438'], rook: ['ashen', 1.72, '#ff3d9a', '#14182c', '#10121c'],
  brisa: ['nila', 1.68, '#3a1d14', '#c0413a', '#2a1a14'], tamsin: ['mei', 1.6, '#b9b9c4', '#7a5a3a', '#3a2c20'], finch: ['sora', 1.74, '#e2763a', '#e9e4d6', '#35507a'],
  caspian: ['dorian', 1.83, '#6b4a34', '#3d5a4a', '#2a2620'], isolde: ['marisol', 1.82, '#dfe6ff', '#27406b', '#141d33'], nyx: ['vex', 1.77, '#241a33', '#4a1a6e', '#120a1a'], ren: ['orin', 1.88, '#ffd9a0', '#7a2436', '#2a1014'], neve: ['sora', 1.74, '#f4fbff', '#8fc8ea', '#33506e'],
  /* the crowd at Low Tide and on the roof, see rooms.js */
  leon: ['dorian', 1.84, '#3a2416', '#20406a', '#14182a'], noor: ['mei', 1.68, '#171018', '#0f7f7a', '#1a1c34'], dax: ['bram', 1.88, '#e9e4f2', '#2a1740', '#120c1e'], ines: ['marisol', 1.74, '#7a2e1d', '#c2365c', '#2a1224'], theo: ['taro', 1.83, '#8a6a45', '#3c4a3a', '#23262e'], yara: ['nila', 1.7, '#141018', '#d98a2b', '#2b1f3a'],
  /* the Moonwell Isles, and a trader who is only passing through */
  selene: ['suri', 1.74, '#eef2ff', '#3a4f9c', '#1f2a55'], odile: ['zia', 1.69, '#5f4a9c', '#8c6ad0', '#2a2148'], barnaby: ['bram', 1.86, '#a9aeb9', '#3f6a7a', '#2a3038'], tobin: ['taro', 1.8, '#7a5a3a', '#3f8a6a', '#3a2c20'],
  /* the reader of the Sunken Archive */
  marlo: ['orin', 1.84, '#dfe9ee', '#2f6f7a', '#24404c'] };
export function give3D(person, id, load, tint) {
  const folk = FOLK[id], body = folk ? folk[0] : id;
  if (!BODY3D[body] || !load || person.asked) return; person.asked = true;
  load('/models/cast/' + body + '.glb', (m, clips) => {
    if (folk) m.traverse((o) => { if (!o.isMesh || !o.material) return; const n = o.material.name, c = /^Hair$|tuft/.test(n) ? folk[2] : /_Top$|_cape$/.test(n) ? folk[3] : /_Legs$/.test(n) ? folk[4] : null;
      if (c && !o.userData.outline) recolor(o, c); });
    const tall = folk ? folk[1] : BODY3D[id];
    const bb = new THREE.Box3().setFromObject(m), h = bb.max.y - bb.min.y; if (h > .01) { m.scale.multiplyScalar(tall / h); m.position.y = -bb.min.y * tall / h; }
    if (tint) m.traverse((o) => { if (o.isMesh && !o.userData.outline && o.material && /npc|top|coat|trim|cloth|fabric/i.test(o.material.name)) recolor(o, tint); });
    person.body.visible = false; person.g.scale.setScalar(1); person.g.add(m); const mixer = new THREE.AnimationMixer(m), act = {};
    for (const c of clips) act[c.name] = mixer.clipAction(c);
    let cur = act.Idle; if (cur) cur.play();
    const life = aikoMotion(m), rig = makeRig(person.g, m);
    /* a clip underneath, and optionally a fighting move (k = 0 to 1 through it, w = how strongly) on top */
    const gait = makeStride(person.g, m, rig), lines = [], skins = []; m.traverse((o) => { if (o.userData.outline) lines.push(o); else if (o.isSkinnedMesh) skins.push(o); }); let far = false, body = 0;
    person.m = { model: m, life, rig, gait, step(dt, name, move, k, w) { const a = act[name === 'Walk' || name === 'Talk' && rig ? 'Idle' : name] || act.Idle; if (a && a !== cur) { a.reset().fadeIn(.2).play(); if (cur) cur.fadeOut(.2); cur = a; } if (rig) rig.restore(); life.restore(); if (stage.hero) life.watch(person.mind && person.mind.look ? person.mind.look : person.g.position.distanceToSquared(stage.hero.position) < 42 ? stage.head : null); { const d = person.g.position.distanceToSquared(stage.eye), f = far ? d > 380 : d > 480; if (f !== far) { far = f; for (const o of lines) o.visible = !far && !stage.lite; } const b = stepFor(stage.lite ? d * 1.7 : d, body); if (b !== body) use(skins, body = b); if (person.g.userData.unseen && d > 200) { mixer.update(dt); return; } } mixer.update(dt); life.apply(dt, person.g); gait.step(dt, { mocap: opts().mocap && !!stage.hero && person.g.position.distanceToSquared(stage.hero.position) < 170, clip: name, talk: name === 'Talk', ...(person.mind ? person.mind.body : null), quiet: person.pose && person.pose !== 'idle' && !person.walk, hold: !!person.blade }); if (move && rig) rig.play(move, k, w); gait.flex(dt, !!person.blade); } };
  }, () => (person.g.visible ? person.g.getWorldPosition(new THREE.Vector3()) : null));
}

/* turn the arms and head of a rigged figure towards a partner for a hug or a kiss */
/* hand-holding, dancing, sitting, cuddling, whispering and the lighter kisses, posed on the real skeleton.
   role is 'hero' or 'partner'; other is where the second person stands. */
const EYES = /^(wave|highfive|shake|joke|snack|toast|coffee|game|tea|groove)$/;
export function pose2(root, k, kind, role, other, closed, o = {}) {
  const a = V(0, 0, 0), b = V(0, 0, 0), q = new THREE.Quaternion(), pq = new THREE.Quaternion(), bq = new THREE.Quaternion(), at = V(0, 0, 0), turn = new THREE.Quaternion();
  root.updateWorldMatrix(true, true); root.getWorldPosition(at); root.getWorldQuaternion(turn);
  const f = V(0, 0, 1).applyQuaternion(turn).setY(0).normalize(), right = V(f.z, 0, -f.x), near = Math.sign(V(other.x - at.x, 0, other.z - at.z).dot(right)) || 1;
  const aim = (name, child, dir) => { const bone = root.getObjectByName(name), c = root.getObjectByName(child); if (!bone || !c) return;
    bone.updateWorldMatrix(true, true); bone.getWorldPosition(a); c.getWorldPosition(b); b.sub(a).normalize(); q.setFromUnitVectors(b, dir.clone().normalize());
    bone.parent.getWorldQuaternion(pq); bone.getWorldQuaternion(bq); bq.premultiply(q); bq.premultiply(pq.invert()); bone.quaternion.slerp(bq, k); };
  const dirOf = (fw, side, up) => f.clone().multiplyScalar(fw).addScaledVector(right, side).addScaledVector(UP, up);
  const arm = (side, upper, lower) => { const u = root.getObjectByName('upperarm_' + side); if (!u) return; aim('upperarm_' + side, 'lowerarm_' + side, upper); aim('lowerarm_' + side, 'hand_' + side, lower); };
  const sideOf = (s) => { const u = root.getObjectByName('upperarm_' + s); if (!u) return 1; u.getWorldPosition(a); return Math.sign(a.sub(at).dot(right)) || 1; };
  const head = (fw, side) => aim('neck_01', 'head', UP.clone().addScaledVector(f, fw).addScaledVector(right, side));
  /* standing face to face, everyone looks into the other one's eyes, whatever the difference in height */
  const level = () => { const m = root.getObjectByName('head'), h = o.other && o.other.getObjectByName && o.other.getObjectByName('head'); if (!m || !h) return .17; m.getWorldPosition(a); h.getWorldPosition(b); return Math.max(0, Math.min(.42, .17 - (b.y - a.y) * .7)); }, gaze = EYES.test(kind) ? level() : 0;
  /* the evening scenes have poses of their own */
  const spine = (fw, side) => aim('spine_01', 'spine_03', UP.clone().addScaledVector(f, fw).addScaledVector(right, side)), sit = (tf, tu, cf, cu, out = .08) => { for (const s of ['l', 'r']) { const x = sideOf(s); aim('thigh_' + s, 'calf_' + s, dirOf(tf, x * out, tu)); aim('calf_' + s, 'foot_' + s, dirOf(cf, 0, cu)); } };
  /* bend one arm so the wrist lands exactly on a point; the elbow points along pole */
  const reach = (s, to, pole) => { const u = root.getObjectByName('upperarm_' + s), l = root.getObjectByName('lowerarm_' + s), h = root.getObjectByName('hand_' + s); if (!u || !l || !h) return; u.updateWorldMatrix(true, true); const A = u.getWorldPosition(V(0, 0, 0)), L1 = l.getWorldPosition(b).distanceTo(A), L2 = h.getWorldPosition(V(0, 0, 0)).distanceTo(b), line = to.clone().sub(A), d = Math.min(line.length(), (L1 + L2) * .995) || .01; line.normalize();
    const c = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))), bend = pole.clone().addScaledVector(line, -pole.dot(line)).normalize(), up = line.clone().multiplyScalar(c).addScaledVector(bend, Math.sqrt(1 - c * c)); arm(s, up, line.multiplyScalar(d).addScaledVector(up, -L1)); };
  /* where a bone is, on this person or on the other one; plain figures without bones get a fair guess */
  const HIGH = { head: 1.62, neck_01: 1.5, spine_03: 1.2, spine_02: 1.1, pelvis: .95 }, bone = (g, n) => { const h = g && g.getObjectByName && g.getObjectByName(n), v = V(0, 0, 0); if (h) return h.getWorldPosition(v); if (g && g.position) v.copy(g.position); v.y += HIGH[n] || 1.4; return v; };
  if (posePair({ dirOf, arm, sideOf, head: gaze ? (fw, side) => head(fw + gaze, side) : head, spine, sit, near, reach, root, V, hold: o.hold || V(at.x, at.y + 1.1, at.z), lean: o.lean || 1, k2: o.k2 == null ? 1 : o.k2, win: o.win, view: o.side ? Math.sign(o.side.dot(right)) || 1 : 1, own: (n) => bone(root, n), their: (n) => bone(o.other, n) }, kind, role, o.t || 0)) {
    const tt = o.t || 0, shut = closed && ((kind === 'shoulderlean' && role === 'hero') || kind === 'backhug' || kind === 'temple' || kind === 'neck' || kind === 'blanket' && role === 'hero' || (kind === 'nose' && tt < 6) || (kind === 'sidehug' && tt % 6 > 1.4 && tt % 6 < 3) || (/^(serenade|waist)$/.test(kind) && role === 'hero' && Math.sin(tt * .5) > .2)) ? 1 : 0, pout = (kind === 'temple' || kind === 'neck') && role === 'partner' ? (o.k2 || 0) : 0;
    if (shut || pout > .6) root.traverse((m) => { const d = m.morphTargetDictionary; if (!d) return; if (shut && d.Blink != null) m.morphTargetInfluences[d.Blink] = 1; if (pout > .6 && d.Kiss != null) m.morphTargetInfluences[d.Kiss] = 1; }); return;
  }
  if (kind === 'sit' || kind === 'cuddle') for (const s of ['l', 'r']) { const x = sideOf(s); aim('thigh_' + s, 'calf_' + s, dirOf(1, x * .08, -.08)); aim('calf_' + s, 'foot_' + s, dirOf(.08, 0, -1)); }
  for (const s of ['l', 'r']) {
    const x = sideOf(s), inner = x === near;
    if (kind === 'hands') { if (inner) arm(s, dirOf(.05, x * .42, -.9), dirOf(.12, x * .55, -.82)); }
    else if (kind === 'sit') arm(s, dirOf(.15, x * .2, -.95), dirOf(.75, -x * .12, -.45));
    else if (kind === 'cuddle') { if (inner) arm(s, dirOf(-.25, x * .85, -.2), dirOf(.35, x * .8, -.15)); else arm(s, dirOf(.35, x * .15, -.9), dirOf(.5, -x * .8, -.1)); }
    else if (kind === 'dance') { if ((role === 'hero') === (x > 0)) arm(s, dirOf(.5, x * .75, -.25), dirOf(.45, x * .15, .85)); else arm(s, dirOf(.85, x * .25, -.3), dirOf(.55, -x * .75, role === 'hero' ? .25 : -.2)); }
    else if (kind === 'whisper') { if (role === 'hero' && x === near) arm(s, dirOf(.35, x * .2, -.85), dirOf(.45, -x * .35, .8)); }
    else if (kind === 'hand') { if (role === 'partner' && x > 0) arm(s, dirOf(.75, x * .1, -.62), dirOf(1, -x * .2, .05)); if (role === 'hero' && x < 0) arm(s, dirOf(.8, x * .05, -.55), dirOf(.95, -x * .15, -.1)); }
    else if (role === 'hero') arm(s, dirOf(.6, x * .35, -.7), dirOf(.55, -x * .6, -.1));
  }
  if (kind === 'cuddle') head(.05, near * (role === 'hero' ? .5 : .3));
  else if (kind === 'sit') head(.04, near * .12);
  else if (kind === 'hands') head(.02, near * .14);
  else if (kind === 'whisper') head(role === 'hero' ? .42 : .08, near * (role === 'hero' ? .42 : .22));
  else if (kind === 'forehead') head(role === 'hero' ? .32 : .14, 0);
  else if (kind === 'cheek') head(role === 'hero' ? .34 : .05, role === 'hero' ? .34 : -.14);
  else if (kind === 'hand') head(role === 'hero' ? .75 : .05, 0);
  else head(.14, .18);
  if (closed) { const lips = (kind === 'cheek' || kind === 'forehead' || kind === 'hand') && role === 'hero';
    root.traverse((o) => { const m = o.morphTargetDictionary; if (!m) return; if (m.Blink != null && kind !== 'dance' && kind !== 'whisper') o.morphTargetInfluences[m.Blink] = 1; if (lips && m.Kiss != null) o.morphTargetInfluences[m.Kiss] = 1; if (m.Smile != null && (kind === 'dance' || kind === 'hands' || kind === 'sit')) o.morphTargetInfluences[m.Smile] = .8; }); }
}

export function embrace(root, k, kissing, closed, w = 1, tilt = 1) {
  const a = V(0, 0, 0), b = V(0, 0, 0), q = new THREE.Quaternion(), pq = new THREE.Quaternion(), bq = new THREE.Quaternion(), at = V(0, 0, 0);
  root.updateWorldMatrix(true, true); root.getWorldPosition(at);
  const turn = new THREE.Quaternion(); root.getWorldQuaternion(turn);
  const f = V(0, 0, 1).applyQuaternion(turn).setY(0).normalize(), right = V(f.z, 0, -f.x);
  const aim = (name, child, dir) => { const bone = root.getObjectByName(name), c = root.getObjectByName(child); if (!bone || !c) return;
    bone.updateWorldMatrix(true, true); bone.getWorldPosition(a); c.getWorldPosition(b); b.sub(a).normalize(); q.setFromUnitVectors(b, dir.clone().normalize());
    bone.parent.getWorldQuaternion(pq); bone.getWorldQuaternion(bq); bq.premultiply(q); bq.premultiply(pq.invert()); bone.quaternion.slerp(bq, k); };
  for (const side of ['l', 'r']) {
    const u = root.getObjectByName('upperarm_' + side); if (!u) return;
    u.getWorldPosition(a); const s = Math.sign(a.sub(at).dot(right)) || 1;
    aim('upperarm_' + side, 'lowerarm_' + side, f.clone().multiplyScalar(kissing ? .55 : .9).addScaledVector(right, s * .45).addScaledVector(UP, kissing ? -.7 : -.12));
    aim('lowerarm_' + side, 'hand_' + side, f.clone().multiplyScalar(.6).addScaledVector(right, -s * .85).addScaledVector(UP, kissing ? -.1 : .05));
  }
  aim('neck_01', 'head', UP.clone().addScaledVector(f, kissing ? .06 + .28 * w : .16).addScaledVector(right, kissing ? .04 + .18 * w * tilt : .3));
  if (closed) root.traverse((o) => { const m = o.morphTargetDictionary; if (!m) return; if (m.Blink != null) o.morphTargetInfluences[m.Blink] = 1; if (kissing && m.Kiss != null) o.morphTargetInfluences[m.Kiss] = 1; });
}

/* the lips are the vertices the Kiss shape moves most; measure them as posed, so any two heights and faces meet exactly */
function lipsOf(root) {
  if (root.userData.lips !== undefined) return root.userData.lips;
  let found = null;
  root.traverse((o) => { if (found || !o.isMesh || o.userData.outline || !/Skin/.test(o.material.name)) return;
    const i = o.morphTargetDictionary && o.morphTargetDictionary.Kiss, d = i != null && o.geometry.morphAttributes.position[i]; if (!d) return;
    const base = o.geometry.attributes.position, size = new Float32Array(d.count), v = V(0, 0, 0); let max = 0;
    for (let n = 0; n < d.count; n++) { v.fromBufferAttribute(d, n); if (!o.geometry.morphTargetsRelative) v.x -= base.getX(n), v.y -= base.getY(n), v.z -= base.getZ(n); size[n] = v.length(); max = Math.max(max, size[n]); }
    if (!max) return;
    const ids = []; for (let n = 0; n < d.count; n++) { size[n] /= max; if (size[n] > .5) ids.push(n); }
    o.geometry.setAttribute('lip', new THREE.BufferAttribute(size, 1)); found = { mesh: o, ids }; });
  return (root.userData.lips = found);
}
/* the foremost point of the lips, in world space */
export function lipPoint(root, fw) {
  const l = lipsOf(root); if (!l) return null;
  root.updateWorldMatrix(true, true);
  const p = V(0, 0, 0), sum = V(0, 0, 0); let front = -1e9;
  for (const i of l.ids) { l.mesh.getVertexPosition(i, p).applyMatrix4(l.mesh.matrixWorld); sum.add(p); front = Math.max(front, p.dot(fw)); }
  sum.divideScalar(l.ids.length); return sum.addScaledVector(fw, front - sum.dot(fw));
}
/* soft rose colour and a wet-look highlight on the lips, only while a kiss is on screen */
export const gloss = { value: 0 };
export function glossLips(root) {
  const l = lipsOf(root); if (!l || l.mesh.material.userData.gloss) return;
  const m = l.mesh.material, before = m.onBeforeCompile, key = m.customProgramCacheKey(); m.userData.gloss = true;
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.uniforms.lipGloss = gloss;
    s.vertexShader = 'attribute float lip; varying float vLip;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vLip = lip;');
    s.fragmentShader = 'uniform float lipGloss; varying float vLip;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `
      float lp = smoothstep(.45, .8, vLip) * lipGloss;
      outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.08, .68, .74), lp);
      outgoingLight += vec3(1., .86, .88) * pow(clamp(dot(normal, normalize(normalize(vViewPosition) + vec3(.25, .45, 0.))), 0., 1.), 60.) * lp * .28;
      #include <opaque_fragment>`); };
  m.customProgramCacheKey = () => key + 'lip'; m.needsUpdate = true;
}

/* a small jointed character: shoulders, elbows and hips can all be posed */
/* the shapes of the stand-in figures are made once and shared by all of them */
const SHAPES = new Map(), once = (k, f) => { if (!SHAPES.has(k)) SHAPES.set(k, f()); return SHAPES.get(k); };
export function makePerson(o) {
  const g = new THREE.Group(), mats = {};
  const mat = (c) => mats[c] || (mats[c] = toon({ color: c }));
  const add = (geo, c, x, y, z, parent = g) => { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const cap = (r, l) => once('c' + r + ',' + l, () => new THREE.CapsuleGeometry(r, l, 6, 12)), ball = (r) => once('b' + r, () => new THREE.SphereGeometry(r, 28, 20));
  const body = new THREE.Group(); g.add(body);
  const legs = [-1, 1].map((s) => { const hip = new THREE.Group(); hip.position.set(s * .11, .9, 0); body.add(hip); add(cap(.085, .62), o.legs, 0, -.4, 0, hip); add(cap(.09, .1), o.boots, 0, -.83, .04, hip).rotation.x = Math.PI / 2; return hip; });
  const torso = add(cap(.19, .36), o.top, 0, 1.2, 0, body); torso.scale.set(o.wide || 1, 1, .72);
  add(once('Torus.17,.035,8,24', () => new THREE.TorusGeometry(.17, .035, 8, 24)), o.trim, 0, .98, 0, body).rotation.x = Math.PI / 2;
  if (o.skirt) add(once('Cone.33,.5,24,1,true', () => new THREE.ConeGeometry(.33, .5, 24, 1, true)), o.top, 0, .86, 0, body).material.side = THREE.DoubleSide;
  if (o.cape) add(once('Box.42,.85,.04', () => new THREE.BoxGeometry(.42, .85, .04)), o.cape, 0, 1.0, -.19, body).rotation.x = .14;
  add(cap(.06, .06), o.skin, 0, 1.51, 0, body);
  const head = new THREE.Group(); head.position.set(0, 1.68, 0); body.add(head);
  add(ball(.165), o.skin, 0, 0, 0, head).scale.set(.94, 1.04, .94);
  const eyes = [-1, 1].map((s) => { const e = add(ball(.025), o.eye || '#2a2440', s * .058, .005, .15, head); e.scale.set(1, 1.45, .6); add(ball(.008), '#ffffff', .008, .012, .022, e); return e; });
  add(once('Torus.028,.006,6,12,Math.PI', () => new THREE.TorusGeometry(.028, .006, 6, 12, Math.PI)), '#a94f5c', 0, -.058, .152, head).rotation.z = Math.PI;
  const cheek = [-1, 1].map((s) => { const c = add(ball(.022), '#ff8fa3', s * .095, -.035, .13, head); c.scale.set(1.3, .7, .4); c.visible = false; return c; });
  add(once('Sphere.182,28,20,0,Math.PI2,0,Math.PI.46', () => new THREE.SphereGeometry(.182, 28, 20, 0, Math.PI * 2, 0, Math.PI * .46)), o.hair, 0, .012, -.008, head).rotation.x = -.34;
  for (let i = -2; i <= 2; i++) add(once('Cone.045,.12,8', () => new THREE.ConeGeometry(.045, .12, 8)), o.hair, i * .055, .105, .135 - Math.abs(i) * .014, head).rotation.z = Math.PI + i * .2;
  if (o.long) add(cap(.12, .42), o.hair, 0, -.22, -.11, head).scale.set(1.25, 1, .55);
  else add(ball(.15), o.hair, 0, -.04, -.07, head).scale.set(1.08, .9, .8);
  if (o.pony) add(cap(.055, .3), o.hair, 0, -.12, -.22, head).rotation.x = .5;
  const arms = [-1, 1].map((s) => { const sh = new THREE.Group(); sh.position.set(s * .245 * (o.wide || 1), 1.4, 0); body.add(sh); add(cap(.058, .22), o.top, 0, -.15, 0, sh); const el = new THREE.Group(); el.position.y = -.3; sh.add(el); add(cap(.048, .22), o.skin, 0, -.14, 0, el); add(ball(.055), o.skin, 0, -.31, 0, el); return { sh, el, s }; });
  g.scale.setScalar(o.size || 1);
  return { g, body, head, arms, legs, eyes, cheek, name: o.name, pose: 'idle' };
}

export const CAST = {
  marlo: { name: 'Marlo', skin: '#e0b79a', hair: '#dfe9ee', top: '#2f6f7a', trim: '#ffd98a', legs: '#24404c', boots: '#1a2c36', cape: '#1f4a58' },
  selene: { name: 'Selene', skin: '#e8c6b4', hair: '#eef2ff', top: '#3a4f9c', trim: '#ffe9a8', legs: '#1f2a55', boots: '#151c3a', long: true, cape: '#5a6fd0' },
  tobin: { name: 'Tobin', skin: '#c99473', hair: '#7a5a3a', top: '#3f8a6a', trim: '#ffd166', legs: '#3a2c20', boots: '#2b1f16', wide: 1.08 },
  mira: { name: 'Elder Mira', skin: '#e8bb9a', hair: '#d9d4e8', top: '#4a69bd', trim: '#ffd166', legs: '#32406e', boots: '#2b2440', skirt: true, long: true, cape: '#2f4a8c', size: .97 },
  rin: { name: 'Rin', skin: '#f1c7a5', hair: '#e2763a', top: '#2f9e8f', trim: '#ffd166', legs: '#33475b', boots: '#5b3a22', pony: true, size: .98, eye: '#1f6f5c' },
  kael: { name: 'Kael', skin: '#dca47e', hair: '#1d2338', top: '#2c3a63', trim: '#c9d4ff', legs: '#20263c', boots: '#3b2a1f', cape: '#8c2f45', wide: 1.18, size: 1.07, eye: '#27518f' },
  caspian: { name: 'Caspian', skin: '#e0b08c', hair: '#6b4a34', top: '#3d5a4a', trim: '#e8dcc0', legs: '#2a2620', boots: '#3b2a1f' },
  isolde: { name: 'Isolde', skin: '#e8bb9a', hair: '#dfe6ff', top: '#27406b', trim: '#ffd166', legs: '#141d33', boots: '#0f1524', long: true, cape: '#8c2f45' },
  neve: { name: 'Neve', skin: '#f6e3dc', hair: '#f4fbff', top: '#8fc8ea', trim: '#ffffff', legs: '#33506e', boots: '#24384e', long: true, cape: '#dff3ff' },
  nyx: { name: 'Nyx', skin: '#e9c1b0', hair: '#17131f', top: '#3a1550', trim: '#c58bff', legs: '#120a1a', boots: '#0d0814', cape: '#1b0d2a' },
  ren: { name: 'Ren', skin: '#d9a37c', hair: '#ffd9a0', top: '#7a2436', trim: '#ffd166', legs: '#2a1014', boots: '#2b2440', cape: '#5a1a28', wide: 1.1 },
  vex: { name: 'Vex', skin: '#e9c1b0', hair: '#f4f0ff', top: '#2a1638', trim: '#ff3d9a', legs: '#160d22', boots: '#0d0814', cape: '#4b1d63', long: true, size: 1.02, eye: '#c0105f' }
};

/* how close you have to stand to talk to someone */
export const TALK = 3.4;
/* nothing hostile comes closer to the middle of the village than this */
export const SAFE = 34;
/* nobody should be stuck behind a tree or a rock: whatever stands on their spot is moved aside */
export function clearSpot(solids, px, pz) { for (const o of solids || []) { const dx = o.x - px, dz = o.z - pz, d = Math.hypot(dx, dz); if (!o.obj || d > 3.2) continue; const k = 3.6 / (d || 1); o.x = px + (d ? dx * k : 3.6); o.z = pz + dz * k; o.obj.position.x = o.x; o.obj.position.z = o.z; } }

export function createSaga(x) {
  const { scene, hero, foes, save, P, story } = x;
  save.love = save.love || 0;
  const npc = {}, floats = [];
  let spawn = 0, markT = 0, guards = false, duel = false, queen = null, help = 0, called = false, barkT = 0;

  function place(id, px, pz, ry = 0) { if (!npc[id]) { npc[id] = makePerson(CAST[id]); scene.add(npc[id].g); give3D(npc[id], id, x.load3d); } npc[id].g.position.set(px, 0, pz); npc[id].g.rotation.y = ry; npc[id].home = [px, pz, ry]; npc[id].g.visible = true; clearSpot(x.solids, px, pz); return npc[id]; }
  const hide = (id) => { if (npc[id]) npc[id].g.visible = false; };
  const at = (id) => npc[id] && npc[id].g.visible ? npc[id].g.position : null;
  const dist = (p) => Math.hypot(hero.position.x - p.x, hero.position.z - p.z);
  const near = (id, d = TALK) => { const p = at(id); return p && dist(p) < d; };

  /* floating words and hearts */
  function emote(text, pos, color = '#ffffff', size = 1, life = 1.6) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.font = '800 72px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = 'rgba(20,10,30,.75)'; g.strokeText(text, 256, 68, 500); g.fillStyle = color; g.fillText(text, 256, 68, 500);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
    s.position.copy(pos); scene.add(s); floats.push({ s, t: 0, life, size, sway: Math.random() * 6 });
  }
  const over = (id, text, color) => { const p = id === 'aiko' ? hero.position : at(id); if (p) emote(text, V(p.x, p.y + 2.25, p.z), color, .9); };

  /* quest pickups and the guide marker */
  const spots = [[30, 24], [-42, 8], [12, -52], [48, -14], [-18, 40]];
  const chests = spots.map(([cx, cz], i) => { const c = x.chest(cx, cz); c.id = i; if (save.chests.includes(i)) c.g.visible = false; return c; });
  const blossoms = [[28, -22], [41, -19], [25, -35]].map(([bx, bz]) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.4, 0), new THREE.MeshStandardMaterial({ color: '#bfe8ff', emissive: '#7fc8ff', emissiveIntensity: 2 })); m.position.set(bx, .9, bz); m.visible = false; scene.add(m); return m; });
  const marker = new THREE.Mesh(new THREE.OctahedronGeometry(.42, 0), new THREE.MeshBasicMaterial({ color: '#ffd166', depthTest: false, transparent: true, opacity: .92 })); marker.renderOrder = 9; marker.scale.y = 1.5; scene.add(marker);

  /* ---------- scenes between two people: see scenes.js ---------- */
  const stageOf = createScenes({ x, scene, hero, P, story, npc, dist, emote }), scenePose = stageOf.play;
  /* stopping a scene that belongs to the story skips the embrace, never the story */
  const told = (kind, id, lines, done, stopped, ev, o) => scenePose(kind, id, lines, done, stopped || done, ev, o);
  const hug = (id, lines, done) => told('hug', id, lines, done);
  const kiss = (id, lines, done) => AGE.minor ? story.play([['Narrator', 'The two friends watch the lanterns come on together.']], { done }) : told('kiss', id, lines, done);

  /* ---------- the quest line ---------- */
  const goal = x.goal;
  function advance(extra) {
    save.quest++; save.n = 0; x.gain(150); x.addScore(500); guards = duel = false; act.fresh(); winter.fresh(); post.fresh(); fifth.fresh(); sixth.fresh(); seventh.fresh(); settle(true); x.keep();
    const s = STEPS[Math.min(STEPS.length - 1, save.quest)]; story.banner(save.quest >= STEPS.length - 1 ? 'Free roam' : 'Chapter ' + (save.quest + 1), s.title);
    if (extra) extra();
  }
  const seventh = actSeven({ save, story, place, hide, npc, near, dist, foes, scene3d: scene, advance, x, over, at });
  const sixth = actSix({ save, story, place, hide, npc, near, dist, foes, scene3d: scene, advance, x, over, at });
  const fifth = actFive({ save, story, place, hide, npc, near, dist, foes, scene3d: scene, advance, x, over, at });
  const post = actFour({ save, story, place, hide, npc, near, dist, foes, scene: (...a) => told(...a), scene3d: scene, advance, x, over, at, stage: stageOf });
  const winter = actThree({ save, story, place, hide, npc, near, dist, foes, scene: (...a) => told(...a), scene3d: scene, advance, x, over, at });
  const act = actTwo({ save, story, place, hide, npc, near, dist, foes, hug: (...a) => hug(...a), scene: (...a) => told(...a), advance, x, over, at });
  const STEPS = [
    { title: 'First Spark', goal: () => 'Defeat Static slimes ' + save.n + '/' + goal, mark: () => { const f = foes.filter((f) => !f.tag && !f.zone).sort((a, b) => dist(a.g.position) - dist(b.g.position))[0]; return f ? f.g.position : null; } },
    { title: 'The Four Keys', goal: () => 'Open lost chests ' + save.chests.length + '/4', mark: () => { const c = chests.filter((q) => q.g.visible).sort((a, b) => dist(a) - dist(b))[0]; return c; } },
    { title: 'Titanfall', goal: () => 'Defeat the Violet Titan in the north', mark: () => ({ x: 0, z: -48 }) },
    { title: 'A Missing Friend', who: 'rin', goal: () => 'Meet Rin at the village', mark: () => at('rin'),
      use: () => { if (!near('rin')) return false; hug('rin', [['Rin', 'Aiko! You are alive! Come here, you reckless hero.'], ['Aiko', 'Missed you too. Why the worried face?'], ['Rin', 'Kael went to the old ruins two nights ago. He never came back.'], ['Aiko', 'Then I am going to get him.']], () => advance()); return true; } },
    { title: 'The Ranger in the Ruins', who: 'kael', goal: () => 'Free Kael at the western ruins ' + (save.n ? '(' + save.n + '/5)' : ''), mark: () => ({ x: -34, z: 22 }),
      update: () => { if (guards || dist({ x: -34, z: 22 }) > 15) return; guards = true; over('kael', 'Behind you!', '#9fd0ff'); story.play([['Kael', 'Aiko? Careful, the Static set a trap!'], ['Aiko', 'Stay down. I have got this.']]); for (let i = save.n; i < 5; i++) { const a = i / 5 * 6.28; x.foe(i % 2 ? 'hollow' : 'slime', -34 + Math.cos(a) * 7, 22 + Math.sin(a) * 7, 1.2).tag = 'guard'; } x.fights().join('kael', npc.kael); },
      kill: (f) => { if (f.tag !== 'guard') return; save.n++; x.keep(); if (save.n < 5) return; x.fights().dismiss(); story.play([['Kael', 'You came for me.'], ['Aiko', 'Of course I did.']], { scene: true, done: () => story.choose('Kael is hurt and smiling at you.', ['Hug him tight', 'Tease him first'], (i) => { save.love += i ? 1 : 2;
        hug('kael', i ? [['Aiko', 'So the great ranger needed rescuing?'], ['Kael', 'Laugh all you like. Just stay a moment.']] : [['Aiko', 'I thought I had lost you.'], ['Kael', 'Not while you are still out there looking.']], () => advance()); }) }); } },
    { title: 'Moon Blossoms', goal: () => 'Gather blossoms for Rin\'s charm ' + save.n + '/3', mark: () => blossoms.filter((b) => b.visible).map((b) => b.position)[0],
      update: () => { if (!guards) { guards = true; blossoms.forEach((b, i) => { b.visible = i >= save.n; }); } for (const b of blossoms) if (b.visible && dist(b.position) < 1.5) { if (stage.act) stage.act('pickup'); b.visible = false; save.n++; x.burst(b.position.x, 1, b.position.z, '#bfe8ff', 18); over('aiko', 'Blossom ' + save.n + '!', '#bfe8ff'); x.keep(); if (save.n >= 3) advance(() => story.play([['Rin', 'The charm is ready. It will shield you from the Static.'], ['Rin', 'But someone at the tower has been asking for you. Vex.']])); } } },
    { title: 'The Rival', who: 'vex', goal: () => 'Face Vex beside the old tower', mark: () => ({ x: -18, z: -15 }),
      update: () => { if (duel) return; place('vex', -18, -15, .8); if (dist({ x: -18, z: -15 }) > 8) return; duel = true; story.play([['Vex', 'So this is the famous Aiko. The Queen promised me your Spark.'], ['Aiko', 'She promised you a leash. Come and see the difference.'], ['Vex', 'Show me, then!']], { scene: true, done: () => { hide('vex'); const v = x.fights().duelist('vex', -18, -15, 4.6 * x.tough(), { tag: 'vex', person: npc.vex, on: [[.5, () => story.shout('Vex', 'Lucky. That was luck!')]] }); v.lines = ['Is that the best the island has?', 'Pathetic guard!', 'Stand still!', 'The Queen will laugh at you.']; v.leave = (f) => { x.drop(f); const n = place('vex', f.g.position.x, f.g.position.z, f.g.rotation.y); n.move = 'kneel'; }; } }); },
      kill: (f) => { if (f.tag !== 'vex') return; story.play([['Vex', '...Enough. You win.']], { scene: true, done: () => story.choose('Vex is on her knees.', ['Offer your hand', 'Tell her to leave'], (i) => { save.vex = i === 0; npc.vex.move = null; x.keep(); story.play(i ? [['Vex', 'You will regret sending me away.'], ['Aiko', 'Prove me wrong some day.']] : [['Vex', 'Why would you help me?'], ['Aiko', 'Because nobody should fight alone.'], ['Vex', '...Fine. I know the way to the Queen.']], { done: () => advance() }); }) }); } },
    { title: 'The Static Queen', goal: () => 'Defeat the Static Queen at the north edge', mark: () => queen ? queen.g.position : { x: 0, z: -48 },
      update: (dt) => {
        if (!queen && dist({ x: 0, z: -48 }) < 22) { queen = x.fights().boss(x.foe('queen', 0, -50, x.bossHp * x.tough()), 'queen', 'The Static Queen'); queen.tag = 'queen'; called = false; place('kael', -5, -40, Math.PI); if (save.vex) place('vex', 5, -40, Math.PI);
          story.play([['Static Queen', 'Little Spark. All those messages nobody answers. Why keep sending them?'], ['Aiko', 'Because somebody is waiting for every one.'], ['Kael', 'We are with you!']], { scene: true, done: () => { x.fights().join('kael', npc.kael); if (save.vex) x.fights().join('vex', npc.vex); } }); }
        if (!queen) return; help -= dt;
        if (!called && queen.hp < queen.max * .5) { called = true; story.play([['Static Queen', 'Enough! Drown in noise!']]); for (let i = 0; i < 4; i++) { const a = i * 1.57; x.foe('wisp', queen.g.position.x + Math.cos(a) * 5, queen.g.position.z + Math.sin(a) * 5, 1.3); } }
        },
      kill: (f) => { if (f.tag !== 'queen') return; queen = null; x.fights().dismiss(); x.fights().quiet(); story.play([['Static Queen', 'So many voices... it is almost beautiful.'], ['Kael', 'It is over. Meet me at the shrine gate, Aiko. There is something I want to say.']], { scene: true, done: () => advance() }); } },
    { title: 'Under the Shrine Gate', who: 'kael', goal: () => 'Meet Kael at the shrine gate', mark: () => at('kael'),
      use: () => { if (!near('kael')) return false; if (AGE.minor) return story.play([['Kael', 'You brought this island its voice back. I am glad I walked beside you.'], ['Aiko', 'Friends, then. For every road after this.']], { scene: true, done: () => advance(() => story.play([['Narrator', 'The Static is gone, and every message finds its way home.']])) }) || true; story.play([['Kael', 'I rehearsed this in the ruins. Every word left me just now.'], ['Aiko', 'Take your time. I am not going anywhere.'], ['Kael', 'Stay with me. Not for a quest. Just because.']], { scene: true, done: () => story.choose('The lanterns are lit and Kael is waiting.', ['Kiss him', 'Hold him close'], (i) => { save.love += 3;
        (i ? hug : kiss)('kael', i ? [['Aiko', 'Yes. Come here.'], ['Kael', 'Best answer I ever got.']] : [['Narrator', 'The island held its breath.'], ['Kael', 'I love you, Aiko.'], ['Aiko', 'I love you too.']], () => advance(() => story.play([['Narrator', 'The Static is gone, and every message finds its way home.']]))); }) }); return true; } },
    ...act.steps, ...winter.steps, ...post.steps, ...fifth.steps, ...sixth.steps, ...seventh.steps,
    { title: 'The Island Remembers', goal: () => 'Free roam. Climb the Abyss or visit a friend', mark: () => null }
  ];

  /* who stands where at each point of the story */
  function cast() {
    const q = save.quest; if (!npc.mira) { place('mira', 3, -5, -.4); x.solid(3, -5); }
    if (!npc.rin) place('rin', 10.5, -8.5, -.8); npc.mira.name = CAST.mira.name;
    if (q === 4) { if (!npc.kael) place('kael', -34, 22, 1.9); } else if (q >= 8) { const k = npc.kael; if (!k || !k.atGate) place('kael', 2.2, -23.6, .1).atGate = true; } else if (q === 7 && queen) {} else if (q >= 5) { if (!npc.kael || npc.kael.atGate !== false) place('kael', 11, -3.5, -.9).atGate = false; } else hide('kael');
    if (q > 9 && !settled) settle();
    if (q >= 8 && save.vex) { if (!npc.vex || npc.vex.home[0] !== -6) place('vex', -6, -8, .9); } else if (q >= 8) hide('vex');
  }
  /* where people live once their part of act two is over: [first chapter at home, x, z, facing] */
  const HOMES = { caspian: [11, -8.5, -6.5, .9], isolde: [13, 8.5, 6.5, -2.2], nyx: [17, -12.5, -14, .7], ren: [18, -4.5, -10, .4], neve: [24, 6.5, -11.5, -.5], rin: [9, 10.5, -8.5, -.8], kael: [9, 2.2, -23.6, .1] };
  let settled = false;
  function settle(moved) { settled = true; if (save.quest < 9) return; if (moved && x.fights) x.fights().dismiss(); for (const id in HOMES) { const [from, px, pz, ry] = HOMES[id]; if (save.quest >= from) { const n = place(id, px, pz, ry); n.move = null; if (id === 'kael') n.atGate = true; } else if (npc[id]) hide(id); } }
  cast();
  story.objective('Chapter ' + Math.min(save.quest + 1, STEPS.length) + ' · ' + STEPS[Math.min(save.quest, STEPS.length - 1)].title);

  const step = () => STEPS[Math.min(save.quest, STEPS.length - 1)];
  const WILD = ['slime', 'slime', 'wisp', 'brute', 'thorn', 'mole', 'shell', 'prism', 'hollow'];
  const BARKS = ['Got one!', 'Too easy!', 'Spark!', 'Next!', 'Hah!'];

  /* ---------- hooks for the engine ---------- */
  function update(dt) {
    if (story.cine()) return;                          // a scene that began this very frame comes first
    /* a few groups stand out in the wilds; the ones left far behind are cleared away */
    for (const f of foes.slice()) if (!f.tag && !f.zone && !f.ai && dist(f.g.position) > 86) { foes.splice(foes.indexOf(f), 1); scene.remove(f.g); }
    spawn -= dt; if (!story.busy() && spawn <= 0 && foes.length < 3 && !/^(6|7|10|11|12|13|14|16|17|18|20|21|22|23|25|26|27|28|33|38|43)$/.test(save.quest)) { const home = Math.hypot(hero.position.x, hero.position.z) < SAFE, a = Math.random() * 7, d = home ? SAFE + 8 + Math.random() * 14 : 14 + Math.random() * 12, px = Math.max(-60, Math.min(60, (home ? 0 : hero.position.x) + Math.cos(a) * d)), pz = Math.max(-60, Math.min(60, (home ? 0 : hero.position.z) + Math.sin(a) * d)); if (Math.hypot(px, pz) > SAFE + 5 && Math.hypot(px, pz) < 63 && dist({ x: px, z: pz }) > 12) x.foe(save.level < 2 ? 'slime' : WILD[Math.floor(Math.random() * (save.quest >= 9 ? 9 : save.level > 4 ? 8 : save.level > 3 ? 6 : 4))], px, pz, 1 + save.level * .08); else spawn = -9; spawn = spawn === -9 ? .2 : save.quest === 0 ? 2.5 : 10; }
    if (!queen && save.quest === 2 && hero.position.z < -26) { queen = x.fights().boss(x.foe('boss', 0, -50, x.bossHp * x.tough()), 'titan', 'The Violet Titan'); queen.tag = 'titan'; story.play([['Violet Titan', 'NO... MORE... VOICES.'], ['Aiko', 'Too bad. I talk a lot.']]); }
    if (step().update) step().update(dt); if (step().tick) step().tick(dt); x.snow(save.quest >= 19 && save.quest < 24);
  }
  function kill(f) {
    x.gain(/^(boss|queen|king)$/.test(f.kind) ? 400 : 18); barkT -= 1; if (barkT <= 0) { barkT = 4; over('aiko', BARKS[Math.floor(Math.random() * BARKS.length)], '#ffd166'); }
    if (f.tag === 'titan') { queen = null; x.fights().quiet(); if (save.quest === 2) advance(() => story.play([['Elder Mira', 'The Titan was only her herald. Something colder rules it: the Static Queen.'], ['Elder Mira', 'First find Rin at the village. She has news.']])); }
    else if (save.quest === 0 && ++save.n >= goal) advance(() => story.play([['Elder Mira', 'The air is humming again. The old chests hold the lighthouse keys.']]));
    if (step().kill) step().kill(f);
    x.keep();
  }
  /* before her own chapter Rin still has something to say */
  const RIN_EARLY = [[['Rin', 'Slimes all over the fields! Knock a few down before they reach the lanterns.'], ['Aiko', 'On it. Keep the bandages ready.']],
    [['Rin', 'Those old chests hold the lighthouse keys. The golden marker shows the nearest one.'], ['Aiko', 'Treasure hunt it is.']],
    [['Rin', 'You hear that rumble? The Violet Titan is awake in the north.'], ['Aiko', 'Then I will go and say hello.'], ['Rin', 'Come back in one piece. That is an order.']]];
  const chat = (lines) => story.play(lines, { scene: true, done: () => {} });
  const ask = () => story.choose('Elder Mira: "Sit a moment, child of the Spark. What is on your mind?"', ['What should I do next?', 'Where is everyone?', 'Where can I fight?', 'What is the Static?'], (i) => chat([
    [['Elder Mira', 'Your task: ' + step().goal() + '. Follow the golden marker.']], [['Elder Mira', 'Look for the name above each head. Open the map and tap a name, and the path will bring you to them.']],
    [['Elder Mira', 'Three gates stand around the green. West is the Spiral Abyss, east is the Arena, and the south gate calls the great beasts of every region.'], ['Elder Mira', 'Or tap Endgame at the top of your screen. I am old, not old-fashioned.']], [['Elder Mira', 'A hunger that eats every message before it arrives.'], ['Aiko', 'Then I will just have to be louder.']]][i]));
  /* words that belong to this point of the story */
  const small = (id) => (id === 'rin' && save.quest < 3 ? RIN_EARLY[save.quest] : null);
  const wants = (id) => step().who === id; const wanted = () => step().who || null;
  const closest = () => Object.keys(npc).filter((id) => near(id)).sort((a, b) => dist(at(a)) - dist(at(b)))[0];
  function use() {
    if (story.busy()) return story.advance();
    if (step().use && step().use()) return;
    for (const c of chests) if (c.g.visible && dist(c) < 2.4) { if (stage.act) stage.act('open'); c.g.visible = false; save.chests.push(c.id); x.addScore(200); x.gain(60); x.burst(c.x, 1, c.z, '#ffd166', 18); over('aiko', 'Treasure!', '#ffd166'); if (save.quest === 1 && save.chests.length >= 4) advance(() => story.play([['Elder Mira', 'All four keys! But the north is shaking. The Violet Titan has woken.']])); x.keep(); return; }
    const id = closest(); if (!id) return;
    if (id === 'mira') return ask();
    if (save.quest >= 8 && id === 'kael') return story.choose('Kael smiles. What do you do?', AGE.minor ? ['Hug', 'Talk'] : ['Hug', 'Kiss', 'Talk'], (pickAt) => { const i = AGE.minor && pickAt === 1 ? 2 : pickAt; if (i === 0) hug('kael', [['Kael', 'There you are.'], ['Aiko', 'Five more minutes like this.']]); else if (i === 1) kiss('kael', [['Kael', 'I will never get used to that.'], ['Aiko', 'Good.']]); else story.play([['Kael', 'Patrol is quiet. I kept your seat by the fire.']]); });
    if (save.quest >= 4 && id === 'rin') return story.choose('Rin waves you over.', ['Hug', 'Talk'], (i) => { if (i === 0) hug('rin', [['Rin', 'Best friend hug. No escaping.'], ['Aiko', 'Wasn\'t planning to.']]); else story.play([['Rin', save.quest >= 8 && !AGE.minor ? 'So... you and Kael. Tell me everything!' : 'Keep that charm close.']]); });
    if (id === 'rin') return chat(RIN_EARLY[Math.min(save.quest, 2)]);
    if (id === 'vex') return chat([['Vex', save.quest >= 8 ? 'Do not look so pleased. ...Thank you.' : 'Well? Draw your sword.']]);
    if (id === 'kael') return chat([['Kael', 'I have your back.'], ['Aiko', 'And I have yours.']]);
  }
  function tick(dt, t) {
    cast(); stageOf.tick(dt); const on = stageOf.on(), scnT = stageOf.time(), kissing = /kiss|peck/.test(stageOf.kind());
    for (const id in npc) {
      const n = npc[id]; if (!n.g.visible || n.ally) continue;
      const [l, r] = n.arms, breathe = Math.sin(t * 2 + n.g.id) * .012; n.body.position.y = breathe;
      let lx = 0, rx = 0, ez = 0, hx = 0, hz = Math.sin(t * .9 + n.g.id) * .04, fore = -.15;
      const close = dist(n.g.position) < 6, talking = story.busy() && close;
      if (n.pose === 'idle') {
        const own = n.mind && !talking ? n.mind.face : null; if ((close || own != null) && !on) { const a = own != null ? own : Math.atan2(hero.position.x - n.g.position.x, hero.position.z - n.g.position.z); n.g.rotation.y += Math.atan2(Math.sin(a - n.g.rotation.y), Math.cos(a - n.g.rotation.y)) * Math.min(1, dt * 4); }
        lx = Math.sin(t * 1.6 + n.g.id) * .06; rx = -lx; if (talking) { rx = -.7 - Math.sin(t * 6) * .25; fore = -1.1; hx = Math.sin(t * 7) * .04; }
        n.arms.forEach((a) => { a.sh.rotation.set(a.s < 0 ? lx : rx, 0, a.s * .1); a.el.rotation.set(a.s > 0 ? fore : -.15, 0, 0); });
        n.eyes.forEach((e) => { e.scale.y = (t * 1.3 + n.g.id) % 4 < .12 ? .15 : 1.45; });
      } else {
        const k = Math.min(1, scnT * 1.6), reach = kissing ? -.75 : -1.35;
        n.arms.forEach((a) => { a.sh.rotation.set(reach * k, 0, a.s * (.28 - .12 * k)); a.el.rotation.set(-.3 * k, 0, -a.s * 1.15 * k); });
        hx = kissing ? .24 * k : .1; hz = kissing ? .16 * k : .22 * k; ez = .18;
        n.eyes.forEach((e) => { e.scale.y = scnT > .9 ? ez : 1.45; });
      }
      n.head.rotation.set(hx, 0, hz);
      if (n.m) n.m.step(dt, (talking || n.mind && n.mind.says) && n.pose === 'idle' && !n.move ? 'Talk' : 'Idle', n.pose === 'idle' ? n.move : null, n.move === 'cheer' ? (t * .8 + n.g.id * .13) % 1 : 1);
    }
    for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t += dt; const k = f.t / f.life, pop = Math.min(1, f.t * 7); f.s.position.y += dt * .45; f.s.position.x += Math.sin(t * 3 + f.sway) * dt * .15; const sc = f.size * pop * (1 + (1 - pop) * .4); f.s.scale.set(sc * 2.2, sc * .55, 1); f.s.material.opacity = Math.min(1, (1 - k) * 3); if (k >= 1) { scene.remove(f.s); f.s.material.map.dispose(); f.s.material.dispose(); floats.splice(i, 1); } }
    for (const b of blossoms) if (b.visible) { b.rotation.y += dt * 2; b.position.y = .9 + Math.sin(t * 2 + b.position.x) * .15; }
    const m = !on && !story.cine() && step().mark(); marker.visible = !!m; if (m) { marker.position.set(m.x, 3.4 + Math.sin(t * 3) * .25 + (queen ? 3 : 0), m.z); marker.rotation.y += dt * 2; }
    if (x.paused && x.paused()) { marker.visible = false; return; }
    markT -= dt; if (markT <= 0) { markT = .25; story.objective('Chapter ' + Math.min(save.quest + 1, STEPS.length) + ' · ' + step().title); }
  }
  /* what pressing Use would do from where Aiko stands */
  function hint() {
    const m = step().use && step().mark(); if (m && dist(m) < TALK) { const w = CAST[step().who || closest()]; return w ? 'Talk to ' + w.name : 'Use'; }
    if (chests.some((c) => c.g.visible && dist(c) < 2.4)) return 'Open the chest';
    const id = closest(); return id ? 'Talk to ' + CAST[id].name : null;
  }
  const guide = () => ({ text: step().goal(), mark: step().mark() });
  const reset = () => { for (const f of foes) if (f.person) x.fights().release(f); queen = null; guards = duel = false; act.fresh(); winter.fresh(); post.fresh(); fifth.fresh(); sixth.fresh(); seventh.fresh(); x.fights().dismiss(); x.fights().clear(); };
  /* everyone back to where they live, and the running chapter sets its own scene again */
  const home = () => { place('mira', 3, -5, -.4); place('rin', 10.5, -8.5, -.8); act.fresh(); winter.fresh(); post.fresh(); fifth.fresh(); sixth.fresh(); seventh.fresh(); settle(true); };
  /* chapters that play in another region */
  const far = () => { const a = step().away, z = x.zone(); if (a && a.zone || z === 'skyreach') return a && a.zone === z ? a : null; return a && (save.quest < 34 ? z !== 'reef' : z !== 'moon') ? a : null; }, away = { tick: (dt) => { const a = far(); if (a && a.tick) a.tick(dt); }, hint: () => { const a = far(); return (a && a.hint && a.hint()) || (!(a && a.tick) && near('selene') ? 'Talk to Selene' : !(a && a.tick) && near('marlo') ? 'Talk to Marlo' : null); }, mark: () => { const a = far(); return a && a.mark ? a.mark() : null; }, goal: () => (far() ? step().goal() : ''), kill: (f) => { const a = far(); if (a && a.kill) a.kill(f); }, arrive: (id) => { if (id === 'moon') fifth.resident(); if (id === 'reef') sixth.resident(); if (id === 'skyreach') seventh.resident(); },
    use: () => { const a = far(); if (a && a.use && a.use()) return true; if (!(a && a.tick) && near('marlo')) { sixth.chat(); return true; } if (a && a.tick || !near('selene')) return false; chat([[['Selene', 'The tide is in, the lamps are lit, and she is asleep on my hat. Thank you, Aiko.'], ['Aiko', 'The moth is on your hat?'], ['Selene', 'It is her hat now.']], [['Selene', 'People come out here now, you know. They sit on the edge and say something. Then they eat a sandwich and go home.'], ['Aiko', 'Does it help?'], ['Selene', 'The sandwich does. The rest too, I think.']]][Math.floor(Math.random() * 2)]); return true; } };
  const romance = (...a) => scenePose(...a);
  return { place, home, away, near: stageOf.near, dark: stageOf.dark, evening: stageOf.evening, inside: stageOf.inside, staging: stageOf.staging, strolling: stageOf.moving, talking: stageOf.talking, lips: stageOf.lips, view: stageOf.view, crowd: stageOf.crowd, emote, hint, guide, chests, small, wants, wanted, ask, romance, reset, update, kill, use, tick, camera: stageOf.camera, pose: stageOf.pose, title: () => step().goal(), npc };
}
