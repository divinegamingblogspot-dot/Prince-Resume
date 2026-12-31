/* More of the picture made on the graphics card: a true mirror in the sea (the world drawn a second time from below the water),
   flowers and stones that glow after dark, rounder shapes and denser meadows on strong machines. */
import * as THREE from 'three';
const rnd = (a, b) => a + Math.random() * (b - a);
/* 0 no mirror, otherwise the size of the mirrored picture compared with the screen; the graphics level sets it */
export const mirrorSize = { value: 0 };
/* grass clumps per level: every blade is one instance of a single mesh */
export const MEADOW = { lite: 1800, high: 14000, ultra: 21000, max: 30000, extreme: 38000 };

/* the sea shows what really stands around it. Works for a flat, level surface */
export function seaMirror(sea, uniforms) {
  const cam = new THREE.PerspectiveCamera(), tex = new THREE.Matrix4(), q = new THREE.Plane(), clip = new THREE.Vector4(), v4 = new THREE.Vector4(), n = new THREE.Vector3(0, 1, 0), at = new THREE.Vector3(), eye = new THREE.Vector3(), view = new THREE.Vector3(), look = new THREE.Vector3(), rot = new THREE.Matrix4(), size = new THREE.Vector2();
  let rt = null, busy = false, turn = 0, hide = [], listed = -99;
  sea.onBeforeRender = (renderer, scene, camera) => {
    const k = mirrorSize.value; if (busy) return; if (!k || !camera.isPerspectiveCamera) { uniforms.mirrorOn.value = 0; return; }
    at.setFromMatrixPosition(sea.matrixWorld); eye.setFromMatrixPosition(camera.matrixWorld); if (eye.y < at.y + .05) { uniforms.mirrorOn.value = 0; return; }
    renderer.getDrawingBufferSize(size); const w = Math.max(64, Math.round(size.x * k)), h = Math.max(64, Math.round(size.y * k));
    if (!rt || rt.width !== w || rt.height !== h) { if (rt) rt.dispose(); rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: k > .45 ? 4 : 0 }); uniforms.mirror.value = rt.texture; turn = 0; }
    uniforms.mirrorM.value = tex; uniforms.mirrorOn.value = 1; if (turn++ % 2) return; /* every second picture is enough for moving water */
    view.subVectors(at, eye).reflect(n).negate().add(at); rot.extractRotation(camera.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(eye); const target = at.clone().sub(look).reflect(n).negate().add(at);
    cam.position.copy(view); cam.up.set(0, 1, 0).applyMatrix4(rot).reflect(n); cam.lookAt(target); cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);
    tex.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
    /* nothing below the water may show: tilt the near plane onto it */
    q.setFromNormalAndCoplanarPoint(n, at).applyMatrix4(cam.matrixWorldInverse); clip.set(q.normal.x, q.normal.y, q.normal.z, q.constant); const P = cam.projectionMatrix, e = P.elements;
    v4.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(v4)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1 - .003; e[14] = clip.w;
    if (performance.now() - listed > 4000) { listed = performance.now(); hide = []; scene.traverse((o) => { if (o.userData.grass || o.isPoints || o.userData.outline || o.userData.strand) hide.push(o); }); }
    const was = hide.map((o) => o.visible), old = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate; hide.forEach((o) => { o.visible = false; }); busy = true; sea.visible = false; renderer.shadowMap.autoUpdate = false;
    try { renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true); if (!renderer.autoClear) renderer.clear(); renderer.render(scene, cam); } finally { renderer.setRenderTarget(old); renderer.shadowMap.autoUpdate = auto; sea.visible = true; busy = false; hide.forEach((o, i) => { o.visible = was[i]; }); }
  };
  const drop = sea.geometry.dispose.bind(sea.geometry); sea.geometry.dispose = () => { if (rt) rt.dispose(); rt = null; drop(); };
}

/* night flowers and rune stones: emissive, instanced, breathing slowly; asleep by day */
const glow = [];
export function nightFlora(scene, radius, n, skip) {
  const petal = new THREE.SphereGeometry(.5, 10, 6); petal.scale(.34, .1, .16); const parts = []; for (let i = 0; i < 6; i++) { const g = petal.clone(); g.translate(.17, 0, 0); g.rotateZ(.5); g.rotateY(i * 1.0472); parts.push(g); }
  const pos = [], nor = [], idx = []; let base = 0; for (const g of parts) { pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); idx.push(...Array.from(g.index.array, (i) => i + base)); base += g.attributes.position.count; g.dispose(); } petal.dispose();
  const bloom = new THREE.BufferGeometry(); bloom.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bloom.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); bloom.setIndex(idx);
  const o = new THREE.Object3D(); for (const [k, c] of ['#6ef3ff', '#c79bff', '#ff9ad8'].entries()) {
    const m = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0, roughness: .4 }), im = new THREE.InstancedMesh(bloom, m, n), stem = new THREE.InstancedMesh(new THREE.CylinderGeometry(.008, .014, 1, 5), new THREE.MeshStandardMaterial({ color: '#3f7f4a', roughness: .9 }), n);
    for (let i = 0; i < n; i++) { let x, z, t = 0; do { const a = rnd(0, 6.283), d = Math.sqrt(rnd(36, radius * radius)); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (skip && skip(x, z) && ++t < 9); const h = rnd(.22, .46); o.rotation.set(rnd(-.25, .25), rnd(0, 6.28), rnd(-.25, .25)); o.position.set(x, h, z); o.scale.setScalar(rnd(.34, .62)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); o.rotation.set(0, 0, 0); o.position.set(x, h / 2, z); o.scale.set(1, h, 1); o.updateMatrix(); stem.setMatrixAt(i, o.matrix); }
    im.frustumCulled = stem.frustumCulled = false; scene.add(im, stem); glow.push({ m, k });
  }
}
/* d: 1 noon, 0 midnight */
export function glowAt(d, t) { for (const g of glow) g.m.emissiveIntensity = Math.max(0, 1 - d * 1.35) * (1.7 + .5 * Math.sin(t * .9 + g.k * 2.1)); }
export function forgetGlow() { glow.length = 0; }
