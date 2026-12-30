/* Real cloth. Every skirt, gown, saree, long coat and cape gets a net of small weights that hangs from her hips or shoulders. The net has
   weight, keeps its length, is pushed by her legs and back, drags in the air and follows the wind. The garment itself, whatever its shape, is then
   bent by the net on the graphics card (free-form deformation), so pleats, borders, prints and gold trims all stay where they were sewn.
   Costs: under 400 points for a skirt, 200 for a cape; nothing is worked out for shirts, trousers and other things that sit on the body. */
import * as THREE from 'three';

const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), step = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k;
export const breeze = { value: 1 };                                   // 0 indoors, 1 a mild day, 3 a storm
const HIDDEN = /shoes|pyjama_hem|skirt_hem|veil_dupatta|armour_(tails|guard)/;
/* how a garment behaves: [how firmly it keeps its cut at the top, at the hem, how much air it catches, how heavy it falls] */
const FEEL = { gown: [80, 15, 1.5, 5], saree: [90, 20, 1.3, 5], lehenga: [130, 46, 1.1, 5.5], kimono: [110, 30, 1.1, 5.5], /* leggings under it make her legs a little thicker */ kurti: [110, 34, 1.4, 4.5, .018], holi: [110, 34, 1.4, 4.5, .018], dress: [80, 18, 1.7, 4.5], party: [90, 22, 1.6, 4.5], boss: [160, 70, .7, 5], office: [130, 34, 1, 6], snow: [100, 24, 1.3, 5], anarkali: [90, 20, 1.5, 5], mage: [90, 20, 1.4, 5], rani: [110, 30, 1.2, 5.5], cocktail: [90, 24, 1.6, 4.5], republic: [100, 24, 1.4, 4.5], shinobi: [120, 40, 1.2, 5], cape: [46, 5, 1.7, 6] };

/* ---------- once per outfit: read the garment and lay a net over it ---------- */
/* span: [first angle, how far round] measured from the front; closed nets join up at the front */
function lay(verts, cols, rows, top, low, first, round, closed) {
  const n = cols * rows, sum = new Float32Array(n), w = new Float32Array(n), X0 = new Float32Array(n * 3), N0 = new Float32Array(n * 3), across = closed ? cols : cols - 1;
  for (const [x, y, z] of verts) { let a = Math.atan2(x, z) - first; a = (a % TAU + TAU) % TAU; if (!closed && a > round + .05) continue; const u = clamp(a / round, 0, 1) * across, v = clamp((top - y) / (top - low)) * (rows - 1), i = Math.floor(u), j = Math.min(rows - 2, Math.floor(v)), fu = u - i, fv = v - j, r = Math.hypot(x, z); for (const [di, dj, k] of [[0, 0, (1 - fu) * (1 - fv)], [1, 0, fu * (1 - fv)], [0, 1, (1 - fu) * fv], [1, 1, fu * fv]]) { const c = closed ? (i + di) % cols : Math.min(cols - 1, i + di), m = (j + dj) * cols + c; sum[m] += r * k; w[m] += k; } }
  const r = new Float32Array(n), empty = new Uint8Array(n); for (let m = 0; m < n; m++) { r[m] = w[m] > .15 ? sum[m] / w[m] : 0; empty[m] = r[m] ? 0 : 1; }
  const near = (i, j, di, dj) => { const c = closed ? (i + di + cols) % cols : i + di, q = j + dj; return c < 0 || c >= cols || q < 0 || q >= rows ? -1 : q * cols + c; };
  for (let pass = 0; pass < cols; pass++) { let left = 0; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const m = j * cols + i; if (r[m]) continue; let s = 0, k = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = near(i, j, a, b); if (q >= 0 && r[q]) { s += r[q]; k++; } } if (k) r[m] = s / k; else left++; } if (!left) break; }
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const m = j * cols + i, a = first + i / across * round; X0[m * 3] = Math.sin(a) * r[m]; X0[m * 3 + 1] = mix(top, low, j / (rows - 1)); X0[m * 3 + 2] = Math.cos(a) * r[m]; }
  normals(X0, N0, cols, rows, closed); return { X0, N0, empty };
}
/* which way the net faces at every point */
function normals(X, N, cols, rows, closed) {
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const l = closed ? (i + cols - 1) % cols : Math.max(0, i - 1), r = closed ? (i + 1) % cols : Math.min(cols - 1, i + 1), u = Math.max(0, j - 1), d = Math.min(rows - 1, j + 1), a = (j * cols + l) * 3, b = (j * cols + r) * 3, c = (u * cols + i) * 3, e = (d * cols + i) * 3, m = (j * cols + i) * 3;
    const ux = X[b] - X[a], uy = X[b + 1] - X[a + 1], uz = X[b + 2] - X[a + 2], vx = X[c] - X[e], vy = X[c + 1] - X[e + 1], vz = X[c + 2] - X[e + 2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const L = Math.hypot(x, y, z) || 1; N[m] = x / L; N[m + 1] = y / L; N[m + 2] = z / L;
  }
}
const half = THREE.DataUtils.toHalfFloat;
function netTexture(net, cols, rows, closed) {
  const data = new Uint16Array(cols * rows * 4 * 4), put = (block, A) => { for (let m = 0; m < cols * rows; m++) { const q = (block * cols * rows + m) * 4; data[q] = half(A[m * 3]); data[q + 1] = half(A[m * 3 + 1]); data[q + 2] = half(A[m * 3 + 2]); data[q + 3] = 15360; } };
  put(0, net.X0); put(1, net.N0); put(2, net.X0); put(3, net.N0);
  const t = new THREE.DataTexture(data, cols, rows * 4, THREE.RGBAFormat, THREE.HalfFloatType); t.wrapS = closed ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return { t, put };
}
/* the model stands in its resting pose, untouched, when this is called */
export function weave(model, bindOf, wear) {
  const skirt = [], cape = [], p = new THREE.Vector3(), nets = {}, all = [];
  model.traverse((o) => { if (!o.isSkinnedMesh || o.userData.outline || !/^OUTFIT_/.test(o.name)) return; const g = o.geometry, a = g.attributes.position, k = g.attributes.aSkirt, M = bindOf(o), back = /armour_cape$/.test(o.name); if (!back && (!k || /legg|trouser|kur_white/i.test(o.name + (o.material && o.material.name)))) return;
    let hangs = false; for (let i = 0; i < a.count; i++) { if (!back && k.getX(i) < .5) continue; p.fromBufferAttribute(a, i).applyMatrix4(M); if (back) cape.push([p.x, p.y, p.z]); else if (p.y < .935) { hangs = true; if (!HIDDEN.test(o.name)) skirt.push([p.x, p.y, p.z]); } } if (back || hangs) all.push([o, back]); });
  const feel = FEEL[wear] || FEEL.dress, low = (list) => { const y = list.map((v) => v[1]).sort((a, b) => a - b); return y[Math.floor(y.length * .01)] || 0; };
  const make = (name, verts, cols, rows, top, first, round, closed, how) => {
    const bottom = low(verts); if (top - bottom < .17) return; const net = lay(verts, cols, rows, top, bottom, first, round, closed), { t, put } = netTexture(net, cols, rows, closed); nets[name] = { name, cols, rows, closed, first, round, ...net, tex: t, put, feel: how, uniforms: { uNet: { value: t }, uNetY: { value: new THREE.Vector4(top, bottom, cols, rows) }, uNetA: { value: new THREE.Vector3(first, round, closed ? 1 : 0) }, uNetOn: { value: 0 } } };
  };
  if (skirt.length > 200) make('skirt', skirt, 32, 12, .93, 0, TAU, true, feel);
  if (cape.length > 100) { let gap = Math.PI; for (const [x, , z] of cape) gap = Math.min(gap, Math.abs(Math.atan2(x, z))); let y = -1; for (const v of cape) y = Math.max(y, v[1]); make('cape', cape, 14, 14, y, gap, TAU - gap * 2, false, FEEL.cape); }
  if (!nets.skirt && !nets.cape) return null; const sk = all[0][0], set = { ...nets, toBind: bindOf(sk).invert() };
  for (const [o, back] of all) { const net = back ? nets.cape : nets.skirt; if (!net) continue; o.geometry.userData.net = net; o.geometry.userData.nets = set; o.geometry.userData.toMesh = o.matrixWorld.clone().invert(); o.geometry.userData.rest = bindOf(o); }
  if (sk.geometry) sk.geometry.addEventListener('dispose', () => { for (const k in nets) nets[k].tex.dispose(); }); return set;
}

/* ---------- on the graphics card ---------- */
const PARS = `uniform sampler2D uNet; uniform vec4 uNetY; uniform vec3 uNetA; uniform float uNetOn; uniform mat4 uNetM; vec3 ntP, ntN; float ntW = 0.;
  vec3 ntAt(vec2 c, float b){ return texture2D(uNet, vec2(c.x, (c.y + b * uNetY.w) / (uNetY.w * 4.))).xyz; }
  void ntBend(vec3 b, vec3 n){ float v = clamp((uNetY.x - b.y) / (uNetY.x - uNetY.y), 0., 1.); ntW = smoothstep(0., .16, v) * uNetOn; if (ntW <= 0.) return; float u = mod(atan(b.x, b.z) - uNetA.x, 6.2831853) / uNetA.y; if (uNetA.z < .5) u = u > 1. + (6.2831853 / uNetA.y - 1.) * .5 ? 0. : min(u, 1.);
    vec2 c = vec2(uNetA.z > .5 ? u + .5 / uNetY.z : (u * (uNetY.z - 1.) + .5) / uNetY.z, v * (uNetY.w - 1.) + .5); vec3 x = ntAt(c, 0.), m = normalize(ntAt(c, 1.)), x0 = ntAt(c, 2.), m0 = normalize(ntAt(c, 3.)); vec4 q = vec4(cross(m0, m), 1. + dot(m0, m)); q = length(q) > 1e-3 ? normalize(q) : vec4(0., 0., 0., 1.); vec3 d = b - x0; ntP = x + d + 2. * cross(q.xyz, cross(q.xyz, d) + q.w * d); ntN = n + 2. * cross(q.xyz, cross(q.xyz, n) + q.w * n); }\n`;
/* adds the net to a shader that already has "uniform mat4 uBind"; asks: does this vertex hang from the net? */
export function netted(s, o, line) {
  const g = o.geometry.userData, net = g.net; if (!net) return; const cape = net.name === 'cape'; Object.assign(s.uniforms, net.uniforms, { uNetM: { value: g.toMesh } });
  s.vertexShader = PARS + (cape || /attribute float aSkirt/.test(s.vertexShader) ? '' : 'attribute float aSkirt;\n') + s.vertexShader
    .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n ${cape ? '' : 'if (aSkirt > .5) '}ntBend((uBind * vec4(position, 1.)).xyz, normalize(mat3(uBind) * normal));`)
    .replace('#include <project_vertex>', () => 'if (ntW > 0.) transformed = mix(transformed, (uNetM * vec4(ntP, 1.)).xyz, ntW); // after every other change to the shape\n#include <project_vertex>');
  if (!/transformed = mix\(transformed, \(uNetM/.test(s.vertexShader)) console.error('cloth: the net was not added to ' + o.name);
  s.vertexShader = line ? s.vertexShader.replace('vec3 oN = normalize(normalMatrix * objectNormal);', 'vec3 oN = normalize(normalMatrix * mix(normalize(objectNormal), normalize(mat3(uNetM) * ntN), ntW));') : s.vertexShader.replace('#include <defaultnormal_vertex>', '#include <defaultnormal_vertex>\n if (ntW > 0.) transformedNormal = mix(normalize(transformedNormal), normalize(normalMatrix * (mat3(uNetM) * ntN)), ntW);');
}
/* the shadow of a garment is cast by its simulated shape, otherwise it would fall on itself */
const shadows = new WeakMap(); function shadowOf(o) {
  const g = o.geometry; if (shadows.has(g)) return shadows.get(g); const net = g.userData.net, cape = net.name === 'cape', m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, net.uniforms, { uNetM: { value: g.userData.toMesh }, uBind: { value: g.userData.rest } }); s.vertexShader = PARS + 'uniform mat4 uBind;\n' + (cape ? '' : 'attribute float aSkirt;\n') + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n ${cape ? '' : 'if (aSkirt > .5) '}ntBend((uBind * vec4(position, 1.)).xyz, vec3(0., 1., 0.));`).replace('#include <skinning_vertex>', '#include <skinning_vertex>\n if (ntW > 0.) transformed = mix(transformed, (uNetM * vec4(ntP, 1.)).xyz, ntW);'); };
  m.customProgramCacheKey = () => 'netshadow' + net.name; shadows.set(g, m); g.addEventListener('dispose', () => m.dispose()); return m;
}
export const netKey = (o) => (o.geometry && o.geometry.userData.net ? 'net' + o.geometry.userData.net.name : '');

/* ---------- sixty times a second ---------- */
/* limbs that push the cloth, in resting metres: [from, to, how thick at each end] */
const LIMBS = [['thigh_l', 'calf_l', .094, .066], ['calf_l', 'foot_l', .064, .044], ['thigh_r', 'calf_r', .094, .066], ['calf_r', 'foot_r', .064, .044], ['foot_l', 'ball_l', .046, .036], ['foot_r', 'ball_r', .046, .036]], BACK = [['pelvis', 'spine_02', .125, .115], ['spine_02', 'neck_01', .115, .07]];
/* how far a line from o along the unit vector (dx, 0, dz) goes until it has left a limb for good (0 = never touches it) */
function leaves(ox, oy, oz, dx, dz, w, L, r0, r1) {
  let far = 0; const ux = w.x / L, uy = w.y / L, uz = w.z / L, du = dx * ux + dz * uz, ou = ox * ux + oy * uy + oz * uz, ax = dx - du * ux, ay = -du * uy, az = dz - du * uz, bx = ox - ou * ux, by = oy - ou * uy, bz = oz - ou * uz, a = ax * ax + ay * ay + az * az, r = (r0 + r1) / 2, b = ax * bx + ay * by + az * bz, c = bx * bx + by * by + bz * bz - r * r, k = b * b - a * c;
  if (a > 1e-5 && k > 0) { const s = (-b + Math.sqrt(k)) / a, t = ou + s * du; if (t >= 0 && t <= L) far = s; }
  for (let e = 0; e < 2; e++) { const x = ox - (e ? w.x : 0), y = oy - (e ? w.y : 0), z = oz - (e ? w.z : 0), R = e ? r1 : r0, m = dx * x + dz * z, q = m * m - (x * x + y * y + z * z - R * R); if (q > 0) far = Math.max(far, -m + Math.sqrt(q)); } return far;
}
export function makeCloth(model) {
  let skin = null, set = null; model.traverse((o) => { if (!set && o.isSkinnedMesh && o.geometry.userData.nets) { set = o.geometry.userData.nets; skin = o; } }); if (!set) return null; model.traverse((o) => { if (o.isSkinnedMesh && !o.userData.outline && o.geometry.userData.net) o.customDepthMaterial = shadowOf(o); });
  const at = (n) => skin.skeleton.bones.findIndex((b) => b.name === n), bone = (n) => { const i = at(n); return i < 0 ? null : { o: skin.skeleton.bones[i], K: skin.skeleton.boneInverses[i].clone().multiply(set.toBind), rest: new THREE.Vector3(), now: new THREE.Vector3(), M: new THREE.Matrix4() }; }, B = {};
  for (const n of ['pelvis', 'spine_02', 'spine_03', 'neck_01', 'thigh_l', 'calf_l', 'foot_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_l', 'ball_r']) { B[n] = bone(n); if (!B[n]) return null; B[n].rest.setFromMatrixPosition(B[n].K.clone().invert()); }
  const nets = ['skirt', 'cape'].filter((k) => set[k]).map((k) => {
    const net = set[k], n = net.cols * net.rows, X = new Float32Array(n * 3), P = new Float32Array(n * 3), S = new Float32Array(n * 3), limbs = k === 'skirt' ? LIMBS : [...LIMBS, ...BACK], reach = new Float32Array(n * limbs.length), rel = new Float32Array(n * 3), N = new Float32Array(n * 3), links = [], a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Vector3(), id = (i, j) => j * net.cols + (net.closed ? (i + net.cols) % net.cols : i), dist = (u, v) => Math.hypot(net.X0[u * 3] - net.X0[v * 3], net.X0[u * 3 + 1] - net.X0[v * 3 + 1], net.X0[u * 3 + 2] - net.X0[v * 3 + 2]);
    /* never thicker than the room there is in the resting pose, so a narrow skirt is not blown up */
    limbs.forEach(([from, to, r0, r1], l) => { a.copy(B[from].rest); b.copy(B[to].rest).sub(a); const L = b.lengthSq(); for (let m = 0; m < n; m++) { q.fromArray(net.X0, m * 3).sub(a); const t = clamp(q.dot(b) / L), d = q.addScaledVector(b, -t).length(); reach[m * limbs.length + l] = Math.max(.01, Math.min(mix(r0, r1, t) + .017, d - .002)); } });
    /* a closed skirt always goes round the legs: how much wider they are than the skirt in the resting pose is let go */
    const loose = new Float32Array(n * limbs.length); if (k === 'skirt') limbs.forEach(([from, to, r0, r1], l) => { a.copy(B[from].rest); b.copy(B[to].rest).sub(a); const L = b.length(); for (let m = 0; m < n; m++) { const x = net.X0[m * 3], z = net.X0[m * 3 + 2], r = Math.hypot(x, z) || 1; loose[m * limbs.length + l] = Math.max(0, leaves(-a.x, net.X0[m * 3 + 1] - a.y, -a.z, x / r, z / r, b, L, r0 + .016, r1 + .016) - r + .002); } });
    /* [point, point, length, how much shorter it may get, how much longer, strength] */
    for (let j = 0; j < net.rows; j++) for (let i = 0; i < net.cols; i++) { const m = id(i, j); if (j + 1 < net.rows) links.push([m, id(i, j + 1), dist(m, id(i, j + 1)), .93, 1.004, .5]); if (j + 2 < net.rows) links.push([m, id(i, j + 2), dist(m, id(i, j + 2)), .82, 9, .12]); if (j && (net.closed || i + 1 < net.cols)) { const r = id(i + 1, j); if (!(net.empty[m] && net.empty[r]) || net.closed && Math.abs(i - net.cols / 2) < net.cols / 2 - 3) links.push([m, r, dist(m, r), .62, 1.05, .42]); if (j + 1 < net.rows) { links.push([m, id(i + 1, j + 1), dist(m, id(i + 1, j + 1)), .7, 1.06, .16]); links.push([r, id(i, j + 1), dist(r, id(i, j + 1)), .7, 1.06, .16]); } }
      /* cloth bends in round folds, not in corners */ if (j && (net.closed || i + 3 < net.cols)) { const r = id(i + 3, j); if (!net.empty[m] && !net.empty[r]) links.push([m, r, dist(m, r), .8, 9, .2]); } }
    /* an open coat: the two fronts are not tied together */
    const open = net.closed && [0, 1, net.cols - 1].filter((i) => net.empty[id(i, net.rows - 2)]).length > 0; const tied = open ? links.filter(([u, v]) => { const x = u % net.cols, y = v % net.cols; return !(Math.min(x, y) === 0 && Math.max(x, y) === net.cols - 1 || Math.min(x, y) === 0 && Math.max(x, y) === 1); }) : links;
    const from = Uint16Array.from(tied, (l) => l[0]), to = Uint16Array.from(tied, (l) => l[1]), rule = new Float32Array(tied.length * 4); tied.forEach((l, i) => rule.set([l[2], l[3], l[4], l[5]], i * 4));
    return { net, n, X, P, S, limbs, reach, loose, open, rel, N, links: tied, from, to, rule, D: new Float32Array(n * 3), D2: new Float32Array(n * 3), live: false };
  });
  const seg = [...LIMBS, ...BACK].map(() => [new THREE.Vector3(), new THREE.Vector3(), 1]), M = new THREE.Matrix4(), I = new THREE.Matrix4(), v = new THREE.Vector3(), was = new THREE.Vector3(), up = new THREE.Vector3(); let on = 0, clock = Math.random() * 50, known = false;
  const yaw = (b) => { const A = b.M.elements, E = M.elements, a = Math.atan2(A[8], A[10]) - Math.atan2(E[8], E[10]); return Math.atan2(Math.sin(a), Math.cos(a)); };
  /* where the net would hang by itself: under her hips or shoulders, upright, turned the way she faces */
  function hang(c, anchor, tilt, tied) {
    const { net, S, n } = c, A = anchor.M.elements, E = M.elements, R = anchor.rest, X0 = net.X0; const turn = yaw(anchor), cs = Math.cos(turn), sn = Math.sin(turn); c.turn = turn;
    for (let m = 0; m < n; m++) { const x = X0[m * 3], y = X0[m * 3 + 1], z = X0[m * 3 + 2], j = Math.floor(m / net.cols), k = j < 1 ? 1 : tied ? mix(.9, tilt, j / (net.rows - 1)) : tilt; const dx = x - R.x, dy = y - R.y, dz = z - R.z, wx = E[0] * dx + E[4] * dy + E[8] * dz, wy = E[1] * dx + E[5] * dy + E[9] * dz, wz = E[2] * dx + E[6] * dy + E[10] * dz; S[m * 3] = (wx * cs + wz * sn + anchor.now.x) * (1 - k) + (A[0] * x + A[4] * y + A[8] * z + A[12]) * k; S[m * 3 + 1] = (wy + anchor.now.y) * (1 - k) + (A[1] * x + A[5] * y + A[9] * z + A[13]) * k; S[m * 3 + 2] = (wz * cs - wx * sn + anchor.now.z) * (1 - k) + (A[2] * x + A[6] * y + A[10] * z + A[14]) * k; }
  }
  return {
    get on() { return on; }, nets, reset() { known = false; },
    step(dt, allowed = true) {
      if (!dt) return; const d = Math.min(dt, .05); clock += d; model.updateWorldMatrix(true, false); M.copy(model.matrixWorld); I.copy(M).invert(); const e = M.elements, size = Math.hypot(e[0], e[1], e[2]) || 1, floor = e[13] + .006;
      for (const k in B) { const b = B[k]; b.M.multiplyMatrices(b.o.matrixWorld, b.K); b.now.setFromMatrixPosition(b.o.matrixWorld); }
      /* sitting, lying, swimming: her own pose carries the cloth, as before */
      up.setFromMatrixColumn(B.pelvis.M, 1).normalize(); const down = (s) => (B['thigh_' + s].now.y - B['calf_' + s].now.y) / (B['thigh_' + s].now.distanceTo(B['calf_' + s].now) || 1), fits = allowed && up.y > .72 && Math.max(down('l'), down('r')) > .5 && Math.min(down('l'), down('r')) > -.2; on += ((fits ? 1 : 0) - on) * (1 - Math.exp(-d * 9)); if (on < .004) on = 0; if (on > .996) on = 1;
      const jump = was.distanceTo(B.pelvis.now) > 1.2; if (!known || jump) for (const c of nets) c.live = false; known = true; was.copy(B.pelvis.now);
      [...LIMBS, ...BACK].forEach(([a, b], i) => { seg[i][0].copy(B[a].now); seg[i][1].copy(B[b].now).sub(B[a].now); seg[i][2] = seg[i][1].lengthSq() || 1; });
      const turns = d > .024 ? 3 : 2, h = d / turns, gust = (.35 + .65 * Math.sin(clock * .7) * Math.sin(clock * 1.9 + 1)) * breeze.value, wx = gust * .9, wz = gust * .5;
      for (const c of nets) {
        const { net, X, P, S, n, limbs, reach, loose, open } = c, { cols, rows } = net, back = net.name === 'cape', [firm, soft, air, weight, thick = 0] = net.feel; hang(c, back ? B.spine_03 : B.pelvis, back ? .45 : .3, !back);
        if (!c.live) { X.set(S); P.set(S); c.live = true; }
        const L = limbs.length; for (let s = 0; s < turns; s++) {
          const drag = Math.exp(-h * air), hh = h * h;
          for (let m = cols; m < n; m++) { const j = Math.floor(m / cols) / (rows - 1), q = m * 3, k = Math.min(.5, mix(firm, soft, Math.sqrt(j)) * hh), flut = Math.sin(clock * 3.1 + m * 1.7) * .5 + Math.sin(clock * 5.3 + m * .6) * .5; for (let i = 0; i < 3; i++) { const x = X[q + i], f = i === 1 ? -weight : (i ? wz : wx) * (1 + flut) * j * air; X[q + i] = x + clamp((x - P[q + i]) * drag, -.25, .25) + f * hh + (S[q + i] - x) * k; P[q + i] = x; } }
          for (let m = 0; m < cols * 3; m++) { P[m] = X[m]; X[m] = S[m]; }
          const { from, to, rule } = c, count = from.length; for (let it = 0; it < 4; it++) for (let i = 0; i < count; i++) { const a = from[i], b = to[i], p = a * 3, q = b * 3, u = i * 4, dx = X[q] - X[p], dy = X[q + 1] - X[p + 1], dz = X[q + 2] - X[p + 2], D = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, full = rule[u] * size; let want = full * rule[u + 2]; if (D < want) { want = full * rule[u + 1]; if (D > want) continue; } const k = (D - want) / D * rule[u + 3], fixed = a < cols, ka = fixed ? 0 : b < cols ? 2 * k : k, kb = b < cols ? 0 : fixed ? 2 * k : k; X[p] += dx * ka; X[p + 1] += dy * ka; X[p + 2] += dz * ka; X[q] -= dx * kb; X[q + 1] -= dy * kb; X[q + 2] -= dz * kb; }
          for (let m = cols; m < n; m++) { const q = m * 3, col = m % cols, wrap = !back && !(open && Math.min(col, cols - col) < cols * .16);
            /* nothing flies further than cloth can */ { const j = Math.floor(m / cols) / (rows - 1), far = (back ? .85 : .62) * j * (net.X0[1] - net.X0[(n - 1) * 3 + 1]) * size + .02, dx = X[q] - S[q], dy = X[q + 1] - S[q + 1], dz = X[q + 2] - S[q + 2], D = Math.hypot(dx, dy, dz); if (D > far) { const k = far / D; X[q] = S[q] + dx * k; X[q + 1] = S[q + 1] + dy * k; X[q + 2] = S[q + 2] + dz * k; } }
            if (wrap) { const hx = B.pelvis.now.x, hz = B.pelvis.now.z, sx = S[q] - hx, sz = S[q + 2] - hz, sr = Math.hypot(sx, sz) || 1; let x = X[q] - hx, z = X[q + 2] - hz, r = Math.hypot(x, z) || 1e-6; if ((x * sx + z * sz) < .25 * r * sr) { x = sx; z = sz; r = -1; } const rr = Math.hypot(x, z) || 1e-6, dx = x / rr, dz = z / rr; let need = 0; for (let l = 0; l < L; l++) { const [o, w, LL] = seg[l], lim = limbs[l], s = leaves(hx - o.x, X[q + 1] - o.y, hz - o.z, dx, dz, w, Math.sqrt(LL), (lim[2] + .016 + thick) * size, (lim[3] + .016 + thick) * size) - loose[m * L + l] * size; if (s > need) need = s; }
              if (r < need) { const nx = hx + dx * need, nz = hz + dz * need; P[q] += (nx - X[q]) * .85; P[q + 2] += (nz - X[q + 2]) * .85; X[q] = nx; X[q + 2] = nz; } }
            else for (let l = 0; l < L; l++) { const [o, w, LL] = seg[l], x = X[q] - o.x, y = X[q + 1] - o.y, z = X[q + 2] - o.z, t = clamp((x * w.x + y * w.y + z * w.z) / LL), dx = x - w.x * t, dy = y - w.y * t, dz = z - w.z * t, R = reach[m * L + l] * size, D2 = dx * dx + dy * dy + dz * dz; if (D2 < R * R) { const D = Math.sqrt(D2) || 1e-6, k = (R - D) / D; X[q] += dx * k; X[q + 1] += dy * k; X[q + 2] += dz * k; /* cloth sticks a little to what pushes it */ P[q] += (X[q] - P[q]) * .3; P[q + 1] += (X[q + 1] - P[q + 1]) * .3; P[q + 2] += (X[q + 2] - P[q + 2]) * .3; } }
            if (X[q + 1] < floor) { X[q + 1] = floor; P[q] = mix(P[q], X[q], .4); P[q + 2] = mix(P[q + 2], X[q + 2], .4); } }
        }
        const { rel, N } = c, E = I.elements; for (let m = 0; m < n; m++) { const x = X[m * 3], y = X[m * 3 + 1], z = X[m * 3 + 2]; for (let i = 0; i < 3; i++) rel[m * 3 + i] = E[i] * x + E[i + 4] * y + E[i + 8] * z + E[i + 12]; }
        /* what is drawn is a little smoother than what is worked out */
        const { D, D2 } = c, X0 = net.X0; for (let i = 0; i < n * 3; i++) D[i] = rel[i] - X0[i]; for (let pass = 0; pass < 2; pass++) { const F = pass ? D2 : D, G = pass ? D : D2; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const l = net.closed ? (i + cols - 1) % cols : Math.max(0, i - 1), r = net.closed ? (i + 1) % cols : Math.min(cols - 1, i + 1), u = Math.max(0, j - 1), w = Math.min(rows - 1, j + 1), m = (j * cols + i) * 3, k = j ? .5 : 0; for (let x = 0; x < 3; x++) G[m + x] = F[m + x] * (1 - k) + (F[(j * cols + l) * 3 + x] * 1.4 + F[(j * cols + r) * 3 + x] * 1.4 + F[(u * cols + i) * 3 + x] * .6 + F[(w * cols + i) * 3 + x] * .6) * .25 * k; } } for (let i = 0; i < n * 3; i++) rel[i] = X0[i] + D[i];
        /* a cape stays behind her, and lies over the skirt, never through it */
        if (back) { const under = nets.find((o) => o.net.name === 'skirt'), wall = net.first * .82; for (let m = cols; m < n; m++) { const q = m * 3, y = rel[q + 1]; let x = rel[q], z = rel[q + 2], r = Math.hypot(x, z), a = Math.atan2(x, z), moved = false; const facing = Math.atan2(Math.sin(a - c.turn), Math.cos(a - c.turn)); if (Math.abs(facing) < wall) { a = (m % cols < cols / 2 ? 1 : -1) * wall + c.turn; moved = true; }
          if (under) { const s = under.net, y0 = s.X0[1], y1 = s.X0[(s.rows - 1) * s.cols * 3 + 1]; if (y < y0 + .06 && y > y1 - .06) { const u = Math.round((a / TAU + 1) % 1 * s.cols), j = Math.round(clamp((y0 - y) / (y0 - y1)) * (s.rows - 1)); let want = 0; for (let dj = -1; dj < 2; dj++) for (let di = -1; di < 2; di++) { const k = (clamp(j + dj, 0, s.rows - 1) * s.cols + (u + di + s.cols) % s.cols) * 3; want = Math.max(want, Math.hypot(under.rel[k], under.rel[k + 2])); } want = want * on + .034; if (r < want) { r = want; moved = true; } } }
          if (moved) { rel[q] = x = Math.sin(a) * r; rel[q + 2] = z = Math.cos(a) * r; v.set(x, y, z).applyMatrix4(M); X[q] = v.x; X[q + 2] = v.z; } } }
        normals(rel, N, cols, rows, net.closed); net.put(0, rel); net.put(1, N); net.tex.needsUpdate = true; net.uniforms.uNetOn.value = on;
      }
    }
  };
}
