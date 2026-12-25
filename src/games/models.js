/* Loads the 3D people. Every body is downloaded, unpacked and prepared once; everyone who shares it gets a light copy that uses the
   same shapes and textures on the graphics card. The .glbz files are the same .glb files, gzipped (nothing is simplified). */
import { styleAiko } from './gfx.js';
import * as THREE from 'three';
import { lowData } from './plus/light.js';

const unzip = async (buf) => { const b = new Uint8Array(buf, 0, 2); if (b[0] !== 0x1f || b[1] !== 0x8b) return buf; return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
export async function fetchModel(url, version, small) {
  if (typeof DecompressionStream === 'function' && (small || lowData())) try { const r = await fetch(url.replace(/\.glb$/, '.lite.glbz') + '?v=' + version); if (r.ok) return await unzip(await r.arrayBuffer()); } catch (e) { /* the full file then */ }
  if (typeof DecompressionStream === 'function') try { const r = await fetch(url + 'z?v=' + version); if (r.ok) return await unzip(await r.arrayBuffer()); } catch (e) { /* fall through to the plain file */ }
  const r = await fetch(url + '?v=' + version); if (!r.ok) throw new Error(r.status); return r.arrayBuffer();
}
/* a copy with its own bones and face, sharing one skeleton per body and one set of face values between a mesh and its outline */
export function copyPerson(source) {
  const c = source.clone(true), to = new Map(); (function pair(a, b) { to.set(a, b); for (let i = 0; i < a.children.length; i++) pair(a.children[i], b.children[i]); })(source, c);
  const bones = new Map(), faces = new Map();
  for (const [a, b] of to) {
    if (a.isSkinnedMesh) { let s = bones.get(a.skeleton); if (!s) { s = a.skeleton.clone(); s.bones = a.skeleton.bones.map((x) => to.get(x) || x); bones.set(a.skeleton, s); } b.bind(s, a.bindMatrix); }
    if (a.morphTargetInfluences) { if (!faces.has(a.morphTargetInfluences)) faces.set(a.morphTargetInfluences, b.morphTargetInfluences); b.morphTargetInfluences = faces.get(a.morphTargetInfluences); }
  }
  return c;
}
/* a generous ball around the whole person, so the graphics card skips people who are nowhere near the picture (or their shadow) */
export function bounds(root, holder, r = 4.2) {
  holder.updateMatrixWorld(true); const at = holder.getWorldPosition(new THREE.Vector3()); at.y += 1; const inv = new THREE.Matrix4();
  root.traverse((o) => { if (!o.isMesh) return; inv.copy(o.matrixWorld).invert(); const s = new THREE.Sphere(at.clone(), r).applyMatrix4(inv); if (!(s.radius > 0) || !Number.isFinite(s.radius)) return; if (o.isSkinnedMesh) { o.boundingSphere = s; o.frustumCulled = true; } });
}
export function createModels(x) {
  const ready = {}, queue = []; let busy = 0;
  const next = () => { while (busy < 3 && queue.length) { busy++; const [url, ok, no] = queue.shift(), [file, wear] = url.split('#'); fetchModel(file, x.version).then((buf) => new Promise((o, n) => x.loader.parse(buf, '/models/', o, n))).then((g) => {
    const m = g.scene; m.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = true; } }); if (wear) m.userData.wear = wear; styleAiko(m); m.updateMatrixWorld(true); ok({ m, clips: g.animations });
  }).catch(no).finally(() => { busy--; next(); }); } };
  const get = (url) => ready[url] || (ready[url] = new Promise((ok, no) => { queue.push([url, ok, no]); next(); }));
  return (url, done) => get(url).then(({ m, clips }) => { if (x.dead()) return; const c = copyPerson(m); if (x.lite()) c.traverse((o) => { if (o.userData.outline) o.visible = false; }); c.updateMatrixWorld(true); done(c, clips); if (c.parent) bounds(c, c.parent); }).catch(() => { delete ready[url]; });
}
