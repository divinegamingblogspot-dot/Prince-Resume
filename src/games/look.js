/* How every 3D person looks: small shape corrections, smooth skin with make-up, painted eyes, silky hair, tailored cloth and real shoes.
   All bodies share one skeleton and one resting pose (metres, feet at y = 0, facing +z), so everything here works in that resting pose. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { time } from './gfx.js';
import { surface } from './surface.js';
import { hang, cull, shoes, heelOf, jewels, fringe, bun, waves, tailor, suits, EXTRA, bindOf } from './dress.js';
import { couture } from './couture.js';
import { netted, netKey } from './cloth.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), step = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const EYES = { aiko: ['#2b1450', '#7a3df0', '#e6c8ff'], rin: ['#3a0d1c', '#d23a5e', '#ffd0c4'], kael: ['#0d2a4a', '#2f86d8', '#c8efff'], vex: ['#3a1204', '#e0761c', '#ffe9a0'], taro: ['#2a1608', '#8a5426', '#f0cf96'], nila: ['#04302e', '#12a08e', '#c2ffe6'],
  bram: ['#1e2608', '#6d8a2c', '#e6f2a4'], sora: ['#08244e', '#2f7fe6', '#d2f4ff'], ashen: ['#2c0a0a', '#b8343a', '#ffc2a8'], lumi: ['#3c2404', '#d99a1e', '#fff2b0'], orin: ['#181c40', '#5a68d6', '#d8dcff'], zia: ['#04323c', '#14b0c8', '#c8fbff'],
  marisol: ['#0c2c12', '#2f9c52', '#d4ffc6'], kazan: ['#2c1204', '#b4501c', '#ffd6a0'], rhea: ['#10300c', '#56a03a', '#eaffb8'], dorian: ['#1c1420', '#6a4a7c', '#e6ccf2'], mei: ['#3a0f2c', '#c04a94', '#ffd4ee'], suri: ['#0a2a3c', '#2f8fb4', '#cff4ff'] };
/* how each costume is cut: 0 jacket, 1 tabard, 2 robe, 3 vest; and the colour of its trim */
const CUT = { rin: [0, '#ffd27a'], kael: [1, '#d8e2f4'], vex: [2, '#ffb14a'], taro: [3, '#e8c890'], nila: [3, '#ffe1a0'], bram: [1, '#e0b868'], sora: [0, '#f0f6ff'], ashen: [2, '#ff6b5a'], lumi: [3, '#fff0b8'], orin: [2, '#cfd6ff'], zia: [0, '#8ff4ff'], marisol: [1, '#ffe6b0'], kazan: [1, '#ffb070'], rhea: [3, '#dff2a8'], dorian: [0, '#d8b4f0'], mei: [2, '#ffd0ea'], suri: [0, '#d4f6ff'] };
/* cloth finish by the name of the material: cotton 0, satin 1, velvet 2, leather 3, sequin 4 */
const FINISH = [[/metal|Jewel/i, 5], [/denim|jeans/i, .4], [/^Coat$/, .2], [/sequin/i, 4], [/Satin|gown|party|kimono|saree|Veil/i, 1], [/Boots|biker|Leather|Belt|Frame/i, 3], [/boss|executive|dress|velvet|Scarf/i, 2], [/lehenga/i, 4]];
export const FINISHES = ['Cotton', 'Satin', 'Velvet', 'Leather', 'Sequin'];

/* ---------- shape ---------- */
const LIMB = [[.153, 1.262, .02, .309, 1.094, .024, .9], [.309, 1.094, .024, .418, .973, .16, .92], [.092, .846, .015, .128, .498, .047, .95], [.128, .498, .047, .153, .064, .024, .95]];
const JAW = [1.385, .98, .96, .93, .87, .84, .82, .79, .78, .785, .81, .86, .93, 1]; // men: face width at every centimetre from the chin up
const jaw = (y) => { const k = clamp((y - JAW[0]) * 100, 0, 11.99), i = Math.floor(k); return JAW[i + 1] + (JAW[i + 2] - JAW[i + 1]) * (k - i); };
/* each face: cheekbones, jaw, chin, nose, lips, eye slant, eye size, brow arch (1 is strong, 0 is the plain head) */
const FACE = { aiko: [1, 1, .7, 1, 1, 1, .15, 1], marisol: [.8, .5, .9, .4, .9, .7, .12, .8], vex: [1, 1, .4, .8, .3, 1.2, .1, 1.1], sora: [.6, .8, .5, 1, .2, .3, .17, .4], rhea: [.3, .2, 0, .5, .5, .5, .16, .3], rin: [0, 0, -.4, .6, .4, -.3, .2, .1], lumi: [.1, .3, -.5, 1, .1, -.5, .23, 0], nila: [.7, .4, .2, 0, 1.1, .6, .14, .7], suri: [.2, .5, -.2, .8, .5, -.2, .21, .2], zia: [.5, .9, -.1, .7, 0, .9, .18, .6], mei: [.1, .1, -.6, .3, .7, .2, .16, .5],
  kael: [.5, 0, .4, .4, 0, .2, .05, .2], dorian: [.8, .5, .6, .7, .2, .4, .06, .5], taro: [.2, -.3, .2, 0, .2, -.1, .06, 0], orin: [.9, .1, .8, .5, -.2, .1, .03, .3], ashen: [.6, .7, .3, .5, .1, .6, .07, .7], bram: [.1, -.7, .6, -.7, .2, -.2, .03, -.2], kazan: [.7, -.6, 1, -.5, 0, 0, .02, 0] };
const G2 = (x, y, w, h) => { const a = x / w, b = y / h; return Math.exp(-a * a - b * b); };
function shaper(male, who) {
  const [cheek, jawl, chin, nose, lip, slant, open, brow] = FACE[who] || [0, 0, 0, 0, 0, 0, male ? .05 : .13, 0];
  return (p, loose, hair) => {
    const s = p.x < 0 ? -1 : 1; let x = Math.abs(p.x), y = p.y, z = p.z;
    if (y > 1.36) {
      /* open the eyes a little, keep the mouth and nose where they are */
      const dx = x - .0349, dy = y - 1.4945, dz = z - .114, r = Math.hypot(dx, dy, dz * .7), e = open * (1 - step(.02, .044, r));
      x += dx * e; y += dy * e; z += dz * e * .35;
      if (!hair) {
        const f = step(.03, .08, z), cb = G2(x - .056, y - 1.471, .016, .011) * f, hol = G2(x - .05, y - 1.436, .016, .013) * f, br = G2(x, y - 1.482, .007, .013) * step(.11, .13, z), li = G2(x, y - 1.4235, .018, .0078) * f; x += cheek * (.0032 * cb - .0036 * hol); z += cheek * .0016 * cb + nose * .0017 * br + lip * .0021 * li; y += (y - 1.4235) * .2 * lip * li - chin * .0038 * G2(x, y - 1.392, .017, .012) + slant * .0024 * G2(x - .054, y - 1.497, .012, .015) * f + brow * .0024 * G2(x - .044, y - 1.521, .014, .009) * f;
        x *= 1 - .17 * nose * G2(x, y - 1.463, .019, .017) * step(.125, .145, z);
      } else if (!male && y > 1.5 && x < .078 && z > .062) { /* the old zigzag fringe is folded away under the new one */ const k = step(.062, .09, z) * (1 - step(1.578, 1.598, y)); y += (1.583 - (1.583 - y) * .12 - y) * k; z += (.1 + (z - .1) * .2 - .004 - z) * k * step(.09, .11, z); }
      if (male) x *= 1 - (1 - jaw(y)) * step(.012, .046, x) * step(1.375, 1.39, y), x *= 1 - (.125 - .085 * step(1.48, 1.54, y)) * step(.028, .066, x) * step(1.375, 1.4, y);
      else x *= 1 - (.07 + .035 * jawl) * step(1.385, 1.405, y) * (1 - step(1.42, 1.47, y)) * step(.012, .05, x);
      const k = (male ? .07 : .045) * step(1.36, 1.42, y); x *= 1 - k; y = 1.4 + (y - 1.4) * (1 - k); z = .03 + (z - .03) * (1 - k);
    } else for (const [ax, ay, az, bx, by, bz, f] of loose ? LIMB.slice(0, 2) : LIMB) {
      const vx = bx - ax, vy = by - ay, vz = bz - az, t = ((x - ax) * vx + (y - ay) * vy + (z - az) * vz) / (vx * vx + vy * vy + vz * vz); if (t < 0 || t > 1) continue;
      const cx = ax + vx * t, cy = ay + vy * t, cz = az + vz * t, d = Math.hypot(x - cx, y - cy, z - cz); if (d > .14) continue;
      const w = (1 - f) * step(0, .3, t) * step(1, .85, t) * (1 - step(.1, .14, d)); x += (cx - x) * w; y += (cy - y) * w; z += (cz - z) * w; break;
    }
    p.set(x * s, y, z); return p;
  };
}
/* closed toe caps: anything in front of the ball of the foot is pushed out to one smooth rounded shape */
function toeCap(p, n) {
  const s = p.x < 0 ? -1 : 1, x = Math.abs(p.x), u = p.z, k = step(.088, .112, u); if (p.y > .1 || k <= 0) return;
  const cx = .1575 + (u - .1) * .06, t = clamp((u - .1) / .1), W = .05 * Math.sqrt(Math.max(.002, 1 - Math.pow(t, 2.6))), H = .062 * (1 - .42 * t) * Math.sqrt(Math.max(.02, 1 - Math.pow(t, 5))), a = Math.atan2(p.y - .018, x - cx), c = Math.cos(a), q = Math.sin(a), up = q > 0 ? H - .018 : .03;
  const ex = Math.sign(c) * Math.pow(Math.abs(c), .75) * W, ey = Math.sign(q) * Math.pow(Math.abs(q), .75) * up;
  p.x += (s * (cx + ex) - p.x) * k; p.y += (.018 + ey - p.y) * k; if (n) { n.x += (s * c - n.x) * k; n.y += (q - n.y) * k; n.z += (t * t * 1.2 - n.z) * k; n.normalize(); }
}
function floats(geo, name) { const a = geo.attributes[name]; if (a.array instanceof Float32Array && !a.isInterleavedBufferAttribute) return a; const f = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); } const b = new THREE.BufferAttribute(f, 3); geo.setAttribute(name, b); return b; }

/* the men's hair was seventy separate balls; now it is one mesh of swept, tapered locks */
const CROP = { kael: 'back', kazan: 'back', taro: 'short', bram: 'short', dorian: 'fringe', orin: 'fringe', ashen: 'fringe' };
function locks(tufts, who, body) {
  const first = tufts[0], I = bindOf(body).invert(), parts = [], c = new THREE.Vector3(), mid = new THREE.Vector3(0, 1.5, .02), cut = CROP[who] || 'back', spots = [];
  const out = new THREE.Vector3(), flow = new THREE.Vector3(), v = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(), at = new THREE.Vector3();
  for (const t of tufts) { t.geometry.computeBoundingBox(); t.geometry.boundingBox.getCenter(c).applyMatrix4(bindOf(t)); spots.push([c.clone(), 0]); spots.push([c.clone().add(at.set(Math.sin(spots.length * 7.7) * .012, .004, Math.cos(spots.length * 5.1) * .012)), 0]); }
  for (let i = 0; i < 26; i++) { const a = (i / 25 - .5) * 2; spots.push([new THREE.Vector3(.083 * Math.sin(a * 1.42), 1.587 - .062 * a * a, .117 - .062 * a * a), 1]); }
  spots.forEach(([p0, line], i) => {
    out.copy(p0).sub(mid).normalize(); const r1 = Math.sin(i * 12.9898) * .5 + .5, r2 = Math.sin(i * 78.233) * .5 + .5, sx = Math.sign(p0.x + (cut === 'fringe' ? .02 : 0)) || 1;
    const len = (cut === 'short' ? .046 : cut === 'fringe' ? .088 : .082) * (.8 + r1 * .45), R = (cut === 'short' ? .0125 : .0118) * (.85 + r2 * .4), seg = 9, ring = 6;
    if (cut === 'back') v.set(sx * .18, line ? .6 : -.15, line ? -.5 : -1); else if (cut === 'short') v.set(sx * .5 + (r1 - .5), p0.y > 1.57 ? .1 : -.7, p0.z > .06 ? .4 : -.6); else v.set(sx * (.45 + r1 * .3), -1, p0.z > .05 ? .35 : -.35);
    flow.copy(v).addScaledVector(out, -v.dot(out)).normalize(); side.crossVectors(out, flow).normalize(); const pos = [], uv = [], idx = [], bend = (r2 - .5) * .03;
    for (let a = 0; a <= seg; a++) { const k = a / seg, w = R * Math.pow(Math.max(0, 1 - Math.pow(k, 2.6)), .75) * (.55 + .45 * Math.min(1, k * 3.5)) + .0004, along = (k - (line ? .06 : .3)) * len;
      up.copy(p0).addScaledVector(flow, along).addScaledVector(side, bend * k * k); at.copy(up).sub(mid); const far = p0.distanceTo(mid) + (line ? -.0025 : -.006) + Math.sin(k * 2.7) * (cut === 'back' && line ? .017 : .009) - k * k * .006; up.copy(mid).addScaledVector(at.normalize(), far + (line ? .0085 : 0));
      for (let b = 0; b <= ring; b++) { const q = b / ring * 6.2832; v.copy(up).addScaledVector(side, Math.cos(q) * w * 1.35).addScaledVector(out, Math.sin(q) * w * .55).applyMatrix4(I); pos.push(v.x, v.y, v.z); uv.push(b / ring * .3 + r1, .1 + k * .78); } }
    for (let a = 0; a < seg; a++) for (let b = 0; b < ring; b++) { const q = a * (ring + 1) + b, d = q + ring + 1; idx.push(q, q + 1, d, q + 1, d + 1, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); parts.push(g);
  });
  const G = mergeGeometries(parts), n = G.attributes.position.count, head = body.skeleton.bones.findIndex((b) => b.name === 'head'), J = new Uint16Array(n * 4), W = new Float32Array(n * 4); for (let i = 0; i < n; i++) { J[i * 4] = Math.max(0, head); W[i * 4] = 1; }
  G.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4));
  const m = new THREE.SkinnedMesh(G, first.material); m.name = 'HAIR_locks'; m.bind(body.skeleton, body.bindMatrix); body.parent.add(m); for (const t of tufts) t.removeFromParent(); return m;
}
const CUTS_OF = { marisol: 'curtain', vex: 'swept', sora: 'curtain', rhea: 'swept', rin: 'soft', lumi: 'soft', nila: 'swept', suri: 'soft', zia: 'swept', mei: 'soft' };
/* runs once per downloaded body, before it is copied for the people who share it */
export function sculpt(model) {
  model.updateMatrixWorld(true); const skinned = [], tufts = []; model.traverse((o) => { if (o.isMesh && /tuft/.test(o.name)) tufts.push(o); else if (o.isSkinnedMesh) skinned.push(o); });
  const male = tufts.length > 0, shape = shaper(male, (/^OUTFIT_npc_([a-z]+)/.exec((skinned.find((o) => /^OUTFIT_npc_/.test(o.name)) || {}).name || '') || [0, 'aiko'])[1]), p = new THREE.Vector3(), q = new THREE.Vector3(), n = new THREE.Vector3(), done = new Set();
  const body = skinned.find((o) => o.name === 'Body'), top = skinned.find((o) => /^OUTFIT_/.test(o.name)), outfit = top ? (/^OUTFIT_npc_([a-z]+)/.exec(top.name) || /^OUTFIT_([a-z]+)/.exec(top.name) || [])[1] : '';
  model.userData.person = male || /npc_/.test(top ? top.name : '') ? outfit : 'aiko'; model.userData.outfit = outfit; model.userData.male = male;
  if (tufts.length) skinned.push(locks(tufts, outfit, body));
  for (const o of skinned) {
    if (done.has(o.geometry) || /tuft/.test(o.name)) continue; done.add(o.geometry);
    const M = bindOf(o), I = M.clone().invert(), g = o.geometry, boots = /Boots/.test(o.name), hair = /^HAIR_(long|bob|pony|twin)|^Hair_Cap/.test(o.name) && !/_1$/.test(o.name), loose = /^OUTFIT_/.test(o.name) && !/Legs|trousers|Pants|Leggings|shorts|Boots|biker|jumpsuit|Stock/i.test(o.name), pos = floats(g, 'position'), nor = boots ? floats(g, 'normal') : null, morph = (g.morphAttributes.position || []).filter(() => /Body|Lashes/.test(o.name)), S = new THREE.Vector3().setFromMatrixScale(M).x;
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i).applyMatrix4(M); q.copy(p); shape(p, loose, hair);
      if (boots) { n.fromBufferAttribute(nor, i); toeCap(p, n); nor.setXYZ(i, n.x, n.y, n.z); const cuff = step(.35, .385, p.y); if (cuff) { const cx = (p.x < 0 ? -1 : 1) * .134, cz = .041, k = 1 + .13 * cuff; p.x = cx + (p.x - cx) * k; p.z = cz + (p.z - cz) * k; } if (p.y < .002) p.y -= .008; }
      if (/Flower/.test(o.name)) { p.x -= .009; p.z -= .012; }
      const near = morph.length && q.y > 1.46 && q.y < 1.53 ? 1 + (male ? .05 : .13) * (1 - step(.03, .05, Math.hypot(Math.abs(q.x) - .0349, q.y - 1.4945))) : 1; p.applyMatrix4(I); pos.setXYZ(i, p.x, p.y, p.z);
      if (near > 1) for (const m of morph) { const x = m.getX(i), y = m.getY(i), z = m.getZ(i); if (x || y || z) m.setXYZ(i, clamp(x * near, -1, 1), clamp(y * near, -1, 1), clamp(z * near, -1, 1)); }
    }
    pos.needsUpdate = true; void S;
  }
  /* skin that is always under a full costume is never drawn: half the work, and nothing pokes through */
  if (body && model.userData.person !== 'aiko' && body.geometry.index) { const g = body.geometry, a = g.attributes.position, M = bindOf(body), hid = new Uint8Array(a.count), idx = g.index, out = [], span = (re) => { const o = skinned.find((x) => re.test(x.name)); if (!o) return null; o.geometry.computeBoundingBox(); return o.geometry.boundingBox.clone().applyMatrix4(bindOf(o)); }, T = span(/_Top$/), L = span(/_Legs$/), B = span(/_Boots$/), arm = T ? Math.min(.372, T.max.x - .05) : 0, waist = L ? L.min.y + .03 : 9, boot = B ? B.max.y - .04 : -9; for (let i = 0; i < a.count; i++) { p.fromBufferAttribute(a, i).applyMatrix4(M); const x = Math.abs(p.x); hid[i] = T && p.y > T.min.y + .03 && p.y < 1.235 && x < (x > .19 ? arm : .19) || x < .3 && (p.y > waist && p.y <= (L ? L.max.y - .03 : 0) || p.y < boot) ? 1 : 0; } for (let i = 0; i < idx.count; i += 3) { const x = idx.getX(i), y = idx.getX(i + 1), z = idx.getX(i + 2); if (!(hid[x] && hid[y] && hid[z])) out.push(x, y, z); } g.setIndex(out); }
  const hairOf = skinned.find((o) => /^HAIR_/.test(o.name) && o.material.name === 'Hair'), Cap = skinned.find((o) => o.name === 'Hair_Cap'), stuff = (hairOf || Cap || {}).material;
  if (body && !male && model.userData.person !== 'aiko' && stuff) fringe(body, stuff, CUTS_OF[model.userData.person] || 'soft');
  if (body && model.userData.person === 'aiko') {
    const id = model.userData.wear || outfit, extra = EXTRA[id] && EXTRA[id][1]; model.userData.wear = id; model.userData.heel = heelOf(id); const n0 = body.geometry; body.userData.whole = { position: n0.attributes.position.clone(), normal: n0.attributes.normal, index: Array.from(n0.index.array) };
    if (extra && extra.bare) for (const o of skinned) if (/^OUTFIT_/.test(o.name)) o.removeFromParent();
    hang(skinned.filter((o) => o.parent), body, id); if (extra) { tailor(body, id, skinned.filter((o) => /^OUTFIT_/.test(o.name))); couture(body, id); } if (id === 'cocktail') cull(body, (v) => Math.abs(v.x) < .15 && v.y < 1.2 && v.y > .6); if (id === 'armour') cull(body, (v) => v.y < 1.19 && v.y > .3 && Math.abs(v.x) < (v.y > .95 ? .17 : .3) || Math.abs(v.x) > .33 && Math.abs(v.x) < .39 && v.y > .95);
    shoes(body, id); jewels(body, extra && extra.trim, extra && extra.coat ? 1 : 0); if (stuff) { for (const k of ['swept', 'curtain', 'soft', 'none']) fringe(body, stuff, k); bun(body, stuff); const long = skinned.find((o) => /^HAIR_long/.test(o.name)); if (long) waves(long); }
    delete body.userData.whole; body.geometry.attributes.position.needsUpdate = true;
  }
  return model;
}

/* ---------- painted textures, drawn once and shared ---------- */
const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const eyeMaps = {};
function eyeMap(who) {
  if (eyeMaps[who]) return eyeMaps[who]; const [dark, main, light] = EYES[who] || EYES.aiko, S = 1024, [c, g] = canvas(S), X = S * .5, Y = S * .508, RX = S * .318, RY = S * .362; let r = g.createLinearGradient(0, 0, 0, S);
  r.addColorStop(0, '#9d97a8'); r.addColorStop(.26, '#b9b3c2'); r.addColorStop(.44, '#f3eff4'); r.addColorStop(1, '#fffafb'); g.fillStyle = r; g.fillRect(0, 0, S, S);
  g.save(); g.translate(X, Y); g.scale(RX, RY); g.beginPath(); g.arc(0, 0, 1, 0, 7); g.clip();
  r = g.createLinearGradient(0, -1, 0, 1); r.addColorStop(0, dark); r.addColorStop(.42, main); r.addColorStop(.8, light); r.addColorStop(1, main); g.fillStyle = r; g.fillRect(-1, -1, 2, 2);
  for (let i = 0; i < 260; i++) { const a = i / 260 * 6.2832 + Math.random() * .02, r0 = .36 + Math.random() * .12, r1 = .62 + Math.random() * .34; g.strokeStyle = i % 3 ? light : dark; g.globalAlpha = i % 3 ? .1 + Math.max(0, Math.sin(a)) * .34 : .26; g.lineWidth = .004 + Math.random() * .011; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a + .03) * r1, Math.sin(a + .03) * r1); g.stroke(); }
  g.globalAlpha = 1; r = g.createRadialGradient(0, 0, .7, 0, 0, 1); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(.72, dark + 'aa'); r.addColorStop(1, '#0a0510'); g.fillStyle = r; g.fillRect(-1, -1, 2, 2);
  r = g.createRadialGradient(0, .02, .3, 0, .02, .52); r.addColorStop(0, '#07040c'); r.addColorStop(.35, dark + 'dd'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(-1, -1, 2, 2); g.fillStyle = '#050308'; g.beginPath(); g.arc(0, .02, .34, 0, 7); g.fill();
  r = g.createLinearGradient(0, -1, 0, .1); r.addColorStop(0, 'rgba(6,2,14,.85)'); r.addColorStop(1, 'rgba(6,2,14,0)'); g.fillStyle = r; g.fillRect(-1, -1, 2, 1.1);
  r = g.createRadialGradient(0, .72, 0, 0, .72, .6); r.addColorStop(0, light); r.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = .7; g.fillStyle = r; g.fillRect(-1, 0, 2, 1); g.globalAlpha = 1; g.restore();
  g.fillStyle = '#fff'; g.save(); g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 16; g.beginPath(); g.ellipse(X - RX * .36, Y - RY * .4, RX * .21, RY * .2, -.3, 0, 7); g.fill(); g.globalAlpha = .85; g.beginPath(); g.ellipse(X + RX * .38, Y + RY * .42, RX * .1, RY * .09, 0, 0, 7); g.fill(); g.globalAlpha = .6; g.beginPath(); g.arc(X + RX * .16, Y - RY * .56, RX * .05, 0, 7); g.fill(); g.restore();
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return (eyeMaps[who] = t);
}
let strands;
function strandMap() {
  if (strands) return strands; const [c, g] = canvas(1024), n = 1024; g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, n, n);
  for (let i = 0; i < 46; i++) { const x = Math.random() * n, w = 18 + Math.random() * 60, r = g.createLinearGradient(x, 0, x + w, 0), d = Math.random() < .5 ? '0,0,0' : '255,255,255'; r.addColorStop(0, `rgba(${d},0)`); r.addColorStop(.5, `rgba(${d},.2)`); r.addColorStop(1, `rgba(${d},0)`); g.fillStyle = r; g.fillRect(x, 0, w, n); if (x + w > n) { g.save(); g.translate(-n, 0); g.fillRect(x, 0, w, n); g.restore(); } }
  for (let i = 0; i < 1900; i++) { const x = Math.random() * n, l = Math.random(); g.strokeStyle = l > .5 ? '#fff' : '#000'; g.globalAlpha = .05 + Math.random() * .17; g.lineWidth = .6 + Math.random() * 1.5; g.beginPath(); g.moveTo(x, -10); g.bezierCurveTo(x + (Math.random() - .5) * 9, n * .3, x + (Math.random() - .5) * 9, n * .7, x, n + 10); g.stroke(); } g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; return (strands = t);
}
/* the average colour of a few rows of a picture: tells us the root and tip colours of the original hair */
function sample(tex, from, to, fallback) { try { const [, g] = canvas(8, 8), i = tex.image; g.drawImage(i, 0, i.height * from, i.width, i.height * (to - from), 0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data; let r = 0, a = 0, b = 0; for (let k = 0; k < 256; k += 4) { r += d[k]; a += d[k + 1]; b += d[k + 2]; } return new THREE.Color().setRGB(r / 16320, a / 16320, b / 16320, THREE.SRGBColorSpace); } catch (e) { return new THREE.Color(fallback); } }

/* ---------- shading ---------- */
const HEAD = `varying vec3 vBind;
  float lkH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float lkN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(lkH(i), lkH(i + vec2(1, 0)), f.x), mix(lkH(i + vec2(0, 1)), lkH(i + 1.), f.x), f.y); }
  float band(float v, float a, float b){ float w = max(fwidth(v), 1e-4); return smoothstep(a - w, a + w, v) * (1. - smoothstep(b - w, b + w, v)); }
  float spot(vec2 p, vec2 c, vec2 r){ p = (p - c) / r; return exp(-dot(p, p)); }\n`;
const LIGHT = `vec3 kV = normalize(vViewPosition), kN = normalize(normal), kL = vec3(0., 1., 0.), kC = vec3(1.);
  #if NUM_DIR_LIGHTS > 0
    kL = directionalLights[0].direction; kC = min(directionalLights[0].color * .42, vec3(1.));
  #endif
  vec3 kHv = normalize(kL + kV); float kNL = dot(kN, kL), kNV = clamp(dot(kN, kV), 0., 1.), kLit = smoothstep(.12, .5, dot(reflectedLight.directDiffuse, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .03)), kRim = pow(1. - kNV, 3.);\n`;
const UNB = `vec3 unb(vec3 d){ return (d * mat3(uBind)) / dot(uBind[0].xyz, uBind[0].xyz); }\n`;
/* inside the mouth: dark towards the back, wet, with single teeth and gums, a tongue with a middle line */
function mouth(o, name, bind, ramps) {
  const box = new THREE.Box3().setFromBufferAttribute(o.geometry.attributes.position).applyMatrix4(bind.value), tooth = /Teeth/.test(name), m = new THREE.MeshToonMaterial({ name, color: tooth ? '#fdf6ea' : '#a8505a', gradientMap: ramps.skin }); m.emissive = new THREE.Color(tooth ? '#fdf6ea' : '#a8505a'); m.emissiveIntensity = tooth ? .05 : .01;
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uBind: bind, uBox: { value: new THREE.Vector4(box.min.z, box.max.z, box.min.y, box.max.y) } }); s.vertexShader = 'uniform mat4 uBind; varying vec3 vM;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vM = (uBind * vec4(position, 1.)).xyz;');
    s.fragmentShader = 'uniform vec4 uBox; varying vec3 vM; float mD;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n mD = clamp((vM.z - uBox.x) / max(uBox.y - uBox.x, 1e-4), 0., 1.); float mY = clamp((vM.y - uBox.z) / max(uBox.w - uBox.z, 1e-4), 0., 1.); ${tooth ? 'float gap = abs(fract(vM.x / .0078 + .5) - .5) * 2.; diffuseColor.rgb *= 1. - .3 * smoothstep(.86, .98, gap); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .42, .46), smoothstep(.72, .96, mY) * .75);' : 'diffuseColor.rgb *= 1. - .28 * smoothstep(.0022, 0., abs(vM.x));'} diffuseColor.rgb *= mix(vec3(.12, .05, .06), vec3(${tooth ? '1.' : '.62'}), smoothstep(${tooth ? '.0, .8' : '.25, 1.'}, mD));`).replace('#include <opaque_fragment>', `#if NUM_DIR_LIGHTS > 0\n { vec3 h = normalize(normalize(vViewPosition) + directionalLights[0].direction); outgoingLight += vec3(.85) * pow(max(dot(normal, h), 0.), 70.) * mD * ${tooth ? '.55' : '.8'}; }\n #endif\n #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'mouth' + (tooth ? 1 : 0); return m;
}
const SWAY = { ear: 'transformed += unb(vec3(uSwing.x, 0., uSwing.y) * max(0., uLobe - vBind.y));', chest: 'transformed += unb(vec3(uSwing.z, 0., max(0., uSwing.w)) * smoothstep(1.31, 1.27, vBind.y) * .03);', hair: `float hs = clamp((1.475 - vBind.y) / .5, 0., 1.); hs *= hs; float hp = vBind.x * 44. + vBind.z * 31.; transformed += unb((vec3(sin(mkTime * 1.7 + hp) + sin(mkTime * 2.9 + hp * .6) * .5, 0., cos(mkTime * 1.4 + hp * 1.3)) * .0065 + uFlow * (.5 + .25 * sin(hp * 2.)) * 1.1) * hs);`,
  cloth: `float ct = clamp((.95 - vBind.y) / .8, 0., 1.); ct *= ct; float ca = atan(vBind.x, vBind.z); transformed += unb((uFlow * 1.5 + vec3(sin(ca), 0., cos(ca)) * (sin(mkTime * 2.1 + ca * 5. - ct * 5.) * .011 + length(uFlow) * .22 * (.5 + .5 * sin(ca * 4. + mkTime * 5.)))) * ct);`,
  veil: `float ct = clamp((1.42 - vBind.y) / .95, 0., 1.); ct *= ct; transformed += unb((uFlow * 1.7 + vec3(sin(mkTime * 1.6 + vBind.y * 9.), 0., cos(mkTime * 1.9 + vBind.x * 14.)) * .012) * ct);` };
/* a skirt in motion: its front is carried by the leg that is forward and its back by the leg that is behind, so neither comes through */
const LEAN = `
#ifdef USE_SKINNING
  vec4 mkW = skinWeight; if (aSkirt > .5) { float lz = (uBind * vec4(position, 1.)).z, ld = clamp(uStep, -1., 1.) * (smoothstep(-.07, .07, lz) * 2. - 1.), lt = step(0., ld), lk = abs(ld) * .94;
    if (aSkirt < 1.5) { float ls = mkW.y + mkW.z, lr = mix(mkW.y / max(ls, .0001), lt, lk); mkW.y = ls * lr; mkW.z = ls * (1. - lr); } else { float lh = mkW.x + mkW.y, lc = mkW.z + mkW.w, lr = mix(mkW.x + mkW.z, lt, lk), lb = lk * (1. - smoothstep(-.07, .07, lz)) * .7; lh += lc * lb; lc *= 1. - lb; mkW = vec4(lh * lr, lh * (1. - lr), lc * lr, lc * (1. - lr)); } }
#endif
`, leaning = (v) => 'uniform float uStep; attribute float aSkirt;\n' + v.replace('#include <skinnormal_vertex>', LEAN + THREE.ShaderChunk.skinnormal_vertex.replace(/skinWeight/g, 'mkW')).replace('#include <skinning_vertex>', THREE.ShaderChunk.skinning_vertex.replace(/skinWeight/g, 'mkW'));
/* muscles: the biceps rounds up when the elbow bends, the shoulder when the arm is lifted, thigh and calf when a leg carries weight; and a bent elbow or
   knee keeps its volume instead of folding flat. Worked out in the resting pose. uFlexA: elbow and knee of the +x side and of the -x side,
   uFlexB: how high the arm is, how hard the leg pushes. */
const MUSCLE = `uniform vec4 uFlexA, uFlexB;
  float mkB(float t, float c, float w){ t = (t - c) / w; return exp(-t * t); }
  float mkH(float k, float t, float f, vec4 u){ float a = max(f, 0.), b = max(-f, 0.);
    if (k < .5) return u.x * (.0088 * mkB(t, .58 - .1 * u.x, .19) * a + .003 * mkB(t, .5, .24) * b + .0065 * mkB(t, 1., .11) * b - .003 * mkB(t, 1., .1) * a) + u.z * .0055 * mkB(t, .07, .15) - (1. - u.x) * u.z * .001 * a;
    if (k < 1.5) return u.x * (.0038 * mkB(t, .22, .17) + .0065 * mkB(t, 0., .12) * b);
    if (k < 2.5) return u.w * .006 * mkB(t, .44, .27) * a + u.y * (.0052 * mkB(t, .48, .26) * b + .007 * mkB(t, 1., .1) * a);
    return (u.w * .0078 + u.y * .003) * mkB(t, .24, .15) * b + u.y * .007 * mkB(t, 0., .085) * a; }
  vec3 mkMuscle(vec3 p, out vec3 along){ along = vec3(0.); float s = p.x < 0. ? -1. : 1.; vec3 q = vec3(abs(p.x), p.yz); vec4 u = s > 0. ? vec4(uFlexA.xz, uFlexB.xz) : vec4(uFlexA.yw, uFlexB.yw);
    if (q.y > 1.33 || q.y > .9 && q.x < .15 || q.y < .07 || u.x + u.y + u.z + u.w < .01) return vec3(0.);
    vec3 A, B; float k; if (q.x > .15 && q.y > .86 || q.x > .26) { A = vec3(.153, 1.262, .02); B = vec3(.309, 1.094, .024); k = 0.; if (dot(q - B, B - A) > 0.) { A = B; B = vec3(.418, .973, .16); k = 1.; } } else { A = vec3(.092, .846, .015); B = vec3(.128, .498, .047); k = 2.; if (q.y < .498) { A = B; B = vec3(.153, .064, .024); k = 3.; } }
    vec3 v = B - A; float t = dot(q - A, v) / dot(v, v); vec3 r = q - A - v * clamp(t, 0., 1.); float d = length(r) + 1e-4, w = 1. - smoothstep(.09, .135, d); if (w <= 0.) return vec3(0.); r /= d;
    float h = mkH(k, t, r.z, u) * w, g = (mkH(k, t + .04, r.z, u) - mkH(k, t - .04, r.z, u)) * w / (.08 * length(v)); along = normalize(v) * g; along.x *= s; r.x *= s; return r * h; }\n`;
const strong = (v) => MUSCLE + v.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n vec3 mkSl, mkMu = mkMuscle((uBind * vec4(position, 1.)).xyz, mkSl); objectNormal = normalize(objectNormal - unb(mkSl) * length(uBind[0].xyz));').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += unb(mkMu);');
/* the ink line has to move exactly like the cloth or hair it surrounds */
export function swayLine(line, m, o) {
  const u = m.userData.look, k = m.userData.sway || '', big = u && u.uFlexA && o.isSkinnedMesh ? 'm' : '', nk = u ? netKey(o) : ''; if (!k && !big && !nk) return line; const c = line.clone(), base = line.onBeforeCompile;
  c.onBeforeCompile = (s) => { base(s); Object.assign(s.uniforms, { uBind: u.uBind, mkTime: time }, k ? { uFlow: u.uFlow } : {}, big ? { uFlexA: u.uFlexA, uFlexB: u.uFlexB } : {}); if (k) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec3 vBind = (uBind * vec4(position, 1.)).xyz;\n' + SWAY[k]); if (big) s.vertexShader = strong(s.vertexShader); s.vertexShader = 'uniform mat4 uBind; uniform vec3 uFlow; uniform float mkTime;\n' + UNB + s.vertexShader; if (k === 'cloth' && u.uStep) { s.uniforms.uStep = u.uStep; s.vertexShader = leaning(s.vertexShader); } if (nk) netted(s, o, true); }; if (nk || /cloth|veil/.test(k) || /couture|coat|pyjama/.test(o.name)) { /* thin cloth is seen from both sides: the ink stays behind it */ c.polygonOffset = true; c.polygonOffsetFactor = 2; c.polygonOffsetUnits = 8; }
  c.customProgramCacheKey = () => line.customProgramCacheKey() + k + big + nk; return c;
}
function shade(m, key, before, after, uniforms = {}, vertex = '', o = null) {
  const nk = o ? netKey(o) : '';
  m.onBeforeCompile = (s) => {
    surface(s, key === 'skin' ? 'skin' : /^hair/.test(key) ? 'hair' : 'cloth'); Object.assign(s.uniforms, uniforms, { mkTime: time }); const decl = Object.entries(uniforms).map(([k, u]) => `uniform ${u.value.isColor || u.value.isVector3 ? 'vec3' : u.value.isMatrix4 ? 'mat4' : u.value.isVector4 ? 'vec4' : 'float'} ${k};`).join('\n');
    s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n vBind = (uBind * vec4(position, 1.)).xyz;\n${vertex}`); if (uniforms.uFlexA) s.vertexShader = strong(s.vertexShader); s.vertexShader = `varying vec3 vBind; uniform mat4 uBind; uniform float mkTime;${uniforms.uFlow ? ' uniform vec3 uFlow;' : ''}${uniforms.uSwing ? ' uniform vec4 uSwing; uniform float uLobe;' : ''}\n` + UNB + s.vertexShader; if (uniforms.uStep) s.vertexShader = leaning(s.vertexShader); if (nk) netted(s, o);
    s.fragmentShader = (uniforms.uFlexA ? '#define LK_FLEX\n' : '') + (/cloth.*(cloth|veil|cape)/.test(key) ? '#define LK_HANGS\n' : '') + decl + '\nuniform float mkTime;\n' + HEAD + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + before).replace('#include <opaque_fragment>', LIGHT + after + '\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'look-' + key + (uniforms.uFlexA ? 'm' : '') + nk; Object.defineProperty(m.userData, 'look', { value: uniforms, enumerable: false, configurable: true, writable: true }); return m;
}
const SKIN_IN = `vec3 kP = vBind; float kFace = step(1.36, kP.y) * smoothstep(.02, .06, kP.z); vec3 kSmooth = textureLod(map, vec2(.3, .3), 6.).rgb, kRaw = texture2D(map, vMapUv).rgb; float kLip = smoothstep(.52, .36, kRaw.g / max(kRaw.r, .05)) * kFace * smoothstep(.034, .029, abs(kP.x)) * smoothstep(1.447, 1.443, kP.y) * smoothstep(1.398, 1.404, kP.y);
  diffuseColor.rgb *= mix(kSmooth * 1.03, kRaw, max(kLip, .16)) / max(kRaw, vec3(.02));
  vec2 kF = vec2(abs(kP.x), kP.y);
  diffuseColor.rgb *= mix(vec3(1.), vec3(1.06, .82, .8), kFace * (spot(kF, vec2(.043, 1.457), vec2(.019, .012)) * .62 * uMake + spot(kF, vec2(0., 1.452), vec2(.011, .008)) * .28));
  diffuseColor.rgb *= mix(vec3(1.), vec3(.6, .4, .44), kFace * uMake * spot(kF, vec2(.036, 1.5165), vec2(.021, .0072)) * .62);
  diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .24, .3), kFace * uGlam * clamp(spot(kF, vec2(.0465, 1.5025), vec2(.0135, .0068)) * .62 + spot(kF, vec2(.036, 1.4745), vec2(.017, .0032)) * .16, 0., 1.));
  diffuseColor.rgb *= mix(vec3(1.), vec3(.74, .55, .48), kFace * uGlam * clamp(spot(kF, vec2(.0575, 1.4485), vec2(.012, .0105)) * .5 + spot(kF, vec2(.0118, 1.471), vec2(.0036, .014)) * .24 + spot(kF, vec2(.034, 1.405), vec2(.02, .006)) * .22, 0., 1.));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.13, .05, .045), uGlam * kFace * smoothstep(.00125, .0007, length(kP.xy - vec2(-.0235, 1.4125))));
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(uLip, diffuseColor.rgb, .25) * (.86 + .22 * kRaw.g / max(kSmooth.g, .05)), kLip * uLipOn);`;
const SKIN_OUT = `outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.1, .84, .82), (1. - kLit) * .75);
  outgoingLight += diffuseColor.rgb * vec3(.55, .12, .06) * smoothstep(-.18, .1, kNL) * (1. - smoothstep(.1, .42, kNL)) * .32;
  float kS = max(dot(kN, kHv), 0.); outgoingLight += kC * (pow(kS, 26.) * .1 + pow(kS, 90.) * (.1 + kLip * .75) + kFace * spot(vec2(kP.x, kP.y), vec2(0., 1.4595), vec2(.0042, .006)) * .16 + uGlam * kFace * (spot(vec2(abs(kP.x), kP.y), vec2(.051, 1.4745), vec2(.012, .0052)) * .13 + spot(kP.xy, vec2(0., 1.4325), vec2(.005, .0025)) * .1)) * (.25 + .75 * kLit);
  outgoingLight += diffuseColor.rgb * vec3(1., .8, .76) * kRim * (.22 + .4 * clamp(kN.y * .6 + .4, 0., 1.));`;
const HAIR_IN = `float kSt = texture2D(map, vMapUv * vec2(1.6, 1.)).r; float kT = clamp(vMapUv.y, 0., 1.); diffuseColor.rgb = mix(uRoot, uTip, smoothstep(.15, 1., kT)) * (.55 + kSt * .66);`;
const HAIR_OUT = `vec3 kDn = normalize((viewMatrix * vec4(0., -1., 0., 0.)).xyz + 1e-4), kTg = normalize(kDn - kN * dot(kDn, kN)); float kSh = (kSt - .7) * .42; vec3 kT1 = normalize(kTg + kN * (kSh - .08)), kT2 = normalize(kTg + kN * (kSh + .22));
  float kA = dot(kT1, kHv), kB = dot(kT2, kHv), kR1 = pow(max(1. - kA * kA, 0.), 60.), kR2 = pow(max(1. - kB * kB, 0.), 14.); float kFr = smoothstep(.05, .5, kNV) * (.3 + .7 * kLit);
  outgoingLight = mix(outgoingLight, outgoingLight * vec3(.86, .8, 1.02), (1. - kLit) * .6);
  outgoingLight += (mix(uTip, vec3(1.), .55) * kR1 * .5 + uTip * kR2 * .34) * kFr * (.45 + kSt * .8);
  outgoingLight += mix(uTip, vec3(1., .86, .95), .4) * smoothstep(.45, .95, pow(1. - kNV, 2.)) * .34 * clamp(kN.y * .5 + .6, 0., 1.);`;
const CLOTH_IN = `vec3 kP = vBind; float kWear = lkN(kP.xy * 26. + kP.z * 19.); float kTrim = 0., kMetal = 0.; diffuseColor.rgb *= (.93 + kWear * .1) / (1. + .42 * dot(diffuseColor.rgb, vec3(.333)));`;
const CUTS = `if (uPart < .5) { float ax = abs(kP.x), tor = 1. - smoothstep(.17, .19, ax); float hem = band(kP.y, .905, .921) * tor, cuff = band(ax, .388, .402) * step(kP.y, 1.12), col = band(length(vec2(kP.x * 1.05, kP.y - 1.36)), .092, .1);
    float lap = band(ax - (kP.y - 1.) * .24, .004, .0105) * step(1.02, kP.y) * step(kP.y, 1.32) * step(0., kP.z), mid = band(kP.x, -.0018, .0018) * step(0., kP.z), pan = step(ax, .055 + (kP.y - .9) * .1) * tor * step(0., kP.z);
    kTrim = max(max(hem, cuff), col);
    if (uCut < .5) { kTrim = max(kTrim, max(lap, mid * step(kP.y, 1.1))); kMetal = step(length(vec2(ax - .02, fract(kP.y * 14.) / 14. - .036)), .0056) * step(kP.y, 1.08) * step(.93, kP.y) * step(0., kP.z); diffuseColor.rgb *= mix(1., .62, step(ax, (kP.y - 1.) * .24) * step(1.02, kP.y) * step(0., kP.z)); }
    else if (uCut < 1.5) { diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * .55, pan * .85); kTrim = max(kTrim, band(ax - (.055 + (kP.y - .9) * .1), -.004, .004) * step(0., kP.z)); kMetal = max(kMetal, step(length(vec2(ax - .115, kP.y - 1.285)), .012) * step(0., kP.z)); }
    else if (uCut < 2.5) { float w = kP.x + (kP.y - 1.13) * .62; kTrim = max(kTrim, band(w, -.008, .008) * step(0., kP.z) * tor); diffuseColor.rgb *= mix(1., .7, step(w, 0.) * step(0., kP.z) * tor); kTrim = max(kTrim, band(ax, .3, .307)); }
    else { diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.7 + .05, step(.205, ax)); kTrim = max(kTrim, band(ax, .198, .207)); kTrim = max(kTrim, max(mid, band(ax, .062, .066) * step(0., kP.z) * step(kP.y, 1.2))); } }
  else if (uPart < 1.5) { float sd = band(atan(kP.z - .03, abs(kP.x) - .11), -.16, .16) * step(.1, abs(kP.x)); kTrim = sd * .75; diffuseColor.rgb *= 1. - .35 * band(kP.y, .5, .506) - .35 * band(kP.y, .56, .566); }
  else if (uPart < 2.5) { float st = max(band(kP.y, .1, .118), max(band(kP.y, .215, .232), band(kP.y, .3, .317))); diffuseColor.rgb *= 1. - st * .45; kMetal = st * step(abs(abs(kP.x) - .142), .012) * step(.03, kP.z); kTrim = band(kP.y, .392, .404); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.018, .014, .016), step(kP.y, .012)); }
  else { kMetal = step(abs(kP.x), .024) * step(abs(kP.y - .935), .02) * step(0., kP.z) * (1. - step(abs(kP.x), .014) * step(abs(kP.y - .935), .01)); }
  diffuseColor.rgb = mix(diffuseColor.rgb, uTrim * (.75 + kWear * .3), kTrim); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .68, .28), kMetal);`;
const PRINT = `if (uPrint > .5) { float an = atan(kP.x, kP.z + .01); if (uPrint < 1.5 || uPrint > 3.5) { float dens = uPrint < 1.5 ? 1. : .55; vec2 g = vec2(an * 9., kP.y * 30.); g.x += step(1., mod(g.y, 2.)) * .5; vec2 f = fract(g) - .5; float rd = length(f), pt = cos(atan(f.y, f.x) * 6.) * .07; float fl = band(rd, .2 + pt, .27 + pt) + smoothstep(.09, .06, rd); float vine = band(fract(g.x * .5 + sin(kP.y * 60.) * .1), .48, .52) * .6; float hem = band(kP.y, .115, .15) + band(kP.y, .165, .172) + band(kP.y, .19, .194); float bd = step(kP.y, .3) * (1. - step(kP.y, .1)); fl = max(fl * dens * mix(.75, 1., bd), max(vine * bd, hem)); if (kP.y > 1.) fl *= smoothstep(1., 1.03, kP.y); kTrim = max(kTrim, clamp(fl, 0., 1.)); kMetal = max(kMetal, clamp(fl, 0., 1.) * .8); }
  else if (uPrint < 2.5) { vec3 pw[5]; pw[0] = vec3(.93, .08, .36); pw[1] = vec3(1., .62, .02); pw[2] = vec3(.08, .62, .3); pw[3] = vec3(.1, .34, .9); pw[4] = vec3(.55, .1, .75); for (int i = 0; i < 5; i++) { float fi = float(i); vec2 q = vec2(an * 1.5, kP.y * 4.2) + fi * vec2(3.7, 7.9); float n1 = lkN(q * 1.7) * .62 + lkN(q * 6.) * .26 + lkN(q * 24.) * .12; diffuseColor.rgb = mix(diffuseColor.rgb, pw[i] * (.8 + lkN(q * 40.) * .35), smoothstep(.58, .7, n1) * .86); float sp = lkH(floor(q * 26.)); diffuseColor.rgb = mix(diffuseColor.rgb, pw[i], step(.985, sp) * smoothstep(.45, .3, length(fract(q * 26.) - .5))); } }
  else { vec2 g = vec2(an * 13., kP.y * 40.); vec2 c0 = floor(g); float h0 = lkH(c0); vec2 f = fract(g) - .5 - (vec2(lkH(c0 + 3.), lkH(c0 + 9.)) - .5) * .5; float st = smoothstep(.16, .0, length(f)) * step(.62, h0) + smoothstep(.3, 0., abs(f.x) * 5. + abs(f.y)) * step(.9, h0) + smoothstep(.3, 0., abs(f.y) * 5. + abs(f.x)) * step(.9, h0); kTrim = max(kTrim, clamp(st, 0., 1.)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.8, 1.5, 2.4) + vec3(.02, .01, .06), smoothstep(1., .1, kP.y)); }
  diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, kTrim); }`;
const CLOTH_OUT = `float kFd = lkN(vec2(kP.x * 17. + kP.y * 9., kP.y * 21. - kP.z * 14.)) - .5; float kS = max(dot(normalize(kN + vec3(dFdx(kFd), dFdy(kFd), 0.) * 2.2), kHv), 0.), kE = 1. - kNV; vec3 kD = diffuseColor.rgb, kW = mix(kD, vec3(1.), .5);
  outgoingLight *= 1. + kFd * .2; outgoingLight = mix(outgoingLight, outgoingLight * vec3(.86, .85, 1.06), (1. - kLit) * .6); float kO = .3 + .7 * kLit;
  if (uFinish < .5) outgoingLight += kD * pow(kE, 2.5) * .5 + kC * pow(kS, 12.) * .035 * kO;
  else if (uFinish < 1.5) outgoingLight += kW * (pow(kS, 16.) * .42 + pow(max(1. - abs(dot(kN, kHv) - .72) * 3.2, 0.), 3.) * .16) * kO + kD * pow(kE, 2.) * .55;
  else if (uFinish < 2.5) { outgoingLight *= .8; outgoingLight += mix(kD, vec3(1., .9, .95), .1) * pow(kE, 2.4) * .5; }
  else if (uFinish < 3.5) outgoingLight += kC * (pow(kS, 52.) * .5 + pow(kS, 9.) * .1) * kO + vec3(.75, .85, 1.) * pow(kE, 4.) * .3;
  else if (uFinish > 4.5) { vec3 rf = reflect(-kV, kN); vec3 wr = inverseTransformDirection(rf, viewMatrix); float sk = smoothstep(-.25, .5, wr.y) * .75 + smoothstep(.12, .0, abs(wr.y - .08)) * .35 + smoothstep(.55, .95, wr.y) * .5; outgoingLight = kD * (.16 + sk * 1.05) * kO + kC * (pow(kS, 70.) * 1.3 + pow(kS, 12.) * .14) * mix(kD, vec3(1.), .6) + kD * pow(kE, 3.) * .5; }
  else { vec2 sq = vec2(atan(kP.x, kP.z + .02) * 62., kP.y * 260.); sq.x += step(1., mod(sq.y, 2.)) * .5; float sr = lkH(floor(sq)); outgoingLight *= .82 + sr * .3; outgoingLight += kW * pow(max(0., sin(sr * 40. + kN.x * 22. + kN.y * 17. + kV.x * 14.)), 24.) * 1.1 * smoothstep(.5, .35, length(fract(sq) - .5)); outgoingLight += kD * pow(kE, 2.) * .4; }
  /* threads of satin throw one long streak of light across themselves */
  if (uFinish > .5 && uFinish < 1.5) { vec3 kUp = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz + 1e-4), kT = normalize(kUp - kN * dot(kUp, kN) + vec3(0., 0., 1e-4)); float kA = dot(normalize(kT + kN * kFd * .5), kHv); outgoingLight += kW * pow(max(1. - kA * kA, 0.), 70.) * .2 * kO * smoothstep(.02, .4, kNV); }
  #ifndef LK_HANGS
  { vec2 kQ = vec2(abs(kP.x), kP.y); /* less light under the arm and between the legs */ outgoingLight *= 1. - (exp(-dot(kQ - vec2(.172, 1.17), kQ - vec2(.172, 1.17)) / .003) * .34 + exp(-kQ.x * kQ.x / .0011) * smoothstep(.86, .74, kQ.y) * .4) * step(uFinish, 4.5); }
  #endif
  /* thin cloth lets the sun through; the inside of a skirt or cape is in its own shade */
  if (uThin > .01) outgoingLight += kD * kC * uThin * clamp(.35 - kNL, 0., 1.) * (.35 + .65 * pow(clamp(dot(-kV, kL) * .5 + .5, 0., 1.), 2.));
  #ifdef DOUBLE_SIDED
    if (!gl_FrontFacing) outgoingLight *= .66;
  #endif
  outgoingLight += kC * kMetal * (pow(kS, 20.) * 1.1 + .12) + uTrim * kTrim * pow(kS, 18.) * .5; outgoingLight += vec3(.72, .86, 1.) * pow(kE, 4.) * .22 * clamp(kN.y * .6 + .5, 0., 1.);`;
const CAPE_V = `float cpT = clamp((1.36 - vBind.y) / .75, 0., 1.); float cpA = sin(vBind.x * 34. + 1.) * .5 + sin(vBind.x * 61. + mkTime * .7) * .22; vec3 cpD = normalize((vec4(0., 0., 1., 0.) * uBind).xyz); transformed += unb(uFlow * 1.3 * cpT * cpT); transformed += cpD * (-(sin(mkTime * 1.7 - cpT * 4. + vBind.x * 5.) * .035 + .03) * cpT * cpT - cpA * .012 * cpT) / length((uBind * vec4(1., 0., 0., 0.)).xyz);`;

const tones = new WeakMap();
/* gold borders move with the skirt they are sewn to */
const HANGS = /^OUTFIT_(gown|saree|lehenga|kurti|dress|kimono|party|boss)/;
export function goldFor(o, old, ctx) { if ((ctx.person || 'aiko') !== 'aiko' || !HANGS.test(o.name)) return old; const m = old.clone(), bind = { value: bindOf(o) }; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uBind: bind, uFlow: ctx.flow, mkTime: time }); s.vertexShader = 'uniform mat4 uBind; uniform vec3 uFlow; uniform float mkTime;\n' + UNB + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec3 vBind = (uBind * vec4(position, 1.)).xyz;\n' + SWAY.cloth); s.uniforms.uStep = ctx.step; s.vertexShader = leaning(s.vertexShader); netted(s, o); }; m.customProgramCacheKey = () => 'goldcloth' + netKey(o); return m; }
/* give one mesh its new material. `old` is the material that came with the model. */
export function lookFor(o, old, ramps, ctx) {
  const name = old.name || '', bind = { value: bindOf(o) }, who = ctx.person || 'aiko', make = (p, g) => new THREE.MeshToonMaterial(Object.assign({ name, gradientMap: g, transparent: old.transparent, depthWrite: old.depthWrite, side: old.side, alphaTest: old.alphaTest }, p));
  if (/^Skin/.test(name)) { const m = make({ color: old.color.clone(), map: old.map, normalMap: old.normalMap, normalScale: new THREE.Vector2(.12, .12) }, ramps.skin); if (m.map) m.map.anisotropy = 8; m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = m.map; m.emissiveIntensity = .13;
    return shade(m, 'skin', SKIN_IN, SKIN_OUT, { uBind: bind, uMake: { value: ctx.male ? .12 : who === 'aiko' ? 1 : .7 }, uGlam: { value: ctx.male ? 0 : who === 'aiko' ? 1 : /marisol|vex|nila/.test(who) ? .55 : .15 }, uLip: { value: new THREE.Color(ctx.male ? '#b9786c' : who === 'aiko' ? '#a82f44' : '#cf6a68') }, uLipOn: { value: ctx.male ? .45 : .9 }, uFold: ctx.fold, uDamp: ctx.damp, uFlexA: ctx.flexA, uFlexB: ctx.flexB }); }
  if (/^Eyes/.test(name)) { const m = make({ map: eyeMap(who) }, ramps.skin); m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = m.map; m.emissiveIntensity = .5; m.onBeforeCompile = (s) => { surface(s, 'eye'); s.uniforms.uPupil = ctx.pupil; /* the pupil opens in the dark and when somebody is dear to her: the middle of the painted iris is stretched, its edge stays */
    const at = (v) => `vec2 eUv = ${v}; { vec2 d = (eUv - vec2(.5, .508)) / vec2(.318, .362); float r = length(d); if (r < 1.) eUv = vec2(.5, .508) + d * mix(1. / uPupil, 1., smoothstep(.0, .95, r)) * vec2(.318, .362); }\n`; s.fragmentShader = 'uniform float uPupil;\n' + s.fragmentShader.replace('#include <map_fragment>', at('vMapUv') + THREE.ShaderChunk.map_fragment.replace(/vMapUv/g, 'eUv')).replace('#include <emissivemap_fragment>', THREE.ShaderChunk.emissivemap_fragment.replace(/vEmissiveMapUv/g, 'eUv')); }; m.customProgramCacheKey = () => 'look-eye2'; return m; }
  if (/^Hair$|tuft/.test(name)) { const own = old.map ? (tones.get(old.map) || tones.set(old.map, [sample(old.map, .3, .55, '#4a2040'), sample(old.map, .84, 1, '#d06a94')]).get(old.map)).map((c) => c.clone()) : [old.color.clone().multiplyScalar(1.1), old.color.clone().lerp(new THREE.Color('#ffffff'), .09)]; const m = make({ color: '#ffffff', map: strandMap(), side: THREE.DoubleSide }, ramps.world); m.emissive = own[0].clone(); m.emissiveIntensity = .1;
    m.userData.sway = ctx.male ? '' : 'hair'; return shade(m, 'hair' + m.userData.sway, HAIR_IN, HAIR_OUT, { uBind: bind, uFlow: ctx.flow, uRoot: { value: own[0] }, uTip: { value: own[1] } }, ctx.male ? '' : SWAY.hair); }
  if (/Teeth|Tongue/.test(name)) return mouth(o, name, bind, ramps);
  if (/Blush|Lashes|Petal/.test(name)) { if (/Petal/.test(name)) old.color.set('#f3a9bd'); return null; }
  if (name === 'Neon') { const m = new THREE.MeshBasicMaterial({ name, vertexColors: true }); m.color.setScalar(1.7); return m; }
  const cast = CUT[who], part = /_Top$/.test(name) ? 0 : /_Legs$/.test(name) ? 1 : /_Boots$/.test(name) ? 2 : /_Belt$/.test(name) ? 3 : -1, cape = /_cape$/.test(name), finish = (FINISH.find((f) => f[0].test(name)) || [0, name === 'Shoes' ? 3 : cape ? 2 : 0])[1];
  const x = EXTRA[ctx.wear] && who === 'aiko' ? EXTRA[ctx.wear][1] : null, base = /^OUTFIT_/.test(o.name) && !/shoes|_(coat|cocktail|armour|veil)|scarf/.test(o.name), hangs = who === 'aiko' && !/kur_white/.test(name) && (HANGS.test(o.name) || /coat_skirt|cocktail_skirt|pyjama_hem|couture_skirt/.test(o.name)), airy = /veil|armour_cape/.test(o.name), print = x && x.print && base ? x.print : 0;
  const tint = x && x.tone && base ? Object.entries(x.tone).find(([k]) => (k ? new RegExp(k, 'i').test(o.name + name) && !/trouser/.test(o.name) : !/shirt|blouse|choli|Gold|dupatta|pallu|legg/i.test(name))) : null, finishX = x && x.finish != null && base ? x.finish : finish;
  const m = make({ color: tint ? new THREE.Color(tint[1]) : old.color.clone(), map: old.map, normalMap: old.normalMap, vertexColors: old.vertexColors, normalScale: finish === 1 || finish === 3 ? new THREE.Vector2(.06, .06) : new THREE.Vector2(.22, .22) }, ramps.world);
  const swings = who === 'aiko' && /^ACC_(drops|jhumka)/.test(o.name) ? 'ear' : who === 'aiko' && /^ACC_necklace/.test(o.name) ? 'chest' : ''; m.userData.sway = hangs ? 'cloth' : airy ? 'veil' : swings; for (const t of [m.map, m.normalMap]) if (t && !t.userData.fine) { t.userData.fine = true; t.anisotropy = 8; if (part >= 0) t.repeat.multiplyScalar(2.6); }
  m.emissive = new THREE.Color(m.vertexColors ? '#000000' : m.map ? '#ffffff' : old.color); if (m.map) { m.emissiveMap = m.map; m.emissive.copy(m.color); } m.emissiveIntensity = .1; if (cape || hangs || airy) m.side = THREE.DoubleSide;
  return shade(m, 'cloth' + (part >= 0 ? 'cut' : '') + (cape ? 'cape' : '') + (print ? 'print' : '') + m.userData.sway, CLOTH_IN + (part >= 0 ? CUTS : print ? PRINT : cape ? 'kTrim = max(band(abs(kP.x) / (.13 + (1.36 - kP.y) * .2), .9, .97), 0.); diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, kTrim * .8) * (.8 + .3 * sin(kP.x * 34. + 1.) * smoothstep(1.3, .8, kP.y));' : ''), CLOTH_OUT, { uBind: bind, uFlow: ctx.flow, ...(hangs ? { uStep: ctx.step } : {}), ...(swings ? { uSwing: ctx.swing, uLobe: { value: o.userData.lobe || 1.44 } } : {}), ...(cape || airy ? {} : { uFlexA: ctx.flexA, uFlexB: ctx.flexB }), uPrint: { value: print }, uTrim: { value: new THREE.Color(cast ? cast[1] : (x && x.trim) || '#ffe2a8') }, uCut: { value: cast ? cast[0] : 0 }, uPart: { value: Math.max(0, part) }, uFinish: { value: finishX }, uThin: { value: airy ? (/veil/.test(o.name) ? .8 : .28) : hangs ? (finishX > .5 && finishX < 1.5 || finishX > 3.5 ? .42 : finishX > 1.5 ? .08 : .2) : 0 } }, cape ? CAPE_V : m.userData.sway ? SWAY[m.userData.sway] : '', o);
}
/* change hair or cloth colour later without losing the shading */
export function recolor(o, color) {
  const u = o.material.userData.look, sw = o.material.userData.sway || ''; o.material = Object.assign(o.material.clone(), { onBeforeCompile: o.material.onBeforeCompile, customProgramCacheKey: o.material.customProgramCacheKey }); const c = new THREE.Color(color);
  if (u && u.uRoot) { const own = Object.assign({}, u, { uRoot: { value: c.clone().multiplyScalar(.62) }, uTip: { value: c.clone().lerp(new THREE.Color('#ffffff'), .16) } }); shade(o.material, 'hair' + sw, HAIR_IN, HAIR_OUT, own, sw ? SWAY.hair : ''); o.material.emissive.copy(own.uRoot.value); }
  else { o.material.color.copy(c); if (o.material.emissiveMap) o.material.emissive.copy(c); Object.defineProperty(o.material.userData, 'look', { value: u, enumerable: false, configurable: true, writable: true }); }
}
export function setFinish(root, finish) { root.traverse((o) => { const u = o.isMesh && !o.userData.outline && o.material.userData.look; if (u && u.uFinish && !/Shoes|Boots|Belt|Jewel|Frame|metal|leather/.test(o.material.name)) u.uFinish.value = finish; }); }

/* stand her at the right height: heels and hats do not count */
export function fit(model, tall = 1.75) { const k = tall / 1.63; model.scale.multiplyScalar(k); model.position.y = (model.userData.heel ? .0095 : /surf|bikini|swim/.test(model.userData.wear || '') ? 0 : .0155) * k; }
/* Sewn outfits are dyed thread by thread: only the main cloth (and its darker seams) takes the new colour, borders and trims keep theirs. */
const mainCloth = (id) => { const x = EXTRA[id] && EXTRA[id][1]; if (!x) return null; const top = x.sewn && x.sewn.wear.find(([p, h]) => p === 'top' && !h.name); return top ? top[1].c : x.coat ? x.coat.c || (x.coat === 'trench' ? '#c9a878' : '#8d5a3a') : x.gown === 'cocktail' ? '#15121c' : x.pyjama ? x.pyjama[0] : null; };
function dye(o, main, tone) {
  const g = o.geometry, a = g.attributes.color; if (!a) return false; const own = g.userData.thread || (g.userData.thread = a.array.slice()), m = new THREE.Color(main), t = tone ? new THREE.Color(tone) : null, mm = m.r * m.r + m.g * m.g + m.b * m.b || 1e-6;
  for (let i = 0; i < own.length; i += 3) { const r = own[i], b = own[i + 1], c = own[i + 2], k = (r * m.r + b * m.g + c * m.b) / mm, off = Math.hypot(r - k * m.r, b - k * m.g, c - k * m.b), hit = t && k > .2 && k < 1.6 && off < Math.hypot(r, b, c) * .05 + .002; a.array[i] = hit ? t.r * k : r; a.array[i + 1] = hit ? t.g * k : b; a.array[i + 2] = hit ? t.b * k : c; }
  a.needsUpdate = true; return true;
}
/* hairstyle, fringe and jewellery on a dressed Aiko; anything left out keeps its usual choice */
export function setStyle(model, st = {}) {
  const main = mainCloth(model.userData.wear);
  model.traverse((o) => { if (!o.isMesh || o.userData.outline) return; const n = o.material.name; if (!o.userData.own) { Object.defineProperty(o.userData, 'own', { value: o.material, enumerable: false }); } const isHair = /^Hair$/.test(n), cloth = /^OUTFIT_/.test(o.name) && !/shoes|armour|buttons|belt|scarf|veil/i.test(o.name) && !/Gold|shirt|blouse|choli|legg/i.test(n); if (isHair) { o.material = o.userData.own; if (st.hairTone) recolor(o, st.hairTone); } else if (cloth) { o.material = o.userData.own; if (main && dye(o, main, st.tone)) { /* done */ } else if (st.tone && !/trousers|shorts|Legg|Pants/i.test(o.name)) recolor(o, st.tone); const u = o.material.userData.look; if (u && u.uFinish) { if (u.uFinish.first == null) u.uFinish.first = u.uFinish.value; u.uFinish.value = st.finish >= 0 && st.finish != null ? st.finish : u.uFinish.first; } } });
  const id = model.userData.wear || 'casual', worn = new Set(st.jewels || suits(id)), hair = st.hair || (EXTRA[id] && EXTRA[id][1].hair) || (id === 'bridal' || id === 'gown' || id === 'cocktail' ? 'bun' : id === 'boss' || id === 'newyear' ? 'waves' : 'long'), front = st.fringe || (hair === 'bun' ? 'curtain' : 'swept');
  model.traverse((o) => { if (o.userData.outline) return; const h = /^HAIR_(long|bob|ponytail|twintails|waves|bun)/.exec(o.name); if (h) o.visible = h[1] === hair; else if (o.userData.fringe) o.visible = o.userData.fringe === front; else if (o.userData.acc) o.visible = worn.has(o.userData.acc); else if (/^Hair_Flower/.test(o.name)) o.visible = worn.has('flower'); });
  return { hair, fringe: front, jewels: [...worn] };
}
