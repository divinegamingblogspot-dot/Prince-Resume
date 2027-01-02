// People on screen: one rig, procedural animation (IK feet and hands, breathing, gaze, blinking), strand hair.
import * as THREE from 'three';
import { creature, livingMaterial, strandMaterial } from './sdf.js';
import { BONES, AD, CAST } from './bodies.js';
import { Chain } from './cloth.js';
import { MO, Pose, loadMoves } from './mocap.js';
loadMoves(); const PV = new THREE.Vector3(), PQ = new THREE.Quaternion(), ZERO = new THREE.Vector3();
export { CAST };
export { castOf } from './bodies.js';

const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const L1 = .39, L2 = .386, A1 = .26, A2 = .23;

const eyeTex = {};
function eyeTexture(iris) {
  if (eyeTex[iris]) return eyeTex[iris]; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  let r = g.createRadialGradient(128, 128, 40, 128, 128, 128); r.addColorStop(0, '#fbf7f2'); r.addColorStop(.6, '#efe6de'); r.addColorStop(1, '#c79a8c'); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(190,60,50,.14)'; for (let i = 0; i < 26; i++) { const a = i * 2.4; g.beginPath(); g.moveTo(128 + Math.cos(a) * 125, 128 + Math.sin(a) * 125); g.quadraticCurveTo(128 + Math.cos(a + .2) * 100, 128 + Math.sin(a + .2) * 100, 128 + Math.cos(a + .05) * 82, 128 + Math.sin(a + .05) * 82); g.stroke(); }
  g.save(); g.beginPath(); g.arc(128, 128, 66, 0, 7); g.clip(); r = g.createRadialGradient(128, 150, 8, 128, 128, 66); r.addColorStop(0, '#c98a48'); r.addColorStop(.55, iris); r.addColorStop(1, '#120805'); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 150; i++) { const a = i / 150 * 6.283; g.strokeStyle = i % 3 ? 'rgba(255,200,130,.13)' : 'rgba(0,0,0,.22)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(128 + Math.cos(a) * 28, 128 + Math.sin(a) * 28); g.lineTo(128 + Math.cos(a + .04) * 62, 128 + Math.sin(a + .04) * 62); g.stroke(); }
  g.restore(); g.fillStyle = '#050303'; g.beginPath(); g.arc(128, 128, 30, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = 'rgba(20,8,4,.75)'; g.beginPath(); g.arc(128, 128, 65, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(106, 102, 13, 11, -.6, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(152, 154, 6, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return eyeTex[iris] = t;
}
export function eyeball(r, iris = '#4a2511') {
  const g = new THREE.SphereGeometry(r, 28, 20), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); uv.setXY(i, p.getX(i) / r * .5 + .5, p.getY(i) / r * .5 + .5); if (z < 0) uv.setXY(i, .02, .5); }
  return new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: eyeTexture(iris), roughness: .28, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.2, emissive: 0xffffff, emissiveMap: eyeTexture(iris), emissiveIntensity: .1 }));
}

const M4 = new THREE.Matrix4(), X = v3(1, 0, 0), Y = v3(0, 1, 0), Z = v3(0, 0, 1);
const E = new THREE.Euler(), rot = (x, y, z, q = Q()) => q.setFromEuler(E.set(x, y, z, 'YXZ'));
const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));

export class Person {
  constructor(cfg, geo) {
    this.cfg = cfg; this.geo = geo; const c = cfg, s = this.s = c.s || 1; this.root = new THREE.Group(); this.root.name = c.name; this.model = new THREE.Group(); this.model.scale.setScalar(s); this.root.add(this.model);
    const mat = livingMaterial({ cloth: true, ...(c.fabric || {}) }), body = creature({ bones: BONES, geo: geo.body, mat }); this.body = body; this.b = body.bones; this.rest = body.rest; this.model.add(body.mesh);
    const hs = c.head || 1, H = this.head = new THREE.Group(); H.scale.setScalar(hs); this.b.head.add(H);
    const skinMat = livingMaterial({ sheen: .2 }); this.face = new THREE.Mesh(geo.head, skinMat); this.face.castShadow = this.face.receiveShadow = true; H.add(this.face);
    const hairCol = c.hairCol || '#17100d', hm = livingMaterial({ hair: true }); if (c.hair) { const m = this.hairM = new THREE.Mesh(geo.hair, hm); m.castShadow = m.receiveShadow = true; H.add(m); if (geo.strands) { const s2 = this.strand = new THREE.Mesh(geo.strands, strandMaterial({ sway: .1, spec: c.old ? .4 : 1 })); s2.receiveShadow = true; H.add(s2); } }
    if (geo.face) this.realFace(c, geo.face, hairCol); else {
    // eyes: ball, clear cornea, moving lids, lashes and brows
    const er = .0232, lidMat = livingMaterial({ sheen: 0 }); this.eyes = []; this.brows = []; const skc = new THREE.Color(c.skin).multiplyScalar(.86);
    const lidG = new THREE.SphereGeometry(er * 1.075, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), nv = lidG.attributes.position.count; lidG.setAttribute('color', new THREE.BufferAttribute(new Float32Array(nv * 3).map((_, i) => [skc.r, skc.g, skc.b][i % 3]), 3)); lidG.setAttribute('aData', new THREE.BufferAttribute(new Float32Array(nv * 3).map((_, i) => i % 3 ? 0 : 1), 3)); lidG.setAttribute('aRest', lidG.attributes.position.clone());
    const lash = new THREE.TorusGeometry(er * 1.085, c.female ? .0019 : .0012, 6, 24, Math.PI), dark = new THREE.MeshStandardMaterial({ color: '#0c0706', roughness: .6 }), browM = new THREE.MeshStandardMaterial({ color: c.browCol || hairCol, roughness: .8 });
    for (const k of [1, -1]) {
      const g = new THREE.Group(); g.position.set(.036 * k, .1225, .0795); g.rotation.y = .1 * k; H.add(g); const ball = eyeball(er, c.iris); g.add(ball);
      const up = new THREE.Group(), dn = new THREE.Group(), u = new THREE.Mesh(lidG, lidMat), d = new THREE.Mesh(lidG, lidMat); d.rotation.x = Math.PI; up.add(u); dn.add(d); const la = new THREE.Mesh(lash, dark); la.rotation.x = Math.PI / 2; up.add(la); if (c.female) { const lb = new THREE.Mesh(new THREE.TorusGeometry(er * 1.08, .001, 6, 24, Math.PI), dark); lb.rotation.x = Math.PI / 2; dn.add(lb); } g.add(up, dn); this.eyes.push({ g, ball, up, dn });
      const bg = new THREE.Group(); for (let i = 0; i < 5; i++) { const t = i / 4, m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), browM); m.scale.set(.0085, (.0044 - t * .0022) * (c.female ? .7 : 1.15), .004); m.position.set((.015 + t * .036) * k, .1585 + Math.sin(t * 2.2) * .005, .1055 - t * t * .024); m.rotation.set(0, .55 * t * k, (.25 - t * .6) * k); bg.add(m); } H.add(bg); this.brows.push(bg);
    }
    // mouth interior: cavity, teeth, tongue
    const mo = this.mouth = new THREE.Group(); mo.position.set(0, .0615, .0875); H.add(mo); const cav = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), new THREE.MeshStandardMaterial({ color: '#2a0707', roughness: .5 })); cav.scale.set(.0165, .0085, .008); const teeth = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#efe7d8', roughness: .25, clearcoat: .6 })); teeth.scale.set(.0135, .0042, .0085); teeth.position.y = .0035; const tongue = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshPhysicalMaterial({ color: '#a8433f', roughness: .3 })); tongue.scale.set(.01, .003, .0082); tongue.position.y = -.0055; mo.add(cav, teeth, tongue);
    }
    this.chains = []; this.extras(c, hm, hairCol, geo);
    this.t = Math.random() * 10; this.phase = 0; this.speed = 0; this.vis = 0; this.lean = 0; this.turn = 0; this.sit = c.sit ? 1 : 0; this.blink = 1 + Math.random() * 3; this.talk = 0; this.smile = c.smile ?? .25; this.gaze = v3(); this.lookW = 0; this.gest = { wave: 0, namaste: 0, stir: 0, point: 0, throw: 0, hold: 0, cheer: 0, drive: 0, hug: 0, five: 0, shake: 0, bow: 0 }; this.want = {}; this.fl = [0, 0]; this.pelY = 0; this.stepCb = null; this.lastStep = 0; this.qm = {}; for (const k in this.b) this.qm[k] = Q();
    this.lod = 0; this.root.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && o.geometry !== geo.head && o.geometry !== geo.hair && o.geometry !== geo.wear) o.castShadow = false; });
    const keep = new Set([body.mesh, this.face, this.hairM, this.wearM, this.towelM, this.strand]); this.fine = []; this.root.traverse(o => { if (o.isMesh && !keep.has(o) && !this.eyes.some(e => e.ball === o || e.ball.children?.includes(o))) this.fine.push(o); }); this.sets = { near: geo, far: null }; this.det = 0;
  }
  /** swap between the full sculpt and a light one for people further away */
  detail(k) { const g = k ? this.sets.far : this.sets.near; if (!g) return false; if (this.det === k && this.geo === g) return true; this.det = k; this.geo = g; this.body.mesh.geometry = g.body; this.face.geometry = g.head; if (this.hairM && g.hair) this.hairM.geometry = g.hair; if (this.wearM && g.wear) this.wearM.geometry = g.wear; if (this.towelM && g.towel) this.towelM.geometry = g.towel; if (this.strand) { this.strand.visible = !k; if (g.strands) this.strand.geometry = g.strands; } for (const m of this.fine) m.visible = !k; for (const m of [this.hairM, this.wearM, this.towelM]) if (m) m.castShadow = !k; return true; }
  /** eyes, brows, teeth and tongue fitted to a scanned-style head: its own lids close by morph target */
  realFace(c, f, hairCol) {
    const H = this.head, [ex, ey, ez, er] = f.eye, dark = new THREE.MeshStandardMaterial({ color: '#0c0706', roughness: .6 }), lk = c.old && c.female ? 0 : 1; this.eyes = []; this.brows = []; this.real = f;
    for (const k of [1, -1]) { const g = new THREE.Group(); g.position.set(ex * k, ey, ez - er * .02); H.add(g); const ball = eyeball(er * .985, c.iris); g.add(ball); this.eyes.push({ g, ball });
      const pts = [], n = c.female || c.kid ? 64 : 84, br = f.brow, V = [], I = [], C = new THREE.Color(c.browCol || hairCol); for (let i = 0; i < n; i++) { const u = i / n * (br.length - 1), q = Math.min(br.length - 2, u | 0), w = u - q, A = br[q], B = br[q + 1], t = i / n, th = (c.female ? .0017 : c.kid ? .0022 : .0036) * (1 - t * .55), r1 = ((i * 7919) % 97) / 97 - .5, r2 = ((i * 104729) % 89) / 89, x = A[0] + (B[0] - A[0]) * w, y = A[1] + (B[1] - A[1]) * w + r1 * th * 2, z = A[2] + (B[2] - A[2]) * w + .0007, len = .0075 + r2 * .003, a = .85 - t * .95 + r1 * .3, dx = Math.cos(a) * len, dy = Math.sin(a) * len, wd = .00075, j = V.length / 3; V.push((x - Math.sin(a) * wd) * k, y + Math.cos(a) * wd, z, (x + Math.sin(a) * wd) * k, y - Math.cos(a) * wd, z, (x + dx) * k, y + dy, z + .0002 - (x + dx > .045 ? .002 : 0)); I.push(j, k > 0 ? j + 1 : j + 2, k > 0 ? j + 2 : j + 1); }
      const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); bg.setIndex(I); bg.computeVertexNormals(); const m = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ color: C, roughness: .7, side: THREE.DoubleSide })), G = new THREE.Group(); G.add(m); H.add(G); this.brows.push(G);
      if (lk) { const LV = [], LI = [], N = c.female ? 22 : 13, ll = c.female ? .0062 : .0032; for (let i = 0; i < N; i++) { const a = .25 + i / (N - 1) * 2.6, x = Math.cos(a) * er * .93, y = Math.sin(a) * er * .47 + er * .02, z = Math.sqrt(Math.max(0, er * er - x * x - y * y)) + .0012, j = LV.length / 3, o = -Math.cos(a) * .3; LV.push(x - .0005, y, z, x + .0005, y, z, x + Math.cos(a) * ll * .5, y + ll * .55, z + ll * .75); LI.push(j, j + 1, j + 2); } const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(LV, 3)); lg.setIndex(LI); lg.computeVertexNormals(); const lm = new THREE.Mesh(lg, new THREE.MeshStandardMaterial({ color: '#080505', roughness: .8, side: THREE.DoubleSide })); g.add(lm); this.eyes[this.eyes.length - 1].lash = lm; } }
    const mo = this.mouth = new THREE.Group(), m = f.mouth; mo.position.set(0, m[1], m[2] - .012); H.add(mo); const teeth = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#efe7d8', roughness: .25, clearcoat: .6 })), cav = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), new THREE.MeshStandardMaterial({ color: '#2a0707', roughness: .5 })), tongue = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshPhysicalMaterial({ color: '#a8433f', roughness: .3 })); teeth.scale.set(.0165, .0055, .009); teeth.position.y = .0006; cav.scale.set(.018, .011, .007); cav.position.z = -.004; tongue.scale.set(.011, .003, .009); tongue.position.set(0, -.008, 0); mo.add(cav, teeth, tongue);
  }
  extras(c, hm, hairCol, geo) {
    const H = this.head, std = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .5, ...o }), add = (g, m, p, r, s, par = H) => { const o = new THREE.Mesh(g, m); o.position.set(...p); if (r) o.rotation.set(...r); if (s) o.scale.set(...s); o.castShadow = true; par.add(o); return o; };
    const gold = std('#e0a63a', { metalness: 1, roughness: .28 });
    const f = geo.face, dz = f ? f.eye[2] + .0135 - .0795 : 0; if (c.bindi) add(new THREE.SphereGeometry(.0042, 10, 8), std(c.bindi), f ? f.bindi : [0, .161, .1035], null, [1, 1, .4]);
    if (c.earrings) for (const k of [1, -1]) add(new THREE.TorusGeometry(.009, .0022, 8, 16), gold, f ? [(f.lobe[0] + .002) * k, f.lobe[1] - .006, f.lobe[2]] : [.108 * k, .08, 0], [0, .3, 0]);
    if (c.glasses) { const g = std('#1a1512', { roughness: .3 }), gg = new THREE.Group(); gg.position.set(0, f ? -.001 : 0, dz); H.add(gg); const add = (G, m, p, r, s) => { const o = new THREE.Mesh(G, m); o.position.set(...p); if (r) o.rotation.set(...r); if (s) o.scale.set(...s); gg.add(o); return o; }; for (const k of [1, -1]) { add(new THREE.TorusGeometry(.0275, .0022, 8, 28), g, [.037 * k, .121, .11], [0, .12 * k, 0], [1.05, .9, 1]); add(new THREE.CapsuleGeometry(.0018, .1, 4, 6), g, [.084 * k, .126, .06], [Math.PI / 2, 0, -.33 * k]); add(new THREE.CircleGeometry(.0265, 24), new THREE.MeshPhysicalMaterial({ color: '#fff', transparent: true, opacity: .12, roughness: .05, envMapIntensity: 2.5 }), [.037 * k, .121, .111], [0, .12 * k, 0], [1.05, .9, 1]).castShadow = false; } add(new THREE.CapsuleGeometry(.002, .016, 4, 6), g, [0, .125, .113], [0, 0, Math.PI / 2]); }
    if (geo.mous) { const m = new THREE.Mesh(geo.mous, hm); m.castShadow = true; if (f) m.position.set(0, f.mouth[1] - .0622, f.mouth[2] - .0925); H.add(m); }
    if (geo.wear) { const m = this.wearM = new THREE.Mesh(geo.wear, livingMaterial({ cloth: true })); m.castShadow = true; if (f) { m.scale.set(.88, .97, .93); m.position.y = -.002; } H.add(m); }
    if (c.bangles) for (const s of ['L', 'R']) for (let i = 0; i < 4; i++) { const k = s === 'L' ? 1 : -1, o = add(new THREE.TorusGeometry(.031, .0026, 8, 24), i % 2 ? gold : std(c.bangles, { clearcoat: 1, roughness: .2 }), [AD[0] * (.16 + i * .011) * k, AD[1] * (.16 + i * .011), 0], null, null, this.b['fore' + s]); o.quaternion.setFromUnitVectors(Z, v3(AD[0] * k, AD[1], 0)); }
    if (c.mala) add(new THREE.TorusGeometry(.07, .0032, 8, 32), gold, [0, .152, .036], [2.15, 0, 0], [1.05, 1.35, 1], this.b.chest);
    if (c.watch) { const o = add(new THREE.CylinderGeometry(.03, .03, .018, 20), std('#222', { roughness: .3 }), [AD[0] * .2, AD[1] * .2, 0], null, null, this.b.foreL); o.quaternion.setFromUnitVectors(Y, v3(AD[0], AD[1], 0)); }
    if (geo.towel) { const o = this.towelM = new THREE.Mesh(geo.towel, livingMaterial()); o.position.y = -1.16; o.castShadow = true; this.b.chest.add(o); }
    if (c.hair === 'braid') { const m = new THREE.MeshStandardMaterial({ color: hairCol, roughness: .5 }), tmp = v3(); this.braid = (scene) => { const ch = new Chain({ n: 7, len: .062 * this.s, r0: .027 * this.s, r1: .012 * this.s, mat: m, parent: scene, anchor: o => H.localToWorld(o.set(0, .075, -.135)), sphere: () => { this.b.chest.getWorldPosition(tmp); tmp.y += .03; tmp.r = .15 * this.s; return tmp; } }); this.chains.push(ch); }; }
  }
  setQ(name, q) { const o = this.b[name], p = o.parent.isBone ? this.qm[o.parent.name] : null; this.qm[name].copy(q); p ? o.quaternion.copy(p).invert().multiply(q) : o.quaternion.copy(q); }
  /** two-bone solver in model space: legs and arms */
  limb(upper, lower, root, target, l1, l2, r1, r2, pole) {
    const d = v3().subVectors(target, root); let L = d.length(); d.divideScalar(L || 1); L = Math.min(Math.max(L, .08), l1 + l2 - .0015);
    const ca = Math.min(1, Math.max(-1, (l1 * l1 + L * L - l2 * l2) / (2 * l1 * L))), sa = Math.sqrt(1 - ca * ca), pl = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
    const kd = v3().addScaledVector(d, ca).addScaledVector(pl, sa), knee = root.clone().addScaledVector(kd, l1), end = root.clone().addScaledVector(d, L);
    // full frames (direction + pole) keep the limb from twisting
    const frame = (dir, ref) => { const x = v3().crossVectors(ref, dir).normalize(), z = v3().crossVectors(x, dir); return Q().setFromRotationMatrix(M4.makeBasis(x, dir, z)); };
    const rp = this.rp || Z, up = frame(kd, pl).multiply(frame(r1, rp).invert()), ld = end.sub(knee).normalize(), lo = frame(ld, pl).multiply(frame(r2, rp).invert());
    this.setQ(upper, up); this.setQ(lower, lo); return lo;
  }
  setExpression(e) { this.smile = e; }
  update(dt, o = {}) {
    dt = Math.min(dt, .05); const c = this.cfg, t = this.t += dt, S = this.s, sp = this.speed = damp(this.speed, o.speed || 0, 9, dt), run = ss(2.4, 4.2, sp / S), mv = ss(.05, .7, sp / S), sit = this.sit;
    for (const k in this.gest) this.gest[k] = damp(this.gest[k], this.want[k] || 0, 9, dt); const G = this.gest;
    this.lean = damp(this.lean, o.accel || 0, 6, dt); this.turn = damp(this.turn, o.turn || 0, 7, dt);
    const stride = (.68 + run * .85) * S * (.75 + .25 * Math.min(1, sp / S)); this.phase = (this.phase + sp * dt / (stride * 2 * .98)) % 1; const ph = this.phase, st = .6 - run * .24;
    // recorded motion: steps driven by distance walked, activities by time
    let M = null, mw = 0; if (MO.d) { const act = this.act && MO.d[this.act] ? this.act : null; this.actW = damp(this.actW || 0, act && mv < .3 && !sit ? 1 : 0, 5, dt); if (act !== this.actL && act) { this.actL = act; this.actT = Math.random(); } const w0 = mv * (1 - sit); this.pose ||= new Pose(); if (w0 > .02 && this.lod < 2) { const v = sp / S, wk = c.old || c.hunch ? 'slow' : c.gait || 'walk', a = MO.d[wk], b = MO.d.run, r = ss(1.9, 3.3, v), dist = a.dist * (1 - r) + b.dist * r * Math.max(.8, Math.min(1.15, v / 3.6)); this.mph = ((this.mph || 0) + v * dt / (dist * Math.max(.62, Math.min(1, .55 + v / a.dist * .5)))) % 1; if (r < .999) { this.pose.read(wk, this.mph, 1 - r, true); if (r > .001) this.pose.read('run', this.mph, r, false); } else this.pose.read('run', this.mph, 1, true); M = this.pose; mw = w0; } else if (this.actW > .02 && this.actL) { const cl = MO.d[this.actL]; this.actT = (this.actT + dt * (cl.fps / cl.f) * (this.actS || 1)) % 1; this.pose.read(this.actL, this.actT); M = this.pose; mw = this.actW * (1 - sit); } } const mk = 1 - Math.min(1, mw);
    // hips: bob, sway and weight shift
    const idle = 1 - mv, sway = Math.sin(t * .55 + c.name.length) * .022 * idle * (1 - sit), breath = Math.sin(t * (1.7 + run * 2.4)) * .5 + .5;
    const bob = mv * (run ? -.02 - .045 * run * Math.abs(Math.cos(ph * Math.PI * 2)) : -.008) - mv * (1 - run) * .016 * Math.abs(Math.cos(ph * Math.PI * 2 + .3));
    const feet = [], gy0 = this.root.position.y, ry = this.root.rotation.y, cs = Math.cos(ry), sn = Math.sin(ry); let low = 0;
    for (let i = 0; i < 2; i++) {
      const k = i ? -1 : 1, p = (ph + i * .5) % 1; let z, y = 0, pitch = 0;
      if (p < st) { const u = p / st; z = (.5 - u) * stride * st * 1.9 / S * .62; pitch = u > .72 ? (u - .72) * 2.4 : u < .15 ? -(.15 - u) * 2.4 : 0; y = u > .72 ? (u - .72) * .12 : 0; }
      else { const u = (p - st) / (1 - st), e = u * u * (3 - 2 * u); z = (-.5 + e) * stride * st * 1.9 / S * .62; y = Math.sin(u * Math.PI) * (.075 + run * .16) + (1 - u) * .034; pitch = Math.sin(u * Math.PI * .9 + .35) * (.5 + run * .55) * (1 - u) - u * .36 * (1 - u) * 2; }
      const T = v3((.1 - run * .035) * k, .075 + y * mv, z * mv + (i ? -.015 : .02) * idle);
      if (o.ground && !this.lod) { const wx = this.root.position.x + (T.x * cs + T.z * sn) * S, wz = this.root.position.z + (-T.x * sn + T.z * cs) * S, g = (o.ground(wx, wz, gy0 + .25) - gy0) / S; this.fl[i] = damp(this.fl[i], Math.abs(g) < .32 ? g : 0, 16, dt); T.y += this.fl[i]; low = Math.min(low, this.fl[i]); }
      let down = p < st; if (M) { const o2 = 19 + i * 7, f = M.p(o2, PV); down = f.y < .11; f.y += this.fl[i]; T.lerp(f, mw); } feet.push({ T, pitch: pitch * mv, down });
      if (o.onStep && mv > .5) { const was = this['dn' + i]; const dn = M && mw > .5 ? feet[i].down : p < st; if (dn && !was) o.onStep(run); this['dn' + i] = dn; }
    }
    this.pelY = damp(this.pelY, low, 12, dt);
    const rd = o.ride, seat = rd ? rd.seat : o.seat ?? c.seat ?? .5, cross = c.cross && !rd, hipP = v3(sway + mv * Math.sin(ph * Math.PI * 2) * .012, .88 + bob + this.pelY - (1 - mv) * .004 * breath, 0); if (sit) { hipP.y += (seat / S + .1 - hipP.y) * sit; if (rd) hipP.z += (rd.sz || 0) / S * sit; }
    if (o.lift) hipP.y += o.lift;
    if (sit > .01) feet.forEach(({ T }, i) => { const k = i ? -1 : 1, pa = rd?.ped != null ? rd.ped + i * Math.PI : null, s2 = rd ? v3(rd.foot[0] * k / S, rd.foot[1] / S + (pa !== null ? Math.sin(pa) * .09 : 0), rd.foot[2] / S + (pa !== null ? Math.cos(pa) * .09 : 0)) : cross ? v3(-.13 * k, seat / S + .045, .2 + i * .05) : v3(.1 * k, .075, .4); T.lerp(s2, sit); });
    if (M) { const h = M.p(0, PV); h.y += this.pelY + (o.lift || 0); h.x *= .8; hipP.lerp(h, mw); } this.b.hips.position.copy(hipP);
    const tw = Math.sin(ph * Math.PI * 2 + Math.PI * .5) * (.13 + run * .12) * mv, roll = Math.sin(ph * Math.PI * 2) * .035 * mv + sway * 1.6, fwd = .03 + run * .2 + mv * .03 + this.lean * .1 + (c.hunch || 0) + G.stir * .16 + G.bow * 1.05 + G.hug * .1 + (rd ? (rd.ped != null ? .28 : .1) : 0);
    { const qh = rot(run * .08 + sit * -.04, tw * .55, -roll + this.turn * -.05), qs = rot(fwd * .5, tw * .1, roll * .3 - this.turn * .05), qc = rot(fwd + breath * .012, -tw * .7, roll * .55 - this.turn * .07); if (M) { const ex = rot((c.hunch || 0) + this.lean * .1 + G.stir * .16, 0, this.turn * -.07); qh.slerp(M.q(0, PQ), mw); qs.slerp(M.q(1, PQ), mw); qc.slerp(M.q(2, PQ).premultiply(ex), mw); } this.setQ('hips', qh); this.setQ('spine', qs); this.setQ('chest', qc); }
    this.b.chest.scale.set(1 + breath * .008, 1 + breath * .006, 1 + breath * (.018 + run * .012));
    // legs
    const hq = this.qm.hips; [['L', 1], ['R', -1]].forEach(([s, k], i) => {
      const R = v3(.088 * k, -.03, 0).applyQuaternion(hq).add(hipP), F = feet[i], pole = cross && sit > .5 ? v3(k * 1.4, .55, .35) : v3(.05 * k, 0, 1); if (M) pole.lerp(M.p(33 + i * 3, PV), mw); this.rp = Z;
      this.limb('thigh' + s, 'shin' + s, R, F.T, L1, L2, v3(.008 * k, -.39, .008).normalize(), v3(.004 * k, -.385, -.008).normalize(), pole); { const fq = cross && sit > .5 ? rot(1.0, k * .6, k * -.9) : rot(F.pitch, .08 * k, 0); if (M) fq.slerp(M.q(4 + i, PQ), mw); this.setQ('foot' + s, fq); }
    });
    // arms: swing, or reach for a gesture target
    const cq = this.qm.chest, chestP = v3(0, .12, 0).applyQuaternion(hq).add(hipP).add(v3(0, .16, 0).applyQuaternion(this.qm.spine)); this.rp = v3(0, 0, -1);
    [['L', 1], ['R', -1]].forEach(([s, k], i) => {
      const SH = v3(.165 * k, .145 + breath * .003, 0).applyQuaternion(cq).add(chestP), sw = Math.sin(ph * Math.PI * 2 + (i ? 0 : Math.PI)) * mv * (.17 + run * .12), wd = c.belly ? .06 : 0;
      let T = v3((.205 + wd + run * .02) * k, -.45 + run * .2 + Math.abs(sw) * .25 * (1 + run), sw * 1.25 + .05 + run * .17).add(v3(SH.x - .165 * k, SH.y, SH.z)); T.x -= .02 * k; T.y += Math.sin(t * 1.1 + i) * .003;
      if (sit > .01) T.lerp(v3(.13 * k, hipP.y + .1, .24), sit); if (M) { const h = M.p(39 + i * 3, PV); h.x += wd * k; T.lerp(h.add(SH), mw); }
      const hand = v3(), pole = v3(k * .55, -.2, -1); if (M) pole.lerp(M.p(45 + i * 3, PV), mw * (1 - Math.min(1, G.namaste + G.cheer + G.wave * i + G.point * i + G.throw * i))); const mix = (w, x, y, z) => { if (w > .004) T.lerp(hand.set(x, y, z), w); };
      const top = SH.y; if (c.rest === 'hip') mix(idle * (i ? 1 : 0) * .98, -.19, hipP.y + .1, .06);
      mix(G.namaste, .012 * k, top - .13, .235); if (i) { mix(G.wave, -.3 + Math.sin(t * 9) * .07, top + .3, .14); mix(G.point, -.12, top + .02, .5); mix(G.throw, -.16, top + .02 + Math.sin(this.throwT * Math.PI) * .32, -.1 + this.throwT * .55); mix(G.stir, -.05 + Math.cos(t * 3.4) * .06, top - .27, .36 + Math.sin(t * 3.4) * .05); } else { mix(G.stir, .2, top - .3, .3); mix(G.hold, .1, top - .22, .27); }
      if (rd) mix(G.drive, rd.hands[0] * k / S, rd.hands[1] / S, rd.hands[2] / S); mix(G.hug, .1 * k, top - .1, .36); mix(G.bow, .07 * k, top - .34, .42); if (i) { mix(G.five, -.06, top + .26, .36); mix(G.shake, .02, top - .24 + Math.sin(t * 11) * .025, .37); } mix(G.cheer, .24 * k, top + .38 + Math.abs(Math.sin(t * 8)) * .05, .06); if (this.talk && !i && !sit) mix(.55 * this.talkW, .2 + Math.sin(t * 2.3) * .04, top - .2 + Math.sin(t * 3.1) * .05, .24);
      const lo = this.limb('arm' + s, 'fore' + s, SH, T, A1, A2, v3(AD[0] * k, AD[1], 0), v3(AD[0] * k, AD[1], 0), pole); const hq2 = lo.clone(); if (G.namaste > .05) hq2.slerp(this.nam(k), G.namaste); if (i && G.wave > .05) hq2.multiply(rot(0, 0, Math.sin(t * 9) * .25 * G.wave)); this.setQ('hand' + s, hq2);
    });
    // head: look at the target, or drift
    let yaw = Math.sin(t * .37) * .16 * idle, pit = Math.sin(t * .53) * .04, gx = 0, gy = 0; const lk = o.look; this.lookW = damp(this.lookW, lk ? 1 : 0, 5, dt);
    if (lk) this.gaze.lerp(lk, 1 - Math.exp(-9 * dt)); if (this.lookW > .01) { const hp = this.head.getWorldPosition(v3()); hp.y += .12 * S; const d = this.gaze.clone().sub(hp), lx = d.x * cs - d.z * sn, lz = d.x * sn + d.z * cs; let a = Math.atan2(lx, lz), b = -Math.atan2(d.y, Math.hypot(lx, lz)); if (Math.abs(a) > 1.9) a = 0; const ca = Math.max(-.95, Math.min(.95, a)), cb = Math.max(-.5, Math.min(.5, b)); yaw += (ca - yaw) * this.lookW; pit += (cb - pit) * this.lookW; gx = (a - ca) * .5 * this.lookW; }
    this.hy = damp(this.hy || 0, yaw, 7, dt); this.hp = damp(this.hp || 0, pit, 7, dt); const nod = this.talk ? Math.sin(t * 5.3) * .035 : 0;
    if (M && mw > .02) { const hw = mw * (1 - this.lookW * .85) * (mv > .3 ? .35 : 1), q0 = rot(this.hp + nod, this.hy, 0).slerp(M.q(3, PQ), hw); this.setQ('neck', this.qm.chest.clone().slerp(q0, .5)); this.setQ('head', q0); } else { this.setQ('neck', rot(this.hp * .4 + (c.hunch || 0) * .3, this.hy * .4, 0)); this.setQ('head', rot(this.hp + nod - run * .04, this.hy, Math.sin(t * .8) * .02 + (this.talk ? Math.sin(t * 3.7) * .05 : 0))); }
    // face
    if (this.lod < 2) {
      this.blink -= dt; if (this.blink < -.16) this.blink = 1.6 + Math.random() * 3.6; const bl = this.blink < 0 ? Math.sin(-this.blink / .16 * Math.PI) : 0, sq = (o.squint || 0) + this.smile * .22 + (c.old ? .3 : 0), sacX = Math.sin(Math.floor(t * 1.3) * 7.1) * .06, sacY = Math.sin(Math.floor(t * 1.1) * 3.7) * .04;
      if (this.real) { const m = this.face.morphTargetInfluences, f = this.real; this.talkW = damp(this.talkW || 0, this.talk ? 1 : 0, 8, dt); this.eyes.forEach((e) => { e.ball.rotation.set(sacY + this.hp * .1, gx + sacX, 0); if (e.lash) e.lash.rotation.x = bl * .95 + sq * .12; }); const syl = this.talk ? Math.max(0, Math.sin(t * 15.7) * .5 + Math.sin(t * 9.3) * .5) : 0, oo = this.talk ? Math.max(0, Math.sin(t * 6.1)) * .55 : 0; this.jaw = damp(this.jaw || 0, Math.max(syl * .5, (o.mouth || 0) * .9), 20, dt); this.sm = damp(this.sm || 0, this.smile, 6, dt); this.oo = damp(this.oo || 0, oo * (1 - Math.max(0, this.sm) * .6), 14, dt); this.bw = damp(this.bw || 0, (this.talk ? .25 + Math.sin(t * 2.1) * .3 : 0) + (o.wide || 0) * .8, 8, dt); m[0] = this.jaw; m[1] = Math.max(0, this.sm) * .62; m[2] = Math.max(0, this.bw); m[3] = Math.min(1, bl * 1.02 + Math.max(0, sq) * .22); m[4] = this.oo; m[5] = Math.max(0, -this.sm) * .8 + Math.max(0, -this.bw) * .4; this.brows.forEach(b => { b.position.y = Math.max(0, this.bw) * .0045 - m[5] * .003; }); this.mouth.visible = this.jaw > .03; this.mouth.scale.set(1, .3 + this.jaw * 1.2, 1); this.mouth.position.y = f.mouth[1] - this.jaw * .009; } else { this.eyes.forEach((e, i) => { e.ball.rotation.set(sacY + this.hp * .1, gx + sacX - (i ? -.1 : .1), 0); e.up.rotation.x = -.47 + sq * .3 + bl * .85 - (o.wide || 0) * .2; e.dn.rotation.x = .62 - sq * .4 - bl * .12; });
      this.talkW = damp(this.talkW || 0, this.talk ? 1 : 0, 8, dt); const mth = this.talk ? Math.max(0, Math.sin(t * 17) * .5 + Math.sin(t * 11.3) * .5) * .9 : 0; this.jaw = damp(this.jaw || 0, Math.max(mth, o.mouth || 0), 22, dt); const m = this.face.morphTargetInfluences; this.sm = damp(this.sm || 0, this.smile, 6, dt); m[0] = this.jaw; m[1] = this.sm; m[2] = this.talk ? .3 + Math.sin(t * 2.1) * .3 : 0;
      this.mouth.scale.set(1 + this.sm * .12, .25 + this.jaw * 1.05, 1); this.mouth.position.y = .0622 - this.jaw * .006; this.mouth.position.z = .0845 + this.jaw * .0035; this.brows.forEach(b => b.position.y = m[2] * .005); }
    }
    if (this.strand) this.strand.visible = this.lod < 1; for (const ch of this.chains) ch.step(dt);
  }
  nam(k) { // palms together, fingers up
    const d = v3(-.1 * k, .98, .12).normalize(), f = (dir, ref) => { const x = v3().crossVectors(ref, dir).normalize(), z = v3().crossVectors(x, dir); return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, dir, z)); };
    return f(d, v3(0, .2, -1)).multiply(f(v3(AD[0] * k, AD[1], 0), Z).invert());
  }
}

