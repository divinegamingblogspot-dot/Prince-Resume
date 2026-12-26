/* marketerr 3D MODELS: the 34 models of 3d-lib.js as real 3D, with metal, glass, light and shadow.
   Source: src/js/models3d/ (core.js, scenes-a.js, scenes-b.js), built with esbuild to vendor/models3d.js.
   One WebGL renderer draws every model on the page and copies the picture into each box, so a page with many models stays light. */
import * as THREE from 'three';
import A from './scenes-a.js';
import B from './scenes-b.js';
const SCENES = { ...A, ...B }, NEUTRAL = THREE.NeutralToneMapping;
let R = null, env = null, views = new Set(), on = false, last = 0, cw = 0, ch = 0;
export const has = (id) => Object.hasOwn(SCENES, id);

/* a small photo studio: big soft lamps on a dark room, seen in every metal and glass surface */
function studio() {
  const s = new THREE.Scene(), box = new THREE.BoxGeometry(), lamp = (x, y, z, w, h, d, c, k) => { const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.16,.13,.12),vec3(.62,.66,.74),smoothstep(-.5,.9,h));gl_FragColor=vec4(c*.75,1.);}' })));
  lamp(0, 9, 2, 9, .2, 6, '#fff6e8', 9); lamp(-9, 3, 4, .2, 7, 5, '#dfe9ff', 7); lamp(9, 2, 1, .2, 5, 7, '#ffe2c4', 6); lamp(2, 1, 10, 3, 5, .2, '#ffffff', 3); lamp(-3, -7, 3, 6, .2, 4, '#cfd8ff', 1.2); lamp(4, 5, -9, 6, 3, .2, '#ffffff', 4);
  const p = new THREE.PMREMGenerator(R), t = p.fromScene(s, .03).texture; p.dispose(); s.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); return t;
}
function start() {
  if (R) return R; R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); R.setPixelRatio(1); R.toneMapping = NEUTRAL; R.toneMappingExposure = 1.06; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.autoClear = false; env = studio();
  R.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); views.forEach((v) => v.fail()); views.clear(); R = null; }); return R;
}
const soft = (() => { let t; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(.55, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.userData = { keep: 1 }; return t; }; })();

/* everything a scene needs to build itself in a few lines */
function kit(g, accent) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), col = (c) => new THREE.Color(c); let seed = 7; const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = (seed - 1) / 2147483646; return b == null ? r * a : a + r * (b - a); };
  const K = {
    px: 300, T: THREE, g, V, rnd, accent, soft, PI: Math.PI, sin: Math.sin, cos: Math.cos,
    metal: (c, r = .24, x) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 1, roughness: r, clearcoat: .25, clearcoatRoughness: .3, ...x }),
    gloss: (c, r = .3, x) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0, roughness: r, clearcoat: 1, clearcoatRoughness: .12, ...x }),
    matte: (c, x) => new THREE.MeshStandardMaterial({ color: c, metalness: 0, roughness: .85, ...x }),
    glass: (c, o = .26, x) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0, roughness: .05, transparent: true, opacity: o, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.7, side: THREE.DoubleSide, depthWrite: false, ...x }),
    glow: (c, k = 1, x) => new THREE.MeshBasicMaterial({ color: col(c).multiplyScalar(k), toneMapped: false, ...x }),
    /* light around a bright thing; drawn with normal blending so that it also shows on a light page */
    halo: (c, s, x = 0, y = 0, z = 0, o = .8, to = g) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft(), color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.scale.setScalar(s); m.position.set(x, y, z); m.userData.nofit = 1; to.add(m); return m; },
    group: (to = g) => { const q = new THREE.Group(); to.add(q); return q; },
    mesh: (geo, mat, x = 0, y = 0, z = 0, to = g) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = !mat.transparent && !mat.isMeshBasicMaterial; to.add(m); return m; },
    ball: (r, mat, x, y, z, to, d = 32) => K.mesh(new THREE.SphereGeometry(r, d, Math.round(d * .7)), mat, x, y, z, to),
    box: (w, h, d, mat, x, y, z, to) => K.mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, to),
    cyl: (a, b, h, mat, x, y, z, to, n = 32, open) => K.mesh(new THREE.CylinderGeometry(a, b, h, n, 1, !!open), mat, x, y, z, to),
    ring: (R_, r, mat, to, n = 96, m = 12) => { const q = K.mesh(new THREE.TorusGeometry(R_, r, m, n), mat, 0, 0, 0, to); return q; },
    tube: (pts, r, mat, to, closed, n) => K.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, !!closed), n || pts.length * 3, r, 8, !!closed), mat, 0, 0, 0, to),
    lathe: (pts, mat, x, y, z, to, n = 64) => K.mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), n), mat, x, y, z, to),
    /* many copies of one shape: fn(i, dummy, colour) places each */
    many: (geo, mat, n, fn, to = g) => { const m = new THREE.InstancedMesh(geo, mat, n), d = new THREE.Object3D(), c = new THREE.Color(); let tint = false; for (let i = 0; i < n; i++) { d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); d.scale.setScalar(1); c.set('#fff'); if (fn(i, d, c)) { tint = true; } d.updateMatrix(); m.setMatrixAt(i, d.matrix); if (tint) m.setColorAt(i, c); } m.castShadow = m.receiveShadow = !mat.transparent && !mat.isMeshBasicMaterial; m.frustumCulled = false; to.add(m); return m; },
    /* straight bars between pairs of points */
    rods: (list, r, mat, to, tint) => { const up = V(0, 1, 0), q = new THREE.Quaternion(); return K.many(new THREE.CylinderGeometry(1, 1, 1, 10), mat, list.length, (i, d, c) => { const [a, b] = list[i], v = b.clone().sub(a), L = v.length(); d.position.copy(a).addScaledVector(v, .5); d.quaternion.copy(q.setFromUnitVectors(up, v.normalize())); d.scale.set(r, L, r); if (tint) { c.set(tint(i)); return true; } }, to); },
    canvas: (w, h, fn, wrap) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; },
    shadow: (r, y, o = .34, x = 0, z = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: soft(), color: '#140d08', transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.userData.nofit = 1; m.renderOrder = -1; g.add(m); K.low = true; return m; },
    fib: (i, n) => { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; return V(r * Math.cos(a), y, r * Math.sin(a)); },
    shader: (u, vs, fs, x) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, ...x }),
    VS: 'varying vec2 vUv;varying vec3 vN;varying vec3 vP;void main(){vUv=uv;vN=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*q;}',
    merge: (list) => { const pos = [], nor = [], idx = []; let o = 0; for (const q of list) { const geo = q.index ? q : q, p = geo.attributes.position, n = geo.attributes.normal; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); } if (geo.index) for (let i = 0; i < geo.index.count; i++) idx.push(geo.index.getX(i) + o); else for (let i = 0; i < p.count; i++) idx.push(i + o); o += p.count; } const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); b.setIndex(idx); return b; }
  };
  return K;
}
/* the two colours that can be chosen in Admin: they replace the strong colours of a model, metal and white parts stay */
function recolour(g, a, b) { const seen = new Map(), h = {}; let n = 0; const pick = (c) => { c.getHSL(h); if (h.s < .3 || h.l > .92) return null; const k = Math.round(h.h * 12); if (!seen.has(k)) seen.set(k, n++ % 2 ? b || a : a || b); return seen.get(k); }; g.traverse((m) => { if (m.isInstancedMesh && m.instanceColor) { const c = new THREE.Color(); for (let i = 0; i < m.count; i++) { m.getColorAt(i, c); const p = pick(c); if (p) m.setColorAt(i, c.set(p)); } return; } [].concat(m.material || []).forEach((q) => { if (!q.color || q.map || q.userData.done || m.isSprite) return; q.userData.done = 1; const p = pick(q.color); if (p) { q.color.set(p); if (q.emissive && q.emissive.getHex()) q.emissive.set(p); } }); }); }
export function show(stage, id, o = {}) {
  start(); const still = matchMedia('(prefers-reduced-motion:reduce)').matches, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .1, 60), hold = new THREE.Group(), turn = new THREE.Group(), g = new THREE.Group(); scene.environment = env; scene.environmentIntensity = .95; turn.add(g); hold.add(turn); scene.add(hold);
  const key = new THREE.DirectionalLight('#fff3e2', 2.5), rim = new THREE.DirectionalLight('#cfdcff', 1.1); key.position.set(2.6, 4.6, 3.4); key.castShadow = true; const sz = innerWidth < 700 ? 512 : 1024; key.shadow.mapSize.set(sz, sz); Object.assign(key.shadow.camera, { left: -1.35, right: 1.35, top: 1.35, bottom: -1.35, near: .5, far: 14 }); key.shadow.normalBias = .012; key.shadow.radius = 4; key.shadow.intensity = .8; rim.position.set(-4, 2, -4); scene.add(key, rim);
  let accent = '#9a4b24'; try { const c = getComputedStyle(document.documentElement).getPropertyValue('--theme-accent').trim(); if (/^#[0-9a-f]{6}$/i.test(c)) accent = c; } catch (_) {}
  const K = kit(g, accent), out = SCENES[id](K) || {}, step = out.step || (() => {}); if (o.c1 || o.c2) recolour(g, o.c1, o.c2); step(0, 0); g.updateMatrixWorld(true);
  /* make every model the same size on the page */
  const box = new THREE.Box3(), one = new THREE.Box3(); g.traverse((m) => { if (!m.isMesh && !m.isPoints) return; let q = m; while (q) { if (q.userData.nofit) return; q = q.parent; } if (m.isInstancedMesh) { m.computeBoundingBox(); one.copy(m.boundingBox); } else { m.geometry.computeBoundingBox(); one.copy(m.geometry.boundingBox); } box.union(one.applyMatrix4(m.matrixWorld)); });
  const mid = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), tall = s.y, wide = out.flat ? s.x : Math.hypot(s.x, s.z) * .5 + Math.max(s.x, s.z) * .5, k = (out.fit || 1) * 1.62 / Math.max(tall * 1.04, wide); g.position.copy(mid).multiplyScalar(-1); turn.scale.setScalar(k);
  cam.position.set(0, 0, 4.55); hold.rotation.x = out.tilt == null ? .32 : out.tilt; hold.rotation.z = out.lean || 0; if (K.low) hold.position.y = .07;
  if (o.zoom) turn.scale.multiplyScalar(o.zoom); const c = document.createElement('canvas'), x2 = c.getContext('2d'); c.className = 'k3-cv'; c.setAttribute('aria-hidden', 'true'); stage.append(c);
  const v = { c, seen: true, drag: null, vy: 0, vx: 0, ry: out.from || 0, rx: 0, t: 0, still, frames: 0, live: true, hover: false,
    draw(dt) {
      const w = c.clientWidth, h = c.clientHeight; if (!w || !h) return false; const dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.75 : 2), W = Math.min(1400, Math.round(w * dpr)), H = Math.min(1400, Math.round(h * dpr)); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } if (W > cw || H > ch) { cw = Math.max(cw, W); ch = Math.max(ch, H); R.setSize(cw, ch, false); }
      v.t += dt; K.px = H; step(v.t, dt); if (!v.drag) { v.vy *= .95; v.vx *= .9; v.ry += v.vy + (still ? 0 : dt * (out.spin == null ? .32 : out.spin)); v.rx += v.vx - v.rx * .03; } const sw = out.swing && !v.drag ? Math.sin(v.t * .45) * out.swing : 0; turn.rotation.y = v.ry + sw; hold.rotation.x = (out.tilt == null ? .32 : out.tilt) + v.rx;
      cam.aspect = W / H; const need = 4.55 * (cam.aspect < 1 ? 1 / cam.aspect : 1); cam.position.z = need; cam.updateProjectionMatrix(); R.setScissorTest(true); R.setViewport(0, 0, W, H); R.setScissor(0, 0, W, H); R.setClearColor(0, 0); R.clear(); R.render(scene, cam); x2.clearRect(0, 0, W, H); x2.drawImage(R.domElement, 0, ch - H, W, H, 0, 0, W, H); v.frames++; if (v.frames === 1) c.classList.add('on'); return true;
    },
    fail() { if (o.fail) o.fail(); c.remove(); },
    stop() { v.live = false; views.delete(v); if (io) io.disconnect(); scene.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.dispose && m.isInstancedMesh) m.dispose(); [].concat(m.material || []).forEach((q) => { ['map', 'emissiveMap', 'roughnessMap', 'bumpMap'].forEach((t) => { if (q[t] && !(q[t].userData || {}).keep) q[t].dispose(); }); q.dispose(); }); }); key.shadow.map && key.shadow.map.dispose(); c.remove(); } };
  if (o.grab !== false) { c.style.touchAction = 'pan-y'; c.classList.add('grab'); c.onpointerdown = (e) => { v.drag = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); wake(); }; c.onpointermove = (e) => { if (!v.drag) return; v.vy = (e.clientX - v.drag[0]) * .009; v.ry += v.vy; v.rx = Math.max(-.9, Math.min(.9, v.rx + (e.clientY - v.drag[1]) * .006)); v.drag = [e.clientX, e.clientY]; v.dirty = true; }; c.onpointerup = c.onpointercancel = () => { v.drag = null; }; }
  c.addEventListener('pointerenter', () => { v.hover = true; wake(); }); c.addEventListener('pointerleave', () => { v.hover = false; });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((e) => { v.seen = e[0].isIntersecting; if (v.seen) wake(); }, { rootMargin: '80px' }) : null; if (io) io.observe(c); views.add(v); wake(); return v;
}
/* a box that was taken off the page gives its memory back */
function tidy() { views.forEach((v) => { if (v.c.isConnected) v.gone = 0; else if ((v.gone = (v.gone || 0) + 1) > 90) v.stop(); }); }
function wake() { if (!on) { on = true; last = performance.now(); requestAnimationFrame(loop); } }
let slow = 0, skip = 1, n = 0;
function loop(t) {
  if (!R) { on = false; return; } const dt = Math.min(.05, (t - last) / 1000) || .016; n++; if (n % skip) { requestAnimationFrame(loop); return; } last = t; tidy();
  const act = [...views].filter((v) => v.seen && v.live && v.c.isConnected), many = act.length > (innerWidth > 900 ? 9 : 4); let busy = 0;
  if (!document.hidden) for (const v of act) { const move = !v.still && (!many || v.hover) || v.drag || v.dirty; if (move || !v.frames || v.c.width && Math.abs(v.c.clientWidth * Math.min(devicePixelRatio || 1, 2) - v.c.width) > 40 && v.frames < 9999 && (v.retry = (v.retry || 0) + 1) < 4) { v.dirty = false; if (many && !move && busy > 1) { busy++; continue; } v.draw(move ? dt * (n % skip ? 1 : skip) : 0); busy++; } }
  /* slow graphics: draw every second or third frame instead of making the page stutter */
  if (busy && t - (loop.at || t) > 0) { slow = slow * .94 + Math.min(120, t - loop.at) * .06; if (slow > 34 * skip && skip < 3) { skip++; slow = 0; } } loop.at = t;
  if (busy || act.some((v) => !v.still && !many)) requestAnimationFrame(loop); else on = false;
}
