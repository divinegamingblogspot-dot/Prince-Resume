/* Loose hairs: a few hundred to two thousand fine ribbons that grow out of the hair, follow its flow and lift off it a little, so the outline
   of the head is soft instead of cut out. They use the hair's own bones, colour, shine and wind. */
import * as THREE from 'three';
import { bindOf } from './dress.js';

const GROW = { long: 1500, waves: 1500, bob: 1000, ponytail: 1200, twintails: 1300, bun: 700 };
export function addStrands(mesh, amount = 1) {
  const kind = (/^HAIR_(long|bob|ponytail|twintails|waves|bun)/.exec(mesh.name) || [])[1], g = mesh.geometry, uv = g.attributes.uv, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; if (!kind || !g.index || !uv || !si || !sw || mesh.children.some((c) => c.userData.strand)) return null;
  const n = Math.round(GROW[kind] * amount), ix = g.index, tris = ix.count / 3, M = bindOf(mesh), I = M.clone().invert(), SEG = 6, P = new Float32Array(n * (SEG + 1) * 6), N = new Float32Array(P.length), U = new Float32Array(n * (SEG + 1) * 4), J = new Uint16Array(n * (SEG + 1) * 8), W = new Float32Array(n * (SEG + 1) * 8), idx = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), flow = new THREE.Vector3(), out = new THREE.Vector3(), at = new THREE.Vector3(), side = new THREE.Vector3(), mid = new THREE.Vector3(0, 1.5, .0), v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(I); let made = 0, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let tries = 0; made < n && tries < n * 6; tries++) {
    const t = Math.floor(rnd() * tris) * 3, i0 = ix.getX(t), i1 = ix.getX(t + 1), i2 = ix.getX(t + 2); a.fromBufferAttribute(pos, i0).applyMatrix4(M); b.fromBufferAttribute(pos, i1).applyMatrix4(M); c.fromBufferAttribute(pos, i2).applyMatrix4(M); e1.copy(b).sub(a); e2.copy(c).sub(a); out.crossVectors(e1, e2); if (out.lengthSq() < 1e-14) continue; out.normalize();
    /* root to tip runs along v in the hair's picture */
    const u1 = uv.getX(i1) - uv.getX(i0), v1 = uv.getY(i1) - uv.getY(i0), u2 = uv.getX(i2) - uv.getX(i0), v2 = uv.getY(i2) - uv.getY(i0), det = u1 * v2 - u2 * v1; if (Math.abs(det) < 1e-9) continue; flow.copy(e2).multiplyScalar(u1).addScaledVector(e1, -u2).multiplyScalar(1 / det); if (flow.lengthSq() < 1e-8) continue; flow.normalize(); if (flow.y > .35) flow.negate(); v.copy(a).sub(mid).normalize(); if (Math.abs(flow.dot(v)) > .5) continue;
    const r1 = rnd(), r2 = rnd() * (1 - r1); at.copy(a).addScaledVector(e1, r1).addScaledVector(e2, r2); v.copy(at).sub(mid).setY(0); if (v.dot(out) < 0) out.negate(); /* never across the face */ if (at.z > .085 && Math.abs(at.x) < .07) continue;
    const len = .03 + rnd() * rnd() * .1, lift = .0008 + rnd() * rnd() * .006, wide = .00018 + rnd() * .00022, curl = (rnd() - .5) * .02, tone = rnd(), v0 = uv.getY(i0); side.crossVectors(flow, out).normalize(); let o = made * (SEG + 1) * 2; const first = o;
    for (let s = 0; s <= SEG; s++) { const k = s / SEG, w = wide * (1 - k * .85); v.copy(at).addScaledVector(flow, len * k).addScaledVector(out, .001 + lift * k * (1.6 - .8 * k)).addScaledVector(side, curl * k * k); v.y -= len * k * k * .12;
      for (const q of [-1, 1]) { b.copy(v).addScaledVector(side, w * q).addScaledVector(out, w * q * .5).applyMatrix4(I); P.set([b.x, b.y, b.z], o * 3); c.copy(out).applyMatrix3(nm).normalize(); N.set([c.x, c.y, c.z], o * 3); U.set([tone, Math.min(.98, Math.max(.05, v0 + k * .12))], o * 2); for (let z = 0; z < 4; z++) { J[o * 4 + z] = si.getComponent(i0, z); W[o * 4 + z] = sw.getComponent(i0, z); } o++; } if (s < SEG) { const q = first + s * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
    made++;
  }
  if (!made) return null; const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3)); G.setAttribute('uv', new THREE.BufferAttribute(U, 2)); G.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); G.setIndex(idx);
  const m = new THREE.SkinnedMesh(G, mesh.material); m.name = 'strand_fly'; m.bind(mesh.skeleton, mesh.bindMatrix); m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.strand = true; mesh.add(m); return m;
}
