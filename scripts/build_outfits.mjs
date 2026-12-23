/* Builds Aiko's extra outfits by cutting fitted garments out of her own body mesh (same skin weights and
   body-size morphs, so they follow every slider and animation), and gives every outfit's Idle clip more life.
   Needs: @gltf-transform/core @gltf-transform/extensions meshoptimizer.  Run: node scripts/build_outfits.mjs <node_modules> */
import { createRequire } from 'module';
import { readdirSync } from 'fs';
const req = createRequire(process.argv[2].replace(/\/?$/, '/') + 'x.js');
const { NodeIO } = req('@gltf-transform/core');
const { ALL_EXTENSIONS } = req('@gltf-transform/extensions');
const { MeshoptDecoder, MeshoptEncoder } = req('meshoptimizer');
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const DIR = new URL('../models/aiko/', import.meta.url).pathname;

/* ---------- garment shapes: f(p) > 0 means covered; p is in metres at bind pose ---------- */
const all = (...f) => Math.min(...f), any = (...f) => Math.max(...f);
const band = (y, lo, hi) => Math.min(y - lo, hi - y);
const torso = (p) => .5 - p.arm;                                   // not on the arms
const sleeve = (p, down) => all(p.arm - .5, p.y - down, 1.34 - p.y);
const straps = (p, lo) => all(torso(p), band(p.y, lo, 1.34), .022 - Math.abs(Math.abs(p.x) - .068));
const neck = (p, front, back) => (p.z > 0 ? front : back) + Math.abs(p.x) * .25 - p.y;
const legs = (p, hem) => all(p.y - hem, .94 - p.y, torso(p));
const G = {
  swimsuit: [{ name: 'Swim_Fabric', color: '#1257c9', rough: .45, gap: .004,
    f: (p) => any(all(torso(p), p.y - (.79 + Math.max(0, Math.abs(p.x) - .025) * .75), neck(p, 1.19, 1.13)), straps(p, 1.1)) }],
  sportswim: [{ name: 'Sport_Top', color: '#e8462f', rough: .5, gap: .005,
    f: (p) => any(all(torso(p), p.y - 1.055, neck(p, 1.205, 1.21)), straps(p, 1.17)) },
  { name: 'Sport_Shorts', color: '#16213f', rough: .6, gap: .005, f: (p) => legs(p, .72) }],
  surf: [{ name: 'Surf_Top', color: '#0f9d8a', rough: .5, gap: .004,
    f: (p) => any(all(torso(p), p.y - .97, neck(p, 1.29, 1.31)), all(sleeve(p, .99))) },
  { name: 'Surf_Shorts', color: '#1d1d2b', rough: .65, gap: .006, f: (p) => all(legs(p, .66), .99 - p.y) }],
  active: [{ name: 'Active_Tee', color: '#f4f1ea', rough: .85, gap: .008,
    f: (p) => any(all(torso(p), p.y - .93, neck(p, 1.28, 1.31)), sleeve(p, 1.17)) },
  { name: 'Active_Leggings', color: '#3a2a6b', rough: .55, gap: .004, f: (p) => all(torso(p), p.y - .12, .97 - p.y) }],
  jumpsuit: [{ name: 'Jump_Satin', color: '#b3124f', rough: .28, metal: .35, gap: .007,
    f: (p) => any(all(torso(p), p.y - .1, neck(p, 1.23, 1.27)), straps(p, 1.14)) },
  { name: 'Jump_Belt', color: '#e3b04b', rough: .3, metal: .9, gap: .011, f: (p) => all(torso(p), band(p.y, .945, .985)) }],
  tracksuit: [{ name: 'Track_Jacket', color: '#d9dde6', rough: .75, gap: .012,
    f: (p) => any(all(torso(p), p.y - .9, neck(p, 1.32, 1.34)), sleeve(p, .98)) },
  { name: 'Track_Pants', color: '#232a45', rough: .8, gap: .009, f: (p) => all(torso(p), p.y - .11, .93 - p.y) }]
};

/* ---------- skinning helpers ---------- */
const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const xf = (m, v, w = 1) => [0, 1, 2].map((r) => m[r] * v[0] + m[4 + r] * v[1] + m[8 + r] * v[2] + m[12 + r] * w);
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };

/* her body is a smooth mannequin shape: round off the pointed tips on the chest (in every body-size morph too) */
function smoothBody(doc) {
  const body = doc.getRoot().listNodes().find((n) => n.getName() === 'Body'), prim = body.getMesh().listPrimitives()[0];
  const skin = body.getSkin(), ibm = skin.getInverseBindMatrices(), mats = skin.listJoints().map((j, i) => mul(j.getWorldMatrix(), ibm.getElement(i, [])));
  const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0');
  const count = P.getCount(), pos = [], world = [], group = [], keys = new Map(), members = [];
  for (let i = 0; i < count; i++) {
    const q = P.getElement(i, []), j = J.getElement(i, []), w = W.getElement(i, []), m = new Array(16).fill(0);
    j.forEach((b, k) => { if (w[k]) for (let e = 0; e < 16; e++) m[e] += w[k] * mats[b][e]; });
    pos.push(q); world.push(xf(m, q));
    const key = q.map((x) => x.toFixed(4)).join(); if (!keys.has(key)) { keys.set(key, members.length); members.push([]); }
    group.push(keys.get(key)); members[keys.get(key)].push(i);
  }
  /* each side: fit one smooth curved surface to the skin around the tip, then lay the tip area onto it */
  const M = pos.map((q, i) => { const j = J.getElement(i, []), w = W.getElement(i, []), m = new Array(16).fill(0); j.forEach((b, k) => { if (w[k]) for (let e = 0; e < 16; e++) m[e] += w[k] * mats[b][e]; }); return m; });
  const solve = (A, v) => { const n = v.length; for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; [v[c], v[p]] = [v[p], v[c]];
    for (let r = 0; r < n; r++) if (r !== c && A[c][c]) { const k = A[r][c] / A[c][c]; for (let q = c; q < n; q++) A[r][q] -= k * A[c][q]; v[r] -= k * v[c]; } } return v.map((x, i) => x / (A[i][i] || 1)); };
  const near = new Set(), areas = [];
  for (const side of [-1, 1]) {
    let tip = null;
    world.forEach((p) => { if (p[0] * side > .03 && p[0] * side < .16 && p[1] > 1.02 && p[1] < 1.24 && (!tip || p[2] > tip[2])) tip = p; });
    const d = world.map((p) => (p[2] > tip[2] - .08 ? Math.hypot(p[0] - tip[0], p[1] - tip[1]) : 9));
    const inner = [], ringV = [];
    d.forEach((r, i) => { if (r < .048) inner.push(i); else if (r < .072) ringV.push(i); });
    areas.push({ tip, inner, ringV, d });
  }
  const flatten = (values) => {                    // values: local positions for one shape
    const out = values.map((v) => v.slice());
    for (const { tip, inner, ringV, d } of areas) {
      const at = (i) => xf(M[i], values[i]), basis = (p) => { const x = (p[0] - tip[0]) * 20, y = (p[1] - tip[1]) * 20; return [1, x, y, x * x, x * y, y * y]; };
      const A = Array.from({ length: 6 }, () => new Array(6).fill(0)), v = new Array(6).fill(0);
      for (const i of ringV) { const p = at(i), b = basis(p); for (let r = 0; r < 6; r++) { v[r] += b[r] * p[2]; for (let c = 0; c < 6; c++) A[r][c] += b[r] * b[c]; } }
      const fit = solve(A, v);
      for (const i of inner) {
        const p = at(i), z = basis(p).reduce((t, x, k) => t + x * fit[k], 0), k = Math.min(1, (.048 - d[i]) / .014), dz = (z - p[2]) * k, m = M[i], s2 = m[0] * m[0] + m[1] * m[1] + m[2] * m[2];
        out[i] = values[i].map((x, c) => x + m[c * 4 + 2] * dz / s2);
      }
    }
    return out;
  };
  for (const { inner } of areas) inner.forEach((i) => near.add(group[i]));
  const rest = flatten(pos);
  for (const t of prim.listTargets()) {
    const a = t.getAttribute('POSITION'), moved = flatten(pos.map((p, i) => { const e = a.getElement(i, []); return p.map((x, c) => x + e[c]); }));
    for (const { inner } of areas) for (const i of inner) a.setElement(i, moved[i].map((x, c) => x - rest[i][c]));
  }
  for (const { inner } of areas) for (const i of inner) P.setElement(i, rest[i]);
  const idx = prim.getIndices().getArray();
  const sum = members.map(() => [0, 0, 0]);
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((e) => P.getElement(idx[i + e], [])), u = b.map((x, k) => x - a[k]), v = c.map((x, k) => x - a[k]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    for (let e = 0; e < 3; e++) { const g = group[idx[i + e]]; for (let k = 0; k < 3; k++) sum[g][k] += n[k]; }
  }
  for (const g of near) for (const i of members[g]) N.setElement(i, unit(sum[g]));
}

function garments(doc, name) {
  const root = doc.getRoot(), body = root.listNodes().find((n) => n.getName() === 'Body');
  const prim = body.getMesh().listPrimitives()[0], skin = body.getSkin(), ibm = skin.getInverseBindMatrices();
  const mats = skin.listJoints().map((j, i) => mul(j.getWorldMatrix(), ibm.getElement(i, [])));
  const isArm = skin.listJoints().map((j) => /arm|hand|thumb|index|middle|ring|pinky/i.test(j.getName()));
  const attr = (s, i) => prim.getAttribute(s).getElement(i, []);
  const count = prim.getAttribute('POSITION').getCount(), V = [];
  for (let i = 0; i < count; i++) {
    const pos = attr('POSITION', i), nrm = attr('NORMAL', i), J = attr('JOINTS_0', i), W = attr('WEIGHTS_0', i);
    const m = new Array(16).fill(0); let arm = 0, sum = 0;
    for (let k = 0; k < 4; k++) { if (!W[k]) continue; sum += W[k]; for (let e = 0; e < 16; e++) m[e] += W[k] * mats[J[k]][e]; if (isArm[J[k]]) arm += W[k]; }
    for (let e = 0; e < 16; e++) m[e] /= sum || 1;
    const w = xf(m, pos), scale = Math.hypot(m[0], m[1], m[2]);
    V.push({ pos, nrm: unit(nrm), J, W, scale, p: { x: w[0], y: w[1], z: w[2], arm: arm / (sum || 1) }, t: prim.listTargets().map((t) => t.getAttribute('POSITION').getElement(i, [])) });
  }
  const idx = prim.getIndices().getArray(), buf = root.listBuffers()[0];
  for (const node of root.listNodes()) if (/^OUTFIT_/.test(node.getName())) node.dispose();
  for (const g of G[name]) {
    const out = [], tris = [], seen = new Map(), val = V.map((v) => g.f(v.p));
    const vert = (a, b) => {                 // a alone, or the point on edge a-b where the hem crosses
      const key = b === undefined ? a : a < b ? a + '_' + b : b + '_' + a;
      if (seen.has(key)) return seen.get(key);
      const A = V[a]; let v = A;
      if (b !== undefined) {
        const B = V[b], k = val[a] / (val[a] - val[b]), L = (x, y) => x.map((n, i) => n + (y[i] - n) * k), far = k > .5 ? B : A;
        v = { pos: L(A.pos, B.pos), nrm: unit(L(A.nrm, B.nrm)), J: far.J, W: far.W, scale: far.scale, t: A.t.map((t, i) => L(t, B.t[i])) };
      }
      seen.set(key, out.length); out.push(v); return out.length - 1;
    };
    for (let i = 0; i < idx.length; i += 3) {
      const t = [idx[i], idx[i + 1], idx[i + 2]], poly = [];
      for (let e = 0; e < 3; e++) { const a = t[e], b = t[(e + 1) % 3]; if (val[a] > 0) poly.push(vert(a)); if ((val[a] > 0) !== (val[b] > 0)) poly.push(vert(a, b)); }
      for (let k = 1; k + 1 < poly.length; k++) tris.push(poly[0], poly[k], poly[k + 1]);
    }
    const acc = (type, arr) => doc.createAccessor().setType(type).setArray(arr).setBuffer(buf);
    const f32 = (n, get) => { const a = new Float32Array(out.length * n); out.forEach((v, i) => a.set(get(v), i * n)); return a; };
    const offset = (v) => v.pos.map((x, i) => x + v.nrm[i] * (g.gap / v.scale));
    const p = doc.createPrimitive().setIndices(acc('SCALAR', new Uint32Array(tris)))
      .setAttribute('POSITION', acc('VEC3', f32(3, offset))).setAttribute('NORMAL', acc('VEC3', f32(3, (v) => v.nrm)))
      .setAttribute('JOINTS_0', acc('VEC4', new Uint8Array(out.flatMap((v) => v.J))))
      .setAttribute('WEIGHTS_0', acc('VEC4', f32(4, (v) => v.W)));
    const names = body.getMesh().getExtras().targetNames;
    prim.listTargets().forEach((_, i) => p.addTarget(doc.createPrimitiveTarget(names[i]).setAttribute('POSITION', acc('VEC3', f32(3, (v) => v.t[i])))));
    const hex = [1, 3, 5].map((i) => Math.pow(parseInt(g.color.slice(i, i + 2), 16) / 255, 2.2));
    p.setMaterial(doc.createMaterial(g.name).setBaseColorFactor([...hex, 1]).setRoughnessFactor(g.rough).setMetallicFactor(g.metal || 0).setDoubleSided(true));
    const mesh = doc.createMesh('OUTFIT_' + name + '__' + g.name).addPrimitive(p).setWeights(body.getMesh().getWeights()).setExtras({ ...body.getMesh().getExtras() });
    root.listScenes()[0].listChildren()[0].addChild(doc.createNode('OUTFIT_' + name + '__' + g.name).setMesh(mesh).setSkin(skin));
  }
}

/* ---------- a longer idle: looking around, weight shifts, head tilts, a small stretch ---------- */
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const axis = (x, y, z) => qmul([Math.sin(x / 2), 0, 0, Math.cos(x / 2)], qmul([0, Math.sin(y / 2), 0, Math.cos(y / 2)], [0, 0, Math.sin(z / 2), Math.cos(z / 2)]));
const bump = (t, a, b) => (t <= a || t >= b ? 0 : Math.pow(Math.sin(Math.PI * (t - a) / (b - a)), 2));
const MOVES = {   // bone: (seconds) => [pitch, yaw, roll] added on top of the original idle
  head: (t) => [-.05 * bump(t, 12.5, 15.5), .34 * bump(t, 2, 5) - .3 * bump(t, 5.5, 8.5), .13 * bump(t, 9, 12) - .06 * bump(t, 17, 22)],
  neck_01: (t) => [0, .12 * bump(t, 2, 5) - .1 * bump(t, 5.5, 8.5), .04 * bump(t, 9, 12)],
  spine_01: (t) => [0, .05 * bump(t, 2, 5.5), .035 * Math.sin(t * Math.PI / 6)],
  spine_03: (t) => [-.09 * bump(t, 13, 16.5) + .012 * Math.sin(t * Math.PI / 2), 0, -.02 * Math.sin(t * Math.PI / 6)],
  pelvis: (t) => [0, .04 * bump(t, 18, 23), .03 * Math.sin(t * Math.PI / 6)],
  clavicle_l: (t) => [0, 0, .12 * bump(t, 13, 16.5)], clavicle_r: (t) => [0, 0, -.12 * bump(t, 13, 16.5)],
  hand_l: (t) => [.2 * bump(t, 17.5, 21.5), .15 * bump(t, 13, 16.5), 0], hand_r: (t) => [.2 * bump(t, 8, 11), 0, 0]
};
function liven(doc) {
  const idle = doc.getRoot().listAnimations().find((a) => a.getName() === 'Idle'), buf = doc.getRoot().listBuffers()[0];
  if (!idle || idle.getExtras().lively) return;
  const len = 24, fps = 15, times = Float32Array.from({ length: len * fps + 1 }, (_, i) => i / fps);
  const input = doc.createAccessor().setType('SCALAR').setArray(times).setBuffer(buf);
  for (const ch of idle.listChannels()) {
    const move = MOVES[ch.getTargetNode().getName()];
    if (ch.getTargetPath() !== 'rotation' || !move) continue;
    const s = ch.getSampler(), T = s.getInput(), O = s.getOutput(), dur = T.getElement(T.getCount() - 1, [])[0];
    const at = (t) => { let i = 0; while (i < T.getCount() - 2 && T.getElement(i + 1, [])[0] < t) i++;
      const a = O.getElement(i, []), b = O.getElement(i + 1, []), t0 = T.getElement(i, [])[0], t1 = T.getElement(i + 1, [])[0], k = Math.max(0, Math.min(1, (t - t0) / (t1 - t0 || 1)));
      const sign = a.reduce((n, v, j) => n + v * b[j], 0) < 0 ? -1 : 1; return unit(a.map((v, j) => v + (sign * b[j] - v) * k)); };
    const out = new Float32Array(times.length * 4);
    times.forEach((t, i) => out.set(unit(qmul(at(t % dur), axis(...move(t)))), i * 4));
    const sampler = doc.createAnimationSampler().setInput(input).setOutput(doc.createAccessor().setType('VEC4').setArray(out).setBuffer(buf));
    idle.addSampler(sampler); ch.setSampler(sampler);
  }
  /* the untouched channels keep their 6 s loop, repeated so the whole clip is 24 s */
  const done = new Map();
  for (const ch of idle.listChannels()) {
    const s = ch.getSampler(), T = s.getInput(); if (T === input) continue;
    if (!done.has(s)) {
      const O = s.getOutput(), n = T.getCount(), dur = T.getElement(n - 1, [])[0], size = O.getElementSize(), per = O.getCount() / n;
      const times2 = [], values = [];
      for (let r = 0; r * dur < len - 1e-3; r++) for (let i = r ? 1 : 0; i < n; i++) { times2.push(T.getElement(i, [])[0] + r * dur); for (let k = 0; k < per; k++) values.push(...O.getElement(i * per + k, [])); }
      const acc = (type, arr) => doc.createAccessor().setType(type).setArray(arr).setBuffer(buf);
      s.setInput(acc('SCALAR', new Float32Array(times2))).setOutput(acc(size === 1 ? 'SCALAR' : size === 3 ? 'VEC3' : 'VEC4', new Float32Array(values)));
      done.set(s, true);
    }
  }
  idle.setExtras({ lively: true });
}

const save = async (doc, file) => {
  const { prune, dedup } = req('@gltf-transform/functions');
  await doc.transform(prune({ keepExtras: true, keepLeaves: true }), dedup());
  await io.write(DIR + file, doc);
};
for (const f of readdirSync(DIR).filter((f) => f.endsWith('.glb') && !G[f.slice(0, -4)])) { const d = await io.read(DIR + f); smoothBody(d); liven(d); await save(d, f); }
for (const name of Object.keys(G)) { const d = await io.read(DIR + 'bikini.glb'); garments(d, name); await save(d, name + '.glb'); console.log('built', name); }
