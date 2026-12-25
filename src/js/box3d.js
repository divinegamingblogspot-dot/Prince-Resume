/* marketerr BOX 3D: shows the owner's own 3D thing in the Home box: a .glb file, an .svg logo made thick, or a word in 3D letters.
   Source: src/js/box3d.js, built with esbuild to vendor/box3d.js. Loaded only when it is used. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import face from 'three/examples/fonts/helvetiker_bold.typeface.json';
const LOOK = { metal: { metalness: 1, roughness: .22 }, gloss: { metalness: .1, roughness: .18, clearcoat: 1, clearcoatRoughness: .1 }, matte: { metalness: 0, roughness: .8 }, glass: { metalness: 0, roughness: .06, transmission: .92, thickness: 1.2, ior: 1.4 }, glow: { metalness: .2, roughness: .4 } };
export async function mount(stage, o) {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y'; r.domElement.setAttribute('role', 'img'); r.domElement.setAttribute('aria-label', o.alt || '3D model');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .01, 100), pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  const sun = new THREE.DirectionalLight('#fff', 1.6); sun.position.set(3, 5, 6); scene.add(sun);
  const hold = new THREE.Group(), turn = new THREE.Group(); hold.add(turn); scene.add(hold); let mixer = null; const c1 = new THREE.Color(o.c1 || '#9a4b24'), c2 = new THREE.Color(o.c2 || '#2f5d50');
  const mat = (c) => { const m = new THREE.MeshPhysicalMaterial({ color: c, ...(LOOK[o.finish] || LOOK.gloss) }); if (o.finish === 'glow') { m.emissive = c.clone(); m.emissiveIntensity = .55; } return m; };
  if (o.kind === 'glb') {
    const L = new GLTFLoader(); L.setDRACOLoader(new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')); L.setMeshoptDecoder(MeshoptDecoder); const g = await L.loadAsync(o.url); turn.add(g.scene);
    if (g.animations.length) { mixer = new THREE.AnimationMixer(g.scene); mixer.clipAction(g.animations[0]).play(); }
  } else if (o.kind === 'svg') {
    const text = await fetch(o.url).then((x) => { if (!x.ok) throw new Error(x.status); return x.text(); }), d = new SVGLoader().parse(text), g = new THREE.Group(); let n = 0, box = new THREE.Box3();
    for (const p of d.paths) { const st = p.userData.style, solid = st.fill && st.fill !== 'none'; if (!solid) continue; const col = o.recolour ? (n % 2 ? c2 : c1) : new THREE.Color().setStyle(st.fill.startsWith('url') ? '#' + c1.getHexString() : st.fill, THREE.SRGBColorSpace); for (const s of SVGLoader.createShapes(p)) { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 14 }), mat(col)); m.position.z = n * .02; m.userData.n = n; g.add(m); } n++; }
    if (!g.children.length) throw new Error('This SVG has no filled shapes'); g.updateMatrixWorld(true); box.setFromObject(g); const size = box.getSize(new THREE.Vector3()), deep = Math.max(size.x, size.y) * .14; g.children.forEach((m) => { m.scale.z = deep; m.position.z = m.userData.n * deep * .04; }); g.scale.y = -1; turn.add(g);
  } else {
    const words = String(o.text || 'marketerr.').slice(0, 24), font = new Font(face), g = new THREE.Group(); let x = 0;
    [...words].forEach((ch, i, a) => { if (ch === ' ') { x += .45; return; } const t = new TextGeometry(ch, { font, size: 1, depth: .34, curveSegments: 10, bevelEnabled: true, bevelThickness: .045, bevelSize: .025, bevelSegments: 4 }); t.computeBoundingBox(); const m = new THREE.Mesh(t, mat(i === a.length - 1 && /[^\w]/.test(ch) ? c2 : c1)); m.position.x = x; m.userData.i = i; x += t.boundingBox.max.x + .09; g.add(m); }); turn.add(g); turn.userData.letters = g.children;
  }
  const b = new THREE.Box3().setFromObject(turn), mid = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3()), k = 2 / Math.max(sz.x, sz.y, sz.z || .001); turn.children[0].position.sub(mid); turn.scale.setScalar(k * (o.zoom || 1)); const wide = sz.x * k, high = sz.y * k;
  const fit = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; const v = Math.tan(cam.fov * Math.PI / 360); cam.position.set(0, .12, Math.max(Math.max(wide, sz.z * k) * .62 / (v * cam.aspect), high * .66 / v, 1.2) + .7); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); };
  stage.append(r.domElement); fit(); const ro = new ResizeObserver(fit); ro.observe(stage); let seen = true, dead = false, y = o.kind === 'glb' ? .5 : -.35, x = .08, vy = 0, down = null; const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; }); io.observe(stage);
  const c = r.domElement; c.onpointerdown = (e) => { down = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); }; c.onpointermove = (e) => { if (!down) return; vy = (e.clientX - down[0]) * .008; y += vy; x = Math.max(-1, Math.min(1, x + (e.clientY - down[1]) * .006)); down = [e.clientX, e.clientY]; }; c.onpointerup = c.onpointercancel = () => { down = null; };
  let last = performance.now(); const swing = o.move === 'swing' || (!o.move && o.kind !== 'glb');
  const tick = (t) => { if (dead) return; requestAnimationFrame(tick); const dt = Math.min(.05, (t - last) / 1000); last = t; if (!seen || document.hidden) return; if (mixer && !still) mixer.update(dt); if (!down && !still) { vy *= .94; y += vy + (swing || o.move === 'still' ? 0 : dt * .5); if (swing) y += (Math.sin(t / 1700) * .5 - y) * .02; x += (.08 - x) * .02; } hold.rotation.set(x, y, 0); hold.position.y = still ? 0 : Math.sin(t / 1300) * .035; if (turn.userData.letters && !still) turn.userData.letters.forEach((m) => { m.position.z = -mid.z + Math.max(0, Math.sin(t / 700 - m.userData.i * .45) - .82) * .9; }); r.render(scene, cam); }; requestAnimationFrame(tick);
  return () => { dead = true; ro.disconnect(); io.disconnect(); scene.traverse((m) => { if (m.geometry) m.geometry.dispose(); [].concat(m.material || []).forEach((q) => q.dispose()); }); r.dispose(); r.forceContextLoss(); c.remove(); };
}
