/*! Mesh simplifier: meshoptimizer, Copyright (c) 2016-2026 Arseny Kapoulkine, MIT License */
/* People have three bodies: the full one, one with about a third of the triangles and one with about a tenth. The smaller two are worked out on this
   device while nothing else is happening, use the same points and pictures, and take over when somebody is so far away that nobody can tell. */
import * as THREE from 'three';
import { MeshoptSimplifier as S } from 'meshoptimizer/simplifier';

const waiting = [], seen = new WeakSet(); let running = false; const idle = (f) => (typeof requestIdleCallback === 'function' ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 60));
export const saved = { full: 0, near: 0, far: 0 };
function thin(g) {
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, count = p.count, idx = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: count }, (_, i) => i); if (idx.length < 2700) return;
  const pos = new Float32Array(count * 3), att = new Float32Array(count * 5); let big = 0; for (let i = 0; i < count; i++) { pos[i * 3] = p.getX(i); pos[i * 3 + 1] = p.getY(i); pos[i * 3 + 2] = p.getZ(i); if (n) { att[i * 5] = n.getX(i); att[i * 5 + 1] = n.getY(i); att[i * 5 + 2] = n.getZ(i); } if (uv) { att[i * 5 + 3] = uv.getX(i); att[i * 5 + 4] = uv.getY(i); } } void big;
  const make = (part, error) => { const [out] = S.simplifyWithAttributes(idx, pos, 3, att, 5, [.4, .4, .4, .6, .6], null, Math.floor(idx.length * part / 3) * 3, error, []); const q = new THREE.BufferGeometry(); q.attributes = g.attributes; q.morphAttributes = g.morphAttributes; q.morphTargetsRelative = g.morphTargetsRelative; q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox; q.setIndex(new THREE.BufferAttribute(count < 65536 ? Uint16Array.from(out) : out, 1)); q.groups = []; return q; };
  if (g.groups.length > 1) return; const list = [g, make(.34, .012), make(.11, .05)]; saved.full += idx.length / 3; saved.near += list[1].index.count / 3; saved.far += list[2].index.count / 3; for (const q of list) q.userData = Object.assign({}, q.userData, { steps: list });
}
function work() { const g = waiting.shift(); if (!g) { running = false; return; } try { thin(g); } catch (e) { /* this one keeps its full shape */ } idle(work); }
/* prepare a freshly loaded body */
export function prepare(model) { if (!S.supported) return; model.traverse((o) => { if (o.isSkinnedMesh && !o.userData.outline && !seen.has(o.geometry)) { seen.add(o.geometry); waiting.push(o.geometry); } }); if (!running) { running = true; S.ready.then(() => idle(work)).catch(() => {}); } }
/* the same for things that stand around; leaves and other cut-out pictures keep their shape */
export function prepareThings(meshes) { if (!S.supported) return; for (const o of meshes) { const g = o.geometry, n = g.index ? g.index.count : g.attributes.position.count; if (n < 2700 || seen.has(g) || o.material.alphaTest || o.material.transparent || g.drawRange.count !== Infinity) continue; seen.add(g); waiting.push(g); } if (waiting.length && !running) { running = true; S.ready.then(() => idle(work)).catch(() => {}); } }
/* 0 full, 1, 2 */
export function use(meshes, k) { for (const o of meshes) { const s = o.geometry.userData.steps; if (s && o.geometry !== s[k]) o.geometry = s[k]; } }
/* which body suits this distance; a little slack so nobody flickers between two */
export const stepFor = (d2, now) => (d2 > (now === 2 ? 26 * 26 : 30 * 30) ? 2 : d2 > (now >= 1 ? 11.5 * 11.5 : 14 * 14) ? 1 : 0);
