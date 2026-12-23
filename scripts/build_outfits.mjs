/* Source models are the untouched originals: node scripts/build_outfits.mjs <node_modules> <originals dir>.
   Builds Aiko's extra outfits by cutting fitted garments out of her own body mesh (same skin weights and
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
const SRC = process.argv[3].replace(/\/?$/, '/'), CAST_DIR = new URL('../models/cast/', import.meta.url).pathname;
const sharp = req('sharp');
const { KHRTextureTransform, EXTTextureWebP } = req('@gltf-transform/extensions');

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
  succubus: [{ name: 'Succ_Leather', color: '#3a0a18', rough: .3, metal: .25, gap: .006,
    f: (p) => any(all(torso(p), p.y - (.79 + Math.max(0, Math.abs(p.x) - .025) * .75), neck(p, 1.19, 1.12)), straps(p, 1.12)) },
  { name: 'Succ_Gloves', color: '#14060c', rough: .35, metal: .2, gap: .005, f: (p) => all(p.arm - .5, 1.1 - p.y) },
  { name: 'Succ_Stockings', color: '#1a0910', rough: .45, gap: .004, f: (p) => all(torso(p), .66 - p.y) },
  { name: 'Succ_Trim', color: '#c0123c', rough: .25, metal: .7, gap: .01, f: (p) => any(all(torso(p), band(p.y, .93, .955)), all(torso(p), band(p.y, .64, .668))) }],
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
    V.push({ pos, nrm: unit(nrm), J, W, scale, uv: attr('TEXCOORD_0', i), p: { x: w[0], y: w[1], z: w[2], arm: arm / (sum || 1) }, t: prim.listTargets().map((t) => t.getAttribute('POSITION').getElement(i, [])) });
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
        v = { uv: L(A.uv, B.uv), pos: L(A.pos, B.pos), nrm: unit(L(A.nrm, B.nrm)), J: far.J, W: far.W, scale: far.scale, t: A.t.map((t, i) => L(t, B.t[i])) };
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
      .setAttribute('WEIGHTS_0', acc('VEC4', f32(4, (v) => v.W))).setAttribute('TEXCOORD_0', acc('VEC2', f32(2, (v) => v.uv)));
    const names = body.getMesh().getExtras().targetNames;
    prim.listTargets().forEach((_, i) => p.addTarget(doc.createPrimitiveTarget(names[i]).setAttribute('POSITION', acc('VEC3', f32(3, (v) => v.t[i])))));
    const hex = [1, 3, 5].map((i) => Math.pow(parseInt(g.color.slice(i, i + 2), 16) / 255, 2.2));
    p.setMaterial(doc.createMaterial(g.name).setBaseColorFactor([...hex, 1]).setRoughnessFactor(g.rough).setMetallicFactor(g.metal || 0).setDoubleSided(true));
    const mesh = doc.createMesh('OUTFIT_' + name + '__' + g.name).addPrimitive(p).setWeights(body.getMesh().getWeights()).setExtras({ ...body.getMesh().getExtras() });
    root.listScenes()[0].listChildren()[0].addChild(doc.createNode('OUTFIT_' + name + '__' + g.name).setMesh(mesh).setSkin(skin));
  }
}

/* ---------- surface detail: baked into the colour (games) and as normal maps (site viewer) ---------- */
let seed = 7; const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const noise = (w, h, cw, ch) => { const g = Float32Array.from({ length: cw * ch }, rand), out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const fx = x / w * cw, fy = y / h * ch, i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, at = (p, q) => g[(q % ch) * cw + (p % cw)];
    out[y * w + x] = (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b; } return out; };
const webp = (data, w, h, channels) => sharp(Buffer.from(data), { raw: { width: w, height: h, channels } }).webp({ quality: 90 }).toBuffer();
async function normalMap(heights, n, k) {
  const out = new Uint8Array(n * n * 3);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const h = (i, j) => heights[((y + j + n) % n) * n + ((x + i + n) % n)], v = unit([(h(-1, 0) - h(1, 0)) * k, (h(0, -1) - h(0, 1)) * k, 1]);
    out.set(v.map((c) => Math.round(c * 127 + 128)), (y * n + x) * 3); }
  return webp(out, n, n, 3);
}
const N = 256, weaveH = Float32Array.from({ length: N * N }, (_, i) => { const x = i % N, y = i / N | 0; return Math.abs(Math.sin(x * Math.PI / 8)) * ((x >> 3) + (y >> 3) & 1) + Math.abs(Math.sin(y * Math.PI / 8)) * ((x >> 3) + (y >> 3) + 1 & 1); });
const WEAVE = await normalMap(weaveH, N, .9), PORE = await normalMap(noise(N, N, 80, 80), N, 1.6), STRAND = await normalMap(noise(N, N, 96, 6), N, 1.8);
const CLOTH = await webp(Uint8Array.from(weaveH, (h) => 222 + Math.round(h * 33)), N, N, 1);
async function shade(tex, amount, cw, ch) {      // multiply a colour texture by soft noise
  const { data, info } = await sharp(Buffer.from(tex.getImage())).raw().toBuffer({ resolveWithObject: true }), { width: w, height: h, channels: c } = info;
  const n = noise(w, h, cw, ch), m = noise(w, h, Math.ceil(cw / 9), Math.ceil(ch / 9));
  for (let i = 0; i < w * h; i++) { const k = 1 + (n[i] - .5) * amount + (m[i] - .5) * amount * .8; for (let j = 0; j < 3; j++) data[i * c + j] = Math.min(255, data[i * c + j] * k); }
  tex.setImage(await webp(data, w, h, c)).setMimeType('image/webp');
}
async function detail(doc) {
  const root = doc.getRoot(); doc.createExtension(EXTTextureWebP).setRequired(true);
  const xform = doc.createExtension(KHRTextureTransform), made = new Map();
  const tex = (name, img) => made.get(name) || made.set(name, doc.createTexture(name).setImage(img).setMimeType('image/webp')).get(name);
  const tile = (info, n) => info.setWrapS(10497).setWrapT(10497).setExtension('KHR_texture_transform', xform.createTransform().setScale([n, n]));
  const done = new Set();
  for (const mesh of root.listMeshes()) for (const prim of mesh.listPrimitives()) {
    const m = prim.getMaterial(), name = m && m.getName(); if (!m || done.has(m) || !prim.getAttribute('TEXCOORD_0')) continue; done.add(m);
    if (/Blush|Eyes|Lashes|Teeth|Tongue|Gold|Flower/.test(name)) continue;
    const skin = name === 'Skin', hair = name === 'Hair';
    m.setNormalTexture(tex(skin ? 'pore' : hair ? 'strand' : 'weave', skin ? PORE : hair ? STRAND : WEAVE)).setNormalScale(skin ? .25 : hair ? .5 : .45);
    tile(m.getNormalTextureInfo(), skin ? 14 : hair ? 2 : 14);
    if (skin) { await shade(m.getBaseColorTexture(), .09, 700, 700); m.setRoughnessFactor(.46); }
    else if (hair) await shade(m.getBaseColorTexture(), .45, 260, 14);
    else if (!m.getBaseColorTexture() && !/Gold|Belt|Trim_?$/.test(name)) { m.setBaseColorTexture(tex('cloth', CLOTH)); tile(m.getBaseColorTextureInfo(), 14); }
  }
}

/* ---------- small rigid accessories, fixed to one bone ---------- */
const inv = (m) => { const a = Array.from({ length: 4 }, (_, r) => [0, 1, 2, 3].map((c) => m[c * 4 + r]).concat([0, 1, 2, 3].map((c) => +(c === r))));
  for (let c = 0; c < 4; c++) { let p = c; for (let r = c + 1; r < 4; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r; [a[c], a[p]] = [a[p], a[c]]; const d = a[c][c]; a[c] = a[c].map((v) => v / d);
    for (let r = 0; r < 4; r++) if (r !== c) { const k = a[r][c]; a[r] = a[r].map((v, i) => v - k * a[c][i]); } }
  return Array.from({ length: 16 }, (_, i) => a[i % 4][4 + (i / 4 | 0)]); };
function solid(doc, name, bone, color, verts, tris, rough = .4) {   // verts are world positions at bind pose
  const root = doc.getRoot(), joint = root.listNodes().find((n) => n.getName() === bone), M = inv(joint.getWorldMatrix()), buf = root.listBuffers()[0];
  const P = verts.map((v) => xf(M, v)), nrm = P.map(() => [0, 0, 0]);
  for (let i = 0; i < tris.length; i += 3) { const [a, b, c] = [0, 1, 2].map((e) => P[tris[i + e]]), u = b.map((x, k) => x - a[k]), v = c.map((x, k) => x - a[k]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (let e = 0; e < 3; e++) for (let k = 0; k < 3; k++) nrm[tris[i + e]][k] += n[k]; }
  const acc = (type, arr) => doc.createAccessor().setType(type).setArray(arr).setBuffer(buf);
  const hex = [1, 3, 5].map((i) => Math.pow(parseInt(color.slice(i, i + 2), 16) / 255, 2.2));
  const prim = doc.createPrimitive().setIndices(acc('SCALAR', new Uint16Array(tris))).setAttribute('POSITION', acc('VEC3', new Float32Array(P.flat()))).setAttribute('NORMAL', acc('VEC3', new Float32Array(nrm.map(unit).flat())))
    .setMaterial(doc.createMaterial(name).setBaseColorFactor([...hex, 1]).setRoughnessFactor(rough).setDoubleSided(true));
  joint.addChild(doc.createNode('OUTFIT_' + name).setMesh(doc.createMesh('OUTFIT_' + name).addPrimitive(prim)));
}
/* a tube that follows points, tapering from radius r0 to r1 */
function tube(points, r0, r1, sides = 10) {
  const verts = [], tris = [];
  points.forEach((p, i) => { const q = points[Math.min(i + 1, points.length - 1)], o = points[Math.max(0, i - 1)], d = unit(q.map((x, k) => x - o[k]));
    const u = unit(Math.abs(d[1]) < .9 ? [d[2], 0, -d[0]] : [0, -d[2], d[1]]), w = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]], r = r0 + (r1 - r0) * i / (points.length - 1);
    for (let s = 0; s < sides; s++) { const a = s / sides * 6.2832; verts.push(p.map((x, k) => x + (u[k] * Math.cos(a) + w[k] * Math.sin(a)) * r)); }
    if (i) for (let s = 0; s < sides; s++) { const a = (i - 1) * sides + s, b = (i - 1) * sides + (s + 1) % sides, c = a + sides, e = b + sides; tris.push(a, b, c, b, e, c); } });
  return [verts, tris];
}
const curve = (a, b, c, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return a.map((x, k) => (1 - t) * (1 - t) * x + 2 * (1 - t) * t * b[k] + t * t * c[k]); });
function succubusParts(doc) {
  for (const s of [-1, 1]) {
    solid(doc, 'succ_horn' + s, 'head', '#2a0c14', ...tube(curve([s * .055, 1.6, .02], [s * .15, 1.67, 0], [s * .1, 1.75, -.02]), .022, .002));
    /* wing: a bat membrane stretched between finger bones */
    const root = [s * .06, 1.16, -.12], tips = [[s * .3, 1.62, -.24], [s * .6, 1.4, -.3], [s * .55, 1.1, -.28], [s * .36, .94, -.24]], elbow = [s * .22, 1.4, -.22];
    const edge = [];
    tips.forEach((t, i) => { edge.push(t); const n = tips[i + 1] || root; for (let j = 1; j < 8; j++) { const k = j / 8, dip = Math.sin(k * Math.PI) * .34; edge.push(t.map((x, c) => { const flat = x + (n[c] - x) * k; return flat + (elbow[c] - flat) * dip; })); } });
    const pts = [elbow, ...edge, root], tri = []; for (let i = 1; i < pts.length - 1; i++) tri.push(0, i, i + 1); tri.push(0, pts.length - 1, 1);
    solid(doc, 'succ_wing' + s, 'spine_03', '#4a0d22', pts, tri, .55);
    [[root, elbow], [elbow, tips[0]], [elbow, tips[1]], [elbow, tips[2]], [elbow, tips[3]]].forEach(([a, b], i) => solid(doc, 'succ_bone' + s + i, 'spine_03', '#1c050c', ...tube(curve(a, a.map((x, k) => (x + b[k]) / 2 + (k === 1 ? .03 : 0)), b, 6), i < 2 ? .016 : .009, .004, 8)));
  }
  const path = curve([0, .9, -.12], [.05, .35, -.55], [.3, .62, -.42], 24);
  solid(doc, 'succ_tail', 'pelvis', '#3a0a18', ...tube(path, .018, .007));
  const [x, y, z] = path[path.length - 1];
  solid(doc, 'succ_tailtip', 'pelvis', '#c0123c', [[x, y + .08, z + .02], [x + .045, y, z], [x, y - .012, z + .005], [x - .045, y, z], [x, y + .02, z + .025], [x, y + .02, z - .025]], [0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4, 1, 0, 5, 2, 1, 5, 3, 2, 5, 0, 3, 5]);
}

/* ---------- the companions: their own bodies, hair and clothes, built from the same rig ---------- */
/* who: [man?, hair style, hair rgb, skin tint, top, legs, trim, boots, cut] */
const CASTS = {
  rin: [0, 'bob', [232, 122, 52], [1, 1, 1], '#2f9e8f', '#33475b', '#ffd166', '#5b3a22', 'shorts'],
  kael: [1, 'short', [58, 62, 88], [.8, .66, .56], '#2c3a63', '#20263c', '#8c2f45', '#3b2a1f', 'coat'],
  vex: [0, 'long', [236, 232, 255], [1, .93, .93], '#2a1638', '#160d22', '#ff3d9a', '#0d0814', 'coat'],
  taro: [1, 'short', [52, 32, 20], [.86, .72, .6], '#b5451f', '#3d2b1f', '#ffd166', '#2b1d12', 'coat'],
  nila: [0, 'ponytail', [44, 34, 70], [.78, .62, .52], '#6d3fb8', '#2a1d4a', '#ffd166', '#1c1230', 'shorts'],
  bram: [1, 'short', [150, 70, 28], [.9, .76, .66], '#5a4632', '#33281c', '#ff9a4d', '#241a10', 'coat'],
  sora: [0, 'long', [170, 224, 255], [1, .97, .95], '#1f4f99', '#16284d', '#e8f6ff', '#0f1c38', 'coat'],
  ashen: [1, 'short', [235, 84, 40], [.84, .68, .56], '#2b1a1a', '#1c1212', '#ff5a2e', '#120a0a', 'coat'],
  lumi: [0, 'twintails', [246, 236, 255], [1, .96, .94], '#e9dcff', '#8a6fd6', '#ffd166', '#6a54b0', 'shorts'],
  orin: [1, 'short', [222, 232, 240], [.68, .53, .45], '#274b5e', '#172e3a', '#9fe0ff', '#0e1d26', 'coat'],
  zia: [0, 'ponytail', [255, 82, 162], [.98, .9, .86], '#10131f', '#1d2440', '#6ef3d6', '#0a0c16', 'coat'],
  marisol: [0, 'long', [150, 46, 32], [.86, .7, .6], '#8c2f2f', '#241a14', '#ffd166', '#1a100c', 'coat'],
  kazan: [1, 'short', [38, 28, 28], [.66, .5, .4], '#4a3a22', '#2a2014', '#e0b04a', '#1a130c', 'coat'],
  rhea: [0, 'ponytail', [120, 240, 204], [1, .95, .92], '#1d5f57', '#123a36', '#eafff8', '#0c2824', 'coat'],
  dorian: [1, 'short', [216, 176, 92], [.9, .78, .68], '#6b1f1f', '#2a1414', '#ffd166', '#180c0c', 'coat'],
  mei: [0, 'bob', [46, 30, 52], [1, .95, .92], '#7fd0b0', '#3a5a52', '#fff0c2', '#2a443e', 'shorts'],
  suri: [0, 'twintails', [52, 112, 214], [.82, .68, .58], '#24508f', '#182d55', '#9fe0ff', '#10203e', 'shorts']
};
for (const [id, [man, , , , top, low, trim, boot, cut]] of Object.entries(CASTS)) {
  const coat = cut === 'coat';
  G['npc_' + id] = [
    { name: id + '_Top', color: top, rough: .65, gap: man ? .016 : .009, f: (p) => any(all(torso(p), p.y - (coat ? .9 : .99), neck(p, man ? 1.34 : 1.27, man ? 1.36 : 1.3)), sleeve(p, coat ? .97 : 1.15)) },
    { name: id + '_Legs', color: low, rough: .8, gap: man ? .012 : .008, f: coat ? (p) => all(torso(p), p.y - .2, .93 - p.y) : (p) => legs(p, .64) },
    { name: id + '_Belt', color: trim, rough: .35, metal: .6, gap: man ? .022 : .014, f: (p) => all(torso(p), band(p.y, .912, .95)) },
    { name: id + '_Boots', color: boot, rough: .5, gap: .012, f: (p) => all(.5 - p.arm, (coat ? .42 : .27) - p.y) }];
}

/* a man's face: straight heavier brows without long lashes, natural lips and a shadow of stubble */
async function manFace(doc) {
  const root = doc.getRoot();
  const placed = (name) => { const n = root.listNodes().find((n) => n.getName() === name), prim = n.getMesh().listPrimitives()[0], sk = n.getSkin(), ib = sk.getInverseBindMatrices(), mats = sk.listJoints().map((j, i) => mul(j.getWorldMatrix(), ib.getElement(i, [])));
    const P = prim.getAttribute('POSITION'), J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0');
    const world = Array.from({ length: P.getCount() }, (_, i) => { const j = J.getElement(i, []), w = W.getElement(i, []), m = new Array(16).fill(0); j.forEach((b, k) => { if (w[k]) for (let e = 0; e < 16; e++) m[e] += w[k] * mats[b][e]; }); return xf(m, P.getElement(i, [])); });
    return { prim, P, world, idx: prim.getIndices().getArray() }; };
  const hb = placed('Lashes_Brows'), keep = [];
  for (let i = 0; i < hb.idx.length; i += 3) { const t = [hb.idx[i], hb.idx[i + 1], hb.idx[i + 2]]; if (t.reduce((a, v) => a + hb.world[v][1], 0) / 3 > 1.513) keep.push(...t); }
  if (keep.length) {
    const used = [...new Set(keep)], mid = used.reduce((a, v) => a + hb.P.getElement(v, [])[1], 0) / used.length;
    for (const v of used) { const p = hb.P.getElement(v, []); p[1] = mid + (p[1] - mid) * 1.5; hb.P.setElement(v, p); }
    hb.prim.getIndices().setArray(new Uint32Array(keep));
  }
  const body = placed('Body'), uv = body.prim.getAttribute('TEXCOORD_0'), tex = body.prim.getMaterial().getBaseColorTexture();
  const { data, info } = await sharp(Buffer.from(tex.getImage())).raw().toBuffer({ resolveWithObject: true }), { width: w, height: h, channels: c } = info;
  const raster = (t, paint) => { const q = t.map((v) => { const u = uv.getElement(v, []); return [u[0] * w, u[1] * h]; }), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]);
    const e = (a, b, x, y) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]), area = e(q[0], q[1], q[2][0], q[2][1]); if (!area || Math.max(...xs) - Math.min(...xs) > w / 4) return;
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(h - 1, Math.max(...ys)); y++) for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= Math.min(w - 1, Math.max(...xs)); x++)
      if ([0, 1, 2].every((k) => e(q[k], q[(k + 1) % 3], x + .5, y + .5) / area >= -.01)) paint((y * w + x) * c); };
  const stubble = new Set(), lips = new Set();
  for (let i = 0; i < body.idx.length; i += 3) {
    const t = [body.idx[i], body.idx[i + 1], body.idx[i + 2]], p = [0, 1, 2].map((k) => t.reduce((a, v) => a + body.world[v][k], 0) / 3);
    if (p[2] < .06 || p[1] < 1.405 || p[1] > 1.475) continue;
    const mouth = p[1] > 1.425 && p[1] < 1.468 && Math.abs(p[0]) < .036 && p[2] > .11;
    raster(t, (o) => (mouth ? lips : stubble).add(o));
  }
  for (const o of lips) { const r = data[o], g = data[o + 1], b = data[o + 2], red = Math.max(0, r - (g + b) / 2 - 38); data[o] = r - red * .7; data[o + 1] = g - red * .05; }
  for (const o of stubble) if (!lips.has(o)) { const k = rand() < .34 ? .72 : .92; data[o] *= k * .98; data[o + 1] *= k; data[o + 2] *= k * 1.03; }
  tex.setImage(await webp(data, w, h, c)).setMimeType('image/webp');
}

/* bake a set of body-size shapes into the mesh, then reshape the chest and jaw for Kael */
function bake(doc, weights) {
  const body = doc.getRoot().listNodes().find((n) => n.getName() === 'Body'), prim = body.getMesh().listPrimitives()[0], names = body.getMesh().getExtras().targetNames;
  const P = prim.getAttribute('POSITION'), targets = prim.listTargets(), out = [];
  for (let i = 0; i < P.getCount(); i++) { const p = P.getElement(i, []); for (const [n, w] of Object.entries(weights)) { const d = targets[names.indexOf(n)].getAttribute('POSITION').getElement(i, []); for (let k = 0; k < 3; k++) p[k] += d[k] * w; } out.push(p); }
  const skin = body.getSkin(), ibm = skin.getInverseBindMatrices(), mats = skin.listJoints().map((j, i) => mul(j.getWorldMatrix(), ibm.getElement(i, [])));
  const J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0');
  const M = out.map((_, i) => { const j = J.getElement(i, []), w = W.getElement(i, []), m = new Array(16).fill(0); j.forEach((b, k) => { if (w[k]) for (let e = 0; e < 16; e++) m[e] += w[k] * mats[b][e]; }); return m; });
  const world = out.map((p, i) => xf(M[i], p)), idx = prim.getIndices().getArray();
  const key = out.map((p) => p.map((x) => x.toFixed(4)).join()), ids = new Map(), rep = key.map((k, i) => (ids.has(k) ? ids.get(k) : (ids.set(k, i), i)));
  /* male torso: a flat chest, straighter waist, narrower hips and wider shoulders */
  const front = (y, pick) => world.reduce((z, p) => (Math.abs(p[0]) < .012 && Math.abs(p[1] - y) < .012 && p[2] > z ? p[2] : z), pick);
  const zLo = front(.99, 0), zHi = front(1.27, 0);
  const lerp = (y, stops) => { let i = 0; while (i < stops.length - 2 && y > stops[i + 1][0]) i++; const [a, va] = stops[i], [b, vb] = stops[i + 1]; return va + (vb - va) * Math.max(0, Math.min(1, (y - a) / (b - a))); };
  out.forEach((p, i) => {
    const w = world[i], m = M[i], s2 = m[0] * m[0] + m[1] * m[1] + m[2] * m[2], d = [0, 0, 0];
    const j = J.getElement(i, []), wt = W.getElement(i, []), names2 = skin.listJoints(); let arm = 0; j.forEach((b, k) => { if (/arm|hand|thumb|index|middle|ring|pinky/i.test(names2[b].getName())) arm += wt[k]; });
    if (w[1] > .99 && w[1] < 1.3 && w[2] > 0 && Math.abs(w[0]) < .21 && arm < .7) {
      const z = zLo + (zHi - zLo) * (w[1] - .99) / .28 + .012 * Math.sin((w[1] - .99) / .28 * Math.PI) - w[0] * w[0] * 2.2;
      if (w[2] > z) d[2] = (z - w[2]) * (1 - arm);
    }
    const wide = lerp(w[1], [[.2, 1], [.55, .95], [.86, .86], [1.04, 1.14], [1.22, 1.14], [1.36, 1]]);
    d[0] = (w[0] * (wide - 1)) * (1 - arm) + Math.sign(w[0]) * .022 * arm;
    if (w[1] > 1.39 && w[1] < 1.5 && w[2] > 0) d[0] += w[0] * .24 * Math.sin((w[1] - 1.39) / .11 * Math.PI);
    P.setElement(i, p.map((x, c) => x + (m[c * 4] * d[0] + m[c * 4 + 1] * d[1] + m[c * 4 + 2] * d[2]) / s2));
  });
  /* the surface moved, so work out which way it now faces */
  const NRM = prim.getAttribute('NORMAL'), sum = new Map();
  for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [0, 1, 2].map((e) => P.getElement(idx[i + e], [])), u = b.map((x, k) => x - a[k]), v = c.map((x, k) => x - a[k]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (let e = 0; e < 3; e++) { const r = rep[idx[i + e]], t = sum.get(r) || sum.set(r, [0, 0, 0]).get(r); for (let k = 0; k < 3; k++) t[k] += n[k]; } }
  for (let i = 0; i < P.getCount(); i++) if (sum.has(rep[i])) NRM.setElement(i, unit(sum.get(rep[i])));
}
async function recolourHair(doc, rgb) {
  const m = doc.getRoot().listMaterials().find((m) => m.getName() === 'Hair'), t = m.getBaseColorTexture();
  const { data, info } = await sharp(Buffer.from(t.getImage())).raw().toBuffer({ resolveWithObject: true });
  let mean = 0; for (let i = 0; i < data.length; i += info.channels) mean += data[i] + data[i + 1] + data[i + 2]; mean /= data.length / info.channels * 3;
  for (let i = 0; i < data.length; i += info.channels) { const l = (data[i] + data[i + 1] + data[i + 2]) / 3 / (mean || 1); for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, rgb[c] * (.35 + .65 * l)); }
  t.setImage(await webp(data, info.width, info.height, info.channels)).setMimeType('image/webp');
}
async function character(who) {
  const id = who.slice(4), [man, hairStyle, hairRgb, tint, , , trim, , cut] = CASTS[id];
  const d = await io.read(SRC + 'bikini.glb');
  if (man) bake(d, { body_athletic: 1, body_back: .9, body_chest: -1, body_hips: -.9, body_butt: -.7, body_thighs: -.4, body_waist: .7 }); else smoothBody(d);
  liven(d); garments(d, who);
  if (man) await manFace(d);
  const drop = man ? /^HAIR_|Hair_Flower|Blush/ : new RegExp('^HAIR_(?!' + hairStyle + ')|Hair_Flower');
  for (const n of d.getRoot().listNodes()) if (drop.test(n.getName())) n.dispose();
  await recolourHair(d, hairRgb);
  if (man) {   // short, swept tufts over the hair cap, a little different for each
    const hair = '#' + hairRgb.map((c) => Math.round(c * .5).toString(16).padStart(2, '0')).join(''), k = Object.keys(CASTS).indexOf(id);
    const C = [0, 1.535, .012], R = [.088, .098, .098], on = (v, lift) => { const u = unit(v); return u.map((x, k) => C[k] + x * R[k] * lift); };
    for (let i = 0; i < 90; i++) {
      const y = 1 - (i + .5) / 90 * 1.25, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, v = [Math.sin(a) * r, y, Math.cos(a) * r];
      if (v[2] > .5 && y < .55) continue;                       // keep the face clear
      const flow = [v[0] * 1.15 + (k % 2 ? .12 : -.12), y - (v[2] > .3 ? .2 : .55) + (k % 3) * .14, v[2] + (v[2] > 0 ? .3 : .05)];
      const mid = v.map((x, k) => (unit(v)[k] + unit(flow)[k]) / 2);
      solid(d, id + '_tuft' + i, 'head', hair, ...tube(curve(on(v, 1.02), on(mid, 1.2 + (k % 3) * .04), on(flow, 1.09), 6), .019, .001, 6), .55);
    }
  }
  if (cut === 'coat') {   // a short cape from the shoulders
    const pts = [], tri = [], cols = 8, rows = 8;
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) { const u = c / cols - .5, v = r / rows; pts.push([u * (.3 + v * .2), 1.3 - v * .62, -.13 - v * .1 - Math.cos(u * 9) * .012 * v - (1 - 4 * u * u) * .03 * (1 - v)]); }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const a = r * (cols + 1) + c, b = a + cols + 1; tri.push(a, b, a + 1, a + 1, b, b + 1); }
    solid(d, id + '_cape', 'spine_03', trim, pts, tri, .7);
  }
  if (tint.some((t) => t !== 1)) d.getRoot().listMaterials().find((m) => m.getName() === 'Skin').setBaseColorFactor([...tint, 1]);
  await detail(d);
  /* keep the download small: only the shapes and clips a companion uses */
  for (const mesh of d.getRoot().listMeshes()) { const names = mesh.getExtras().targetNames; if (!names) continue; const kept = [];
    for (const prim of mesh.listPrimitives()) prim.listTargets().forEach((t, i) => { if (/^(Blink|Smile|Talk|Kiss)$/.test(names[i])) { if (!kept.includes(names[i])) kept.push(names[i]); } else prim.removeTarget(t); });
    mesh.setExtras({ ...mesh.getExtras(), targetNames: kept }).setWeights(kept.map(() => 0)); }
  for (const a of d.getRoot().listAnimations()) if (!/^(Idle|Walk|Wave_Hello|Talk)$/.test(a.getName())) { a.listChannels().forEach((c) => c.dispose()); a.listSamplers().forEach((s) => s.dispose()); a.dispose(); }
  for (const t of d.getRoot().listTextures()) { const size = t.getSize(); if (size && size[0] > 1024) t.setImage(await sharp(Buffer.from(t.getImage())).resize(1024, 1024).webp({ quality: 88 }).toBuffer()).setMimeType('image/webp'); }
  return d;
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
const { mkdirSync } = await import('fs'); mkdirSync(CAST_DIR, { recursive: true });
for (const f of readdirSync(SRC).filter((f) => f.endsWith('.glb'))) { const d = await io.read(SRC + f); smoothBody(d); liven(d); await detail(d); await save(d, f); }
for (const name of Object.keys(G).filter((n) => !/^npc_/.test(n))) { const d = await io.read(SRC + 'bikini.glb'); smoothBody(d); liven(d); garments(d, name); if (name === 'succubus') succubusParts(d); await detail(d); await save(d, name + '.glb'); console.log('built', name); }
for (const who of Object.keys(CASTS).map((id) => 'npc_' + id)) { const d = await character(who), { prune, dedup } = req('@gltf-transform/functions'); await d.transform(prune({ keepExtras: true, keepLeaves: true }), dedup()); await io.write(CAST_DIR + who.slice(4) + '.glb', d); console.log('built', who); }
