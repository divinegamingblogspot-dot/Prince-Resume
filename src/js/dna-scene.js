/* marketerr: high-detail 3D DNA double helix (three.js). Built to vendor/dna-pro.js by scripts/build-dna.sh.
   Contract (same as the old vendor/dna-three.js): export init(stage, fallback2D).
   Performance design:
   - lazy: dna-helix.js only imports this once the stage is near the viewport
   - everything repeated is instanced (a handful of draw calls for the whole model)
   - quality tiers (high / mid / low) picked from device hints, then stepped DOWN at runtime if frames run long
   - rendering pauses when off-screen or the tab is hidden; reduced-motion renders still frames only */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Color, Vector2, Vector3, Matrix4, Quaternion,
  DirectionalLight, HemisphereLight, PMREMGenerator, MeshPhysicalMaterial, MeshBasicMaterial,
  SphereGeometry, CapsuleGeometry, CylinderGeometry, TubeGeometry, CatmullRomCurve3, InstancedMesh,
  InstancedBufferAttribute, BufferGeometry, BufferAttribute, Points, PointsMaterial, CanvasTexture,
  SRGBColorSpace, NeutralToneMapping, PCFShadowMap, HalfFloatType, WebGLRenderTarget, Raycaster,
  DynamicDrawUsage, AdditiveBlending, NormalBlending
} from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* ---------- model constants (stylised proportions, real DNA logic) ---------- */
var RADIUS = 1;            // backbone radius
var TURNS = 2.5;           // helical turns shown
var HEIGHT = 5.9;          // model height
var GROOVE = 2.35;         // strand B phase offset (rad): not 180deg, so major/minor grooves are visible
var STRAND_A = 0x0d2a9a;   // deep blue  (matches the "Strand A" key)
var STRAND_B = 0xb8101e;   // red        (matches the "Strand B" key)
var BASE_COL = { A: 0xf0b21a, T: 0x14b8a6, G: 0x8b5cf6, C: 0xff7a3d };
var BASE_NAME = { A: "Adenine", T: "Thymine", G: "Guanine", C: "Cytosine" };
var PURINE = { A: 1, G: 1 };

/* tiny seeded RNG so the sequence is identical on every visit */
function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }

function pickTier() {
  var small = innerWidth < 700;
  var cores = navigator.hardwareConcurrency || 4;
  var mem = navigator.deviceMemory || 4;
  if (small || cores <= 4 || mem <= 4) return "mid";
  return "high";
}

var TIERS = {
  high: { pairs: 28, dpr: 2,   bloom: true,  shadow: 2048, msaa: 4, motes: 90, tube: 22 },
  mid:  { pairs: 24, dpr: 1.5, bloom: true,  shadow: 1024, msaa: 2, motes: 40, tube: 14 },
  low:  { pairs: 20, dpr: 1,   bloom: false, shadow: 0,    msaa: 0, motes: 0,  tube: 10 }
};

export function init(stage, fallback2D) {
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { if (localStorage.getItem("mkCalm") === "1") reduced = true; } catch (e) {}

  var canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "A detailed 3D DNA double helix with colour-coded base pairs, slowly rotating. Hover a rung to see its base pair.");
  stage.insertBefore(canvas, stage.firstChild);

  var tierName = pickTier();
  var Q = Object.assign({}, TIERS[tierName]);      // live quality state (only ever steps down)
  var renderer;
  try {
    // with the composer, MSAA lives in its render target; without it the canvas itself must be antialiased
    renderer = new WebGLRenderer({ canvas: canvas, antialias: !Q.bloom, alpha: false, powerPreference: "high-performance", stencil: false });
  } catch (e) { canvas.remove(); fallback2D(); return; }
  var coarse = matchMedia("(pointer: coarse)").matches;

  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;      // keeps the white studio background white (ACES would grey it)
  renderer.toneMappingExposure = 1.0;
  if (Q.shadow) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; }

  var scene = new Scene();
  scene.background = studioBackground();

  var pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.7;
  pmrem.dispose();

  var camera = new PerspectiveCamera(24, 1, 0.1, 100);

  /* lights: warm key (casts soft shadow), cool rim, soft sky fill */
  var key = new DirectionalLight(0xfff4e6, 1.9);
  key.position.set(3.2, 5.5, 4.5);
  if (Q.shadow) {
    key.castShadow = true;
    key.shadow.mapSize.set(Q.shadow, Q.shadow);
    var sc = key.shadow.camera; sc.left = -3.6; sc.right = 3.6; sc.top = 4.4; sc.bottom = -4.4; sc.near = 1; sc.far = 16;
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03; key.shadow.radius = 3.5;
  }
  scene.add(key);
  var rim = new DirectionalLight(0x9db8ff, 1.1); rim.position.set(-4.5, 2, -3.5); scene.add(rim);
  scene.add(new HemisphereLight(0xffffff, 0xcfd8ee, 0.3));

  /* ---------- build the molecule ---------- */
  var model = new Group();           // gets the spin
  var helix = new Group();           // the molecule itself
  model.add(helix);
  scene.add(model);

  var N = Q.pairs;
  var rand = rng(20261221);
  var seq = [];
  for (var i = 0; i < N; i++) {
    var gc = rand() < 0.5, flip = rand() < 0.5;
    var a = gc ? (flip ? "G" : "C") : (flip ? "A" : "T");
    var b = gc ? (a === "G" ? "C" : "G") : (a === "A" ? "T" : "A");
    seq.push([a, b]);
  }

  function bb(t, phase) {            // backbone point at t in [0,1]
    var ang = t * TURNS * Math.PI * 2 + phase;
    return new Vector3(Math.cos(ang) * RADIUS, (t - 0.5) * HEIGHT, Math.sin(ang) * RADIUS);
  }

  var glossy = function (color, extra) {
    return new MeshPhysicalMaterial(Object.assign({
      color: color, roughness: 0.2, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.05,
      envMapIntensity: 0.75
    }, extra || {}));
  };

  /* backbone ribbons: smooth tubes (2 draw calls) */
  function tubeFor(phase, color) {
    var pts = [], steps = N * 5;
    for (var s = 0; s <= steps; s++) pts.push(bb((0.5 + (N - 1) * s / steps) / N, phase));
    var geo = new TubeGeometry(new CatmullRomCurve3(pts), N * 10, 0.075, Q.tube, false);
    var m = new MeshPhysicalMaterial({ color: color, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.75 });
    var mesh = new InstancedMesh(geo, m, 1);          // instanced w/ 1 = cheap way to share one code path
    mesh.setMatrixAt(0, new Matrix4()); mesh.castShadow = !!Q.shadow; mesh.receiveShadow = !!Q.shadow;
    return mesh;
  }
  helix.add(tubeFor(0, STRAND_A), tubeFor(GROOVE, STRAND_B));

  /* phosphate / sugar nodes: 2 strands x N spheres in ONE instanced mesh */
  var sphereGeo = new SphereGeometry(0.17, Q.tube + 6, Q.tube);
  var nodes = new InstancedMesh(sphereGeo, glossy(0xffffff), N * 2);
  nodes.castShadow = nodes.receiveShadow = !!Q.shadow;
  /* bases: purine/pyrimidine plates, 2 per pair, instanced, per-instance colour */
  var baseGeo = new CapsuleGeometry(0.5, 1, 4, 10);   // axis = Y, unit radius 0.5 -> scaled per instance
  var bases = new InstancedMesh(baseGeo, glossy(0xffffff, { roughness: 0.14 }), N * 2);
  bases.castShadow = bases.receiveShadow = !!Q.shadow;
  /* sugar links: backbone node -> base start */
  var linkGeo = new CylinderGeometry(0.035, 0.035, 1, 8, 1, true);
  var links = new InstancedMesh(linkGeo, glossy(0xdfe6f7, { roughness: 0.35 }), N * 2);
  /* hydrogen bonds: 2 (A-T) or 3 (G-C) small bright dots at the centre of each pair */
  var hbGeo = new SphereGeometry(0.036, 10, 8);
  var hbMat = new MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, emissive: 0xbfd6ff, emissiveIntensity: 0.7, clearcoat: 1 });
  var hbCount = 0; seq.forEach(function (p) { hbCount += (p[0] === "G" || p[0] === "C") ? 3 : 2; });
  var hbonds = new InstancedMesh(hbGeo, hbMat, hbCount);

  var m4 = new Matrix4(), q4 = new Quaternion(), sc3 = new Vector3(), pos = new Vector3(), col = new Color();
  var UP = new Vector3(0, 1, 0);
  var pairInfo = [];                 // per base instance -> {pair index, strand, base letter, partner}
  var hb = 0;
  for (var k = 0; k < N; k++) {
    var t = (k + 0.5) / N;
    var pA = bb(t, 0), pB = bb(t, GROOVE);
    var dir = new Vector3().subVectors(pB, pA), len = dir.length(); dir.normalize();
    var aL = seq[k][0], bL = seq[k][1];
    // purine takes ~58% of the chord, pyrimidine ~42%, so every pair has the same width (real DNA)
    var fa = PURINE[aL] ? 0.58 : 0.42, fb = 1 - fa;
    var gap = 0.05, usable = len - 0.34 - gap;   // leave room for the nodes + gap
    var startA = pA.clone().addScaledVector(dir, 0.17);
    var lenA = usable * fa, lenB = usable * fb;
    var midA = startA.clone().addScaledVector(dir, lenA / 2);
    var endA = startA.clone().addScaledVector(dir, lenA + gap / 2);
    var startB = pB.clone().addScaledVector(dir, -0.17);
    var midB = startB.clone().addScaledVector(dir, -lenB / 2);

    // nodes
    m4.makeTranslation(pA.x, pA.y, pA.z); nodes.setMatrixAt(k * 2, m4); nodes.setColorAt(k * 2, col.set(STRAND_A));
    m4.makeTranslation(pB.x, pB.y, pB.z); nodes.setMatrixAt(k * 2 + 1, m4); nodes.setColorAt(k * 2 + 1, col.set(STRAND_B));

    // bases (capsule long axis along the chord, flattened into a plate whose face points along the helix axis)
    function placeBase2(idx, centre, wanted, letter) {
      q4.setFromUnitVectors(UP, dir);
      sc3.set(0.34, wanted / 2, 0.1);                           // capsule total height at scale 1 = 1 (cyl) + 1 (caps) = 2
      m4.compose(centre, q4, sc3);
      bases.setMatrixAt(idx, m4);
      bases.setColorAt(idx, col.set(BASE_COL[letter]));
    }
    placeBase2(k * 2, midA, lenA, aL);
    placeBase2(k * 2 + 1, midB, lenB, bL);
    pairInfo[k * 2] = { pair: k, a: aL, b: bL, side: 0 };
    pairInfo[k * 2 + 1] = { pair: k, a: aL, b: bL, side: 1 };

    // sugar links (node -> base)
    function placeLink(idx, from, to) {
      var d = new Vector3().subVectors(to, from), l = d.length();
      q4.setFromUnitVectors(UP, d.normalize());
      sc3.set(1, l, 1);
      pos.copy(from).addScaledVector(d, l / 2);
      m4.compose(pos, q4, sc3); links.setMatrixAt(idx, m4);
    }
    placeLink(k * 2, pA, startA);
    placeLink(k * 2 + 1, pB, startB);

    // hydrogen bonds across the gap between the two bases
    var n = (aL === "G" || aL === "C") ? 3 : 2;
    var gapC = startA.clone().addScaledVector(dir, lenA + gap / 2);
    var perp = new Vector3(0, 1, 0);                              // stack the dots along the helix axis
    for (var h = 0; h < n; h++) {
      var off = (h - (n - 1) / 2) * 0.085;
      pos.copy(gapC).addScaledVector(perp, off);
      m4.makeTranslation(pos.x, pos.y, pos.z); hbonds.setMatrixAt(hb++, m4);
    }
  }
  [nodes, bases, links, hbonds].forEach(function (m) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  helix.add(nodes, bases, links, hbonds);
  // keep a pristine copy of base colours for hover highlight restore
  var baseColors = bases.instanceColor.array.slice();

  /* floating motes: soft depth cue, a few dozen sprites */
  var motes = null, moteSpeed = [];
  if (Q.motes) {
    var mg = new BufferGeometry(), mp = new Float32Array(Q.motes * 3), mr = rng(77);
    for (var j = 0; j < Q.motes; j++) {
      var ang = mr() * 6.2832, rad = 1.7 + mr() * 1.6;
      mp[j * 3] = Math.cos(ang) * rad; mp[j * 3 + 1] = (mr() - 0.5) * HEIGHT * 1.15; mp[j * 3 + 2] = Math.sin(ang) * rad;
      moteSpeed.push(0.2 + mr() * 0.6);
    }
    mg.setAttribute("position", new BufferAttribute(mp, 3));
    motes = new Points(mg, new PointsMaterial({ map: dotTexture(), size: 0.075, transparent: true, opacity: 0.55, depthWrite: false, color: 0x5b7cff, sizeAttenuation: true, blending: NormalBlending }));
    model.add(motes);
  }

  /* ---------- post-processing (only when the tier allows) ---------- */
  var composer = null, bloom = null;
  function buildComposer() {
    var rt = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: Q.msaa });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new Vector2(256, 256), 0.2, 0.5, 1.0);   // threshold 1.0 in HDR = only real specular peaks glow
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }
  if (Q.bloom) { try { buildComposer(); } catch (e) { composer = null; Q.bloom = false; } }

  /* ---------- sizing ---------- */
  var W = 0, H = 0;
  function resize() {
    var r = stage.getBoundingClientRect(); W = Math.max(2, r.width); H = Math.max(2, r.height);
    var dpr = Math.min(window.devicePixelRatio || 1, Q.dpr);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(W, H); bloom.resolution.set(W * dpr * 0.5, H * dpr * 0.5); }
    camera.aspect = W / H;
    var fov = camera.fov * Math.PI / 180;
    var needH = HEIGHT * 1.18 / (2 * Math.tan(fov / 2));
    var needW = (RADIUS * 2 + 0.9) * 1.55 / (2 * Math.tan(fov / 2) * camera.aspect);
    camera.position.set(0, 0.5, Math.max(needH, needW)); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
  }

  /* ---------- interaction ---------- */
  var spin = 0.5, vel = 0, drag = false, lastX = 0, tiltX = 0.12, tiltTarget = 0.12, speed = 0.0085;
  var ray = new Raycaster(), mouse = new Vector2(), hovering = false, hoverIdx = -1, ptr = { x: 0, y: 0, in: false };
  var tip = document.createElement("div"); tip.className = "dna-tip"; tip.setAttribute("aria-hidden", "true"); stage.appendChild(tip);

  canvas.style.touchAction = "pan-y";
  canvas.addEventListener("pointerdown", function (e) {
    drag = true; lastX = e.clientX; canvas.classList.add("drag"); setTip(-1);
    try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
  });
  canvas.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.in = true;
    if (drag) { var dx = e.clientX - lastX; lastX = e.clientX; spin += dx * 0.012; vel = Math.max(-0.12, Math.min(0.12, dx * 0.0016)); if (reduced) draw(); }
    else if (!coarse) { tiltTarget = 0.12 + ((ptr.y / H) - 0.5) * 0.22; }
  });
  function endDrag() { drag = false; canvas.classList.remove("drag"); }
  canvas.addEventListener("pointerup", endDrag); canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("pointerleave", function () { ptr.in = false; tiltTarget = 0.12; setTip(-1); });

  function setTip(idx) {
    if (idx === hoverIdx) return;
    // restore previous highlight
    if (hoverIdx >= 0) { restore(hoverIdx); }
    hoverIdx = idx;
    if (idx < 0) { tip.classList.remove("on"); canvas.style.cursor = ""; bases.instanceColor.needsUpdate = true; return; }
    var info = pairInfo[idx], pr = info.pair;
    var gcPair = (info.a === "G" || info.a === "C");
    tip.innerHTML = "<b>" + BASE_NAME[info.a] + " &middot; " + BASE_NAME[info.b] + "</b><span>Pair " + (pr + 1) + " of " + N + " &middot; " + (gcPair ? "3" : "2") + " hydrogen bonds</span>";
    tip.classList.add("on"); canvas.style.cursor = "pointer";
    glow(pr * 2); glow(pr * 2 + 1);
    bases.instanceColor.needsUpdate = true;
  }
  function glow(i) { var a = bases.instanceColor.array; a[i * 3] = Math.min(1, a[i * 3] * 1.0 + 0.35); a[i * 3 + 1] = Math.min(1, a[i * 3 + 1] + 0.35); a[i * 3 + 2] = Math.min(1, a[i * 3 + 2] + 0.35); }
  function restore(idx) {
    var pr = pairInfo[idx].pair, a = bases.instanceColor.array;
    for (var s = 0; s < 2; s++) { var i = (pr * 2 + s) * 3; a[i] = baseColors[i]; a[i + 1] = baseColors[i + 1]; a[i + 2] = baseColors[i + 2]; }
  }
  var lastRay = 0;
  function pick(now) {
    if (drag || !ptr.in || coarse || now - lastRay < 50) return;
    lastRay = now;
    mouse.set((ptr.x / W) * 2 - 1, -(ptr.y / H) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    var hit = ray.intersectObject(bases, false)[0];
    var idx = hit && hit.instanceId != null ? hit.instanceId : -1;
    setTip(idx);
    if (idx >= 0) { tip.style.left = Math.min(W - 190, ptr.x + 16) + "px"; tip.style.top = Math.max(8, ptr.y - 8) + "px"; }
  }

  /* ---------- render loop with adaptive quality ---------- */
  var raf = 0, visible = true, last = 0, t0 = 0, frames = 0, acc = 0, steppedDown = 0;
  function draw() {
    model.rotation.y = spin; model.rotation.x = tiltX;
    if (composer) composer.render(); else renderer.render(scene, camera);
  }
  function stepDown() {
    if (steppedDown >= 3) return; steppedDown++;
    if (steppedDown === 1) { Q.dpr = Math.max(1, Q.dpr * 0.75); }
    else if (steppedDown === 2) { if (bloom) bloom.enabled = false; Q.bloom = false; Q.dpr = Math.max(1, Q.dpr * 0.8); }
    else { renderer.shadowMap.enabled = false; key.castShadow = false; scene.traverse(function (o) { if (o.material) o.material.needsUpdate = true; }); Q.dpr = 1; }
    resize();
  }
  function frame(ts) {
    raf = 0;
    if (!visible || document.hidden) return;
    var dt = Math.min(48, ts - last || 16); last = ts;
    // measure only the first ~3s of motion, then once more after 8s; if the average frame is slow, drop a quality step
    if (!reduced) {
      frames++; acc += dt;
      if (frames === 70) { if (acc / frames > 26) stepDown(); frames = 0; acc = 0; if (steppedDown >= 3 || ts - t0 > 9000) { frames = -1e9; } }
    }
    if (!drag) { vel *= 0.94; spin += (speed + vel) * dt / 16; }
    tiltX += (tiltTarget - tiltX) * 0.06;
    if (motes) { var p = motes.geometry.attributes.position.array; for (var i = 0; i < moteSpeed.length; i++) { p[i * 3 + 1] += 0.0016 * moteSpeed[i] * dt / 16; if (p[i * 3 + 1] > HEIGHT * 0.58) p[i * 3 + 1] = -HEIGHT * 0.58; } motes.geometry.attributes.position.needsUpdate = true; }
    pick(ts);
    draw();
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf && !reduced) { last = performance.now(); if (!t0) t0 = last; raf = requestAnimationFrame(frame); } }

  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; canvas.remove(); tip.remove(); fallback2D(); });
  addEventListener("resize", function () { resize(); draw(); });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); }, { threshold: 0.05 }).observe(stage);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) start(); });

  resize(); draw(); start();
  stage.classList.add("dna-ready");
}

/* ---------- small helpers ---------- */
function studioBackground() {
  var c = document.createElement("canvas"); c.width = 16; c.height = 512;     // vertical gradient is enough; tiny texture
  var g = c.getContext("2d"), grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0, "#fbfcff"); grd.addColorStop(0.55, "#f1f4fb"); grd.addColorStop(1, "#dfe5f1");
  g.fillStyle = grd; g.fillRect(0, 0, 16, 512);
  var t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
function dotTexture() {
  var c = document.createElement("canvas"); c.width = c.height = 64; var g = c.getContext("2d");
  var r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.55)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  var t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
