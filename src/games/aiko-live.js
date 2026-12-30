/* Aiko outside the game: on the website, in Admin > Nova look and in the page boxes. She is made by the game's own code, so she has the same
   skin, hair, fabrics, sewn outfits and simulated cloth. Built to vendor/aiko-live.js (scripts/build_world3d.sh) and used by nova-models.js. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { styleAiko, time } from './gfx.js';
import { skyLow, skyHigh } from './surface.js';
import { setStyle, recolor, fit } from './look.js';
import { baseOf, bindOf } from './dress.js';
import { makeRig } from './moves.js';
import { makeStride, stage } from './stride.js';
import { aikoMotion } from './aiko-fx.js';
import { breeze } from './cloth.js';

/* website mood: [clip, face] */
const MOODS = { idle: ['Idle', 'smile'], listening: ['Idle', 'smile'], happy: ['Smile', 'happy'], excited: ['Jump', 'happy'], wink: ['Flirty', 'wink'], flirty: ['Flirty', 'wink'], spin: ['Spin', 'happy'], dance: ['Dance', 'happy'], laugh: ['Laugh', 'laugh'], clap: ['Clap', 'happy'], namaste: ['Namaste', 'smile'], angry: ['Angry', 'angry'], sad: ['Sad', 'sad'], love: ['Blush', 'shy'], surprised: ['Wow', 'wow'], thinking: ['Think', 'think'], confused: ['Think', 'think'], concerned: ['Think', 'sad'], speaking: ['Talk', 'smile'], wave: ['Wave_Hello', 'happy'] };
const FRAME = { full: [1.13, .5], upper: [.62, .74], bust: [.42, .82], face: [.25, .9] }, still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const unzip = async (buf) => { const b = new Uint8Array(buf, 0, 2); return b[0] === 0x1f && b[1] === 0x8b ? new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : buf; }, kept = new Map();
/* the small body for small boxes, the full one for the admin and large boxes; the last two stay in memory for quick changes */
function body(base, id, rev, small) {
  const url = base + id + '.glb', key = url + small; if (kept.has(key)) return kept.get(key); const zip = typeof DecompressionStream === 'function', tries = [...(zip && small ? [url.replace(/\.glb$/, '.lite.glbz')] : []), ...(zip ? [url + 'z'] : []), url];
  const p = (async () => { let err; for (const u of tries) try { const r = await fetch(u + '?v=' + rev); if (!r.ok) throw new Error('Not found'); return await unzip(await r.arrayBuffer()); } catch (e) { err = e; } throw err; })(); kept.set(key, p); p.catch(() => kept.delete(key)); while (kept.size > 2) kept.delete(kept.keys().next().value); return p;
}
/* body sizes are worked into her shape before anything is sewn, so every outfit is cut to measure */
function shapeBody(model, sizes) {
  const on = Object.entries(sizes || {}).filter(([, v]) => v); if (!on.length) return; const v = new THREE.Vector3(), d = new THREE.Vector3();
  model.traverse((o) => { const t = o.morphTargetDictionary, g = o.geometry; if (!t || !g || !g.morphAttributes.position) return; const use = on.filter(([k]) => k in t); if (!use.length) return; const p = g.attributes.position, out = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); for (const [k, w] of use) v.addScaledVector(d.fromBufferAttribute(g.morphAttributes.position[t[k]], i), w); out.set([v.x, v.y, v.z], i * 3); } g.setAttribute('position', new THREE.BufferAttribute(out, 3)); });
}

export async function mount(host, options, opts = {}) {
  const cfg = Object.assign({ outfit: 'casual', hair: 'long', morphs: {}, paint: {}, scale: 1, base: '/models/aiko/', rev: 6 }, options), box = () => [host.clientWidth || 200, host.clientHeight || 300], small = opts.quality ? opts.quality === 'small' : Math.max(...box()) < 430;
  let renderer; try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { throw new Error('This browser has 3D graphics switched off'); }
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setClearColor(0, 0); const cv = renderer.domElement; cv.style.cssText = 'display:block;width:100%;height:100%'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Aiko, a 3D character');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .1, 60), pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .4; pm.dispose(); skyLow.value.set('#f0e6e6'); skyHigh.value.set('#aebcdf'); breeze.value = .5;
  const sun = new THREE.DirectionalLight('#fff1e2', 2.5), rim = new THREE.DirectionalLight('#b9d2ff', 1.5); sun.position.set(1.9, 4.1, 3.1); rim.position.set(-2.4, 3, -2.8); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 2.2, bottom: -1.2, near: .5, far: 12 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .018; sun.shadow.radius = 3; sun.target.position.set(0, .9, 0); rim.target.position.set(0, 1, 0);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.7, 48), new THREE.ShadowMaterial({ opacity: .26 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(sun, sun.target, rim, rim.target, new THREE.HemisphereLight('#f4f1ff', '#8f7c88', 1.35), floor);
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); let me = null, view = opts.camera || 'full', dead = false, seen = true, raf = 0, last = 0, mood = 'idle', once = 0, turn = 0, asked = 0, spare = 0, ratio = Math.min(Math.max(devicePixelRatio || 1, 1.5), small ? 2.5 : 2), slow = 0, frames = 0; const eye = new THREE.Vector3(0, 1.5, 6);

  function dress() {
    if (!me) return; const all = cfg.paint['*']; setStyle(me.m, { hair: cfg.hair, tone: all || undefined });
    me.m.traverse((o) => { const c = o.isMesh && !o.userData.outline && cfg.paint[o.material.name]; if (c) { if (!all && o.userData.own) o.material = o.userData.own; recolor(o, c); } }); if (me.gait) me.gait.reflow();
  }
  async function make() {
    const n = ++asked, wear = cfg.outfit, buf = await body(cfg.base, baseOf(wear), cfg.rev, small), g = await new Promise((ok, no) => loader.parse(buf.slice(0), cfg.base, ok, no)); if (dead || n !== asked) return;
    const m = g.scene; m.userData.wear = wear; shapeBody(m, cfg.morphs); styleAiko(m); let top = 0; m.traverse((o) => { if (!o.isMesh) return; o.frustumCulled = false; if (!o.userData.outline) { o.castShadow = o.receiveShadow = true; } if (/_hat$/.test(o.name) && !o.userData.outline) { const b = new THREE.Box3().setFromBufferAttribute(o.geometry.attributes.position).applyMatrix4(bindOf(o)); top = Math.max(top, b.max.y); } });
    fit(m); const root = new THREE.Group(); root.add(m); if (me) { root.rotation.y = 0; drop(); } scene.add(root); root.updateMatrixWorld(true); const rig = makeRig(root, m), mix = new THREE.AnimationMixer(m), clips = {}; for (const c of g.animations) clips[c.name] = mix.clipAction(c);
    me = { root, m, rig, mix, clips, names: g.animations.map((c) => c.name), gait: makeStride(root, m, rig), life: aikoMotion(m), now: null, tall: Math.max(1.75, top * m.scale.y + .02) }; root.rotation.y = turn; root.scale.setScalar(cfg.scale || 1); dress(); play(once ? me.once || mood : mood); size(); for (let i = 0; i < 24; i++) step(1 / 40);
  }
  const drop = () => { scene.remove(me.root); me.m.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); if (o.userData.own) o.userData.own.dispose(); } if (o.isSkinnedMesh && o.skeleton) o.skeleton.dispose(); }); me.gait.stop(); };
  function play(name) { if (!me) return 0; const [clip, face] = MOODS[name] || MOODS.idle, a = me.clips[clip] || me.clips.Idle; me.life.mood(face); if (a && a !== me.now) { a.reset().fadeIn(.25).play(); if (me.now) me.now.fadeOut(.25); me.now = a; me.clip = clip; } return a ? a.getClip().duration : 0; }
  function size() { const [w, h] = box(); renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); cam.aspect = w / h; const [span, at] = FRAME[view] || FRAME.full, H = (me ? me.tall : 1.75) * (cfg.scale || 1), base = 1.75 * (cfg.scale || 1), t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)); let far = (view === 'full' ? H : base) * span / 2 / t; if (view === 'full') far = Math.max(far, .98 * base * .5 / (t * cam.aspect)); const y = view === 'full' ? H * .5 : base * at; cam.position.set(0, y + (view === 'full' ? .12 : .02), far); cam.lookAt(0, y, 0); cam.updateProjectionMatrix(); }
  function step(dt) {
    if (!me) return; time.value += dt; stage.eye.copy(cam.position); me.rig.restore(); me.life.restore(); me.mix.update(dt); me.root.rotation.y += (turn - me.root.rotation.y) * (1 - Math.exp(-dt * 14)); me.life.watch(eye); me.life.apply(dt, me.root); me.gait.step(dt, { clip: me.clip, talk: me.clip === 'Talk' }); me.root.updateMatrixWorld(true); me.gait.flex(dt);
  }
  const draw = () => { if (!dead && me) renderer.render(scene, cam); };
  const loop = (now) => { raf = 0; if (dead || !seen || document.hidden) return; raf = requestAnimationFrame(loop); const raw = (now - last) / 1000; if (raw < .014) return; last = now; if (raw < .5) { slow += raw; if (++frames >= 80) { if (frames / slow < 27 && ratio > 1) { ratio = Math.max(1, ratio - .4); size(); } frames = slow = 0; } } step(Math.min(raw, .05)); draw(); };
  const wake = () => { if (dead) return; if (still()) { for (let i = 0; i < 30; i++) step(1 / 40); draw(); return; } if (!raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const point = (e) => { const r = cv.getBoundingClientRect(); if (!r.width) return; eye.set(Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / innerWidth * 2)) * 3, 1.6 - Math.max(-1, Math.min(1, (e.clientY - r.top - r.height * .2) / innerHeight * 2)) * 1.2, 4); };
  try { await make(); } catch (e) { dead = true; renderer.dispose(); renderer.forceContextLoss(); throw e; }
  host.appendChild(cv); size(); if (!still() && matchMedia('(pointer:fine)').matches) document.addEventListener('pointermove', point, { passive: true });
  const ro = new ResizeObserver(() => { size(); draw(); wake(); }), io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; wake(); }); ro.observe(host); io.observe(cv); document.addEventListener('visibilitychange', wake);
  if (opts.interactive !== false) { let d = null; cv.style.touchAction = 'pan-y'; cv.style.cursor = 'grab'; cv.addEventListener('pointerdown', (e) => { d = [e.clientX, turn]; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointermove', (e) => { if (d) { turn = d[1] + (e.clientX - d[0]) * .011; if (still()) wake(); } }); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { d = null; }); }
  step(1 / 60); draw(); wake();
  return {
    el: cv, clips: me.names, bones: [], fileClips: me.names.length, found: {}, made: ['simulated cloth', 'real fabrics', 'expressions, breathing and blinking'], parts: Object.keys(cfg.paint), get cloth() { return me.gait.cloth; }, get ready() { return !!me; },
    /* sizes are cut to measure again, a moment after the last change; colours and height change at once */
    tune(o) { const shape = o.morphs && JSON.stringify(o.morphs) !== JSON.stringify(cfg.morphs), wear = o.outfit && o.outfit !== cfg.outfit; Object.assign(cfg, o); if (!cfg.paint) cfg.paint = {}; me.root.scale.setScalar(cfg.scale || 1); if (me.gait.cloth) me.gait.cloth.reset(); if (shape || wear) { clearTimeout(spare); spare = setTimeout(() => make().then(() => { draw(); wake(); }).catch(() => {}), 140); } else dress(); size(); draw(); wake(); },
    cam(v) { view = v; size(); draw(); wake(); }, mood(v) { mood = MOODS[v] ? v : 'idle'; clearTimeout(once); once = 0; play(mood); wake(); },
    gesture(v) { if (!MOODS[v]) return; clearTimeout(once); me.once = v; const secs = play(v); once = setTimeout(() => { once = 0; if (!dead) play(mood); }, Math.max(1.6, secs - .25) * 1000); wake(); },
    update() {}, snapshot() { draw(); return cv.toDataURL('image/png'); },
    dispose() { if (dead) return; dead = true; clearTimeout(once); clearTimeout(spare); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('pointermove', point); document.removeEventListener('visibilitychange', wake); drop(); floor.geometry.dispose(); floor.material.dispose(); scene.environment.dispose(); renderer.dispose(); renderer.forceContextLoss(); cv.remove(); }
  };
}
window.MKAikoLive = { mount };
