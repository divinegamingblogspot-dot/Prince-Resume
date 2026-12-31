// Verlet cloth and spring chains: stretch, shear, wind, and collision against moving spheres.
import * as THREE from 'three';
export const wind = { x: .6, z: .25, t: 0, gust(px, pz) { const t = this.t; return .55 + .45 * Math.sin(t * 1.1 + px * .4 + pz * .3) + .35 * Math.sin(t * 2.7 + px * 1.3); } };
const G = -9.8;

export class Cloth {
  /** pin(i,j,out) returns true and writes a world position for held points */
  constructor({ w, h, nx, ny, mat, origin, right, down, pin, weight = 1, iters = 4 }) {
    Object.assign(this, { nx, ny, pin, weight, iters, spheres: [] });
    const N = nx * ny, p = this.p = new Float32Array(N * 3); this.held = new Uint8Array(N); this.o = new THREE.Vector3();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = (j * nx + i) * 3, u = i / (nx - 1) * w, v = j / (ny - 1) * h; for (let a = 0; a < 3; a++) p[k + a] = origin.getComponent(a) + right.getComponent(a) * u + down.getComponent(a) * v; }
    this.q = p.slice(); const L = this.links = [], dx = w / (nx - 1), dy = h / (ny - 1), D = Math.hypot(dx, dy);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * nx + i; if (i + 1 < nx) L.push(a, a + 1, dx); if (j + 1 < ny) L.push(a, a + nx, dy); if (i + 1 < nx && j + 1 < ny) L.push(a, a + nx + 1, D, a + 1, a + nx, D); if (j + 2 < ny) L.push(a, a + 2 * nx, dy * 2); }
    const g = new THREE.PlaneGeometry(1, 1, nx - 1, ny - 1); this.pos = g.attributes.position; this.pos.setUsage(THREE.DynamicDrawUsage);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.step(1 / 60);
  }
  step(dt) {
    dt = Math.min(dt, 1 / 30); const { p, q, nx, ny, held, links, o } = this, N = nx * ny, damp = .985;
    const g = wind.gust(p[0], p[2]) * (this.shelter ?? 1), wx = wind.x * g * 7 / this.weight, wz = wind.z * g * 7 / this.weight;
    for (let k = 0; k < N; k++) {
      const i = k * 3; if (held[k] = this.pin(k % nx, k / nx | 0, o) ? 1 : 0) { p[i] = q[i] = o.x; p[i + 1] = q[i + 1] = o.y; p[i + 2] = q[i + 2] = o.z; continue; }
      const f = .5 + .5 * Math.sin(wind.t * 3.1 + k * .7), ax = wx * f, az = wz * f;
      for (let a = 0; a < 3; a++) { const v = (p[i + a] - q[i + a]) * damp; q[i + a] = p[i + a]; p[i + a] += v + (a === 1 ? G : a ? az : ax) * dt * dt; }
    }
    for (let it = 0; it < this.iters; it++) {
      for (let l = 0; l < links.length; l += 3) {
        const a = links[l], b = links[l + 1], ha = held[a], hb = held[b]; if (ha && hb) continue; const i = a * 3, j = b * 3;
        const x = p[j] - p[i], y = p[j + 1] - p[i + 1], z = p[j + 2] - p[i + 2], d = Math.sqrt(x * x + y * y + z * z) || 1e-5, s = (d - links[l + 2]) / d, wa = ha ? 0 : hb ? 1 : .5, wb = hb ? 0 : ha ? 1 : .5;
        p[i] += x * s * wa; p[i + 1] += y * s * wa; p[i + 2] += z * s * wa; p[j] -= x * s * wb; p[j + 1] -= y * s * wb; p[j + 2] -= z * s * wb;
      }
      for (const s of this.spheres) for (let k = 0; k < N; k++) { if (held[k]) continue; const i = k * 3, x = p[i] - s.x, y = p[i + 1] - s.y, z = p[i + 2] - s.z, d2 = x * x + y * y + z * z; if (d2 < s.r * s.r) { const m = s.r / (Math.sqrt(d2) || 1e-4); p[i] = s.x + x * m; p[i + 1] = s.y + y * m; p[i + 2] = s.z + z * m; } }
    }
    this.pos.array.set(p); this.pos.needsUpdate = true; this.mesh.geometry.computeVertexNormals();
  }
  reset(origin) { const dx = origin.x - this.p[0], dy = origin.y - this.p[1], dz = origin.z - this.p[2]; for (let i = 0; i < this.p.length; i += 3) { this.p[i] += dx; this.p[i + 1] += dy; this.p[i + 2] += dz; } this.q.set(this.p); }
}

/** A braid or tail: beads on a springy string that follows an anchor object. */
export class Chain {
  constructor({ n, len, r0, r1, mat, anchor, parent, sphere }) {
    Object.assign(this, { n, len, anchor, sphere }); this.p = []; this.q = []; const a = anchor(new THREE.Vector3());
    const g = new THREE.SphereGeometry(1, 12, 10); this.beads = [];
    for (let i = 0; i <= n; i++) { this.p.push(a.clone().add(new THREE.Vector3(0, -i * len, 0))); this.q.push(this.p[i].clone()); if (i) { const m = new THREE.Mesh(g, mat), r = r0 + (r1 - r0) * i / n; m.scale.set(r, len * .82, r); m.castShadow = true; parent.add(m); this.beads.push(m); } }
    this.t = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
  }
  step(dt) {
    dt = Math.min(dt, 1 / 30); const { p, q, t } = this; this.anchor(p[0]); if (p[0].distanceTo(q[0]) > 2) for (let i = 1; i < p.length; i++) { p[i].copy(p[0]); p[i].y -= i * this.len; q[i].copy(p[i]); } q[0].copy(p[0]);
    for (let i = 1; i < p.length; i++) { t.subVectors(p[i], q[i]).multiplyScalar(.93); if (t.length() > .09) t.setLength(.09); q[i].copy(p[i]); p[i].add(t); p[i].y += G * dt * dt; p[i].x += wind.x * wind.gust(p[i].x, p[i].z) * 2.2 * dt * dt; }
    for (let k = 0; k < 4; k++) for (let i = 1; i < p.length; i++) { t.subVectors(p[i], p[i - 1]); const d = t.length() || 1e-4, s = (d - this.len) / d; if (i > 1) { p[i - 1].addScaledVector(t, s * .4); p[i].addScaledVector(t, -s * .6); } else p[i].addScaledVector(t, -s); const c = this.sphere && this.sphere(); if (c) { t.subVectors(p[i], c); const l = t.length(); if (l < c.r) p[i].addScaledVector(t, c.r / l - 1); } }
    this.beads.forEach((m, i) => { m.position.copy(p[i]).add(p[i + 1]).multiplyScalar(.5); t.subVectors(p[i], p[i + 1]).normalize(); m.quaternion.setFromUnitVectors(this.up, t); });
  }
}
