/* marketerr HELIX: full-fidelity 3D DNA scene for /helix only. Built to vendor/helix.js by scripts/build-helix.sh.
   Nothing else on the site loads this. Contract: init(root, ui) -> api.
   Features: PBR clearcoat+iridescent backbone, emissive base plates, HDR bloom, chromatic aberration/vignette/grain pass,
   mirror floor, GPU particle streams, starfield, helicase ring with point light, orbit controls, click-to-focus on a pair,
   cinematic fly-through, three palettes, replication cycle, snapshot. Adaptive quality steps down if frames run long. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Color, Vector2, Vector3, Matrix4, Quaternion, Fog,
  DirectionalLight, HemisphereLight, PointLight, PMREMGenerator, MeshPhysicalMaterial, MeshBasicMaterial,
  SphereGeometry, CapsuleGeometry, CylinderGeometry, TubeGeometry, CatmullRomCurve3, InstancedMesh, Mesh,
  BufferGeometry, BufferAttribute, Points, ShaderMaterial, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping,
  HalfFloatType, WebGLRenderTarget, Raycaster, AdditiveBlending, TorusGeometry, CircleGeometry, RingGeometry, DoubleSide
} from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { AfterimagePass } from "three/examples/jsm/postprocessing/AfterimagePass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";

var HOME_T = new Vector3(0, -0.6, 0);
var RADIUS = 1, TURNS = 3.4, HEIGHT = 7.2, GROOVE = 2.35;
var BASE_COL = { A: 0xffc233, T: 0x19d3b5, G: 0x9d6bff, C: 0xff7a45 };
var BASE_NAME = { A: "Adenine", T: "Thymine", G: "Guanine", C: "Cytosine" };
var PURINE = { A: 1, G: 1 };
var PALETTES = {
  neon:   { name: "Neon",   a: 0x2250ff, b: 0xff2a55, bg: ["#070b1e", "#03050f", "#010208"], light: 0x6f9bff, fork: 0x66ffe6 },
  aurora: { name: "Aurora", a: 0x00e0b8, b: 0xa45cff, bg: ["#061a1c", "#040d14", "#010306"], light: 0x5affd8, fork: 0xffe08a },
  ember:  { name: "Ember",  a: 0xffa31a, b: 0xff2d7a, bg: ["#1c0c08", "#0e0508", "#050103"], light: 0xffb36b, fork: 0x7fe9ff }
};

function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
function smooth(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
function pickTier() {
  var small = innerWidth < 760, cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
  return (small || cores <= 4 || mem <= 4) ? "mid" : "high";
}
var TIERS = {
  high: { pairs: 36, dpr: 2,   msaa: 4, seg: 48, tube: 44, stars: 4200, stream: 7500, mirror: 0.6 },
  mid:  { pairs: 30, dpr: 1.5, msaa: 2, seg: 30, tube: 26, stars: 2200, stream: 3600, mirror: 0.4 },
  low:  { pairs: 24, dpr: 1,   msaa: 0, seg: 18, tube: 14, stars: 700,  stream: 800,  mirror: 0 }
};

/* adds per-instance/own diffuse colour into the emissive term, so every base plate glows in its own colour and blooms */
function glowify(mat, amount) {
  mat.userData.uGlow = { value: amount };
  mat.onBeforeCompile = function (sh) {
    sh.uniforms.uGlow = mat.userData.uGlow;
    sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform float uGlow;\nvoid main() {")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * uGlow;");
  };
  return mat;
}

export function init(root, ui) {
  ui = ui || {};
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { if (localStorage.getItem("mkCalm") === "1") reduced = true; } catch (e) {}
  var coarse = matchMedia("(pointer: coarse)").matches;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "An interactive 3D DNA double helix. Drag to orbit, scroll to zoom, click a base pair to focus on it.");
  root.insertBefore(canvas, root.firstChild);

  var tierName = (location.search.match(/[?&]q=(high|mid|low)/) || [])[1] || pickTier();
  var Q = Object.assign({}, TIERS[tierName]);
  if (innerWidth < 760) Q.mirror = 0;               // low-res mirror looks blocky on phones; they get the plain floor
  var renderer;
  try { renderer = new WebGLRenderer({ canvas: canvas, antialias: false, alpha: false, powerPreference: "high-performance", stencil: false, preserveDrawingBuffer: false }); }
  catch (e) { canvas.remove(); if (ui.fallback) ui.fallback(); return null; }
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;

  var scene = new Scene();
  var camera = new PerspectiveCamera(30, 1, 0.1, 160);
  var pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.35;
  pmrem.dispose();

  var pal = PALETTES.neon, palKey = "neon";
  var colA = new Color(pal.a), colB = new Color(pal.b);

  /* lights: cool key, warm back rim, a fork light that rides the helicase */
  var key = new DirectionalLight(0xdfe8ff, 1.5); key.position.set(4, 6, 5); scene.add(key);
  var rim = new DirectionalLight(0xff6a8a, 1.1); rim.position.set(-5, 2, -5); scene.add(rim);
  var under = new DirectionalLight(0x4a7bff, 0.45); under.position.set(0, -6, 3); scene.add(under);
  scene.add(new HemisphereLight(0x8fa8ff, 0x10121f, 0.18));
  var forkLight = new PointLight(pal.fork, 0, 6, 1.8); scene.add(forkLight);

  /* ---------- molecule ---------- */
  var helix = new Group(); scene.add(helix);
  var N = Q.pairs, rand = rng(20261221), seq = [];
  for (var i = 0; i < N; i++) {
    var gc = rand() < 0.5, flip = rand() < 0.5;
    var a = gc ? (flip ? "G" : "C") : (flip ? "A" : "T");
    var b = gc ? (a === "G" ? "C" : "G") : (a === "A" ? "T" : "A");
    seq.push([a, b]);
  }
  function bb(t, phase) { var ang = t * TURNS * Math.PI * 2 + phase; return new Vector3(Math.cos(ang) * RADIUS, (t - 0.5) * HEIGHT, Math.sin(ang) * RADIUS); }

  function tubeFor(phase, color) {
    var pts = [], steps = N * 6;
    for (var s = 0; s <= steps; s++) pts.push(bb((0.5 + (N - 1) * s / steps) / N, phase));
    var geo = new TubeGeometry(new CatmullRomCurve3(pts), N * 14, 0.085, Q.tube, false);
    var m = glowify(new MeshPhysicalMaterial({ color: color, roughness: 0.22, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.04, iridescence: 0.2, iridescenceIOR: 1.3, sheen: 0.12, sheenColor: new Color(0x9db8ff), envMapIntensity: 0.9 }), 0.1);
    var mesh = new Mesh(geo, m); mesh.userData.mat = m; return mesh;
  }
  var tubeA = tubeFor(0, colA), tubeB = tubeFor(GROOVE, colB);
  helix.add(tubeA, tubeB);

  var nodeMat = glowify(new MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03, iridescence: 0.25, envMapIntensity: 1.0 }), 0.14);
  var nodes = new InstancedMesh(new SphereGeometry(0.19, Q.seg, Math.round(Q.seg * 0.75)), nodeMat, N * 2);
  var baseMat = glowify(new MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.1, sheenColor: new Color(0xffffff), envMapIntensity: 0.8 }), 0.3);
  var bases = new InstancedMesh(new CapsuleGeometry(0.5, 1, 6, Math.round(Q.seg * 0.5)), baseMat, N * 2);
  var linkMat = glowify(new MeshPhysicalMaterial({ color: 0xcfd9ff, roughness: 0.3, metalness: 0.4 }), 0.05);
  var links = new InstancedMesh(new CylinderGeometry(0.035, 0.035, 1, 10, 1, true), linkMat, N * 2);
  var hbMat = new MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, emissive: 0xcfe2ff, emissiveIntensity: 1.6, clearcoat: 1 });

  var m4 = new Matrix4(), q4 = new Quaternion(), sc3 = new Vector3(), pos = new Vector3(), col = new Color();
  var UP = new Vector3(0, 1, 0), QI = new Quaternion();
  var pairInfo = [], pdata = [], hbStart = [], hbTotal = 0;
  for (var k = 0; k < N; k++) {
    var t = (k + 0.5) / N, pA = bb(t, 0), pB = bb(t, GROOVE);
    var dir = new Vector3().subVectors(pB, pA), len = dir.length(); dir.normalize();
    var aL = seq[k][0], bL = seq[k][1], fa = PURINE[aL] ? 0.58 : 0.42, gap = 0.05, usable = len - 0.38 - gap;
    var d = { pos: t, pA: pA, pB: pB, dir: dir, a: aL, b: bL, lenA: usable * fa, lenB: usable * (1 - fa), gap: gap,
      startA: pA.clone().addScaledVector(dir, 0.19), startB: pB.clone().addScaledVector(dir, -0.19), n: (aL === "G" || aL === "C") ? 3 : 2 };
    d.gapC = d.startA.clone().addScaledVector(dir, d.lenA + gap / 2);
    q4.setFromUnitVectors(UP, dir); d.qBase = q4.clone();
    var dl = new Vector3().subVectors(d.startA, pA); d.linkA = { l: dl.length(), q: new Quaternion().setFromUnitVectors(UP, dl.clone().normalize()), mid: pA.clone().addScaledVector(dl, 0.5) };
    dl = new Vector3().subVectors(d.startB, pB); d.linkB = { l: dl.length(), q: new Quaternion().setFromUnitVectors(UP, dl.clone().normalize()), mid: pB.clone().addScaledVector(dl, 0.5) };
    hbStart[k] = hbTotal; hbTotal += d.n; pdata.push(d);
    bases.setColorAt(k * 2, col.set(BASE_COL[aL])); bases.setColorAt(k * 2 + 1, col.set(BASE_COL[bL]));
    pairInfo[k * 2] = { pair: k }; pairInfo[k * 2 + 1] = { pair: k };
  }
  function paintNodes() { for (var q = 0; q < N; q++) { nodes.setColorAt(q * 2, colA); nodes.setColorAt(q * 2 + 1, colB); } nodes.instanceColor.needsUpdate = true; }
  paintNodes();
  var hbonds = new InstancedMesh(new SphereGeometry(0.04, 14, 10), hbMat, hbTotal);

  function setPair(k, u, a) {
    var d = pdata[k], as = Math.max(0.0001, a), f = 1 - 0.55 * u;
    sc3.setScalar(as);
    m4.compose(d.pA, QI, sc3); nodes.setMatrixAt(k * 2, m4);
    m4.compose(d.pB, QI, sc3); nodes.setMatrixAt(k * 2 + 1, m4);
    pos.copy(d.startA).addScaledVector(d.dir, d.lenA * f / 2); sc3.set(0.36 * as, d.lenA * f / 2 * as, 0.11 * as);
    m4.compose(pos, d.qBase, sc3); bases.setMatrixAt(k * 2, m4);
    pos.copy(d.startB).addScaledVector(d.dir, -d.lenB * f / 2); sc3.set(0.36 * as, d.lenB * f / 2 * as, 0.11 * as);
    m4.compose(pos, d.qBase, sc3); bases.setMatrixAt(k * 2 + 1, m4);
    sc3.set(as, d.linkA.l * as, as); m4.compose(d.linkA.mid, d.linkA.q, sc3); links.setMatrixAt(k * 2, m4);
    sc3.set(as, d.linkB.l * as, as); m4.compose(d.linkB.mid, d.linkB.q, sc3); links.setMatrixAt(k * 2 + 1, m4);
    sc3.setScalar(Math.max(0.0001, (1 - u) * a));
    for (var h = 0; h < d.n; h++) { pos.copy(d.gapC); pos.y += (h - (d.n - 1) / 2) * 0.09; m4.compose(pos, QI, sc3); hbonds.setMatrixAt(hbStart[k] + h, m4); }
  }
  function flush() { nodes.instanceMatrix.needsUpdate = bases.instanceMatrix.needsUpdate = links.instanceMatrix.needsUpdate = hbonds.instanceMatrix.needsUpdate = true; }
  for (var kk = 0; kk < N; kk++) setPair(kk, 0, 1);
  flush(); bases.instanceColor.needsUpdate = true;
  helix.add(nodes, bases, links, hbonds);
  var baseColors = bases.instanceColor.array.slice();

  /* energy beads along both backbones (HDR so they bloom hard) */
  var PULSES = 5, pulses = new InstancedMesh(new SphereGeometry(0.11, 16, 12), new MeshBasicMaterial({ color: 0xffffff }), PULSES * 2);
  function paintPulses() { for (var p = 0; p < PULSES * 2; p++) pulses.setColorAt(p, col.copy(p < PULSES ? colA : colB).multiplyScalar(4)); pulses.instanceColor.needsUpdate = true; }
  paintPulses(); pulses.visible = false; helix.add(pulses);
  function placePulses(time, vis) {
    for (var p = 0; p < PULSES * 2; p++) {
      var strand = p < PULSES ? 0 : 1, i2 = p % PULSES, tt = ((time * (0.05 + i2 * 0.011) + i2 / PULSES + strand * 0.17) % 1);
      var tp = (0.5 + (N - 1) * tt) / N, ang = tp * TURNS * Math.PI * 2 + (strand ? GROOVE : 0);
      sc3.setScalar(vis * (0.75 + 0.25 * Math.sin(time * 6 + p)));
      pos.set(Math.cos(ang) * RADIUS, (tp - 0.5) * HEIGHT, Math.sin(ang) * RADIUS);
      m4.compose(pos, QI, sc3); pulses.setMatrixAt(p, m4);
    }
    pulses.instanceMatrix.needsUpdate = true;
  }

  /* helicase: two counter-spinning glowing rings */
  var ringMat = new MeshPhysicalMaterial({ color: 0xe9f1ff, emissive: pal.fork, emissiveIntensity: 2.2, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.92 });
  var ring = new Mesh(new TorusGeometry(RADIUS + 0.7, 0.06, 18, 96), ringMat), ring2 = new Mesh(new TorusGeometry(RADIUS + 0.95, 0.03, 12, 96), ringMat);
  ring.rotation.x = ring2.rotation.x = Math.PI / 2; ring.visible = ring2.visible = false; helix.add(ring, ring2);

  /* ---------- environment: stars, streams, mirror floor ---------- */
  var floorY = -HEIGHT / 2 - 0.55;
  var uniStar = { uTime: { value: 0 }, uScale: { value: 600 } };
  var sg = new BufferGeometry(), sp = new Float32Array(Q.stars * 3), ss = new Float32Array(Q.stars * 2), sr = rng(9);
  for (var s = 0; s < Q.stars; s++) {
    var th = sr() * 6.2832, ph = Math.acos(2 * sr() - 1), rr = 28 + sr() * 70;
    sp[s * 3] = Math.sin(ph) * Math.cos(th) * rr; sp[s * 3 + 1] = Math.cos(ph) * rr * 0.7; sp[s * 3 + 2] = Math.sin(ph) * Math.sin(th) * rr;
    ss[s * 2] = 0.5 + sr() * 1.6; ss[s * 2 + 1] = sr() * 6.28;
  }
  sg.setAttribute("position", new BufferAttribute(sp, 3)); sg.setAttribute("aS", new BufferAttribute(ss, 2));
  var stars = new Points(sg, new ShaderMaterial({
    uniforms: uniStar, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: "attribute vec2 aS; uniform float uTime,uScale; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=0.45+0.55*sin(uTime*1.3+aS.y); gl_PointSize=max(1.,uScale*0.0006*aS.x); gl_Position=projectionMatrix*mv; }",
    fragmentShader: "varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d)*vA; gl_FragColor=vec4(vec3(.75,.85,1.)*a*1.6,a); }"
  }));
  stars.frustumCulled = false; scene.add(stars);

  var uniStream = { uTime: { value: 0 }, uScale: { value: 600 }, uColA: { value: colA.clone() }, uColB: { value: colB.clone() }, uH: { value: HEIGHT * 1.25 }, uTurns: { value: TURNS * 1.25 } };
  var stg = new BufferGeometry(), stp = new Float32Array(Q.stream * 3), sd = new Float32Array(Q.stream * 4), str = rng(31);
  for (var z = 0; z < Q.stream; z++) { sd[z * 4] = str(); sd[z * 4 + 1] = str(); sd[z * 4 + 2] = str(); sd[z * 4 + 3] = str(); }
  stg.setAttribute("position", new BufferAttribute(stp, 3)); stg.setAttribute("aSeed", new BufferAttribute(sd, 4));
  var stream = new Points(stg, new ShaderMaterial({
    uniforms: uniStream, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: "attribute vec4 aSeed; uniform float uTime,uScale,uH,uTurns; uniform vec3 uColA,uColB; varying vec3 vC; varying float vA;"
      + "void main(){ float sp=.025+aSeed.y*.05; float t=fract(aSeed.x+uTime*sp); float st=step(.5,aSeed.z);"
      + "float ang=t*uTurns*6.28318+st*2.35+aSeed.w*1.2*sin(uTime*.5+aSeed.x*40.);"
      + "float r=1.25+aSeed.y*1.15*(.25+.75*fract(aSeed.w*7.));"
      + "vec3 p=vec3(cos(ang)*r,(t-.5)*uH,sin(ang)*r); vC=mix(uColA,uColB,st)*(1.2+aSeed.y*2.);"
      + "vA=smoothstep(0.,.1,t)*smoothstep(1.,.9,t); vec4 mv=modelViewMatrix*vec4(p,1.);"
      + "gl_PointSize=uScale*.05*(.5+aSeed.y*1.5)/(-mv.z); gl_Position=projectionMatrix*mv; }",
    fragmentShader: "varying vec3 vC; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d)*vA; a*=a; gl_FragColor=vec4(vC*a,a); }"
  }));
  stream.frustumCulled = false; helix.add(stream);

  /* mirror floor with a radial fade-out overlay, soft glow rings that pulse outward */
  var mirror = null, floorFade, rings = [];
  function buildFloor() {
    if (Q.mirror && !mirror) {
      mirror = new Reflector(new CircleGeometry(10, 72), { clipBias: 0.003, textureWidth: 512, textureHeight: 512, color: 0x2b3555, multisample: 0 });
      mirror.rotation.x = -Math.PI / 2; mirror.position.y = floorY; scene.add(mirror);
    }
    if (!floorFade) {
      var c = document.createElement("canvas"); c.width = c.height = 256; var g = c.getContext("2d");
      var gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
      gr.addColorStop(0, "rgba(1,2,8,.3)"); gr.addColorStop(0.3, "rgba(1,2,8,.62)"); gr.addColorStop(0.7, "rgba(1,2,8,.96)"); gr.addColorStop(1, "rgba(1,2,8,1)");
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      var tx = new CanvasTexture(c); tx.colorSpace = SRGBColorSpace;
      floorFade = new Mesh(new CircleGeometry(10.05, 72), new MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, fog: false, toneMapped: false }));
      floorFade.rotation.x = -Math.PI / 2; floorFade.position.y = floorY + 0.004; scene.add(floorFade);
      for (var r = 0; r < 3; r++) {
        var rm = new Mesh(new RingGeometry(0.98, 1, 96), new MeshBasicMaterial({ color: new Color(pal.a).multiplyScalar(3), transparent: true, opacity: 0, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
        rm.rotation.x = -Math.PI / 2; rm.position.y = floorY + 0.01; scene.add(rm); rings.push(rm);
      }
    }
  }
  buildFloor();
  if (!Q.mirror) { var plain = new Mesh(new CircleGeometry(10, 72), new MeshBasicMaterial({ color: 0x03050c })); plain.rotation.x = -Math.PI / 2; plain.position.y = floorY - 0.002; scene.add(plain); }

  function bgTexture(stops) {
    var c = document.createElement("canvas"); c.width = 16; c.height = 512; var g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, stops[0]); gr.addColorStop(0.55, stops[1]); gr.addColorStop(1, stops[2]); g.fillStyle = gr; g.fillRect(0, 0, 16, 512);
    var t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  }
  scene.background = bgTexture(pal.bg);
  scene.fog = new Fog(0x03050c, 18, 46);

  /* ---------- cosmos: nebula clouds, energy ribbons, glowing orbs and light shafts ---------- */
  var uniNeb = { uTime: { value: 0 }, uA: { value: colA }, uB: { value: colB } };
  var nebula = new Mesh(new SphereGeometry(110, 48, 32), new ShaderMaterial({ uniforms: uniNeb, side: DoubleSide, transparent: true, depthWrite: false, blending: AdditiveBlending, fog: false,
    vertexShader: "varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform float uTime; uniform vec3 uA,uB; varying vec3 d;"
      + "float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}"
      + "float n(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}"
      + "float fbm(vec3 p){float v=0.,a=.5; for(int i=0;i<" + (tierName === "high" ? 5 : 3) + ";i++){v+=a*n(p); p*=2.03; a*=.5;} return v;}"
      + "void main(){ vec3 p=d*2.6+vec3(0.,uTime*.012,uTime*.008); float a=fbm(p+fbm(p*1.7)); float b=fbm(p*1.4+7.3);"
      + "vec3 c=uA*pow(smoothstep(.38,.85,a),2.)*.42 + uB*pow(smoothstep(.45,.9,b),2.)*.3; gl_FragColor=vec4(c,1.); }" }));
  scene.add(nebula);

  var uniRib = { uTime: { value: 0 } }, ribbons = [];
  for (var ri = 0; ri < 4; ri++) {
    var rpts = [];
    for (var rs = 0; rs < 90; rs++) { var ra = rs / 90 * Math.PI * 2, rrad = 2.1 + ri * 0.45 + Math.sin(ra * 3 + ri) * 0.18; rpts.push(new Vector3(Math.cos(ra) * rrad, Math.sin(ra * 2 + ri * 1.7) * 0.5, Math.sin(ra) * rrad)); }
    var rib = new Mesh(new TubeGeometry(new CatmullRomCurve3(rpts, true), 260, 0.012 + (ri % 2) * 0.006, 6, true), new ShaderMaterial({
      uniforms: { uTime: uniRib.uTime, uCol: { value: ri % 2 ? colB : colA }, uOff: { value: ri * 0.31 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "uniform float uTime,uOff; uniform vec3 uCol; varying vec2 v; void main(){ float t=fract(v.x*3.-uTime*.18+uOff); float a=pow(t,5.); gl_FragColor=vec4(uCol*(.12+a*5.),.12+a); }" }));
    rib.position.y = (ri - 1.5) * 1.55; rib.rotation.set((ri - 1.5) * 0.22, ri, (ri % 2 ? 1 : -1) * 0.18); scene.add(rib); ribbons.push(rib);
  }

  var glowTex = (function () { var c = document.createElement("canvas"); c.width = c.height = 128; var g = c.getContext("2d"), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.18, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new CanvasTexture(c); })();
  var orbGeo = new BufferGeometry(), ORB = tierName === "high" ? 90 : 45, op = new Float32Array(ORB * 3), os = new Float32Array(ORB * 3), orr = rng(77);
  for (var oi = 0; oi < ORB; oi++) { os[oi * 3] = orr() * 6.283; os[oi * 3 + 1] = 2.4 + orr() * 6; os[oi * 3 + 2] = orr(); }
  orbGeo.setAttribute("position", new BufferAttribute(op, 3)); orbGeo.setAttribute("aS", new BufferAttribute(os, 3));
  var orbs = new Points(orbGeo, new ShaderMaterial({ uniforms: { uTime: uniRib.uTime, uScale: uniStar.uScale, uA: { value: colA }, uB: { value: colB }, uMap: { value: glowTex } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: "attribute vec3 aS; uniform float uTime,uScale; uniform vec3 uA,uB; varying vec3 vC; void main(){ float a=aS.x+uTime*(.05+aS.z*.1); vec3 p=vec3(cos(a)*aS.y, mod(aS.z*11.+uTime*(.15+aS.z*.25),11.)-5.5, sin(a)*aS.y); vC=mix(uA,uB,step(.5,fract(aS.z*7.)))*1.8; vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=uScale*(.12+aS.z*.2)/(-mv.z); gl_Position=projectionMatrix*mv; }",
    fragmentShader: "uniform sampler2D uMap; varying vec3 vC; void main(){ float a=texture2D(uMap,gl_PointCoord).a*.75; gl_FragColor=vec4(vC,a); }" }));
  orbs.frustumCulled = false; scene.add(orbs);

  var shafts = [];
  for (var si = 0; si < 5; si++) {
    var sh = new Mesh(new CylinderGeometry(0.05, 0.9 + si * 0.12, HEIGHT * 2.2, 20, 1, true), new ShaderMaterial({ uniforms: { uCol: { value: si % 2 ? colB : colA } }, side: DoubleSide, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "uniform vec3 uCol; varying vec2 v; void main(){ float a=pow(v.y,1.6)*(1.-v.y)*.22; gl_FragColor=vec4(uCol*a,a); }" }));
    sh.position.set(Math.cos(si * 1.26) * 6.5, 2, Math.sin(si * 1.26) * 6.5); sh.rotation.z = (si - 2) * 0.12; scene.add(sh); shafts.push(sh);
  }
  function cosmos(t) {
    uniNeb.uTime.value = uniRib.uTime.value = t; nebula.rotation.y = t * 0.006;
    for (var i = 0; i < ribbons.length; i++) ribbons[i].rotation.y = t * (i % 2 ? -0.12 : 0.16) + i;
    for (var j = 0; j < shafts.length; j++) shafts[j].rotation.x = Math.sin(t * 0.22 + j) * 0.14;
  }

  /* ---------- post: bloom, then lens FX (chromatic aberration, vignette, grain) ---------- */
  var composer, bloom, fx, after;
  (function () {
    var rt = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: Q.msaa });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new Vector2(256, 256), 0.7, 0.55, 0.92); composer.addPass(bloom);
    after = new AfterimagePass(0.88); after.enabled = false; composer.addPass(after);
    fx = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uCA: { value: 0.0016 }, uGrain: { value: 0.018 }, uVig: { value: 0.62 },
        uHolo: { value: 0 }, uGlitch: { value: 0 }, uHue: { value: 0 }, uPix: { value: 0 }, uKal: { value: 0 }, uFish: { value: 0 }, uTherm: { value: 0 }, uEdge: { value: 0 }, uRes: { value: new Vector2(1280, 720) } },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "uniform sampler2D tDiffuse; uniform float uTime,uCA,uGrain,uVig,uHolo,uGlitch,uHue,uPix,uKal,uFish,uTherm,uEdge; uniform vec2 uRes; varying vec2 vUv;"
        + "float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}"
        + "vec3 hue(vec3 c,float a){ const vec3 k=vec3(.57735); float ca=cos(a),sa=sin(a); return c*ca+cross(k,c)*sa+k*dot(k,c)*(1.-ca); }"
        + "float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}"
        + "void main(){ vec2 uv=vUv; vec2 c0=uv-.5;"
        + "if(uFish>.01){ c0*=1.+uFish*dot(c0,c0)*2.4; uv=c0+.5; }"
        + "if(uKal>.02){ vec2 c=uv-.5; float a=atan(c.y,c.x),r=length(c); float n=6.,sg=6.28318/n; a=abs(mod(a,sg)-sg*.5); a+=uTime*.12*uKal; vec2 k=vec2(cos(a),sin(a))*r; uv=mix(uv,k+.5,min(1.,uKal)); }"
        + "if(uPix>1.){ vec2 b=vec2(uPix)/uRes; uv=(floor(uv/b)+.5)*b; }"
        + "float gs=0.; if(uGlitch>.01){ float tk=floor(uTime*9.); float band=floor(uv.y*26.+tk*3.7); float r=h(vec2(band,tk)); if(r>1.-.2*uGlitch) uv.x+=(h(vec2(band,3.+tk))-.5)*.14*uGlitch; gs=step(.78,h(vec2(tk,1.)))*.012*uGlitch; }"
        + "float d=dot(uv-.5,uv-.5); vec2 o=(uv-.5)*d*uCA*9.+vec2(gs,0.);"
        + "vec4 s=texture2D(tDiffuse,uv); vec3 col=vec3(texture2D(tDiffuse,uv+o).r,s.g,texture2D(tDiffuse,uv-o).b);"
        + "if(uEdge>.01){ vec2 px=1./uRes; float e=abs(lum(texture2D(tDiffuse,uv+vec2(px.x,0.)).rgb)-lum(texture2D(tDiffuse,uv-vec2(px.x,0.)).rgb))+abs(lum(texture2D(tDiffuse,uv+vec2(0.,px.y)).rgb)-lum(texture2D(tDiffuse,uv-vec2(0.,px.y)).rgb)); col=mix(col,col*.12+vec3(.25,.9,1.)*smoothstep(.02,.22,e)*2.2,uEdge); }"
        + "if(uTherm>.01){ float l=clamp(lum(col)*1.6,0.,1.); vec3 t=mix(vec3(0.,0.,.35),vec3(.7,0.,.55),smoothstep(0.,.3,l)); t=mix(t,vec3(1.,.45,0.),smoothstep(.3,.62,l)); t=mix(t,vec3(1.,1.,.75),smoothstep(.62,1.,l)); col=mix(col,t,uTherm); }"
        + "if(uHue>.0001) col=hue(col,uHue);"
        + "if(uHolo>.01){ float l=lum(col); vec3 hc=vec3(.35,.95,1.)*l*1.5+vec3(0.,.03,.05); col=mix(col,hc,uHolo*.8); col*=1.-uHolo*.22*(.5+.5*sin(uv.y*uRes.y*1.4-uTime*7.)); col*=1.-uHolo*.07*h(vec2(floor(uTime*22.),0.)); col+=uHolo*.1*vec3(.2,.8,1.)*smoothstep(.03,0.,abs(fract(uv.y*.7-uTime*.18)-.5)-.47); }"
        + "col*=1.-uVig*smoothstep(.08,.9,d*2.1); col+=(h(uv*vec2(1731.,977.)+fract(uTime))-.5)*uGrain; gl_FragColor=vec4(col,1.); }"
    });
    composer.addPass(fx); composer.addPass(new OutputPass());
  })();

  /* ---------- camera + controls ---------- */
  var controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.06; controls.enablePan = false;
  controls.minDistance = 2.6; controls.maxDistance = 34; controls.minPolarAngle = 0.25; controls.maxPolarAngle = Math.PI * 0.52;
  controls.autoRotate = !reduced; controls.autoRotateSpeed = 0.9; controls.rotateSpeed = 0.75; controls.zoomSpeed = 0.8;
  controls.target.copy(HOME_T);
  canvas.style.touchAction = coarse ? "pan-y" : "none";      // phones keep vertical page scroll; two-finger pinch still zooms
  var wheelZoom = false;                                      // plain wheel scrolls the page; Ctrl/pinch or the Zoom toggle zooms the model
  canvas.addEventListener("wheel", function (e) { if (!wheelZoom && !e.ctrlKey) e.stopImmediatePropagation(); }, { capture: true, passive: true });
  var fitDist = 16, userMoved = false, W = 0, H = 0;
  camera.position.set(0.0, 1.2, 16);

  function resize() {
    var r = root.getBoundingClientRect(); W = Math.max(2, r.width); H = Math.max(2, r.height);
    var dpr = Math.min(window.devicePixelRatio || 1, Q.dpr);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    composer.setPixelRatio(dpr); composer.setSize(W, H); bloom.resolution.set(W * dpr * 0.5, H * dpr * 0.5);
    camera.aspect = W / H; fx.uniforms.uRes.value.set(W * dpr, H * dpr);
    var f = camera.fov * Math.PI / 180, tn = Math.tan(f / 2);
    fitDist = Math.max(HEIGHT * 1.34 / (2 * tn), (RADIUS * 2 + 1.6) * 1.7 / (2 * tn * camera.aspect));
    camera.updateProjectionMatrix();
    uniStar.uScale.value = uniStream.uScale.value = H * dpr / (2 * tn);
    if (mirror) { var m = Q.mirror * dpr; mirror.getRenderTarget().setSize(Math.max(64, W * m * 0.5), Math.max(64, H * m * 0.5)); }
    if (!userMoved && !tour.on) { var o = camera.position.clone().sub(controls.target); o.setLength(fitDist * introK); camera.position.copy(controls.target).add(o); }
  }

  /* ---------- state ---------- */
  var tour = { on: false, t: 0, dur: 24000 }, introK = reduced ? 1 : 1.9, INTRO_MS = 3200, introT = reduced ? INTRO_MS : 0;
  var CYCLE_MS = 18000, manual = null, manualU = 0, manualTarget = 0, mode = "auto";
  var focusTween = null, focusIdx = -1, hoverIdx = -1, paused = false;
  var tourPos = new CatmullRomCurve3([[0, 0.8, 16], [7, -2.4, 9], [3.3, -3.1, 2.8], [-3.1, -1, 3.8], [-3.5, 1.6, 2.5], [2.5, 3, 3.9], [0.5, 5.6, 9.5], [0, 1.2, 16]].map(function (p) { return new Vector3(p[0], p[1], p[2]); }), false, "centripetal");
  var tourLook = new CatmullRomCurve3([[0, 0, 0], [0, -2.4, 0], [0, -3, 0], [0, -1, 0], [0, 1.5, 0], [0, 3, 0], [0, 2, 0], [0, 0, 0]].map(function (p) { return new Vector3(p[0], p[1], p[2]); }), false, "centripetal");
  var posts = [tubeA, tubeB];

  function forkAt(ms) {
    var c = ms % CYCLE_MS; if (c < 2000 || c > 17000) return -1;
    if (c < 8500) return smooth((c - 2000) / 6500) * 1.16;
    if (c < 10500) return 1.16;
    return (1 - smooth((c - 10500) / 6500)) * 1.16;
  }
  var forkY = 0, forkOn = 0;
  function applyPairs(ms, introP) {
    var f = (manual === null) ? forkAt(ms) : -1;
    for (var k = 0; k < N; k++) {
      var d = pdata[k], u = manual !== null ? manualU : (f < 0 ? 0 : smooth((f - d.pos) / 0.16));
      var amp = introP >= 1 ? 1 : smooth((introP * 1.5 - d.pos * 0.9) * 2.6);
      if (introP >= 1) { if (fxV.wave > 0.01) amp *= 1 + fxV.wave * (0.2 + 0.4 * Math.max(0, Math.sin(k * 0.62 - clock * 0.0055))); if (dissT0 > -1e8) amp *= dissMul(d.pos); }
      setPair(k, u, amp);
    }
    flush();
    var on = 0;
    if (f > 0.02 && f < 1.15 && manual === null) { on = 1; forkY = (Math.min(f, 1) - 0.5) * HEIGHT; }
    else if (manual !== null && manualU > 0.02 && manualU < 0.98) { on = 1; forkY = (manualU - 0.5) * HEIGHT; }
    forkOn += (on - forkOn) * 0.12;
    ring.visible = ring2.visible = forkOn > 0.03;
    if (ring.visible) {
      ring.position.y = ring2.position.y = forkY; ring.scale.setScalar(forkOn * (1 + 0.05 * Math.sin(ms * 0.01))); ring2.scale.setScalar(forkOn);
      ring.rotation.z = ms * 0.0016; ring2.rotation.z = -ms * 0.0022;
    }
    forkLight.intensity = forkOn * (5 + 1.5 * Math.sin(ms * 0.012)); forkLight.position.set(0, forkY, 0);
  }


  /* ---------- FX lab: smooth toggles (post shader, bloom, motion, wire) and one-shot triggers ---------- */
  var FX_LIST = [
    { k: "holo", l: "Hologram", g: "Look" }, { k: "edge", l: "Neon edges", g: "Look" }, { k: "thermal", l: "Thermal", g: "Look" },
    { k: "rainbow", l: "Rainbow", g: "Look" }, { k: "prism", l: "Prism", g: "Look" }, { k: "glitch", l: "Glitch", g: "Look" },
    { k: "pixel", l: "Pixel", g: "Look" }, { k: "kaleido", l: "Kaleido", g: "Look" }, { k: "fisheye", l: "Fisheye", g: "Look" },
    { k: "wire", l: "Wireframe", g: "Look" }, { k: "trails", l: "Trails", g: "Look" }, { k: "boost", l: "Overdrive", g: "Look" },
    { k: "wave", l: "Wave", g: "Motion" }, { k: "storm", l: "Particle storm", g: "Motion" }, { k: "beat", l: "Heartbeat", g: "Motion" },
    { k: "turbo", l: "Turbo spin", g: "Motion" }, { k: "slow", l: "Slow motion", g: "Motion" },
    { k: "shock", l: "Shockwave", g: "Trigger", t: 1 }, { k: "flash", l: "Flash", g: "Trigger", t: 1 }, { k: "quake", l: "Quake", g: "Trigger", t: 1 },
    { k: "vertigo", l: "Vertigo zoom", g: "Trigger", t: 1 }, { k: "dissolve", l: "Dissolve", g: "Trigger", t: 1 }, { k: "nova", l: "Supernova", g: "Trigger", t: 1 }
  ];
  var fxT = {}, fxV = {}; FX_LIST.forEach(function (f) { if (!f.t) { fxT[f.k] = 0; fxV[f.k] = 0; } });
  var streamT = 0, timeScale = 1, flashA = 0, quakeA = 0, qOff = new Vector3(), stormBoost = 0, glitchBurst = 0;
  var vert = { on: false, t0: 0, base: 0 }, dissT0 = -1e9, shocks = [], wireMats = [];
  var shockGeo = new TorusGeometry(1, 0.05, 10, 128);
  function addShock(delay, colr) {
    var m = new Mesh(shockGeo, new MeshBasicMaterial({ color: colr.clone().multiplyScalar(5), transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending }));
    m.rotation.x = Math.PI / 2; m.position.y = HOME_T.y; m.visible = false; scene.add(m); shocks.push({ m: m, t0: performance.now() + delay });
  }
  function fxStep(dt, instant) {
    if (!(dt > 0)) dt = 0;
    var k = instant ? 1 : Math.min(1, dt * 0.0062), key;
    for (key in fxT) fxV[key] += (fxT[key] - fxV[key]) * k;
    var u = fx.uniforms, now = performance.now();
    u.uHolo.value = fxV.holo; u.uEdge.value = fxV.edge; u.uTherm.value = fxV.thermal; u.uKal.value = fxV.kaleido; u.uFish.value = fxV.fisheye * 0.9;
    u.uPix.value = fxV.pixel > 0.02 ? 2 + fxV.pixel * 5 : 0; u.uHue.value = fxV.rainbow * clock * 0.0007;
    glitchBurst = Math.max(0, glitchBurst - dt * 0.0012);
    u.uGlitch.value = Math.min(1, fxV.glitch + glitchBurst); u.uCA.value = 0.0016 + fxV.prism * 0.011 + glitchBurst * 0.004;
    after.enabled = fxT.trails > 0.5 || fxV.trails > 0.05;
    flashA = Math.max(0, flashA - dt * 0.0016); stormBoost = Math.max(0, stormBoost - dt * 0.0005);
    var pb = Math.pow(0.5 + 0.5 * Math.sin(clock * 0.0105), 8), beat = fxV.beat * pb;
    bloom.strength = 0.7 + fxV.boost * 1.0 + flashA * 2.4 + beat * 0.55 + fxV.holo * 0.2;
    bloom.radius = 0.55 + fxV.boost * 0.3; renderer.toneMappingExposure = 0.82 + fxV.boost * 0.14 + flashA * 0.4;
    helix.scale.setScalar(1 + beat * 0.045);
    controls.autoRotateSpeed = 0.9 + fxV.turbo * 7;
    timeScale = 1 - fxV.slow * 0.78;
    streamT += dt * timeScale * (1 + fxV.storm * 6 + stormBoost * 9);
    /* shockwave rings */
    for (var i = shocks.length - 1; i >= 0; i--) {
      var sh = shocks[i], tt = (now - sh.t0) / 1700;
      if (tt < 0) continue;
      if (tt >= 1) { scene.remove(sh.m); sh.m.material.dispose(); shocks.splice(i, 1); continue; }
      sh.m.visible = true; sh.m.scale.setScalar(0.6 + smooth(tt) * 17); sh.m.material.opacity = (1 - tt) * (1 - tt) * 0.95;
    }
    /* vertigo (dolly zoom) */
    if (vert.on) {
      var vt = (now - vert.t0) / 2200;
      if (vt >= 1 || tour.on) { vert.on = false; camera.fov = 30; camera.updateProjectionMatrix(); var o2 = camera.position.clone().sub(controls.target); if (!tour.on) { o2.setLength(vert.base); camera.position.copy(controls.target).add(o2); } }
      else {
        camera.fov = 30 + 40 * Math.sin(Math.PI * vt) * Math.sin(Math.PI * vt); camera.updateProjectionMatrix();
        var o3 = camera.position.clone().sub(controls.target); o3.setLength(vert.base * Math.tan(15 * Math.PI / 180) / Math.tan(camera.fov * Math.PI / 360)); camera.position.copy(controls.target).add(o3);
      }
    }
  }
  function setWire(on) { wireMats.forEach(function (m) { m.wireframe = on; }); }
  function fxTrigger(name) {
    if (name === "shock") { addShock(0, colA); addShock(260, colB); }
    else if (name === "flash") { flashA = 1; glitchBurst = Math.max(glitchBurst, 0.25); }
    else if (name === "quake") { quakeA = 1; glitchBurst = 0.5; }
    else if (name === "vertigo") { if (!vert.on && !tour.on) { vert.on = true; vert.t0 = performance.now(); vert.base = camera.position.distanceTo(controls.target); } }
    else if (name === "dissolve") { dissT0 = performance.now(); }
    else if (name === "nova") { fxTrigger("shock"); fxTrigger("flash"); fxTrigger("quake"); stormBoost = 1; }
    wake();
  }
  function dissMul(pos) {
    var t = (performance.now() - dissT0) / 2800; if (t < 0 || t >= 1) return 1;
    var v = Math.max(0, Math.min(1, t * 1.5 - pos * 0.5)); return 1 - Math.sin(Math.PI * v) * 0.98;
  }

  /* ---------- palettes ---------- */
  function setPalette(key2) {
    if (!PALETTES[key2]) return; palKey = key2; pal = PALETTES[key2];
    colA.set(pal.a); colB.set(pal.b);
    tubeA.userData.mat.color.copy(colA); tubeB.userData.mat.color.copy(colB);
    paintNodes(); paintPulses();
    uniStream.uColA.value.copy(colA); uniStream.uColB.value.copy(colB);
    ringMat.emissive.set(pal.fork); forkLight.color.set(pal.fork);
    rim.color.set(pal.b).lerp(new Color(0xffffff), 0.25); under.color.set(pal.light);
    rings.forEach(function (r) { r.material.color.copy(colA).multiplyScalar(3); });
    if (scene.background && scene.background.dispose) scene.background.dispose();
    scene.background = bgTexture(pal.bg); draw();
    return pal.name;
  }

  /* ---------- pointer: hover tooltip data, click-to-focus ---------- */
  var ray = new Raycaster(), mouse = new Vector2(), ptr = { x: 0, y: 0, in: false }, lastRay = 0, downX = 0, downY = 0, downT = 0;
  function infoFor(pr) { var d = pdata[pr]; return { pair: pr, total: N, a: d.a, b: d.b, aName: BASE_NAME[d.a], bName: BASE_NAME[d.b], bonds: d.n, x: 0, y: 0 }; }
  function glow(pr, m) { var a = bases.instanceColor.array; for (var s = 0; s < 2; s++) { var i3 = (pr * 2 + s) * 3; a[i3] = baseColors[i3] * m; a[i3 + 1] = baseColors[i3 + 1] * m; a[i3 + 2] = baseColors[i3 + 2] * m; } bases.instanceColor.needsUpdate = true; }
  function setHover(pr) {
    if (pr === hoverIdx) return;
    if (hoverIdx >= 0 && hoverIdx !== focusIdx) glow(hoverIdx, 1);
    hoverIdx = pr; if (pr >= 0) glow(pr, 3.2);
    canvas.style.cursor = pr >= 0 ? "pointer" : "";
    if (ui.onHover) { var inf = pr >= 0 ? infoFor(pr) : null; if (inf) { inf.x = ptr.x; inf.y = ptr.y; } ui.onHover(inf); }
  }
  function pickPair() {
    mouse.set((ptr.x / W) * 2 - 1, -(ptr.y / H) * 2 + 1); ray.setFromCamera(mouse, camera);
    var hit = ray.intersectObject(bases, false)[0];
    return hit && hit.instanceId != null ? pairInfo[hit.instanceId].pair : -1;
  }
  canvas.addEventListener("pointermove", function (e) { var r = canvas.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.in = true; });
  canvas.addEventListener("pointerleave", function () { ptr.in = false; setHover(-1); });
  canvas.addEventListener("pointerdown", function (e) { downX = e.clientX; downY = e.clientY; downT = performance.now(); userMoved = true; if (tour.on) endTour(); if (cine.on) endCine(false); focusTween = null; });
  canvas.addEventListener("pointerup", function (e) {
    var r = canvas.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6 && performance.now() - downT < 400) { var pr = pickPair(); if (pr >= 0) focusPair(pr); else if (focusIdx >= 0) clearFocus(); }
  });
  canvas.addEventListener("dblclick", function () { reset(); });
  controls.addEventListener("change", function () { if (reduced || paused) draw(); });

  function focusPair(pr) {
    if (focusIdx >= 0 && focusIdx !== pr) glow(focusIdx, 1);
    focusIdx = pr; glow(pr, 3.6);
    var d = pdata[pr], to = new Vector3(0, (d.pos - 0.5) * HEIGHT, 0);
    var dirH = new Vector3(camera.position.x, 0, camera.position.z).normalize();
    var fd = 5.4 / Math.pow(Math.min(1, camera.aspect), 0.6);
    var toPos = to.clone().addScaledVector(dirH, fd); toPos.y += 0.7;
    focusTween = { t: 0, ft: controls.target.clone(), tt: to, fp: camera.position.clone(), tp: toPos };
    controls.autoRotate = false; if (ui.onFocus) ui.onFocus(infoFor(pr)); wake();
  }
  function clearFocus() { if (focusIdx >= 0) glow(focusIdx, 1); focusIdx = -1; if (ui.onFocus) ui.onFocus(null); controls.autoRotate = !reduced && !paused; }
  function reset() {
    clearFocus(); userMoved = false;
    var o = new Vector3(0.0, 0.08, 1).normalize();
    focusTween = { t: 0, ft: controls.target.clone(), tt: HOME_T.clone(), fp: camera.position.clone(), tp: HOME_T.clone().add(o.multiplyScalar(fitDist)) };
    wake();
  }
  function startTour() { clearFocus(); tour.on = true; tour.t = 0; controls.enabled = false; controls.autoRotate = false; focusTween = null; if (ui.onTour) ui.onTour(true); wake(); }
  function endTour() { if (!tour.on) return; tour.on = false; controls.enabled = true; controls.autoRotate = !reduced && !paused; var look = tourLook.getPoint(Math.min(1, tour.t)); controls.target.copy(look); if (ui.onTour) ui.onTour(false); }


  /* ---------- cinematic director: timed shots, cuts masked by flash/glitch, FX and mode driven per shot ---------- */
  var cine = { on: false, t: 0, idx: -1, saved: null, fired: [], total: 0 };
  function lerp(a, b, u) { return a + (b - a) * u; }
  function ioC(u) { u = u < 0 ? 0 : u > 1 ? 1 : u; return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  function eoE(u) { u = u < 0 ? 0 : u > 1 ? 1 : u; return u >= 1 ? 1 : 1 - Math.pow(2, -9 * u); }
  function eiE(u) { u = u < 0 ? 0 : u > 1 ? 1 : u; return u <= 0 ? 0 : Math.pow(2, 9 * u - 9); }
  var H2 = HEIGHT / 2;
  /* f(u) -> [angle, radius, y, targetY, fov, roll]; kf = fitDist (wide framing) */
  var SHOTS = [
    { d: 7000, n: "GENESIS", s: "Every system starts as a code", mode: "auto", fx: [],
      f: function (u, k) { var e = ioC(u); return [lerp(-.7, .5, e), k * lerp(1.55, .95, e), lerp(-H2 * 1.5, H2 * .1, e), lerp(-H2 * .7, 0, e), 30, 0]; } },
    { d: 7000, n: "ASCENT", s: "Climbing the double helix", mode: "auto", fx: ["trails"], ev: [[3500, "shock"]],
      f: function (u, k) { var e = ioC(u), r = Math.max(3.4, k * .34); return [lerp(.5, 4.7, e), r, lerp(-H2 * .95, H2 * .95, e), lerp(-H2 * .95, H2 * .95, e) + 1.1, 44, .14 * Math.sin(Math.PI * u)]; } },
    { d: 6500, n: "DESCENT", s: "Straight down the spine", mode: "auto", fx: ["prism", "turbo"], ev: [[2600, "flash"]],
      f: function (u, k) { var e = ioC(u), r = lerp(Math.max(3.2, k * .3), k * .62, eoE(u)); return [lerp(4.7, .9, e), r, lerp(H2 * .95, -H2 * .9, e), lerp(H2 * .95, -H2 * .9, e) - 1.2, 50, .3 * Math.sin(Math.PI * u) * (u < .5 ? 1 : -1)]; } },
    { d: 6000, n: "DOLLY ZOOM", s: "The world stretches, the subject stays", mode: "auto", fx: ["holo"],
      f: function (u, k) { var e = ioC(u), r0 = k * .55, r = lerp(r0, k * 1.7, e), c = r0 * Math.tan(35 * Math.PI / 180), fov = 2 * Math.atan(c / r) * 180 / Math.PI; return [lerp(.3, .75, e), r, H2 * .08, 0, fov, 0]; } },
    { d: 7000, n: "UNZIP", s: "Two strands, three hydrogen bonds at a time", mode: "open", fx: ["holo", "edge"], ev: [[900, "shock"], [3600, "shock"]],
      f: function (u, k) { var e = ioC(u); return [lerp(.6, 3.4, e), k * lerp(.74, .4, e), lerp(-H2 * .25, H2 * .3, e), lerp(-H2 * .2, H2 * .1, e), 34, .05 * Math.sin(2 * Math.PI * u)]; } },
    { d: 7000, n: "INSIDE", s: "Fly the axis of the helix", mode: "closed", fx: ["wave", "prism"], up: "radial",
      f: function (u, k) { var e = ioC(u), y = lerp(H2 * .95, -H2 * .95, e); return [lerp(0, 9.4, e), .36, y, y - 1.6, 82, 0]; } },
    { d: 8200, n: "SUPERNOVA", s: "marketerr · Helix", mode: "auto", fx: ["boost", "beat", "rainbow"], ev: [[500, "nova"], [2800, "shock"], [4200, "flash"]],
      f: function (u, k) { var e = eiE(u) * .35 + ioC(u) * .65; return [lerp(.8, -1.6, e), k * lerp(.5, 2.15, e), lerp(-H2 * .1, H2 * .45, e), lerp(0, H2 * .1, e), lerp(32, 26, e), 0]; } }
  ];
  SHOTS.forEach(function (sh) { cine.total += sh.d; });
  var cinePos = new Vector3(), cineTgt = new Vector3(), cineUp = new Vector3();
  function cineShot(i) {
    var sh = SHOTS[i]; cine.idx = i; cine.fired = [];
    api.clearFx(); sh.fx.forEach(function (k) { api.setFx(k, true); });
    api.setMode(sh.mode);
    if (i > 0) { flashA = Math.max(flashA, .6); glitchBurst = Math.max(glitchBurst, .4); }
    var done = 0; for (var q = 0; q < i; q++) done += SHOTS[q].d;
    if (ui.onShot) ui.onShot({ i: i, n: SHOTS.length, title: sh.n, sub: sh.s, at: done / cine.total, len: sh.d / cine.total });
  }
  function startCine() {
    if (cine.on) return; if (tour.on) endTour(); clearFocus(); focusTween = null;
    cine.saved = { fx: api.fxState(), mode: mode, paused: paused, fov: camera.fov };
    cine.on = true; cine.t = 0; var skip = /[?&]cineat=(\d+)/.exec(location.search); if (skip) cine.t = Math.min(+skip[1] * 1000, cine.total - 500); controls.enabled = false; controls.autoRotate = false; paused = false; userMoved = true;
    if (ui.onCine) ui.onCine(true); cineShot(0); wake();
  }
  function endCine(natural) {
    if (!cine.on) return; cine.on = false; controls.enabled = true;
    api.clearFx(); var sv = cine.saved; if (sv) { for (var kk in sv.fx) if (sv.fx[kk]) api.setFx(kk, true); api.setMode(sv.mode); }
    camera.fov = 30; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.rotation.z = 0;
    controls.autoRotate = !reduced && !paused; controls.target.copy(cineTgt);
    if (ui.onCine) ui.onCine(false); reset(); wake();
  }
  function cineStep(dt) {
    cine.t += dt; var acc = 0, i = 0;
    for (; i < SHOTS.length; i++) { if (cine.t < acc + SHOTS[i].d) break; acc += SHOTS[i].d; }
    if (i >= SHOTS.length) { endCine(true); return; }
    if (i !== cine.idx) cineShot(i);
    var sh = SHOTS[i], lt = cine.t - acc, u = lt / sh.d;
    (sh.ev || []).forEach(function (e, n) { if (!cine.fired[n] && lt >= e[0]) { cine.fired[n] = 1; fxTrigger(e[1]); } });
    var c = sh.f(u, fitDist);
    cinePos.set(HOME_T.x + Math.sin(c[0]) * c[1], HOME_T.y + c[2], HOME_T.z + Math.cos(c[0]) * c[1]);
    cineTgt.set(HOME_T.x, HOME_T.y + c[3], HOME_T.z);
    camera.position.copy(cinePos);
    if (sh.up === "radial") camera.up.set(Math.sin(c[0]), 0, Math.cos(c[0])); else camera.up.set(0, 1, 0);
    camera.lookAt(cineTgt); if (c[5]) camera.rotateZ(c[5]);
    controls.target.copy(cineTgt);
    if (Math.abs(camera.fov - c[4]) > .01) { camera.fov = c[4]; camera.updateProjectionMatrix(); }
    if (ui.onCineProgress) ui.onCineProgress(cine.t / cine.total);
  }

  /* ---------- loop ---------- */
  var raf = 0, visible = true, last = 0, clock = 0, frames = 0, acc = 0, steppedDown = 0, postT = 0;
  function draw() {
    cosmos(clock * 0.001); uniStar.uTime.value = clock * 0.001; uniStream.uTime.value = streamT * 0.001; fx.uniforms.uTime.value = clock * 0.001;
    composer.render();
  }
  function stepDown() {
    if (steppedDown >= 3) return; steppedDown++;
    if (steppedDown === 1) { Q.dpr = Math.max(1, Q.dpr * 0.75); }
    else if (steppedDown === 2) { if (mirror) { mirror.visible = false; } stream.geometry.setDrawRange(0, Math.floor(Q.stream * 0.4)); Q.dpr = Math.max(1, Q.dpr * 0.85); }
    else { bloom.enabled = false; fx.uniforms.uGrain.value = 0; Q.dpr = 1; }
    resize();
  }
  function frame(ts) {
    raf = 0;
    if (!visible || document.hidden) return;
    var rdt = Math.min(250, ts - last || 16), dt = Math.min(48, rdt); last = ts; if (!paused) clock += dt * timeScale;
    frames++; acc += dt;
    if (frames === 80) { if (acc / frames > 27) stepDown(); frames = 0; acc = 0; if (steppedDown >= 3 || clock > 12000) frames = -1e9; }

    var ip = Math.min(1, introT / INTRO_MS);
    if (ip < 1) {
      introT += rdt; ip = Math.min(1, introT / INTRO_MS);
      var g = smooth(ip * 1.25);
      posts.forEach(function (m) { var c = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(c * g / 3) * 3); });
      introK = 1 + 0.9 * (1 - smooth(ip));
      if (!userMoved) { var o = camera.position.clone().sub(controls.target); o.setLength(fitDist * introK); camera.position.copy(controls.target).add(o); }
    } else if (posts[0].geometry.drawRange.count !== Infinity) { posts.forEach(function (m) { m.geometry.setDrawRange(0, Infinity); }); introK = 1; }

    if (manual !== null) manualU += (manualTarget - manualU) * Math.min(1, dt * 0.004);
    applyPairs(clock, ip);
    pulses.visible = ip >= 1; if (pulses.visible) { postT += dt; placePulses(clock * 0.001, smooth(postT / 900)); }

    rings.forEach(function (r, i) { var ph = ((clock * 0.00028) + i / 3) % 1; r.scale.setScalar(1.5 + ph * 8.5); r.material.opacity = (1 - ph) * (1 - ph) * 0.5 * smooth(ip); });
    stars.rotation.y = clock * 0.000012;

    camera.position.sub(qOff); qOff.set(0, 0, 0);
    fxStep(dt, false);
    if (cine.on) { cineStep(dt); }
    else if (tour.on) {
      tour.t += dt / tour.dur; var tt = smooth(Math.min(1, tour.t));
      camera.position.copy(tourPos.getPoint(tt)); controls.target.copy(tourLook.getPoint(tt)); camera.lookAt(controls.target);
      if (tour.t >= 1) endTour();
    } else {
      if (focusTween) {
        focusTween.t += dt / 1000; var e = smooth(focusTween.t);
        controls.target.lerpVectors(focusTween.ft, focusTween.tt, e); camera.position.lerpVectors(focusTween.fp, focusTween.tp, e);
        if (focusTween.t >= 1) focusTween = null;
      }
      controls.update();
    }
    if (quakeA > 0.002) { quakeA *= Math.pow(0.0025, dt / 1000); qOff.set((Math.random() - 0.5) * 0.5 * quakeA, (Math.random() - 0.5) * 0.4 * quakeA, (Math.random() - 0.5) * 0.3 * quakeA); camera.position.add(qOff); }
    if (!coarse && !drag() && ptr.in && ts - lastRay > 60) { lastRay = ts; setHover(pickPair()); }
    draw();
    raf = requestAnimationFrame(frame);
  }
  function drag() { return false; }
  function wake() { if (reduced || paused) { draw(); } start(); }
  function start() { if (!raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; canvas.remove(); if (ui.fallback) ui.fallback(); });
  addEventListener("resize", function () { resize(); draw(); });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); }, { threshold: 0.02 }).observe(root);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) start(); });

  if (!reduced) posts.forEach(function (m) { m.geometry.setDrawRange(0, 0); });
  if (reduced) { applyPairs(0, 1); pulses.visible = false; } else applyPairs(0, 0.0001);
  resize(); draw(); start();

  wireMats = [tubeA.userData.mat, tubeB.userData.mat, nodes.material, bases.material, links.material, hbonds.material].filter(Boolean);

  /* ---------- public api for the page's controls ---------- */
  var api = {
    seq: seq, pairs: N, tier: function () { return tierName + (steppedDown ? " (adaptive -" + steppedDown + ")" : ""); },
    palettes: Object.keys(PALETTES).map(function (k) { return { key: k, name: PALETTES[k].name }; }),
    setPalette: setPalette, nextPalette: function () { var ks = Object.keys(PALETTES); return setPalette(ks[(ks.indexOf(palKey) + 1) % ks.length]); },
    setMode: function (m) {
      mode = m;
      if (m === "auto") { manual = null; manualU = 0; manualTarget = 0; }
      else { manual = true; manualTarget = m === "open" ? 1 : 0; if (reduced) { manualU = manualTarget; applyPairs(0, 1); draw(); } }
      wake(); return mode;
    },
    getMode: function () { return mode; },
    togglePause: function () { paused = !paused; controls.autoRotate = !paused && !reduced && !tour.on && focusIdx < 0; if (!paused) start(); return paused; },
    cine: function () { if (cine.on) endCine(false); else startCine(); return cine.on; }, cineOn: function () { return cine.on; }, cineStop: function () { endCine(false); },
    tour: function () { if (tour.on) { endTour(); } else startTour(); return tour.on; },
    focus: focusPair, reset: reset, setWheelZoom: function (v) { wheelZoom = !!v; return wheelZoom; },
    snapshot: function (cb) { draw(); canvas.toBlob(cb, "image/png"); },
    fps: function () { return steppedDown; },
    fxList: FX_LIST,
    fxState: function () { var o = {}; for (var kk in fxT) o[kk] = fxT[kk] > 0.5; return o; },
    setFx: function (name, on) { if (!(name in fxT)) return false; fxT[name] = on ? 1 : 0; if (name === "wire") setWire(!!on); if (reduced) { fxStep(16, true); draw(); } else wake(); return !!on; },
    toggleFx: function (name) { return api.setFx(name, !(fxT[name] > 0.5)); },
    trigger: fxTrigger,
    clearFx: function () { for (var kk in fxT) api.setFx(kk, false); },
    randomFx: function () {
      var tg = FX_LIST.filter(function (f) { return !f.t; }), picks = [], n = 3;
      api.clearFx(); while (picks.length < n) { var f = tg[Math.floor(Math.random() * tg.length)]; if (picks.indexOf(f.k) < 0 && !(f.k === "slow" || f.k === "pixel" && picks.length > 0)) picks.push(f.k); }
      picks.forEach(function (k2) { api.setFx(k2, true); }); return picks;
    }
  };
  if (ui.onReady) ui.onReady(api);
  return api;
}
