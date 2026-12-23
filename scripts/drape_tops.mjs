/* Lets the front of Aiko's tops hang like fabric, one smooth covered surface, instead of clinging under the chest.
   Only moves clothing outward (so skin never pokes through); body, rig and morph targets are untouched.
   Run once on freshly built outfits. Run: node scripts/drape_tops.mjs <node_modules> [outfit ...] */
import { createRequire } from 'module';
const req = createRequire(process.argv[2].replace(/\/?$/, '/') + 'x.js');
const { NodeIO } = req('@gltf-transform/core'); const { ALL_EXTENSIONS } = req('@gltf-transform/extensions'); const { MeshoptDecoder, MeshoptEncoder } = req('meshoptimizer');
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const ALL = ['casual', 'dress', 'office', 'party', 'active', 'tracksuit', 'biker', 'executive', 'bathrobe', 'gown', 'kimono', 'kurti', 'lehenga', 'saree', 'sassy', 'boss'];
const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const xf = (m, v) => [0, 1, 2].map((r) => m[r] * v[0] + m[4 + r] * v[1] + m[8 + r] * v[2] + m[12 + r]);
const LO = .99, HI = 1.29, HALF = .17, STEP = .01, SLOPE = .22;
for (const name of process.argv.slice(3).length ? process.argv.slice(3) : ALL) {
  const file = new URL('../models/aiko/' + name + '.glb', import.meta.url).pathname, doc = await io.read(file), verts = [];
  for (const node of doc.getRoot().listNodes().filter((n) => n.getName().startsWith('OUTFIT_') && n.getSkin())) {
    const skin = node.getSkin(), ibm = skin.getInverseBindMatrices(), joints = skin.listJoints(), mats = joints.map((j, i) => mul(j.getWorldMatrix(), ibm.getElement(i, [])));
    for (const prim of node.getMesh().listPrimitives()) {
      const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0');
      for (let i = 0; i < P.getCount(); i++) {
        const j = J.getElement(i, []), w = W.getElement(i, []), m = new Array(16).fill(0); let arm = 0;
        j.forEach((b, k) => { if (!w[k]) return; if (/arm|hand|thumb|index|middle|ring|pinky/i.test(joints[b].getName())) arm += w[k]; for (let e = 0; e < 16; e++) m[e] += w[k] * mats[b][e]; });
        const p = P.getElement(i, []), at = xf(m, p);
        if (arm < .8 && at[1] > LO && at[1] < HI && Math.abs(at[0]) < HALF && at[2] > 0) verts.push({ P, N, i, p, m, at, fade: Math.min(1, (.8 - arm) / .5) });
      }
    }
  }
  /* one smooth displacement field f(x, y): every layer of cloth at a point moves together, so layers never cross */
  if (!verts.length) { console.log(name, 'no front cloth'); continue; }
  const NX = Math.round(2 * HALF / STEP) + 1, NY = Math.round((HI - LO) / STEP) + 1, front = new Float64Array(NX * NY).fill(-1);
  const gx = (x) => (x + HALF) / STEP, gy = (y) => (y - LO) / STEP;
  for (const v of verts) { const k = Math.round(gy(v.at[1])) * NX + Math.round(gx(v.at[0])); front[k] = Math.max(front[k], v.at[2]); }
  const col = []; for (let x = 0; x < NX; x++) { let z = -1, y = 0; for (let j = 0; j < NY; j++) if (front[j * NX + x] > z) { z = front[j * NX + x]; y = j; } col.push({ z, y }); }
  const reach = (from, to, d) => { const o = []; let best = 0; for (let x = from; x !== to; x += d) { best = Math.max(best, col[x].z); o[x] = best; } return o; };
  const L = reach(0, NX, 1), R = reach(NX - 1, -1, -1);
  let f = new Float64Array(NX * NY);
  for (let x = 0; x < NX; x++) { const top = Math.max(col[x].z, Math.min(L[x], R[x]) - .006); for (let j = 0; j < col[x].y; j++) { const z = front[j * NX + x]; if (z > 0) f[j * NX + x] = Math.max(0, top - (col[x].y - j) * STEP * SLOPE - z); } }
  const taper = (x, j) => Math.min(1, x / 3, (NX - 1 - x) / 3, (NY - 1 - j) / 3);
  for (let pass = 0; pass < 6; pass++) { const g = new Float64Array(NX * NY);
    for (let j = 0; j < NY; j++) for (let x = 0; x < NX; x++) { let t = 0, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const u = x + a, v = j + b; if (u < 0 || v < 0 || u >= NX || v >= NY || front[v * NX + u] < 0) continue; t += f[v * NX + u]; n++; } g[j * NX + x] = n ? t / n * Math.max(0, taper(x, j)) : 0; }
    f = g; }
  const sample = (x, y) => { const u = Math.max(0, Math.min(NX - 1.001, gx(x))), v = Math.max(0, Math.min(NY - 1.001, gy(y))), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, at = (p, q) => f[q * NX + p];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b; };
  let moved = 0;
  for (const { P, N, i, p, m, at, fade } of verts) {
    /* fade the movement out towards the sides and the sleeves, so seams do not tear */
    const near = Math.max(0, Math.min(1, (at[2] - (col[Math.round(gx(at[0]))].z - .1)) / .06)), dz = sample(at[0], at[1]) * near * near * (3 - 2 * near) * fade; if (dz <= .0008) continue;
    const s2 = m[0] * m[0] + m[1] * m[1] + m[2] * m[2];
    P.setElement(i, p.map((x, k) => x + m[k * 4 + 2] * dz / s2)); moved++;
    const n = N.getElement(i, []), w = [0, 1, 2].map((r) => m[r] * n[0] + m[4 + r] * n[1] + m[8 + r] * n[2]), h = STEP;
    const fx = (sample(at[0] + h, at[1]) - sample(at[0] - h, at[1])) / (2 * h), fy = (sample(at[0], at[1] + h) - sample(at[0], at[1] - h)) / (2 * h);
    const t = [w[0] - fx * w[2], w[1] - fy * w[2], w[2]], local = [0, 1, 2].map((c) => m[c * 4] * t[0] + m[c * 4 + 1] * t[1] + m[c * 4 + 2] * t[2]), len = Math.hypot(...local) || 1;
    N.setElement(i, local.map((x) => x / len));
  }
  if (moved) await io.write(file, doc);
  console.log(name, 'cloth vertices moved', moved, 'of', verts.length);
}
