/* What cannot be seen is not drawn: things behind a house, behind a hill, or so small in the distance that they would cover two or three dots.
   Checked a few at a time, a dozen times a second, with simple circles; the graphics card's own check (outside the picture) still comes after it. */
import * as THREE from 'three';
import { hill, land } from './hill.js';
import { prepareThings, use, stepFor } from './lod.js';

const box = new THREE.Box3(), ball = new THREE.Sphere(), size = new THREE.Vector3();
/* only plain things may vanish: no lights, no sprites, nothing that is meant to shine through walls */
function plain(o) { let ok = true, any = false; o.traverse((q) => { if (q.isLight || q.isSprite || q.isPoints || q.isLine || q.isInstancedMesh) ok = false; if (q.isMesh) { any = true; const m = Array.isArray(q.material) ? q.material[0] : q.material; if (q.renderOrder > 2 || m && (m.depthTest === false || m.isShaderMaterial && !m.uniforms.thick || q.userData.grass || q.userData.sky)) ok = false; } }); return ok && any; }
export function createCull({ scene, cam, solids, keep = [] }) {
  let list = [], at = 0, scan = 0, on = true; const known = new Map(), stat = { seen: 0, house: 0, hill: 0, small: 0 };
  function learn() {
    for (const [o] of known) if (o.parent !== scene) known.delete(o);
    for (const o of scene.children) { if (known.has(o) || keep.includes(o) || !(o.isGroup || o.isMesh || o.type === 'Object3D') || o.isInstancedMesh) continue; if (!o.visible) continue; if (!plain(o)) { known.set(o, null); continue; }
      box.setFromObject(o); if (box.isEmpty()) continue; box.getBoundingSphere(ball); box.getSize(size); let skinned = false; o.traverse((q) => { if (q.isSkinnedMesh) skinned = true; }); if (ball.radius > 4.5 && !skinned) { known.set(o, null); continue; }
      known.set(o, { o, person: skinned, dy: skinned ? 1 : ball.center.y - o.position.y, off: skinned ? .3 : Math.hypot(ball.center.x - o.position.x, ball.center.z - o.position.z), r: skinned ? .8 : ball.radius, top: skinned ? 2 : box.max.y - o.position.y, hid: 0, meshes: null, step: 0, solid: skinned ? [] : (() => { const l = []; o.traverse((q) => { if (q.isMesh && !Array.isArray(q.material) && !q.material.isShaderMaterial) l.push(q); }); prepareThings(l); return l; })() }); }
    list = [...known.values()].filter(Boolean);
  }
  const show = (e, want) => { if (e.hid === want) return; const was = e.hid; e.hid = want; if (!!was === !!want) return; if (want) { e.meshes = []; e.o.traverse((q) => { if (q.isMesh) { e.meshes.push([q, q.layers.mask]); q.layers.mask = 0; } }); } else { for (const [q, m] of e.meshes || []) q.layers.mask = m; e.meshes = null; } e.o.userData.unseen = !!want; };
  /* 1 a house stands before it, 2 a hill does, 3 it is tiny */
  function test(e, eye, high, tan) {
    const p = e.o.position, dx = p.x - eye.x, dz = p.z - eye.z, d = Math.hypot(dx, dz), r = e.r + e.off; if (d < 9 || d < r * 3) return 0; if (e.r / (d * tan) < .0032) return 3; const base = land.on ? hill(p.x, p.z) : 0, top = base + p.y + e.top + .1, ux = dx / d, uz = dz / d;
    for (const s of solids) { if (!(s.h > 2.2) || s.r < .9) continue; const ox = s.x - eye.x, oz = s.z - eye.z, a = ox * ux + oz * uz; if (a < s.r + .4 || a > d - s.r - r * .5) continue; const side = Math.abs(ox * uz - oz * ux), wide = r * a / d + .1; if (side + wide > s.r * .86) continue; const h = high + (top - high) * (a / d); if (h < s.h * .9 + (land.on ? hill(s.x, s.z) : 0)) return 1; }
    if (land.on && d > 14) { for (let k = .16; k < .9; k += .09) { const x = eye.x + dx * k, z = eye.z + dz * k, g = hill(x, z); if (g > .6 && g > high + (top - high) * k + .25) { const w = r * k; if (hill(x + uz * w, z - ux * w) > high + (top - high) * k + .15 && hill(x - uz * w, z + ux * w) > high + (top - high) * k + .15) return 2; } } }
    return 0;
  }
  return {
    stat, get list() { return list; },
    /* before drawing, while the camera still stands on flat ground */
    tick(dt, free) {
      if (on !== free) { on = free; if (!on) for (const e of list) show(e, 0); } if (!on) return; if ((scan -= dt) <= 0) { scan = 1.3; learn(); } if (!list.length) return;
      const n = Math.min(list.length, Math.ceil(list.length / 5)), eye = cam.position, high = eye.y + (land.on ? hill(eye.x, eye.z) : 0), tan = Math.tan(cam.fov * Math.PI / 360); for (let i = 0; i < n; i++) { const e = list[at = (at + 1) % list.length]; show(e, e.o.visible ? test(e, eye, high, tan) : 0); if (e.solid.length) { const p = e.o.position, k = stepFor(((p.x - eye.x) ** 2 + (p.z - eye.z) ** 2) / Math.max(1, e.r * e.r), e.step); if (k !== e.step) use(e.solid, e.step = k); } }
      stat.seen = stat.house = stat.hill = stat.small = 0; for (const e of list) stat[['seen', 'house', 'hill', 'small'][e.hid]]++;
    },
    dispose() { for (const e of list) show(e, 0); list = []; known.clear(); }
  };
}
