import { aikoMotion } from './aiko-fx.js';
/* Aiko's Quest: characters, a ten-step quest line, choices and affectionate scenes (hugs and a kiss between adults). */
import { AGE } from './conf.js';
import * as THREE from 'three';
import { toon } from './gfx.js';
import { makeRig } from './moves.js';
import { recolor } from './look.js';
import { makeStride, stage } from './stride.js';
import { actTwo } from './act2.js';
import { actThree } from './act3.js';
import { EVENINGS, posePair, createSets } from './evenings.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

/* a proper 3D body for some characters: loads over the simple figure, which stays until it arrives */
const BODY3D = { rin: 1.72, kael: 1.86, vex: 1.76, taro: 1.84, nila: 1.7, bram: 1.95, sora: 1.75, ashen: 1.73, lumi: 1.71, orin: 1.9, zia: 1.68, marisol: 1.78, kazan: 1.96, rhea: 1.73, dorian: 1.85, mei: 1.66, suri: 1.69 };
/* townspeople share a cast body, with their own hair and clothes: [body, height, hair, top, legs] */
const FOLK = { mira: ['mei', 1.62, '#d9d4e8', '#4a69bd', '#32406e'], nadim: ['bram', 1.8, '#2a1a10', '#c58a3d', '#5a3d22'], elin: ['suri', 1.68, '#e8d7a8', '#3a6ea5', '#2a4466'],
  juno: ['zia', 1.7, '#46e0ff', '#1d1f3a', '#10131f'], garron: ['kazan', 1.94, '#d8d8d8', '#3a2620', '#20120e'], willow: ['rhea', 1.7, '#7fbf6a', '#4c7a3a', '#3b2f22'], oriel: ['orin', 1.86, '#f4f0ff', '#2c4a86', '#1c2440'],
  pia: ['lumi', 1.6, '#c4562c', '#e8b23a', '#4a3322'], samir: ['dorian', 1.78, '#1a1210', '#2f7f74', '#2b2118'], hale: ['taro', 1.8, '#7b7f8a', '#6b4a8a', '#2a2438'], rook: ['ashen', 1.72, '#ff3d9a', '#14182c', '#10121c'],
  brisa: ['nila', 1.68, '#3a1d14', '#c0413a', '#2a1a14'], tamsin: ['mei', 1.6, '#b9b9c4', '#7a5a3a', '#3a2c20'], finch: ['sora', 1.74, '#e2763a', '#e9e4d6', '#35507a'],
  caspian: ['dorian', 1.83, '#6b4a34', '#3d5a4a', '#2a2620'], isolde: ['marisol', 1.82, '#dfe6ff', '#27406b', '#141d33'], nyx: ['vex', 1.77, '#241a33', '#4a1a6e', '#120a1a'], ren: ['orin', 1.88, '#ffd9a0', '#7a2436', '#2a1014'], neve: ['sora', 1.74, '#f4fbff', '#8fc8ea', '#33506e'] };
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
    const gait = makeStride(person.g, m, rig), lines = []; m.traverse((o) => { if (o.userData.outline) lines.push(o); }); let far = false;
    person.m = { model: m, life, rig, gait, step(dt, name, move, k, w) { const a = act[name === 'Walk' || name === 'Talk' && rig ? 'Idle' : name] || act.Idle; if (a && a !== cur) { a.reset().fadeIn(.2).play(); if (cur) cur.fadeOut(.2); cur = a; } if (rig) rig.restore(); life.restore(); if (stage.hero) life.watch(person.g.position.distanceToSquared(stage.hero.position) < 42 ? stage.head : null); { const d = person.g.position.distanceToSquared(stage.eye), f = far ? d > 380 : d > 480; if (f !== far) { far = f; for (const o of lines) o.visible = !far && !stage.lite; } } mixer.update(dt); life.apply(dt, person.g); gait.step(dt, { clip: name, talk: name === 'Talk', quiet: person.pose && person.pose !== 'idle' && person.pose !== 'stroll', hold: !!person.blade }); if (move && rig) rig.play(move, k, w); } };
  });
}

/* turn the arms and head of a rigged figure towards a partner for a hug or a kiss */
/* hand-holding, dancing, sitting, cuddling, whispering and the lighter kisses, posed on the real skeleton.
   role is 'hero' or 'partner'; other is where the second person stands. */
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
  /* the evening scenes have poses of their own */
  const spine = (fw, side) => aim('spine_01', 'spine_03', UP.clone().addScaledVector(f, fw).addScaledVector(right, side)), sit = (tf, tu, cf, cu) => { for (const s of ['l', 'r']) { const x = sideOf(s); aim('thigh_' + s, 'calf_' + s, dirOf(tf, x * .08, tu)); aim('calf_' + s, 'foot_' + s, dirOf(cf, 0, cu)); } };
  /* bend one arm so the wrist lands exactly on a point; the elbow points along pole */
  const reach = (s, to, pole) => { const u = root.getObjectByName('upperarm_' + s), l = root.getObjectByName('lowerarm_' + s), h = root.getObjectByName('hand_' + s); if (!u || !l || !h) return; u.updateWorldMatrix(true, true); const A = u.getWorldPosition(V(0, 0, 0)), L1 = l.getWorldPosition(b).distanceTo(A), L2 = h.getWorldPosition(V(0, 0, 0)).distanceTo(b), line = to.clone().sub(A), d = Math.min(line.length(), (L1 + L2) * .995) || .01; line.normalize();
    const c = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))), bend = pole.clone().addScaledVector(line, -pole.dot(line)).normalize(), up = line.clone().multiplyScalar(c).addScaledVector(bend, Math.sqrt(1 - c * c)); arm(s, up, line.multiplyScalar(d).addScaledVector(up, -L1)); };
  if (posePair({ dirOf, arm, sideOf, head, spine, sit, near, reach, root, V, hold: o.hold, lean: o.lean || 1, view: o.side ? Math.sign(o.side.dot(right)) || 1 : 1 }, kind, role, o.t || 0)) {
    const shut = closed && ((kind === 'shoulderlean' && role === 'hero') || kind === 'backhug' || (kind === 'serenade' && role === 'hero' && Math.sin((o.t || 0) * .5) > .2)) ? 1 : 0, smile = closed ? .7 : 0;
    root.traverse((m) => { const d = m.morphTargetDictionary; if (!d) return; if (shut && d.Blink != null) m.morphTargetInfluences[d.Blink] = 1; if (smile && d.Smile != null) m.morphTargetInfluences[d.Smile] = smile; }); return;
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

export function embrace(root, k, kissing, closed) {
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
  aim('neck_01', 'head', UP.clone().addScaledVector(f, kissing ? .34 : .16).addScaledVector(right, kissing ? .22 : .3));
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
function lipPoint(root, fw) {
  const l = lipsOf(root); if (!l) return null;
  root.updateWorldMatrix(true, true);
  const p = V(0, 0, 0), sum = V(0, 0, 0); let front = -1e9;
  for (const i of l.ids) { l.mesh.getVertexPosition(i, p).applyMatrix4(l.mesh.matrixWorld); sum.add(p); front = Math.max(front, p.dot(fw)); }
  sum.divideScalar(l.ids.length); return sum.addScaledVector(fw, front - sum.dot(fw));
}
/* soft rose colour and a wet-look highlight on the lips, only while a kiss is on screen */
const gloss = { value: 0 };
function glossLips(root) {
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
export function makePerson(o) {
  const g = new THREE.Group(), mats = {};
  const mat = (c) => mats[c] || (mats[c] = toon({ color: c }));
  const add = (geo, c, x, y, z, parent = g) => { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 12), ball = (r) => new THREE.SphereGeometry(r, 28, 20);
  const body = new THREE.Group(); g.add(body);
  const legs = [-1, 1].map((s) => { const hip = new THREE.Group(); hip.position.set(s * .11, .9, 0); body.add(hip); add(cap(.085, .62), o.legs, 0, -.4, 0, hip); add(cap(.09, .1), o.boots, 0, -.83, .04, hip).rotation.x = Math.PI / 2; return hip; });
  const torso = add(cap(.19, .36), o.top, 0, 1.2, 0, body); torso.scale.set(o.wide || 1, 1, .72);
  add(new THREE.TorusGeometry(.17, .035, 8, 24), o.trim, 0, .98, 0, body).rotation.x = Math.PI / 2;
  if (o.skirt) add(new THREE.ConeGeometry(.33, .5, 24, 1, true), o.top, 0, .86, 0, body).material.side = THREE.DoubleSide;
  if (o.cape) add(new THREE.BoxGeometry(.42, .85, .04), o.cape, 0, 1.0, -.19, body).rotation.x = .14;
  add(cap(.06, .06), o.skin, 0, 1.51, 0, body);
  const head = new THREE.Group(); head.position.set(0, 1.68, 0); body.add(head);
  add(ball(.165), o.skin, 0, 0, 0, head).scale.set(.94, 1.04, .94);
  const eyes = [-1, 1].map((s) => { const e = add(ball(.025), o.eye || '#2a2440', s * .058, .005, .15, head); e.scale.set(1, 1.45, .6); add(ball(.008), '#ffffff', .008, .012, .022, e); return e; });
  add(new THREE.TorusGeometry(.028, .006, 6, 12, Math.PI), '#a94f5c', 0, -.058, .152, head).rotation.z = Math.PI;
  const cheek = [-1, 1].map((s) => { const c = add(ball(.022), '#ff8fa3', s * .095, -.035, .13, head); c.scale.set(1.3, .7, .4); c.visible = false; return c; });
  add(new THREE.SphereGeometry(.182, 28, 20, 0, Math.PI * 2, 0, Math.PI * .46), o.hair, 0, .012, -.008, head).rotation.x = -.34;
  for (let i = -2; i <= 2; i++) add(new THREE.ConeGeometry(.045, .12, 8), o.hair, i * .055, .105, .135 - Math.abs(i) * .014, head).rotation.z = Math.PI + i * .2;
  if (o.long) add(cap(.12, .42), o.hair, 0, -.22, -.11, head).scale.set(1.25, 1, .55);
  else add(ball(.15), o.hair, 0, -.04, -.07, head).scale.set(1.08, .9, .8);
  if (o.pony) add(cap(.055, .3), o.hair, 0, -.12, -.22, head).rotation.x = .5;
  const arms = [-1, 1].map((s) => { const sh = new THREE.Group(); sh.position.set(s * .245 * (o.wide || 1), 1.4, 0); body.add(sh); add(cap(.058, .22), o.top, 0, -.15, 0, sh); const el = new THREE.Group(); el.position.y = -.3; sh.add(el); add(cap(.048, .22), o.skin, 0, -.14, 0, el); add(ball(.055), o.skin, 0, -.31, 0, el); return { sh, el, s }; });
  g.scale.setScalar(o.size || 1);
  return { g, body, head, arms, legs, eyes, cheek, name: o.name, pose: 'idle' };
}

export const CAST = {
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
  let spawn = 0, scnT = 0, scene_ = null, markT = 0, guards = false, duel = false, queen = null, help = 0, called = false, barkT = 0;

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

  /* ---------- affectionate scenes ---------- */
  const faceAt = new THREE.Vector3(), dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), grd = g.createRadialGradient(16, 16, 0, 16, 16, 16); grd.addColorStop(0, '#fff'); grd.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = grd; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
  const glowLight = new THREE.PointLight('#ffd6c8', 0, 6); scene.add(glowLight);
  const faceLight = new THREE.PointLight('#fff1e6', 0, 3.5); scene.add(faceLight);   // soft fill from the camera side, so faces read clearly
  const motes = (() => { const n = 70, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const r = .8 + Math.random() * 1.8, t = Math.random() * 6.28; a[i * 3] = Math.sin(t) * r; a[i * 3 + 1] = .4 + Math.random() * 2.2; a[i * 3 + 2] = Math.cos(t) * r; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: dot, color: '#ffd1dc', size: .07, transparent: true, opacity: .8, depthWrite: false })); p.visible = false; scene.add(p); return p; })();
  /* the same slatted bench as the ones on the plaza */
  const bench = (() => { const g = new THREE.Group(), slat = [toon({ color: '#a87547' }), toon({ color: '#9b6a3d' })], iron = toon({ color: '#41454f' }), box = new THREE.BoxGeometry(1, 1, 1);
    for (const [w, h, d, px, py, pz, m0] of [[1.6, .06, .15, 0, .45, -.24, 0], [1.6, .06, .15, 0, .45, -.06, 1], [1.6, .06, .15, 0, .45, .12, 0], [1.6, .13, .05, 0, .68, -.35, 1], [1.6, .13, .05, 0, .87, -.37, 0], ...[-.7, .7].flatMap((s) => [[.07, .44, .06, s, .22, .14, 2], [.07, .94, .06, s, .47, -.38, 2], [.07, .05, .52, s, .4, -.12, 2], [.08, .05, .5, s * 1.09, .66, -.12, 2], [.06, .24, .05, s * 1.09, .55, .1, 2]])]) { const m = new THREE.Mesh(box, m0 === 2 ? iron : slat[m0]); m.scale.set(w, h, d); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; g.add(m); }
    g.visible = false; scene.add(g); return g; })();
  const GAP = { kiss: .36, hug: .46, cheek: .4, forehead: .32, hand: .72, whisper: .34, dance: .52, hands: .56, sit: .52, cuddle: .4, backhug: .2, shoulderlean: .4, stargaze: .46, dinner: 1.5, serenade: 1.04, stroll: .56, waltz: .52 }, BESIDE = { hands: 1, sit: 1, cuddle: 1, shoulderlean: 1, stargaze: 1, stroll: 1, backhug: 1 }, CLOSE = { kiss: 1, cheek: 1, forehead: 1, whisper: 1 };
  /* how far the pair sinks to sit down, and which of them needs the bench */
  const DROP = { sit: -.4, cuddle: -.4, shoulderlean: -.4, dinner: -.4, stargaze: -.83 }, BENCH = { sit: 1, cuddle: 1, shoulderlean: 1 };
  /* evening shots: distance, height, where it looks, how far it drifts to the side */
  const SHOT = { stroll: [3.5, 1.5, 1.2, .3], waltz: [3.5, 1.55, 1.22, .5], dinner: [3.3, 1.5, .86, .34], serenade: [3.1, 1.45, 1.2, .3], stargaze: [3.6, .78, .95, .22], backhug: [2.4, 1.6, 1.36, .3], shoulderlean: [2.5, 1.25, .92, .3] };
  const sets = createSets({ scene, solids: x.solids || [], lite: !!x.lite, note: x.note }), veil = document.createElement('div'); veil.className = 'w3-fade'; if (x.box) x.box.appendChild(veil); let curtain = false;
  /* the nearest open ground with room for the set and a clear line to the camera, away from everyone else */
  function openSpot(n, E) {
    const c = (x.bounds && x.bounds()) || { x: 0, z: 0, r: 66, home: true }, p = n.g.position, run = E.pose === 'stroll' ? 5 : 0, depth = 4.6, lakes = c.home ? [[46, 39, 11], [52, -31.5, 7.8], [0, -26, 4.4], [0, 6.4, 3], [-3.6, 8.6, 1.3], [3.6, 8.6, 1.3], [-7.4, -5.6, 1.3], [7.6, -4.4, 1.3], [5.5, -9, 1], [-4.5, -9, 1], [13.5, -5, 1]] : [];   // water, the shrine gate, the fountain, the plaza benches and the flags
    const folk = Object.values(npc).concat(x.others ? x.others() : []).filter((o) => o !== n && o.g.visible).map((o) => ({ x: o.g.position.x, z: o.g.position.z, r: .3 })), things = (x.solids || []).concat(folk, lakes.map(([a, b, r]) => ({ x: a, z: b, r }))).filter((o) => Math.hypot(o.x - p.x, o.z - p.z) < 34 + o.r);
    const open = (px, pz, r) => Math.hypot(px - c.x, pz - c.z) < c.r - 2 && !things.some((o) => Math.hypot(o.x - px, o.z - pz) < o.r + r);
    let best = null;
    for (let ring = 0; ring <= 21; ring += 1.5) { for (let i = 0, m = ring ? 12 : 1; i < m; i++) { const a = i / m * 6.283 + ring, cx = p.x + Math.sin(a) * ring, cz = p.z + Math.cos(a) * ring; if (!open(cx, cz, E.room + .5)) continue;
        for (let j = 0; j < 12; j++) { const b = j / 12 * 6.283, sx = Math.sin(b), sz = Math.cos(b); let len = 0; while (len < run + depth && open(cx + sx * len, cz + sz * len, len < 1.5 ? E.room : 1.2)) len += .5; if (len >= depth && (!best || len - ring * .2 > best.score)) best = { x: cx, z: cz, sx, sz, reach: Math.max(0, len - depth), score: len - ring * .2 }; } }
      if (best && best.reach >= run * .7) break; }
    return best;
  }
  let ending = null, stance = [];
  /* the animation mixer only rewrites bones that move, so remember the standing pose and put it back afterwards */
  /* the ink line on skin draws stray strokes across faces seen close, so it is lifted for the length of a scene */
  let inked = [];
  const snapshot = (...roots) => { stance = []; for (const r of roots) r.traverse((o) => { if (o.isBone) stance.push([o, o.quaternion.clone()]); else if ((o.userData.skinLine || (o.isMesh && o.material.name === 'Blush')) && o.visible) { o.visible = false; inked.push(o); } }); };
  const restore = () => { for (const [b, q] of stance) b.quaternion.copy(q); stance = []; for (const o of inked) o.visible = true; inked = []; };
  function scenePose(kind, id, lines, done, stopped, ev) {
    const n = typeof id === 'string' ? npc[id] : id; n.move = null; if (n.m && n.m.rig) n.m.rig.restore(); if (x.calm) x.calm();
    const p = n.g.position, dir = V(hero.position.x - p.x, 0, hero.position.z - p.z); if (dir.lengthSq() < .01) dir.set(0, 0, 1); dir.normalize();
    const gap = GAP[kind] || .46, E = EVENINGS[ev], indoors = !!(x.indoors && x.indoors()), from = E && { a: hero.position.clone(), ar: hero.rotation.y, b: p.clone(), br: n.g.rotation.y, h: x.hour ? x.hour() : null }, spot = E && !indoors ? openSpot(n, E) : null;
    /* find a way to stand so that no tree, rock or wall sits between the pair and the camera */
    const clear = (mx, mz, sx, sz) => Math.min(9, ...(x.solids || []).map((o) => { const t = Math.max(0, Math.min(2.8, (o.x - mx) * sx + (o.z - mz) * sz)); return Math.hypot(o.x - mx - sx * t, o.z - mz - sz * t) - o.r - .9; }));
    const a0 = Math.atan2(dir.x, dir.z); let best = null;
    for (let i = 0; i < 8 && (!best || best.open < .2); i++) { const a = a0 + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 4, dx = Math.sin(a), dz = Math.cos(a), mx = p.x + dx * gap / 2, mz = p.z + dz * gap / 2;
      for (const k of [1, -1]) { const open = clear(mx, mz, -dz * k, dx * k); if (!best || open > best.open) best = { open, dx, dz, k }; } }
    if (spot) { best = { dx: spot.sz, dz: -spot.sx, k: 1 }; p.set(spot.x - best.dx * gap / 2, 0, spot.z - best.dz * gap / 2); }
    dir.set(best.dx, 0, best.dz);
    hero.position.set(p.x + dir.x * gap, 0, p.z + dir.z * gap); P.vx = P.vz = 0; P.vy = 0;
    hero.rotation.y = P.face = Math.atan2(-dir.x, -dir.z); n.g.rotation.y = Math.atan2(dir.x, dir.z);
    if (kind === 'serenade' || kind === 'dinner') { const fx = -dir.z * best.k, fz = dir.x * best.k, u = kind === 'dinner' ? [.16, .16] : [.5, 1.15]; hero.rotation.y = P.face = Math.atan2(-dir.x + fx * u[0], -dir.z + fz * u[0]); n.g.rotation.y = Math.atan2(dir.x + fx * u[1], dir.z + fz * u[1]); }
    if (BESIDE[kind]) { const fx = -dir.z * best.k, fz = dir.x * best.k, mx = (p.x + hero.position.x) / 2, mz = (p.z + hero.position.z) / 2;
      hero.position.set(mx + dir.x * gap / 2, 0, mz + dir.z * gap / 2); p.set(mx - dir.x * gap / 2, 0, mz - dir.z * gap / 2); hero.rotation.y = P.face = n.g.rotation.y = Math.atan2(fx, fz);
      if (BENCH[kind]) { bench.position.set(mx, 0, mz); bench.rotation.y = Math.atan2(fx, fz); bench.visible = true; } }
    if (DROP[kind]) hero.position.y = p.y = DROP[kind];
    snapshot(hero, n.g);
    n.pose = kind; n.cheek.forEach((c) => { c.visible = true; }); scnT = 0; if (x.stat && kind === 'kiss') x.stat('kisses');
    scene_ = { kind, n, mid: V((p.x + hero.position.x) / 2, 0, (p.z + hero.position.z) / 2), side: V(-dir.z * best.k, 0, dir.x * best.k), k: best.k, along: V(dir.x, 0, dir.z), ev: E && ev, reach: spot ? spot.reach : 0, gone: 0, at: 0 };
    x.aura.visible = false; if (x.framed) x.framed(true); if (kind === 'kiss' && x.hd) x.hd(true);
    /* warm key light, and soft motes floating around the two of them */
    glowLight.position.set(scene_.mid.x + scene_.side.x * 1.1, 2.1, scene_.mid.z + scene_.side.z * 1.1); glowLight.color.set(E ? '#ffb869' : '#ffd6c8'); glowLight.intensity = E ? (E.mood === 'stars' ? .95 : 1.7) : kind === 'kiss' ? 1.1 : .7; motes.position.set(scene_.mid.x, 0, scene_.mid.z); motes.visible = true;
    if (E) { sets.show(ev, { mid: scene_.mid, side: scene_.side, reach: scene_.reach }, n.g, indoors); if (x.hour && (from.h < E.hour - .6 && from.h > 4.5 || E.mood === 'stars' && from.h > 4)) x.hour(E.hour); if (x.still) x.still(E.mood === 'stars'); }
    if (x.love) x.love({ mood: E && E.mood, title: E && E.title, kind, mid: scene_.mid, side: scene_.side, who: n.name || 'a friend', heat: x.heat ? x.heat(n) : 0 });
    const tidy = () => { const s = scene_; if (!s) return; if (x.loveEnd) x.loveEnd(); restore(); gloss.value = 0; scene_ = null; ending = null; stopBtn.hidden = true; bench.visible = false; glowLight.intensity = 0; motes.visible = false; if (x.framed) x.framed(false); if (x.hd) x.hd(false); s.n.pose = 'idle'; s.n.cheek.forEach((c) => { c.visible = false; }); x.aura.visible = true;
      hero.position.y = 0; s.n.g.position.y = 0; hero.position.x += s.along.x * .6; hero.position.z += s.along.z * .6;
      if (from) { sets.hide(); if (x.still) x.still(false); if (x.hour) x.hour(from.h); hero.position.copy(from.a); hero.rotation.y = P.face = from.ar; s.n.g.position.copy(from.b); s.n.g.rotation.y = from.br; } };
    ending = () => { story.abort(); tidy(); if (stopped) stopped(); }; stopBtn.hidden = false;
    /* an evening ends behind the same short fade it began with */
    story.play(lines, { scene: true, done: () => { if (!E) { tidy(); if (done) done(); return; } const mine = scene_; stopBtn.hidden = true; ending = null; curtain = true; veil.classList.add('on'); setTimeout(() => { curtain = false; if (x.gone && x.gone()) return; if (scene_ === mine) tidy(); setTimeout(() => veil.classList.remove('on'), 220); if (done) done(); }, 420); } });
  }
  /* an evening from evenings.js: a short fade, the set and the hour change, then the scene */
  function evening(ev, n, lines, done, stopped) {
    const E = EVENINGS[ev]; if (!E || AGE.minor || curtain || scene_) return; curtain = true; veil.classList.add('on');
    setTimeout(() => { curtain = false; if (x.gone && x.gone()) return; scenePose(E.pose, n, lines, done, stopped, ev); story.banner('An evening with ' + (n.name || 'a friend'), E.title); setTimeout(() => veil.classList.remove('on'), 240); }, 420);
  }
  /* whoever is speaking, by the name on the line: story people first, then anyone else who is here */
  const named = (who) => Object.values(npc).find((n) => n.name === who && n.g.visible) || (x.others ? x.others().find((n) => n.name === who) : null) || null;
  let speaker = null, spokeAt = 0, turnSide = 1, shownFor = null;
  const setLens = (cam, deg) => { cam.userData.owned = deg !== null; if (deg !== null && Math.abs(cam.fov - deg) > .05) { cam.fov = deg; cam.updateProjectionMatrix(); } };
  if (x.box) x.box.addEventListener('w3line', (e) => { const [who, text] = e.detail, n = who === 'Aiko' ? 'aiko' : named(who);
    const life = n === 'aiko' ? x.life && x.life() : n && n.m && n.m.life; if (life && !(scene_ && scene_.kind === 'kiss')) life.speak(text); if (n && n.g) stage.talkTo = n.g; speaker = n; spokeAt = 0; });
  /* over-the-shoulder shots for a conversation that is not an embrace */
  function talkShot(cam) {
    const others = Object.values(npc).concat(x.others ? x.others() : []).filter((n) => n.g.visible && dist(n.g.position) < 9).sort((a, b) => dist(a.g.position) - dist(b.g.position));
    const other = speaker !== 'aiko' && speaker && speaker.g.visible && dist(speaker.g.position) < 14 ? speaker : others[0];
    if (!speaker || !other) return false;
    const a = hero.position, b = other.g.position, dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, mine = speaker === 'aiko';
    if (shownFor !== speaker) { shownFor = speaker; spokeAt = 0; turnSide = mine ? -1 : 1; }
    hero.rotation.y = P.face = Math.atan2(ux, uz); other.g.rotation.y = Math.atan2(-ux, -uz);
    const head = (mine ? hero : other.g).getObjectByName('head'), h = head ? head.getWorldPosition(faceAt).y + .06 : 1.5, who = mine ? a : b, k = Math.min(1, spokeAt / 4);
    const back = (mine ? 1 : -1) * (1.55 - .22 * k), side = .62 * turnSide;
    cam.position.set(who.x + ux * back - uz * side, h + .08, who.z + uz * back + ux * side); cam.lookAt(who.x, h - .06, who.z);
    faceLight.position.copy(cam.position); faceLight.intensity = .35; setLens(cam, cam.aspect < 1 ? 46 : 34); return true;
  }
  /* either person can end a scene at any moment; nothing is gained or paid for a stopped scene */
  const stopBtn = document.createElement('button'); stopBtn.type = 'button'; stopBtn.className = 'w3-stop'; stopBtn.textContent = '✕ Stop'; stopBtn.hidden = true; stopBtn.onclick = () => { if (ending) ending(); };
  if (x.box) x.box.appendChild(stopBtn);
  const hug = (id, lines, done) => scenePose('hug', id, lines, done);
  const kiss = (id, lines, done) => AGE.minor ? story.play([['Narrator', 'The two friends watch the lanterns come on together.']], { done }) : scenePose('kiss', id, lines, done);

  /* ---------- the quest line ---------- */
  const goal = x.goal;
  function advance(extra) {
    save.quest++; save.n = 0; x.gain(150); x.addScore(500); guards = duel = false; act.fresh(); winter.fresh(); settle(true); x.keep();
    const s = STEPS[Math.min(STEPS.length - 1, save.quest)]; story.banner(save.quest >= STEPS.length - 1 ? 'Free roam' : 'Chapter ' + (save.quest + 1), s.title);
    if (extra) extra();
  }
  const winter = actThree({ save, story, place, hide, npc, near, dist, foes, scene: (...a) => scenePose(...a), scene3d: scene, advance, x, over, at });
  const act = actTwo({ save, story, place, hide, npc, near, dist, foes, hug: (...a) => hug(...a), scene: (...a) => scenePose(...a), advance, x, over, at });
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
    ...act.steps, ...winter.steps,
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
  const BARKS = ['Got one!', 'Too easy!', 'Spark!', 'Next!', 'Hah!'];

  /* ---------- hooks for the engine ---------- */
  function update(dt) {
    if (story.cine()) return;                          // a scene that began this very frame comes first
    /* a few groups stand out in the wilds; the ones left far behind are cleared away */
    for (const f of foes.slice()) if (!f.tag && !f.zone && !f.ai && dist(f.g.position) > 86) { foes.splice(foes.indexOf(f), 1); scene.remove(f.g); }
    spawn -= dt; if (!story.busy() && spawn <= 0 && foes.length < 3 && !/^(6|7|10|11|12|13|14|16|17|18|20|21|22|23)$/.test(save.quest)) { const home = Math.hypot(hero.position.x, hero.position.z) < SAFE, a = Math.random() * 7, d = home ? SAFE + 8 + Math.random() * 14 : 14 + Math.random() * 12, px = Math.max(-60, Math.min(60, (home ? 0 : hero.position.x) + Math.cos(a) * d)), pz = Math.max(-60, Math.min(60, (home ? 0 : hero.position.z) + Math.sin(a) * d)); if (Math.hypot(px, pz) > SAFE + 5 && Math.hypot(px, pz) < 63 && dist({ x: px, z: pz }) > 12) x.foe(save.level < 2 ? 'slime' : ['slime', 'slime', 'wisp', 'brute', 'hollow'][Math.floor(Math.random() * (save.quest >= 9 ? 5 : 4))], px, pz, 1 + save.level * .08); else spawn = -9; spawn = spawn === -9 ? .2 : save.quest === 0 ? 2.5 : 10; }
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
  const wants = (id) => step().who === id;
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
    cast(); scnT += dt; spokeAt += dt; if (scene_) { motes.rotation.y += dt * .25; motes.position.y = Math.sin(scnT * .8) * .08; }
    for (const id in npc) {
      const n = npc[id]; if (!n.g.visible || n.ally) continue;
      const [l, r] = n.arms, breathe = Math.sin(t * 2 + n.g.id) * .012; n.body.position.y = breathe;
      let lx = 0, rx = 0, ez = 0, hx = 0, hz = Math.sin(t * .9 + n.g.id) * .04, fore = -.15;
      const close = dist(n.g.position) < 6, talking = story.busy() && close;
      if (n.pose === 'idle') {
        if (close && !scene_) { const a = Math.atan2(hero.position.x - n.g.position.x, hero.position.z - n.g.position.z); n.g.rotation.y += Math.atan2(Math.sin(a - n.g.rotation.y), Math.cos(a - n.g.rotation.y)) * Math.min(1, dt * 4); }
        lx = Math.sin(t * 1.6 + n.g.id) * .06; rx = -lx; if (talking) { rx = -.7 - Math.sin(t * 6) * .25; fore = -1.1; hx = Math.sin(t * 7) * .04; }
        n.arms.forEach((a) => { a.sh.rotation.set(a.s < 0 ? lx : rx, 0, a.s * .1); a.el.rotation.set(a.s > 0 ? fore : -.15, 0, 0); });
        n.eyes.forEach((e) => { e.scale.y = (t * 1.3 + n.g.id) % 4 < .12 ? .15 : 1.45; });
      } else {
        const k = Math.min(1, scnT * 1.6), reach = n.pose === 'kiss' ? -.75 : -1.35;
        n.arms.forEach((a) => { a.sh.rotation.set(reach * k, 0, a.s * (.28 - .12 * k)); a.el.rotation.set(-.3 * k, 0, -a.s * 1.15 * k); });
        hx = n.pose === 'kiss' ? .24 * k : .1; hz = n.pose === 'kiss' ? .16 * k : .22 * k; ez = .18;
        n.eyes.forEach((e) => { e.scale.y = scnT > .9 ? ez : 1.45; });
      }
      n.head.rotation.set(hx, 0, hz);
      if (n.m) n.m.step(dt, talking && n.pose === 'idle' && !n.move ? 'Talk' : 'Idle', n.pose === 'idle' ? n.move : null, n.move === 'cheer' ? (t * .8 + n.g.id * .13) % 1 : 1);
    }
    if (scene_ && !x.love && Math.floor(scnT * 2.4) !== Math.floor((scnT - dt) * 2.4) && scnT > 1) emote('♥', V(scene_.mid.x + (Math.random() - .5), 2.18 + Math.random() * .25, scene_.mid.z + (Math.random() - .5)), scene_.kind === 'kiss' ? '#ff5d86' : '#ffb3c6', .32, 1.6);   // above the heads, never over a face
    for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t += dt; const k = f.t / f.life, pop = Math.min(1, f.t * 7); f.s.position.y += dt * .45; f.s.position.x += Math.sin(t * 3 + f.sway) * dt * .15; const sc = f.size * pop * (1 + (1 - pop) * .4); f.s.scale.set(sc * 2.2, sc * .55, 1); f.s.material.opacity = Math.min(1, (1 - k) * 3); if (k >= 1) { scene.remove(f.s); f.s.material.map.dispose(); f.s.material.dispose(); floats.splice(i, 1); } }
    for (const b of blossoms) if (b.visible) { b.rotation.y += dt * 2; b.position.y = .9 + Math.sin(t * 2 + b.position.x) * .15; }
    const m = !scene_ && !story.cine() && step().mark(); marker.visible = !!m; if (m) { marker.position.set(m.x, 3.4 + Math.sin(t * 3) * .25 + (queen ? 3 : 0), m.z); marker.rotation.y += dt * 2; }
    if (x.paused && x.paused()) { marker.visible = false; return; }
    markT -= dt; if (markT <= 0) { markT = .25; story.objective('Chapter ' + Math.min(save.quest + 1, STEPS.length) + ' · ' + step().title); }
  }
  /* close camera for hugs and the kiss */
  function camera(cam) {
    if (!scene_) { if (story.cine() && talkShot(cam)) return true; faceLight.intensity = 0; setLens(cam, null); shownFor = null; return false; }
    const close = !!CLOSE[scene_.kind], ease = Math.min(1, scnT / 3), e = ease * ease * (3 - 2 * ease), s = scene_.side, m = scene_.mid, fx = -s.z, fz = s.x;
    /* the kiss moves in to the two faces, a little over the partner's shoulder so hair does not hide them */
    let y = 1.62, look = 1.42, r = 2.3 - Math.min(.55, scnT * .12), sw = Math.sin(scnT * .25) * .4;
    const narrow = cam.aspect < 1 ? Math.min(1.45, 1 / Math.sqrt(cam.aspect)) : 1;   // step back on upright phones so both faces fit
    if (scene_.kind === 'sit' || scene_.kind === 'cuddle') { y = 1.35; look = .85; r = 2.5; sw *= .5; }
    if (close) {
      const head = scene_.n.g.getObjectByName('head'), face = head ? (1.52 + head.getWorldPosition(faceAt).y + .07) / 2 : 1.55;
      r = 2.3 - 1.45 * e; y = 1.62 + (face + .02 - 1.62) * e; look = 1.42 + (face - .07 - 1.42) * e; sw = .6 * scene_.k * e + Math.sin(scnT * .18) * .12;
    }
    let shotLens = 58;
    if (scene_.kind === 'kiss') {
      const head = scene_.n.g.getObjectByName('head'), face = head ? (1.52 + head.getWorldPosition(faceAt).y + .07) / 2 : 1.55, t = scnT;
      const shot = t < 2.2 ? 0 : t < 4.4 ? 1 : 2, u = Math.min(1, (t - [0, 2.2, 4.4][shot]) / [2.2, 2.2, 3.5][shot]), v = u * u * (3 - 2 * u);
      const tall = [2.3, 1.2, .56 - .1 * v][shot], wide = [1.5, .95, .52][shot]; shotLens = [40, 34, 30 - 2 * v][shot] - (t > 2.4 ? Math.pow(Math.max(0, Math.sin(t * 6.2)), 8) * .35 : 0);          // the frame breathes with the heartbeat
      r = Math.max(tall, wide / cam.aspect) / (2 * Math.tan(shotLens * Math.PI / 360));
      y = [1.95 - .25 * v, face + .05, face + .03 - .03 * v][shot]; look = [1.15, face - .1, face - .03][shot];
      sw = scene_.k * [-.35 + .25 * v, .95 - .12 * v, .83 + .14 * v][shot];
    } else if (SHOT[scene_.kind] && scene_.ev) {
      const [R, h, l, drift] = SHOT[scene_.kind], tall = cam.aspect < 1; shotLens = scene_.kind === 'stargaze' ? 58 : 46; r = R * (1.16 - .16 * e) * (tall ? Math.min(1.5, 1 / Math.sqrt(cam.aspect)) : 1); y = h + (tall ? .1 : 0); look = l - (tall ? .14 : 0); if (scene_.kind === 'stargaze') { const u = Math.min(1, Math.max(0, (scnT - 1) / 3)); look += .42 * u * u * (3 - 2 * u); } sw = Math.sin(scnT * .16 + .7) * drift * scene_.k;
    } else r *= close ? Math.min(1.12, narrow) : narrow;
    setLens(cam, shotLens); faceLight.position.set(m.x + s.x * .85, y + .18, m.z + s.z * .85); faceLight.intensity = scene_.ev ? .5 : .3;
    cam.position.set(m.x + (s.x * Math.cos(sw) + fx * Math.sin(sw)) * r, y, m.z + (s.z * Math.cos(sw) + fz * Math.sin(sw)) * r); cam.lookAt(m.x, look, m.z);
    if (scene_.kind === 'kiss' && scene_.lips && scnT >= 4.4) { const l = scene_.lips; cam.position.set(l.x + (s.x * Math.cos(sw) + fx * Math.sin(sw)) * r, l.y + .02, l.z + (s.z * Math.cos(sw) + fz * Math.sin(sw)) * r); cam.lookAt(l.x, l.y + .01, l.z); }
    if (window.__MK_TEST) window.__kissGap = scene_.apart;
    return true;
  }
  /* Aiko's (and a 3D partner's) arms, head and eyes during a scene, applied after the animation clips */
  function pose() {
    if (!scene_) return;
    const k = Math.min(1, scnT * 1.6), kind = scene_.kind, n = scene_.n;
    if (kind === 'kiss' || kind === 'hug') { embrace(hero, k, kind === 'kiss', scnT > .9); if (n.m) embrace(n.g, k, kind === 'kiss', scnT > .9); if (kind === 'kiss' && n.m) meet(n); if (kind === 'kiss' && x.rig && scnT > 2.6) { const r = x.rig(), u = Math.min(1, (scnT - 2.6) / .7); if (r) r.play('tiptoe', u); } return; }
    const al = scene_.along, s = scene_.side, m = scene_.mid, o = { t: scnT, side: s, lean: 1 };
    if (scene_.ev) sets.tick(scnT);
    /* the partner stands behind Aiko, a little to one side, so both faces are seen; shorter people look around her arm */
    if (kind === 'backhug') { const sway = Math.sin(scnT * 1.1) * .018, face = Math.atan2(s.x, s.z) - .22 * scene_.k, fx = Math.sin(face), fz = Math.cos(face), rx = fz, rz = -fx, headY = scene_.tall || (scene_.tall = n.g.getObjectByName('head') ? n.g.getObjectByName('head').getWorldPosition(V(0, 0, 0)).y : 1.62), off = .19 + Math.max(0, Math.min(.2, 1.6 - headY)) * .5; o.lean = 1; o.hold = V(m.x + fx * .27 + rx * sway, 1.12, m.z + fz * .27 + rz * sway);
      hero.position.set(m.x + fx * .1 + rx * sway, 0, m.z + fz * .1 + rz * sway); n.g.position.set(m.x - fx * .1 + rx * (off + sway), 0, m.z - fz * .1 + rz * (off + sway)); hero.rotation.y = P.face = n.g.rotation.y = face; }
    /* side by side down the path, slowing to a stop before the open ground runs out */
    if (kind === 'stroll') { const dt = Math.max(0, Math.min(.06, scnT - scene_.at)), left = scene_.reach - scene_.gone, v = Math.min(1, scnT / 1.2) * Math.min(1, Math.max(0, left) / .8) * .78, half = GAP.stroll / 2; scene_.at = scnT; scene_.gone += v * dt; m.x += s.x * v * dt; m.z += s.z * v * dt;
      glowLight.position.set(m.x + s.x * 1.1, 2.1, m.z + s.z * 1.1); motes.position.x = m.x; motes.position.z = m.z; hero.position.set(m.x + al.x * half, 0, m.z + al.z * half); n.g.position.set(m.x - al.x * half, 0, m.z - al.z * half); }
    if (kind === 'waltz') { const a = Math.atan2(al.z, al.x) + Math.sin(scnT * .45) * .92, up = Math.abs(Math.sin(scnT * 1.57)) * .022, ox = Math.sin(scnT * .5) * .14, oz = Math.cos(scnT * .5) * .1;
      hero.position.set(m.x + ox + Math.cos(a) * .26, up, m.z + oz + Math.sin(a) * .26); n.g.position.set(m.x + ox - Math.cos(a) * .26, up, m.z + oz - Math.sin(a) * .26); hero.rotation.y = P.face = Math.atan2(-Math.cos(a), -Math.sin(a)); n.g.rotation.y = Math.atan2(Math.cos(a), Math.sin(a)); }
    if (kind === 'shoulderlean') o.hold = V(m.x + s.x * .3, .67, m.z + s.z * .3);
    if (kind === 'dinner') o.hold = V(m.x - s.x * .13, .86, m.z - s.z * .13);
    if (kind === 'dance') { const a = Math.atan2(al.z, al.x) + Math.sin(scnT * .8) * .55, sway = Math.abs(Math.sin(scnT * 3.2)) * .03;
      hero.position.set(m.x + Math.cos(a) * .26, sway, m.z + Math.sin(a) * .26); n.g.position.set(m.x - Math.cos(a) * .26, sway, m.z - Math.sin(a) * .26);
      hero.rotation.y = P.face = Math.atan2(-Math.cos(a), -Math.sin(a)); n.g.rotation.y = Math.atan2(Math.cos(a), Math.sin(a)); }
    /* the taller partner gives the forehead and hand kisses */
    const swap = kind === 'forehead' || kind === 'hand', as = kind === 'stroll' ? 'hands' : kind === 'waltz' ? 'dance' : kind;
    pose2(hero, k, as, swap ? 'partner' : 'hero', n.g.position, scnT > .9, o); if (n.m) pose2(n.g, k, as, swap ? 'hero' : 'partner', hero.position, scnT > .9, o);
  }
  /* close the last gap, easing in over the first two seconds, until the two pairs of lips rest against each other */
  function meet(n) {
    hero.updateMatrixWorld(true); n.g.updateMatrixWorld(true);
    const al = scene_.along, a = lipPoint(hero, V(-al.x, 0, -al.z)), b = lipPoint(n.g, V(al.x, 0, al.z)); if (!a || !b) return;
    glossLips(hero); glossLips(n.g); gloss.value = 1;
    const ease = Math.min(1, scnT / 2.2) * .2, gap = (a.x - b.x) * al.x + (a.z - b.z) * al.z + .004, sx = (b.x - a.x) - al.x * ((b.x - a.x) * al.x + (b.z - a.z) * al.z), sz = (b.z - a.z) - al.z * ((b.x - a.x) * al.x + (b.z - a.z) * al.z);
    const dx = (-al.x * gap + sx) / 2 * ease, dz = (-al.z * gap + sz) / 2 * ease;
    hero.position.x += dx; hero.position.z += dz; n.g.position.x -= dx; n.g.position.z -= dz; n.g.position.y += (a.y - b.y) * ease;
    scene_.lips = a.add(b).multiplyScalar(.5); scene_.apart = Math.abs(gap);
  }
  /* what pressing Use would do from where Aiko stands */
  function hint() {
    const m = step().use && step().mark(); if (m && dist(m) < TALK) return 'Talk to ' + (save.quest === 3 ? 'Rin' : 'Kael');
    if (chests.some((c) => c.g.visible && dist(c) < 2.4)) return 'Open the chest';
    const id = closest(); return id ? 'Talk to ' + CAST[id].name : null;
  }
  const guide = () => ({ text: step().goal(), mark: step().mark() });
  const reset = () => { for (const f of foes) if (f.person) x.fights().release(f); queen = null; guards = duel = false; act.fresh(); winter.fresh(); x.fights().dismiss(); x.fights().clear(); };
  const romance = (kind, n, lines, done, stopped) => scenePose(kind, n, lines, done, stopped);
  return { evening, staging: () => !!scene_ || curtain, strolling: () => !!scene_ && scene_.kind === 'stroll', talking: () => !scene_ && speaker === 'aiko' && spokeAt < 3, lips: () => scene_ && scene_.lips, hint, guide, chests, small, wants, ask, romance, reset, update, kill, use, tick, camera, pose, title: () => step().goal(), npc };
}
