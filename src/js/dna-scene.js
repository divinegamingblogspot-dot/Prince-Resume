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
  SphereGeometry, CapsuleGeometry, CylinderGeometry, TubeGeometry, CatmullRomCurve3, InstancedMesh, Mesh,
  InstancedBufferAttribute, BufferGeometry, BufferAttribute, Points, PointsMaterial, CanvasTexture,
  SRGBColorSpace, NeutralToneMapping, PCFShadowMap, HalfFloatType, WebGLRenderTarget, Raycaster,
  NormalBlending, Fog, TorusGeometry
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

  var m4 = new Matrix4(), q4 = new Quaternion(), sc3 = new Vector3(), pos = new Vector3(), col = new Color();
  var UP = new Vector3(0, 1, 0), QI = new Quaternion();
  var pairInfo = [], pdata = [], hbStart = [], hbTotal = 0;
  for (var k = 0; k < N; k++) {
    var t = (k + 0.5) / N;
    var pA = bb(t, 0), pB = bb(t, GROOVE);
    var dir = new Vector3().subVectors(pB, pA), len = dir.length(); dir.normalize();
    var aL = seq[k][0], bL = seq[k][1];
    // purine takes ~58% of the chord, pyrimidine ~42%, so every pair has the same width (real DNA)
    var fa = PURINE[aL] ? 0.58 : 0.42, gap = 0.05, usable = len - 0.34 - gap;
    var d = {
      pos: t, pA: pA, pB: pB, dir: dir, a: aL, b: bL,
      lenA: usable * fa, lenB: usable * (1 - fa), gap: gap,
      startA: pA.clone().addScaledVector(dir, 0.17), startB: pB.clone().addScaledVector(dir, -0.17),
      n: (aL === "G" || aL === "C") ? 3 : 2
    };
    d.gapC = d.startA.clone().addScaledVector(dir, d.lenA + gap / 2);
    q4.setFromUnitVectors(UP, dir); d.qBase = q4.clone();
    var dl = new Vector3().subVectors(d.startA, pA); d.linkA = { l: dl.length(), q: new Quaternion().setFromUnitVectors(UP, dl.clone().normalize()), mid: pA.clone().addScaledVector(dl, 0.5) };
    dl = new Vector3().subVectors(d.startB, pB); d.linkB = { l: dl.length(), q: new Quaternion().setFromUnitVectors(UP, dl.clone().normalize()), mid: pB.clone().addScaledVector(dl, 0.5) };
    hbStart[k] = hbTotal; hbTotal += d.n; pdata.push(d);
    nodes.setColorAt(k * 2, col.set(STRAND_A)); nodes.setColorAt(k * 2 + 1, col.set(STRAND_B));
    bases.setColorAt(k * 2, col.set(BASE_COL[aL])); bases.setColorAt(k * 2 + 1, col.set(BASE_COL[bL]));
    pairInfo[k * 2] = { pair: k, a: aL, b: bL, side: 0 }; pairInfo[k * 2 + 1] = { pair: k, a: aL, b: bL, side: 1 };
  }
  var hbonds = new InstancedMesh(hbGeo, hbMat, hbTotal);

  /* one pair's transforms for unzip amount u (0 closed .. 1 open) and appear amount a (0 hidden .. 1 built) */
  function setPair(k, u, a) {
    var d = pdata[k], as = Math.max(0.0001, a), f = 1 - 0.55 * u;
    sc3.setScalar(as);
    m4.compose(d.pA, QI, sc3); nodes.setMatrixAt(k * 2, m4);
    m4.compose(d.pB, QI, sc3); nodes.setMatrixAt(k * 2 + 1, m4);
    // bases shrink back toward their own backbone node as the pair opens
    pos.copy(d.startA).addScaledVector(d.dir, d.lenA * f / 2); sc3.set(0.34 * as, d.lenA * f / 2 * as, 0.1 * as);
    m4.compose(pos, d.qBase, sc3); bases.setMatrixAt(k * 2, m4);
    pos.copy(d.startB).addScaledVector(d.dir, -d.lenB * f / 2); sc3.set(0.34 * as, d.lenB * f / 2 * as, 0.1 * as);
    m4.compose(pos, d.qBase, sc3); bases.setMatrixAt(k * 2 + 1, m4);
    sc3.set(as, d.linkA.l * as, as); m4.compose(d.linkA.mid, d.linkA.q, sc3); links.setMatrixAt(k * 2, m4);
    sc3.set(as, d.linkB.l * as, as); m4.compose(d.linkB.mid, d.linkB.q, sc3); links.setMatrixAt(k * 2 + 1, m4);
    var hs = Math.max(0.0001, (1 - u) * a);
    sc3.setScalar(hs);
    for (var h = 0; h < d.n; h++) {
      pos.copy(d.gapC); pos.y += (h - (d.n - 1) / 2) * 0.085;
      m4.compose(pos, QI, sc3); hbonds.setMatrixAt(hbStart[k] + h, m4);
    }
  }
  function flush() { nodes.instanceMatrix.needsUpdate = bases.instanceMatrix.needsUpdate = links.instanceMatrix.needsUpdate = hbonds.instanceMatrix.needsUpdate = true; }
  for (var kk = 0; kk < N; kk++) setPair(kk, 0, 1);
  flush();
  [nodes, bases].forEach(function (m) { m.instanceColor.needsUpdate = true; });
  helix.add(nodes, bases, links, hbonds);
  var baseColors = bases.instanceColor.array.slice();   // pristine colours for hover restore

  /* energy pulses: bright beads that travel up both backbones (HDR colour > 1 so they bloom) */
  var PULSES = 3, pulseGeo = new SphereGeometry(0.1, 14, 10), pulses = new InstancedMesh(pulseGeo, new MeshBasicMaterial({ color: 0xffffff }), PULSES * 2);
  for (var pi = 0; pi < PULSES * 2; pi++) pulses.setColorAt(pi, col.set(pi < PULSES ? 0x5f86ff : 0xff5a6a).multiplyScalar(3.2));
  pulses.instanceColor.needsUpdate = true; pulses.visible = false; helix.add(pulses);
  function placePulses(time, vis) {
    for (var pi = 0; pi < PULSES * 2; pi++) {
      var strand = pi < PULSES ? 0 : 1, i = pi % PULSES;
      var tt = ((time * (0.045 + i * 0.012) + i / PULSES + strand * 0.17) % 1);
      var tp = (0.5 + (N - 1) * tt) / N, ang = tp * TURNS * Math.PI * 2 + (strand ? GROOVE : 0);
      sc3.setScalar(vis * (0.75 + 0.25 * Math.sin(time * 6 + pi)));
      pos.set(Math.cos(ang) * RADIUS, (tp - 0.5) * HEIGHT, Math.sin(ang) * RADIUS);
      m4.compose(pos, QI, sc3); pulses.setMatrixAt(pi, m4);
    }
    pulses.instanceMatrix.needsUpdate = true;
  }

  /* helicase ring: glides along the helix while it unzips */
  var ring = new Mesh(new TorusGeometry(RADIUS + 0.62, 0.055, 14, 64), new MeshPhysicalMaterial({ color: 0xdfe8ff, emissive: 0x4f7bff, emissiveIntensity: 1.6, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.9 }));
  ring.rotation.x = Math.PI / 2; ring.visible = false; helix.add(ring);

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
    scene.add(motes);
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
    camBase.z = Math.max(needH, needW); camera.updateProjectionMatrix();
    scene.fog = new Fog(0xf1f4fb, camBase.z - 1.0, camBase.z + 6.5);   // far side of the helix fades slightly: strong depth cue
    placeCamera(0);
  }
  var camBase = { x: 0, y: 0.5, z: 16 }, parX = 0, parY = 0, parTX = 0, parTY = 0;
  function placeCamera(time) {
    var breath = reduced ? 0 : Math.sin(time * 0.0005) * 0.012;
    camera.position.set(camBase.x + parX, camBase.y + parY, camBase.z * (1 + breath));
    camera.lookAt(0, 0, 0);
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
    parTX = ((ptr.x / W) - 0.5) * 0.9; parTY = -((ptr.y / H) - 0.5) * 0.5;
    if (drag) { var dx = e.clientX - lastX; lastX = e.clientX; spin += dx * 0.012; vel = Math.max(-0.12, Math.min(0.12, dx * 0.0016)); if (reduced) draw(); }
    else if (!coarse) { tiltTarget = 0.12 + ((ptr.y / H) - 0.5) * 0.22; }
  });
  function endDrag() { drag = false; canvas.classList.remove("drag"); }
  var dX = 0, dT = 0;
  canvas.addEventListener("pointerdown", function (e) { dX = e.clientX; dT = performance.now(); });
  canvas.addEventListener("pointerup", function (e) {
    if (Math.abs(e.clientX - dX) < 6 && performance.now() - dT < 350) toggleUnzip();   // a tap/click (not a drag)
  });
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

  /* ---------- animation state ---------- */
  var INTRO_MS = 2600, CYCLE_MS = 17000;
  var introT = reduced ? INTRO_MS : 0;                 // intro clock (ms); reduced-motion starts fully built
  var manual = null, manualU = 0, manualTarget = 0;    // click-to-unzip: null = automatic replication cycle
  var boost = reduced ? 0 : 5;                         // extra spin during the intro, decays to 0
  var scrollKick = 0, lastScrollY = scrollY, postT = 0;
  var posts = tubes();                                 // the two backbone meshes (for the grow-in)
  function tubes() { var o = []; helix.children.forEach(function (c) { if (c.geometry && c.geometry.type === "TubeGeometry") o.push(c); }); return o; }
  function smooth(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function toggleUnzip() {
    if (manual === null) { manual = true; manualTarget = 1; }
    else { manualTarget = manualTarget ? 0 : 1; }
    if (reduced) { manualU = manualTarget; applyPairs(0, 1); draw(); }
  }
  /* auto cycle: 0-2s rest, 2-8s the fork climbs (pairs below it open), 8-10s hold, 10-16s fork returns (re-zip), rest */
  function forkAt(ms) {
    var c = ms % CYCLE_MS;
    if (c < 2000 || c > 16000) return -1;
    if (c < 8000) return smooth((c - 2000) / 6000) * 1.16;
    if (c < 10000) return 1.16;
    return (1 - smooth((c - 10000) / 6000)) * 1.16;
  }
  var animating = true;
  function applyPairs(ms, introP) {
    var f = (manual === null) ? forkAt(ms) : -1;
    for (var k = 0; k < N; k++) {
      var d = pdata[k], u = manual !== null ? manualU : (f < 0 ? 0 : smooth((f - d.pos) / 0.16));
      var ap = introP >= 1 ? 1 : smooth((introP * 1.5 - d.pos * 0.9) * 2.6);
      setPair(k, u, ap);
    }
    flush();
    if (f > 0.02 && f < 1.15 && manual === null) { ring.visible = true; ring.position.y = (Math.min(f, 1) - 0.5) * HEIGHT; ring.scale.setScalar(1 + 0.05 * Math.sin(ms * 0.01)); }
    else if (manual !== null && manualU > 0.02 && manualU < 0.98) { ring.visible = true; ring.position.y = (manualU - 0.5) * HEIGHT * (manualTarget ? 1 : 1); }
    else ring.visible = false;
  }
  addEventListener("scroll", function () { var dy = scrollY - lastScrollY; lastScrollY = scrollY; if (visible) scrollKick = Math.max(-1, Math.min(1, scrollKick + dy * 0.0016)); }, { passive: true });

  /* ---------- render loop with adaptive quality ---------- */
  var raf = 0, visible = true, last = 0, t0 = 0, frames = 0, acc = 0, steppedDown = 0, clock = 0;
  function draw() {
    model.rotation.y = spin; model.rotation.x = tiltX;
    if (motes) motes.rotation.y = -spin * 0.35;
    placeCamera(clock);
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
    var dt = Math.min(48, ts - last || 16); last = ts; clock += dt;
    // measure the first ~70 frames after the intro starts; if the average frame is slow, drop one quality step (up to 3, over ~9s)
    frames++; acc += dt;
    if (frames === 70) { if (acc / frames > 28) stepDown(); frames = 0; acc = 0; if (steppedDown >= 3 || clock > 9000) frames = -1e9; }

    // intro: strands grow, pairs pop in, model eases to scale and the extra spin decays
    var ip = Math.min(1, introT / INTRO_MS);
    if (ip < 1) {
      introT += dt; ip = Math.min(1, introT / INTRO_MS);
      var g = smooth(ip * 1.25);
      posts.forEach(function (m) { var c = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(c * g / 3) * 3); });
      model.scale.setScalar(0.9 + 0.1 * smooth(ip));
    } else if (posts.length && posts[0].geometry.drawRange.count !== Infinity) { posts.forEach(function (m) { m.geometry.setDrawRange(0, Infinity); }); model.scale.setScalar(1); }
    boost *= 0.975;

    // manual unzip easing
    if (manual !== null) manualU += (manualTarget - manualU) * Math.min(1, dt * 0.004);
    applyPairs(clock, ip);
    pulses.visible = ip >= 1; if (pulses.visible) { postT += dt; placePulses(clock * 0.001, smooth(postT / 900)); }

    // spin: base drift + drag inertia + scroll kick + intro boost
    scrollKick *= 0.92;
    if (!drag) { vel *= 0.94; spin += (speed * (1 + boost) + vel + scrollKick * 0.03) * dt / 16; }
    tiltX += (tiltTarget - tiltX) * 0.06;
    if (!coarse) { parX += (parTX - parX) * 0.05; parY += (parTY - parY) * 0.05; }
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

  if (!reduced) { posts.forEach(function (m) { m.geometry.setDrawRange(0, 0); }); model.scale.setScalar(0.9); }
  var hint = stage.querySelector(".dna-hint"); if (hint) hint.textContent = coarse ? "Drag to spin \u00b7 tap to unzip" : "Drag to spin \u00b7 click to unzip";
  if (reduced) { applyPairs(0, 1); pulses.visible = false; }
  else applyPairs(0, 0.0001);     // start with nothing built; the intro fills it in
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
