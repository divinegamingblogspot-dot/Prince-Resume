// Sculpting maths with no graphics library, so it can run on background threads.
const V = (a) => a;
// ---- shape helpers. m: 0 cloth, 1 skin, 2 glossy. g: glow amount
export const cap = (a, b, r1, r2, c, o = {}) => ({ t: 0, a: V(a), b: V(b), r1, r2, c, ...o });
export const ell = (a, r, c, o = {}) => ({ t: 1, a: V(a), r, c, ...o });
export const box = (a, h, r, c, o = {}) => ({ t: 2, a: V(a), h, r, c, ...o });

const lin = (v) => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4), HX = {};
export const hex = (h) => { if (Array.isArray(h)) return h; if (HX[h]) return HX[h].slice(); let q = h.slice(1); if (q.length === 3) q = q.replace(/./g, '$&$&'); const n = parseInt(q, 16); return (HX[h] = [lin((n >> 16 & 255) / 255), lin((n >> 8 & 255) / 255), lin((n & 255) / 255)]).slice(); };
export const cyl = (a, h, R, r, c, o = {}) => ({ t: 3, a, h, R, r, c, ...o }); // upright drum: half height, radius, rounding
export const tor = (a, R, r, c, o = {}) => ({ t: 4, a, R, r, c, ...o }); // ring, axis along z

// rotation matrix (XYZ order, row major); its transpose undoes the turn
const euler = ([x, y, z]) => { const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z); return [c * e, -c * f, d, a * f + b * e * d, a * e - b * f * d, -b * c, b * f - a * e * d, b * e + a * f * d, a * c]; };
function dist(p, x, y, z) {
  if (p.rot) { // rotate about the shape centre
    const [ax, ay, az] = p.a, m = p.q || (p.q = euler(p.rot));
    const X = x - ax, Y = y - ay, Z = z - az; x = m[0] * X + m[3] * Y + m[6] * Z + ax; y = m[1] * X + m[4] * Y + m[7] * Z + ay; z = m[2] * X + m[5] * Y + m[8] * Z + az;
  }
  if (p.t === 0) {
    const s = p.sz || 1, a = p.a, b = p.b;
    const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2];
    const pax = x - a[0], pay = y - a[1], paz = z - a[2];
    const L = bax * bax + bay * bay + baz * baz || 1e-6;
    let h = (pax * bax + pay * bay + paz * baz) / L; h = h < 0 ? 0 : h > 1 ? 1 : h;
    const dx = pax - bax * h, dy = pay - bay * h, dz = (paz - baz * h) / s;
    return (Math.sqrt(dx * dx + dy * dy + dz * dz) - (p.r1 + (p.r2 - p.r1) * h)) * (s < 1 ? Math.max(s, .6) : 1);
  }
  if (p.t === 1) {
    const r = p.r, dx = (x - p.a[0]) / r[0], dy = (y - p.a[1]) / r[1], dz = (z - p.a[2]) / r[2];
    const k0 = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (k0 < 1e-4) return -Math.min(r[0], r[1], r[2]);
    const ex = dx / r[0], ey = dy / r[1], ez = dz / r[2], k1 = Math.sqrt(ex * ex + ey * ey + ez * ez);
    return k0 * (k0 - 1) / k1;
  }
  if (p.t === 3) { const dx = x - p.a[0], dz = z - p.a[2], u = Math.sqrt(dx * dx + dz * dz) - p.R + p.r, w = Math.abs(y - p.a[1]) - p.h + p.r, a = Math.max(u, 0), b = Math.max(w, 0); return Math.sqrt(a * a + b * b) + Math.min(Math.max(u, w), 0) - p.r; }
  if (p.t === 4) { const dx = x - p.a[0], dy = y - p.a[1], dz = z - p.a[2], u = Math.sqrt(dx * dx + dy * dy) - p.R; return Math.sqrt(u * u + dz * dz) - p.r; }
  const h = p.h, qx = Math.abs(x - p.a[0]) - h[0] + p.r, qy = Math.abs(y - p.a[1]) - h[1] + p.r, qz = Math.abs(z - p.a[2]) - h[2] + p.r;
  const ox = Math.max(qx, 0), oy = Math.max(qy, 0), oz = Math.max(qz, 0);
  return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, qy, qz), 0) - p.r;
}

function field(prims, x, y, z) {
  let d = 1e3;
  for (let i = 0; i < prims.length; i++) {
    const p = prims[i], e = dist(p, x, y, z), k = p.k ?? .03;
    if (p.sub) { const h = Math.max(k - Math.abs(d + e), 0) / k; d = Math.max(d, -e) + h * h * k * .25; }
    else { const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; }
  }
  return d;
}

/** Surface-nets mesher. Returns typed arrays; vertices are snapped onto the true surface. */
export function sculptData(prims, cell, boneIndex, colorFn) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of prims) if (!p.sub) {
    const e0 = p.t === 1 ? p.r : p.t === 2 ? p.h : p.t === 3 ? [p.R, p.h, p.R] : p.t === 4 ? [p.R + p.r, p.R + p.r, p.r] : null, R = p.t === 0 ? Math.max(p.r1, p.r2) * Math.max(1, p.sz || 1) : Math.hypot(...e0);
    const ext = p.rot || p.t === 0 ? [R, R, R] : e0;
    for (const q of p.t === 0 ? [p.a, p.b] : [p.a]) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], q[i] - ext[i]); hi[i] = Math.max(hi[i], q[i] + ext[i]); }
  }
  const n = [0, 0, 0]; for (let i = 0; i < 3; i++) { lo[i] -= cell * 2.5; hi[i] += cell * 2.5; n[i] = Math.ceil((hi[i] - lo[i]) / cell) + 1; }
  const [nx, ny, nz] = n, S = new Float32Array(nx * ny * nz).fill(1), B = 4, sx = 1, sy = nx, sz = nx * ny;
  const reach = B * cell * .87 * 1.7 + cell;
  // each block only looks at the shapes close enough to matter there
  const bx = Math.ceil(nx / B), by = Math.ceil(ny / B), bz = Math.ceil(nz / B), near = new Array(bx * by * bz), E0 = new Float32Array(prims.length), rad = B * cell * .87 * 3.2 + .05;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const h = (B - 1) / 2, X = lo[0] + (i + h) * cell, Y = lo[1] + (j + h) * cell, Z = lo[2] + (k + h) * cell; let mn = 1e9; for (let q = 0; q < prims.length; q++) { E0[q] = dist(prims[q], X, Y, Z); if (!prims[q].sub && E0[q] < mn) mn = E0[q]; }
    const list = near[i / B + (j / B) * bx + (k / B) * bx * by] = prims.filter((p, q) => E0[q] < (p.sub ? 0 : Math.max(mn, 0)) + rad + (p.k || .03)), d = field(list, X, Y, Z), far = Math.abs(d) > reach;
    for (let c = k; c < Math.min(k + B, nz); c++) for (let b = j; b < Math.min(j + B, ny); b++) for (let a = i; a < Math.min(i + B, nx); a++)
      S[a + b * sy + c * sz] = far ? d : field(list, lo[0] + a * cell, lo[1] + b * cell, lo[2] + c * cell);
  }
  const map = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [];
  const C = [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]], E = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  const O = C.map(c => c[0] * sx + c[1] * sy + c[2] * sz);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const at = i + j * sy + k * sz; let m = 0; for (let c = 0; c < 8; c++) if (S[at + O[c]] < 0) m |= 1 << c;
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, cnt = 0;
    for (const [a, b] of E) if ((m >> a & 1) !== (m >> b & 1)) {
      const t = S[at + O[a]] / (S[at + O[a]] - S[at + O[b]]);
      x += C[a][0] + (C[b][0] - C[a][0]) * t; y += C[a][1] + (C[b][1] - C[a][1]) * t; z += C[a][2] + (C[b][2] - C[a][2]) * t; cnt++;
    }
    map[at] = P.length / 3; P.push(lo[0] + (i + x / cnt) * cell, lo[1] + (j + y / cnt) * cell, lo[2] + (k + z / cnt) * cell);
  }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const at = i + j * sy + k * sz, s = S[at] < 0;
    if (s !== S[at + sx] < 0) quad(map[at], map[at - sy], map[at - sy - sz], map[at - sz], !s);
    if (s !== S[at + sy] < 0) quad(map[at], map[at - sz], map[at - sz - sx], map[at - sx], !s);
    if (s !== S[at + sz] < 0) quad(map[at], map[at - sx], map[at - sx - sy], map[at - sy], !s);
  }
  const N = P.length / 3, pos = new Float32Array(P), nor = new Float32Array(N * 3), col = new Float32Array(N * 3), data = new Float32Array(N * 3), si = new Uint16Array(N * 4), sw = new Float32Array(N * 4);
  const e = cell * .35, W = new Float32Array(64), vis = prims.filter(p => !p.sub);
  for (let v = 0; v < N; v++) {
    let x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], gx, gy, gz; const all = prims, L = near[((x - lo[0]) / cell / B | 0) + ((y - lo[1]) / cell / B | 0) * bx + ((z - lo[2]) / cell / B | 0) * bx * by] || all, V0 = L.filter(p => !p.sub);
    for (let it = 0; it < 3; it++) {
      gx = field(L, x + e, y, z) - field(L, x - e, y, z); gy = field(L, x, y + e, z) - field(L, x, y - e, z); gz = field(L, x, y, z + e) - field(L, x, y, z - e);
      const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      if (it < 2) { const d = Math.max(-cell * .6, Math.min(cell * .6, field(L, x, y, z))); x -= gx * d; y -= gy * d; z -= gz * d; }
    }
    pos.set([x, y, z], v * 3); nor.set([gx, gy, gz], v * 3);
    let dm = 1e9; for (const p of V0) if (!p.noColor) dm = Math.min(dm, p._d = dist(p, x, y, z) + (y < p.clip || y > p.top ? .3 : 0));
    let tw = 0, r = 0, g = 0, b = 0, sk = 0, gl = 0, gs = 0; W.fill(0);
    for (const p of V0) {
      const d0 = p.noColor ? dist(p, x, y, z) : p._d, d = Math.max(d0, -.002) + .003, w = Math.exp(-(d0 - dm) / (p.soft || .0011)); // crisp colour borders
      if (!p.noColor) { r += p.c[0] * w; g += p.c[1] * w; b += p.c[2] * w; sk += (p.m === 1 ? 1 : 0) * w; gs += (p.m === 2 ? 1 : 0) * w; gl += (p.g || 0) * w; tw += w; }
      if (boneIndex) { const w2 = 1 / Math.pow(d + .012, 3); const bs = typeof p.bone === 'function' ? p.bone(x, y, z) : [[p.bone, 1]]; for (const [bn, q] of bs) W[boneIndex[bn] ?? 0] += w2 * q; }
    }
    let c = [r / tw, g / tw, b / tw]; if (colorFn) c = colorFn(x, y, z, c, sk / tw, gx, gy, gz) || c;
    // baked occlusion: how open the space above the surface is
    let ao = 1; for (const [s, q] of [[.025, .9], [.06, .7], [.12, .5]]) ao -= Math.max(0, s - field(L, x + gx * s, y + gy * s, z + gz * s)) / s * q * .42;
    ao = Math.max(.35, ao);
    col.set([c[0] * ao, c[1] * ao, c[2] * ao], v * 3); data.set([sk / tw, gl / tw, gs / tw], v * 3);
    if (boneIndex) { let t = 0; const top = []; for (let q = 0; q < 4; q++) { let bi = 0; for (let w = 1; w < 64; w++) if (W[w] > W[bi]) bi = w; top.push([bi, W[bi]]); t += W[bi]; W[bi] = 0; } top.forEach(([bi, w], q) => { si[v * 4 + q] = bi; sw[v * 4 + q] = w / t; }); }
  }
  return { pos, nor, col, data, rest: pos.slice(), idx: N < 65536 ? new Uint16Array(I) : new Uint32Array(I), si: boneIndex ? si : null, sw: boneIndex ? sw : null };
}

export function mergeData(list) { // several sculpts, one mesh
  if (list.length === 1) return list[0]; const o = {}; for (const k of ['pos', 'nor', 'col', 'data', 'rest', 'sw', 'si']) { if (!list[0][k]) { o[k] = null; continue; } const n = list.reduce((s, d) => s + d[k].length, 0); const a = k === 'si' ? new Uint16Array(n) : new Float32Array(n); let q = 0; for (const d of list) { a.set(d[k], q); q += d[k].length; } o[k] = a; }
  const I = new Uint32Array(list.reduce((s, d) => s + d.idx.length, 0)); let q = 0, v = 0; for (const d of list) { for (let i = 0; i < d.idx.length; i++) I[q + i] = d.idx[i] + v; q += d.idx.length; v += d.pos.length / 3; } o.idx = I; return o;
}
/** Real strands: thin ribbons rooted on a sculpted surface, combed, clumped, with a few flyaways. */
export function strands(d, { n = 1500, len = .03, w = .0022, lift = .35, comb = [0, -1, -.35], clump = .5, fly = .05, seg = 3, keep = null, tint = .35, seed = 3, shade = .6, side = .5 }) {
  const N = d.pos.length / 3; let s = seed; const rn = () => (s = s * 16807 % 2147483647) / 2147483647, V = (seg * 2 + 1), pos = [], nor = [], col = [], aT = [], si = [], sw = [], idx = []; let made = 0, tries = 0;
  while (made < n && tries++ < n * 6) {
    const v = rn() * N | 0, px = d.pos[v * 3], py = d.pos[v * 3 + 1], pz = d.pos[v * 3 + 2], nx = d.nor[v * 3], ny = d.nor[v * 3 + 1], nz = d.nor[v * 3 + 2]; if (keep && !keep(px, py, pz, d.data[v * 3], d.data[v * 3 + 1], d.data[v * 3 + 2])) continue;
    const f = rn() < fly ? 1.7 : 1, cl = Math.sin(px * 90) * Math.sin(py * 70 + 1) * Math.sin(pz * 90 + 2); let cx = comb[0] + cl * clump, cy = comb[1], cz = comb[2] + cl * clump * .6; const dt = cx * nx + cy * ny + cz * nz; cx -= dt * nx; cy -= dt * ny; cz -= dt * nz; let l = Math.hypot(cx, cy, cz) || 1; cx /= l; cy /= l; cz /= l;
    let sx = ny * cz - nz * cy, sy = nz * cx - nx * cz, sz = nx * cy - ny * cx; const L = len * (.65 + rn() * .7) * f, W = w * (.7 + rn() * .6), k = 1 - tint / 2 + rn() * tint, b = pos.length / 3;
    for (let j = 0; j <= seg; j++) { const t = j / seg, h = L * lift * (t - t * t * .55) * f + .0008, g = L * t, x = px + cx * g + nx * h, y = py + cy * g + ny * h - L * t * t * .25, z = pz + cz * g + nz * h, q = W * (1 - t * .8), sh = shade + (1.12 - shade) * t; for (const e of j === seg ? [0] : [-1, 1]) { pos.push(x + sx * q * e, y + sy * q * e, z + sz * q * e); nor.push(nx + sx * e * side, ny + sy * e * side, nz + sz * e * side); col.push(d.col[v * 3] * k * sh, d.col[v * 3 + 1] * k * sh, d.col[v * 3 + 2] * k * sh); aT.push(t, cx, cy, cz); if (d.si) for (let m = 0; m < 4; m++) { si.push(d.si[v * 4 + m]); sw.push(d.sw[v * 4 + m]); } } }
    for (let j = 0; j < seg; j++) { const a = b + j * 2; j === seg - 1 ? idx.push(a, a + 1, a + 2) : idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } made++;
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), col: new Float32Array(col), aT: new Float32Array(aT), si: d.si ? new Uint16Array(si) : null, sw: d.si ? new Float32Array(sw) : null, idx: new Uint32Array(idx) };
}
