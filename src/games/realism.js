/* High-detail scenery: procedural ground, curved grass, leaf-card trees, sculpted rocks, ridges, sword trail, damage numbers. */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { time, toon } from './gfx.js';
import { surface } from './surface.js';
import { NOISE, plan } from './noise.js';
import { relieve, PICK, LAY } from './relief.js';

const rnd = (a, b) => a + Math.random() * (b - a);
export { NOISE, plan };

/* adds world position to a material and lets `code` change diffuseColor (and roughness on PBR) */
/* 0 to 1: how much snow lies on the meadow. Paths and hollows stay thinner. */
export const snowfall = { value: 0 };
export function worldShade(m, key, code, rough) {
  const kind = /^bark/.test(key) ? 1 : /^rock/.test(key) ? 2 : key === 'stone' || key === 'paving' ? 2 : key === 'meadow' ? 2 : m.userData.kind || 0;
  m.onBeforeCompile = (s) => {
    if (m.isMeshToonMaterial) surface(s, 'world', kind);
    s.vertexShader = 'varying vec3 mkW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 mkP = vec4(transformed, 1.);\n #ifdef USE_INSTANCING\n mkP = instanceMatrix * mkP;\n #endif\n mkW = (modelMatrix * mkP).xyz;');
    s.fragmentShader = 'varying vec3 mkW;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + code);
    if (rough) s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough);
  };
  m.customProgramCacheKey = () => 'mkw-' + key;
  return m;
}

const GROUND = {
  meadow: `vec2 p = rlP; float tex = mkTexOn;
    float big = mkF(p * .045), mid = mkF(p * .28 + 9.), fine = mkN(p * 9.) * .5 + mkN(p * 23.) * .5;
    diffuseColor.rgb *= mix(vec3(.72,.92,.72), vec3(1.16,1.08,.82), smoothstep(.3,.7,big));
    float path = rlM.x, cob = rlM.y; vec3 pl = rlPl;
    if (tex > .5 && path < .99 && cob < .99) { ${PICK.turf} diffuseColor.rgb *= .5 + tx.a * 1.12; fine = mix(fine, tx.a, .5); ${LAY('turf', '1.')} }
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42,.3,.16) * (.85 + fine * .35), path * .8);
    if (tex > .5 && path > .01 && cob < .99) { ${PICK.path} diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.45,.33,.19), vec3(.56,.5,.42), smoothstep(.45, .75, tx.r)) * (.42 + tx.a * 1.05), path * .92); ${LAY('path', 'path')} }
    else { float peb = mkN(p * 14.); diffuseColor.rgb *= 1. + path * mkOn * (step(.78, peb) * .5 - step(peb, .16) * .25); }
    if (cob > .01) { float ra = length(p); vec3 st;
      if (tex > .5) { ${PICK.stone} st = mix(vec3(.5,.45,.4), vec3(.72,.67,.6), mkH(cell.xy)); if (ra < 9.) st *= mix(vec3(1.), vec3(1.08,.9,.72), step(.5, fract(ra * .27))); st *= .34 + tx.a * 1.12; float low = smoothstep(.5, .24, tx.r); st = mix(st, mix(vec3(.3,.26,.2), vec3(.22,.3,.13), smoothstep(.45, .65, mkN(p * .7 + 5.))) * (.55 + tx.a * .9), low); ${LAY('stone', 'cob')} }
      else { vec2 q = ra < 9. ? vec2(atan(p.y, p.x) * (floor(ra / .62) * .62 + .4) * 1.35, ra / .62) : p * 1.5; q.x += step(1., mod(q.y, 2.)) * .5; vec2 cc = floor(q), cf = fract(q) - .5; float ed = max(abs(cf.x) * .92, abs(cf.y)) + (mkN(p * 9.) - .5) * .09; st = mix(vec3(.5,.45,.4), vec3(.72,.67,.6), mkH(cc)) * (.86 + fine * .28); if (ra < 9.) st *= mix(vec3(1.), vec3(1.08,.9,.72), step(.5, fract(ra * .27))); st *= mix(.52, 1., smoothstep(.5, .4, ed)) * (1. + smoothstep(.42, .3, ed) * .08); }
      diffuseColor.rgb = mix(diffuseColor.rgb, st, cob); }
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.3,.19,.11) * (.7 + .5 * smoothstep(-.5, .8, sin((p.y * .98 + p.x * .2) * 5.24))) * (.85 + fine * .3), smoothstep(.3, .7, pl.b));
    diffuseColor.rgb *= .86 + mid * .2 + (fine - .5) * .22; diffuseColor.rgb *= 1. - .5 * rlS;
    float lie = mkSnow * smoothstep(0., .34, mkSnow * 1.15 - (1. - mid) * .55 - path * .3);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5,.67,1.04) * (.8 + fine * .14 + mid * .26), clamp(lie, 0., .95)); rlG *= 1. - clamp(lie, 0., .8);
    diffuseColor.rgb *= 1. - .24 * smoothstep(.5, .66, mkF(p * .022 + mkT * vec2(.02, .012)));`,
  stone: `vec2 p = rlP * .55; p.x += step(1., mod(p.y, 2.)) * .5;
    vec2 c = floor(p), f = fract(p); float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)) + (mkN(p * 7.) - .5) * .06;
    diffuseColor.rgb *= (.75 + mkH(c) * .45) * (.8 + mkF(p * 4.) * .42);
    if (mkTexOn > .5 && rlUp.y > .8) { ${PICK.stone} diffuseColor.rgb *= .3 + tx.a * 1.2; diffuseColor.rgb *= mix(.42, 1., smoothstep(.24, .55, tx.r)) * (1. - .55 * rlS); ${LAY('stone', '1.')} }
    else { diffuseColor.rgb *= mix(.35, 1., smoothstep(.015, .07, e)); diffuseColor.rgb *= 1. + smoothstep(.12, .03, e) * step(.03, e) * .35; }
    diffuseColor.rgb *= 1. - smoothstep(.035, 0., abs(mkF(p * 1.7) - .5)) * .45;`,
  paving: `vec2 p = rlP * .8; vec2 c = floor(p), f = fract(p); float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y));
    if (mkTexOn > .5 && rlUp.y > .8) { ${PICK.stone} diffuseColor.rgb *= (.9 + mkH(cell.xy) * .16) * (.42 + tx.a * 1.08) * mix(.55, 1., smoothstep(.22, .55, tx.r)) * (1. - .5 * rlS); ${LAY('stone', '1.')} }
    else diffuseColor.rgb *= (.9 + mkH(c) * .16) * (.9 + mkF(p * 6.) * .2) * mix(.68, 1., smoothstep(.01, .045, e));`,
  hall: `if (mkTexOn > .5 && rlUp.y > .8) { ${PICK.stone} float r = length(mkW.xz - vec2(1200., 0.)); diffuseColor.rgb *= (.8 + mkH(cell.xy) * .34) * (.42 + tx.a * 1.1) * mix(.38, 1., smoothstep(.22, .55, tx.r)) * (1. - .5 * rlS) * mix(1.12, .86, smoothstep(4., 17., r)); ${LAY('stone', '1.')} }`,
  arena: `vec2 p = mkW.xz; float r = length(p);
    vec2 h = p * .7; vec2 q = vec2(h.x * 1.1547, h.y + h.x * .57735); vec2 f = abs(fract(q) - .5);
    float line = smoothstep(.46, .5, max(f.x, f.y));
    diffuseColor.rgb *= .78 + mkF(p * .8) * .4; diffuseColor.rgb += vec3(.12,.5,.75) * line * (.25 + .3 * pow(.5 + .5 * sin(r * .55 - mkT * 2.4), 6.));`,
  night: `diffuseColor.rgb *= .75 + mkF(mkW.xz * .5) * .5;`,
};
/* bent: for the close-meshed piece of ground around Aiko (relief.js) */
export function groundMaterial(color, kind, bent) {
  const pbr = kind === 'arena' || kind === 'night';
  const m = pbr ? new THREE.MeshStandardMaterial({ color, roughness: kind === 'arena' ? .32 : .55, metalness: kind === 'arena' ? .55 : .2 }) : toon({ color }, false, .03);
  worldShade(m, kind, GROUND[kind === 'lane' ? 'paving' : kind], kind === 'night' ? 'roughnessFactor = mix(.16, .85, smoothstep(.34, .58, mkF(mkW.xz * .11)));' : null);
  if (kind === 'meadow' || kind === 'stone' || kind === 'paving' || kind === 'lane' || kind === 'hall') { const inner = m.onBeforeCompile; m.onBeforeCompile = (s) => { inner(s); relieve(s, kind, bent); }; if (bent) m.customProgramCacheKey = () => 'mkw-bent-' + kind; }
  if (kind === 'meadow') { const inner = m.onBeforeCompile; m.onBeforeCompile = (s) => { inner(s); s.uniforms.mkT = time; s.uniforms.mkSnow = snowfall; s.fragmentShader = 'uniform float mkSnow, mkT;\n' + s.fragmentShader; }; }
  if (kind === 'arena') { const inner = m.onBeforeCompile; m.onBeforeCompile = (s) => { inner(s); s.uniforms.mkT = time; s.fragmentShader = 'uniform float mkT;\n' + s.fragmentShader; }; }
  return m;
}

/* one curved, tapered blade with a dark root and a light tip */
function bladeGeometry() {
  const pos = [], col = [], idx = [], n = 4;
  for (let i = 0; i <= n; i++) {
    const t = i / n, w = .065 * (1 - t * t) + .004, y = t * .5, z = t * t * .2;
    pos.push(-w, y, z, w, y, z); const l = .5 + t * .85; col.push(l * .85, l, l * .7, l * .85, l, l * .7);
    if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const nr = g.attributes.normal; for (let i = 0; i < nr.count; i++) nr.setXYZ(i, 0, 1, 0); /* lit like the ground, so it never goes black */
  return g;
}

export const heroPos = { value: new THREE.Vector3(999, 0, 999) };
/* grass keeps out of the strip between two points while a set is standing there; a negative width switches it off */
export const clearing = { line: { value: new THREE.Vector4() }, wide: { value: -9 } };
export function makeGrass(radius, clumps, inner = 3, skip = null) {
  const m = toon({ color: '#8fd45a', vertexColors: true, side: THREE.DoubleSide }, false, .04);
  m.onBeforeCompile = (s) => {
    surface(s, 'leaf'); s.uniforms.time = time; s.uniforms.heroPos = heroPos; s.uniforms.clearLine = clearing.line; s.uniforms.clearWide = clearing.wide;
    s.vertexShader = 'uniform float time, clearWide; uniform vec3 heroPos; uniform vec4 clearLine;\n' + NOISE + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz; float h = position.y / .5, k = h * h; vColor.rgb *= 1. - .24 * smoothstep(.5, .66, mkF(root.xz * .022 + time * vec2(.02, .012)));
      float gust = sin(time * 1.6 + root.x * .22 + root.z * .17) * .5 + sin(time * 3.3 + root.x * .9 + root.z * .7) * .18;
      transformed.x += gust * k * .28; transformed.z += cos(time * 1.2 + root.z * .3) * k * .1;
      vec2 away = root.xz - heroPos.xz; float d = length(away);
      float push = smoothstep(1.3, 0., d) * step(heroPos.y, .8);
      vec2 dir = away / max(d, .05);
      mat2 inv = mat2(instanceMatrix[0].x, instanceMatrix[2].x, instanceMatrix[0].z, instanceMatrix[2].z);
      vec2 loc = inv * dir; transformed.xz += normalize(loc + 1e-4) * push * k * .5; transformed.y -= push * k * .28;
      vec2 cl = clearLine.zw - clearLine.xy; float cu = clamp(dot(root.xz - clearLine.xy, cl) / max(dot(cl, cl), 1e-4), 0., 1.); transformed *= smoothstep(clearWide, clearWide + .35, distance(root.xz, clearLine.xy + cl * cu));`);
  };
  m.customProgramCacheKey = () => 'mkgrass';
  const per = 5, mesh = new THREE.InstancedMesh(bladeGeometry(), m, clumps * per), o = new THREE.Object3D(), c = new THREE.Color();
  let n = 0;
  for (let i = 0; i < clumps; i++) {
    let x, z, tries = 0; do { const a = rnd(0, 6.283), d = Math.sqrt(rnd(inner * inner, radius * radius)); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (skip && skip(x, z) && ++tries < 9); const patch = Math.sin(x * .13) * Math.cos(z * .11);
    for (let j = 0; j < per; j++) {
      o.position.set(x + rnd(-.22, .22), 0, z + rnd(-.22, .22)); o.rotation.set(rnd(-.18, .18), rnd(0, 6.28), rnd(-.18, .18)); o.scale.set(1, rnd(.45, 1) + patch * .3, 1); o.updateMatrix();
      mesh.setMatrixAt(n, o.matrix); c.setHSL(.25 + patch * .05 + rnd(-.015, .015), .1, .5 + rnd(-.05, .08)); c.offsetHSL(0, 0, .42); mesh.setColorAt(n++, c);
    }
  }
  mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.userData.grass = true; return mesh;
}

function leafTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < 90; i++) {
    const a = rnd(0, 6.28), d = Math.sqrt(Math.random()) * 98, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, r = rnd(17, 30), l = 62 + Math.round((128 - y) * .22 + rnd(-8, 12));
    g.save(); g.translate(x, y); g.rotate(a + rnd(-.6, .6)); g.fillStyle = `hsl(0,0%,${Math.min(100, l + 12)}%)`;
    g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(0, -r * .62, r, 0); g.quadraticCurveTo(0, r * .62, -r, 0); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-r, 0); g.lineTo(r * .8, 0); g.stroke(); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

let treeKit;
function kit() {
  if (treeKit) return treeKit;
  const map = leafTexture();
  const leafMat = (color) => {
    const m = toon({ color, map, alphaTest: .45, side: THREE.DoubleSide, vertexColors: true }, false, .3);
    m.onBeforeCompile = (s) => {
      surface(s, 'leaf'); s.uniforms.time = time;
      s.vertexShader = 'uniform float time;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float ph = modelMatrix[3].x + modelMatrix[3].z;
        transformed.x += sin(time * 1.4 + ph + position.y * 1.7) * .07 * position.y * .4 + sin(time * 4.1 + position.z * 5.) * .025;
        transformed.y += sin(time * 3.2 + position.x * 4.) * .02;`);
      /* keep the sphere-like normals on back faces so canopies shade softly */
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize(vNormal);')
        /* leaves right in front of the camera thin out, so a tree never hides the fight */
        .replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\n float mkNear = length(vViewPosition); if (mkNear < 5.5 && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) > smoothstep(2.2, 5.5, mkNear)) discard;');
    };
    m.customProgramCacheKey = () => 'mkleaf2';
    return m;
  };
  const canopy = () => {
    const parts = [], lumps = [[0, 3.7, 0, 1.5], [1.05, 3.05, .3, 1], [-.95, 3.15, -.35, 1.05], [.1, 3.05, -1, .9], [-.15, 2.95, 1.05, .9], [.15, 4.75, .1, .95]];
    const v = new THREE.Vector3(), o = new THREE.Object3D();
    for (const [cx, cy, cz, r] of lumps) for (let i = 0; i < Math.round(30 * r); i++) {
      const q = new THREE.PlaneGeometry(.95, .95); v.randomDirection(); o.position.set(cx + v.x * r * .82, cy + v.y * r * .7, cz + v.z * r * .82); o.rotation.set(rnd(-1, 1), rnd(0, 6.28), rnd(-1, 1)); o.updateMatrix(); q.applyMatrix4(o.matrix);
      const p = q.attributes.position, nr = q.attributes.normal, col = [], n = new THREE.Vector3();
      for (let j = 0; j < p.count; j++) { n.set(p.getX(j) - cx * .5, p.getY(j) - 3.1, p.getZ(j) - cz * .5).normalize(); nr.setXYZ(j, n.x, n.y, n.z); const l = Math.min(1.15, Math.max(.5, .55 + (p.getY(j) - 2.2) * .24)); col.push(l, l, l); }
      q.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); parts.push(q);
    }
    return mergeGeometries(parts);
  };
  const limb = (r0, r1, len, x, y, z, rx, rz) => { const g = new THREE.CylinderGeometry(r1, r0, len, 9, 4); g.translate(0, len / 2, 0); g.rotateX(rx); g.rotateZ(rz); g.translate(x, y, z); return g; };
  const trunk = mergeGeometries([limb(.34, .17, 3.2, 0, 0, 0, 0, 0), limb(.13, .05, 1.5, 0, 1.8, 0, .1, -.8), limb(.12, .05, 1.4, 0, 2.2, 0, -.6, .7), limb(.55, .2, .5, 0, -.08, 0, 0, 0)]);
  const bark = worldShade(toon({ color: '#8a5f43' }, false, .12), 'bark', 'diffuseColor.rgb *= .72 + mkF(vec2((mkW.x + mkW.z) * 11., mkW.y * 2.2)) * .6;');
  treeKit = { canopies: [canopy(), canopy(), canopy()], trunk, bark, green: ['#5fae45', '#3f9457', '#7fbb42'].map(leafMat), pink: ['#ff9ec4', '#ffb8d2'].map(leafMat) };
  return treeKit;
}
export function makeTree(pink) {
  const k = kit(), g = new THREE.Group(), pick = (a) => a[Math.floor(Math.random() * a.length)];
  const t = new THREE.Mesh(k.trunk, k.bark), c = new THREE.Mesh(pick(k.canopies), pick(pink ? k.pink : k.green));
  t.castShadow = t.receiveShadow = c.castShadow = c.receiveShadow = true; g.add(t, c); return g;
}

let rocks;
export function makeRock(tint = '#8f93a0', moss = true) {
  if (!rocks) {
    rocks = [0, 1, 2, 3].map(() => {
      const ico = new THREE.IcosahedronGeometry(.55, 12); ico.deleteAttribute('uv'); ico.deleteAttribute('normal'); const g = mergeVertices(ico, 1e-4), p = g.attributes.position, v = new THREE.Vector3(), seed = [rnd(0, 9), rnd(0, 9), rnd(0, 9)];
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i); const n = v.clone().normalize();
        const bump = Math.sin(n.x * 2.6 + seed[0]) * Math.sin(n.y * 3.1 + seed[1]) * Math.sin(n.z * 2.2 + seed[2]) * .28 + Math.sin(n.x * 7 + seed[1]) * Math.sin(n.z * 8 + seed[0]) * .05;
        v.multiplyScalar(1 + bump); v.y = Math.max(v.y, -.3); p.setXYZ(i, v.x, v.y, v.z);
      }
      g.computeVertexNormals(); return g;
    });
  }
  const m = worldShade(toon({ color: tint }, false, .14), 'rock' + (moss ? 1 : 0), 'diffuseColor.rgb *= .7 + mkF(mkW.xz * 2.6 + mkW.y * 3.) * .6;' + (moss ? ' diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12,.3,.05), smoothstep(.55, .85, mkF(mkW.xz * 1.3) + mkW.y * .25) * .75);' : ''));
  const r = new THREE.Mesh(rocks[Math.floor(Math.random() * 4)], m); r.castShadow = r.receiveShadow = true; return r;
}

/* layered mountain ridges with snow and haze, replacing flat cones */
export function makeRidges(scene) {
  for (const [radius, height, color, snow] of [[150, 26, '#4f6f8f', .72], [195, 52, '#7d98bd', .55]]) {
    const g = new THREE.CylinderGeometry(radius, radius, 1, 360, 8, true), p = g.attributes.position, col = [], base = new THREE.Color(color), white = new THREE.Color('#eef4ff'), c = new THREE.Color(), s = rnd(0, 9);
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i)), t = p.getY(i) + .5;
      const peak = .35 + Math.abs(Math.sin(a * 5 + s)) * .3 + Math.abs(Math.sin(a * 11 + s * 2)) * .22 + Math.abs(Math.sin(a * 29 + s)) * .1 + Math.abs(Math.sin(a * 61)) * .04;
      const y = t * peak * height - 4, back = 1 + (t * .09);
      p.setXYZ(i, p.getX(i) * back, y, p.getZ(i) * back);
      c.copy(base).offsetHSL(0, 0, (t - .5) * .12 + Math.sin(a * 47 + t * 9) * .025); if (y > height * snow) c.lerp(white, Math.min(1, (y - height * snow) / 6)); col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const far = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false, transparent: false })); far.name = 'ridge'; scene.add(far);
  }
}

/* soft dark patch that grounds a character */
let blobTex;
export function contactShadow(size) {
  if (!blobTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); blobTex = new THREE.CanvasTexture(c); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .04; return m;
}

/* glowing ribbon that follows the blade */
export function makeTrail() {
  const n = 18, pos = new Float32Array(n * 6), col = new Float32Array(n * 6), idx = [], hist = [];
  for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); mesh.frustumCulled = false;
  const base = new THREE.Vector3(), tip = new THREE.Vector3(), tint = new THREE.Color();
  return { mesh, step(dt, blade, on, color) {
    for (const h of hist) h.life -= dt * 5.5;
    if (on) { blade.updateWorldMatrix(true, false); base.set(0, 0, .25).applyMatrix4(blade.matrixWorld); tip.set(0, 0, 1.55).applyMatrix4(blade.matrixWorld); hist.unshift({ a: base.clone(), b: tip.clone(), life: 1 }); }
    while (hist.length && (hist.length > n || hist[hist.length - 1].life <= 0)) hist.pop();
    mesh.visible = hist.length > 1; tint.set(color);
    for (let i = 0; i < n; i++) { const h = hist[Math.min(i, hist.length - 1)]; if (!h) break; h.a.toArray(pos, i * 6); h.b.toArray(pos, i * 6 + 3); const l = Math.max(0, h.life) * 2.2; col.set([tint.r * l * .25, tint.g * l * .25, tint.b * l * .25, tint.r * l, tint.g * l, tint.b * l], i * 6); }
    g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true;
  } };
}

/* floating damage numbers */
export function makeNumbers(scene) {
  const live = [], cache = new Map();
  const tex = (text, color) => { const key = text + color; if (cache.has(key)) return cache.get(key); const c = document.createElement('canvas'); c.width = 256; c.height = 96; const g = c.getContext('2d'); g.font = '900 64px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = 'rgba(20,8,24,.85)'; g.strokeText(text, 128, 48); g.fillStyle = color; g.fillText(text, 128, 48); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (cache.size > 80) { for (const v of cache.values()) v.dispose(); cache.clear(); } cache.set(key, t); return t; };
  return {
    add(x, y, z, value, color, big = 1) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(String(Math.round(value)), color), transparent: true, depthTest: false })); s.position.set(x + rnd(-.4, .4), y, z + rnd(-.4, .4)); scene.add(s); live.push({ s, t: 0, big }); },
    step(dt) { for (let i = live.length - 1; i >= 0; i--) { const n = live[i]; n.t += dt; const pop = (1 + Math.max(0, .2 - n.t) * 3) * n.big; n.s.scale.set(2 * pop, .75 * pop, 1); n.s.position.y += dt * 1.5; n.s.material.opacity = Math.min(1, (.85 - n.t) * 4); if (n.t > .85) { scene.remove(n.s); n.s.material.dispose(); live.splice(i, 1); } } },
  };
}
