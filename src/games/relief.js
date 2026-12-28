/* The ground and stone up close. Five materials (cobblestones, gravel, turf, rock, wood) are painted by the graphics card itself when the game starts,
   at the size the graphics level allows: 1K, 2K, 4K or 8K. Nothing is downloaded. Each picture holds height, slope and shade, which gives
   three things: fine detail at any distance (textures), stones that rise out of their joints and hide what is behind them (parallax with its own little
   shadows), and on the two highest levels a close-meshed piece of ground around Aiko that is really bent by the heights (displacement). */
import * as THREE from 'three';
import { opts } from './opts.js';
import { plan, NOISE } from './noise.js';

const blank = (() => { const t = new THREE.DataTexture(new Uint8Array([255, 128, 128, 160]), 1, 1); t.needsUpdate = true; return t; })();
export const detail = { on: { value: 0 }, deep: { value: 0 }, steps: { value: 0 }, hole: { value: new THREE.Vector4(0, 0, 0, 0) }, stone: { value: blank }, path: { value: blank }, turf: { value: blank }, rock: { value: blank }, wood: { value: blank }, zone: { value: blank }, spare: { value: blank }, /* steps pressed into soft ground: see plus/tracks.js. trailAt: middle x, z, size, depth in metres */ trail: { value: (() => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t; })() }, trailAt: { value: new THREE.Vector4(0, 0, 14, 0) } };
/* side of the largest picture, how many looks along the ray, cells of the bent ground */
const PLAN = { lite: [0, 0, 0], high: [1024, 0, 0], ultra: [2048, 10, 0], max: [4096, 16, 240], extreme: [8192, 26, 384] };

/* every ground of the game. base: the picture between the stones (zone: painted when Aiko arrives, number 5 is sand, 6 is snow), k: pictures per metre, d: depth in
   metres; slab: laid with big stones, that many per metre, sd: how deep their joints are; mask: where roads and cobbles run; keep: a street laid on top of another ground, never cut out for the bent piece */
export const GROUNDS = { meadow: { base: 'turf', k: .55, d: .02 }, stone: { slab: .55 }, hall: { slab: .5, sd: .026 }, paving: { slab: .8, sd: .02 }, lane: { slab: .8, sd: .02, keep: true }, sand: { base: 'zone', what: 5, k: .3, d: .06 }, cove: { base: 'zone', what: 5, k: .36, d: .045 }, reef: { base: 'zone', what: 5, k: .32, d: .05 }, moon: { base: 'zone', what: 6, k: .34, d: .05 }, frost: { base: 'zone', what: 6, k: .26, d: .075 }, ember: { base: 'rock', k: .3, d: .052 }, grove: { base: 'turf', k: .55, d: .022, road: [-600, 600] }, neon: { slab: .7, sd: .016 }, skyreach: { slab: .42, sd: .036 } };
const BAKE = `precision highp float; precision highp int; uniform float what, size; varying vec2 v;
  float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  vec2 h2(vec2 p){ return vec2(h1(p + 3.7), h1(p.yx + 11.3)); }
  float tn(vec2 p, float m){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h1(mod(i, m)), h1(mod(i + vec2(1., 0.), m)), f.x), mix(h1(mod(i + vec2(0., 1.), m)), h1(mod(i + 1., m)), f.x), f.y); }
  float tf(vec2 p, float m){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * tn(p, m); p = p * 2. + 5.; m *= 2.; a *= .5; } return s * 1.03; }
  /* round pebbles: distance to the nearest middle, to the next one, and its number */
  vec3 tw(vec2 p, float m, float loose){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9., n = 0.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(float(x), float(y)), c = mod(i + g, m), o = g + .5 + (h2(c) - .5) * loose - f; float d = dot(o, o); if (d < a) { b = a; a = d; n = h1(c + 1.9); } else if (d < b) b = d; } return vec3(sqrt(a), sqrt(b), n); }
  float stone(vec2 u, out float sh){ vec2 g = u * 8., c = floor(g), f = fract(g) - .5; float id = h1(c + 2.), rim = smoothstep(.5, .46, max(abs(f.x), abs(f.y)));
    f += (vec2(tf(u * 40., 40.), tf(u * 40. + 9., 40.)) - .5) * .075; vec2 r = vec2(.455, .45) - h2(c) * vec2(.03, .035); float n = 3.4 + id * 2.2, d = pow(pow(abs(f.x) / r.x, n) + pow(abs(f.y) / r.y, n), 1. / n);
    float grit = tf(u * 320., 320.), lump = tf(u * 56. + id * 3., 56.), pit = smoothstep(.36, .2, tf(u * 150. + 4., 150.)), cr = abs(tf(u * 20. + 13., 20.) - .5), crack = smoothstep(.02, .0, cr) * step(.62, h1(c + 7.));
    float top = .97 - .16 * d * d + (lump - .5) * .2 + (grit - .5) * .07 - pit * .1 - crack * .26, e = 1. - smoothstep(.84, 1.02, d + (lump - .5) * .045), sand = .12 + rim * ((tf(u * 230., 230.) - .5) * .22 + smoothstep(.28, .1, tw(u * 260., 260., .8).x) * .1);
    sh = mix(.36 + rim * (tf(u * 190., 190.) - .5) * .5, .62 + (lump - .5) * .5 + (grit - .5) * .5 - pit * .16 - crack * .3 + smoothstep(.55, .85, d) * .07, e); return clamp(mix(sand, top, e), 0., 1.); }
  float gravel(vec2 u, out float sh){ float s = tf(u * 24., 24.), h = .22 + s * .3 + (tf(u * 380., 380.) - .5) * .12; sh = .42 + (s - .5) * .3 + (tf(u * 420., 420.) - .5) * .4; float m = 26.; for (int i = 0; i < 3; i++) { vec3 w = tw(u * m + float(i) * 3., m, .9); float R = .2 + .22 * w.z, k = step(.45 - float(i) * .12, fract(w.z * 7.3)), o = 1. - smoothstep(R * .55, R, w.x), y = (.62 - float(i) * .1) + sqrt(max(0., 1. - w.x * w.x / (R * R))) * (.34 - float(i) * .08); if (k * o > .02 && y > h) { h = mix(h, y, o); sh = mix(sh, .45 + fract(w.z * 13.7) * .42 + (tf(u * 300., 300.) - .5) * .2, o); } m *= 2.; } return clamp(h, 0., 1.); }
  float turf(vec2 u, out float sh){ float s = tf(u * 12., 12.), h = .1 + s * .32 + (tf(u * 260., 260.) - .5) * .16; sh = .3 + s * .22; float m = 34.; for (int i = 0; i < 4; i++) { vec2 q = u * m + float(i) * 7., c = floor(q); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(float(x), float(y)), id = mod(c + g, m); vec2 o = h2(id + float(i)); float a = h1(id + 5.) * 6.283; vec2 p = q - c - g - o, dr = vec2(cos(a), sin(a)); float l = dot(p, dr), w = dot(p, vec2(-dr.y, dr.x)) + l * l * (o.x - .5) * .9, t = clamp(l / .95 + .5, 0., 1.), k = smoothstep(.09 * (1.1 - t), .0, abs(w)) * step(abs(l), .475), y2 = .3 + t * .6 * (.6 + .4 * o.y); if (k > 0. && y2 > h) { h = mix(h, y2, k); sh = mix(sh, .36 + t * .34 + (o.y - .5) * .26, k); } } m *= 1.5; m = floor(m); } return clamp(h, 0., 1.); }
  float rock(vec2 u, out float sh){ vec2 w = vec2(tf(u * 5., 5.), tf(u * 5. + 2., 5.)) - .5; vec2 p = u + w * .16; float a = tf(p * 6., 6.), b = 1. - abs(tf(p * 14. + 3., 14.) * 2. - 1.), c = tf(p * 70., 70.), d = tf(u * 280., 280.); vec3 k = tw(p * 7., 7., .95); float crack = smoothstep(.07, 0., k.y - k.x) * step(.4, fract(k.z * 5.)), lay = smoothstep(.45, .55, fract(p.y * 9. + a * 2.)); float h = .3 + a * .42 + (b - .5) * .16 + (c - .5) * .2 + (d - .5) * .1 + lay * .05 - crack * .34; sh = .5 + (a - .5) * .5 + (c - .5) * .5 + (d - .5) * .4 - crack * .28 + smoothstep(.62, .8, tf(u * 18. + 8., 18.)) * .16; return clamp(h, 0., 1.); }
  float wood(vec2 u, out float sh){ float warp = tf(u * vec2(4., 2.) , 4.), x = u.x + (warp - .5) * .07; vec2 kn = fract(u * 2. + vec2(.0, .37)) - vec2(.5 + (h1(floor(mod(u * 2. + vec2(0., .37), 2.))) - .5) * .5, .5); float kd = length(kn * vec2(2.6, 1.)), kk = step(.5, h1(floor(mod(u * 2. + vec2(0., .37), 2.)) + 4.)); x += kk * exp(-kd * kd * 60.) * sign(kn.x) * .035;
    float ring = tn(vec2(x * 22., u.y * 1.), 22.) * .6 + tn(vec2(x * 64., u.y * 2.), 64.) * .4, line = abs(fract(ring * 6.) - .5) * 2., fib = tn(vec2(x * 420., u.y * 14.), 420.) * .6 + tn(vec2(u.x * 900., u.y * 30.), 900.) * .4, crack = smoothstep(.93, .99, tn(vec2(x * 90. + 7., u.y * 3.), 90.)), kn2 = kk * smoothstep(.2, .1, kd);
    sh = .52 + (line - .5) * .15 + (fib - .5) * .34 - crack * .4 - kn2 * (.22 + .12 * sin(kd * 150.)); return clamp(.55 + (line - .5) * .22 + (fib - .5) * .42 - crack * .5 - kn2 * .12, 0., 1.); }
  float sand(vec2 u, out float sh){ float w = (tf(u * 4., 4.) - .5) * 1.9, big = tf(u * 3. + 2., 3.), r = .5 + .5 * sin(6.2832 * (u.y * 13. + u.x * 2. + w)); r = pow(r, 1.6) * smoothstep(.25, .6, big); float g = tn(u * 700., 700.), g2 = tf(u * 180., 180.); vec3 k = tw(u * 60. + 3., 60., .9); float bit = step(.93, k.z) * smoothstep(.22, .1, k.x); sh = .36 + r * .3 + (g - .5) * .3 + (g2 - .5) * .22 + bit * .3; return clamp(.2 + big * .24 + r * .38 + (g - .5) * .07 + bit * .2, 0., 1.); }
  float snow(vec2 u, out float sh){ float a = tf(u * 5., 5.), b = tf(u * 19. + 4., 19.), c = tn(u * 520., 520.), wind = tn(vec2(u.x * 9. + (a - .5) * 3., u.y * 46.), 46.); vec3 k = tw(u * 34., 34., .9); float clod = step(.86, k.z) * smoothstep(.3, .12, k.x); sh = .42 + a * .24 + (b - .5) * .3 + (c - .5) * .16 + (wind - .5) * .1 + clod * .1; return clamp(.12 + a * .52 + (b - .5) * .3 + (wind - .5) * .14 + (c - .5) * .05 + clod * .2, 0., 1.); }
  float H(vec2 u, out float sh){ if (what > 5.5) return snow(u, sh); if (what > 4.5) return sand(u, sh); if (what < .5) return stone(u, sh); if (what < 1.5) return gravel(u, sh); if (what < 2.5) return turf(u, sh); if (what < 3.5) return rock(u, sh); return wood(u, sh); }
  void main(){ float s, q, e = 1. / size, h = H(v, s), a = H(v + vec2(e, 0.), q), b = H(v + vec2(0., e), q); vec2 m = what < .5 ? vec2(.0066) : what < 1.5 ? vec2(.0133) : what < 2.5 ? vec2(.0111) : what < 4.5 ? vec2(.01) : vec2(.0185); gl_FragColor = vec4(h, clamp(vec2(a - h, b - h) / e * m / 3. + .5, 0., 1.), clamp(s, 0., 1.)); }`;
/* m above: depth of the relief in metres divided by the metres one picture covers */

/* for the ground shaders: what lies at a place, and how deep. mask.x road, mask.y cobbles */
const LAND = `uniform sampler2D mkTrail; uniform vec4 mkTrailAt; /* how much a step has pressed the ground down here; the rim around it stands up */ float rlStep(vec2 p){ if (mkTrailAt.w < .001) return 0.; vec2 u = (p - mkTrailAt.xy) / mkTrailAt.z + .5; if (u.x < .01 || u.y < .01 || u.x > .99 || u.y > .99) return 0.; vec2 t = textureLod(mkTrail, u, 0.).rg; vec2 e = min(u, 1. - u); return (t.r - t.g * .42) * mkTrailAt.w * smoothstep(.01, .06, min(e.x, e.y)); }
  uniform sampler2D mkStone, mkPath, mkTurf; uniform float mkTexOn, mkDeep, mkSteps; uniform vec4 mkHole;
  /* which stone, where on it, and which way its sides run */
  vec4 rlCell(vec2 p, out vec2 T, out vec2 E, out vec2 k){
  #ifdef RL_SLAB
    T = vec2(1., 0.); E = vec2(0., 1.); k = vec2(RL_SLAB); vec2 q = p * RL_SLAB;
  #else
    float ra = length(p); vec2 q; if (ra < 9.) { float K = (floor(ra / .62) * .62 + .4) * 1.35; E = p / max(ra, 1e-3); T = vec2(-E.y, E.x); k = vec2(K / max(ra, .05), 1.6129); q = vec2(atan(p.y, p.x) * K, ra / .62); } else { T = vec2(1., 0.); E = vec2(0., 1.); k = vec2(1.5); q = p * 1.5; }
  #endif
    q.x += step(1., mod(q.y, 2.)) * .5; return vec4(floor(q), fract(q)); }
  vec2 rlTile(vec4 c){ return (floor(vec2(mkH(c.xy + 3.1), mkH(c.yx + 8.7)) * 7.999) + c.zw) / 8.; }
  /* metres below the level where feet stand */
  float rlDepth(vec2 p, vec2 m, float lod){ float d = 0.; if (m.y < .98) { float r = m.x > .03 ? (1. - textureLod(mkPath, p * .6, lod + 1.4).r) * .022 : 0., g = m.x < .97 ? (1. - textureLod(mkTurf, p * RL_BK, lod + 1.2).r) * RL_BD : 0.; d = mix(g, r, m.x); } if (m.y > .02) { vec2 T, E, k; vec4 c = rlCell(p, T, E, k); d = mix(d, (1. - textureLod(mkStone, rlTile(c), lod).r) * RL_SD, m.y); } return d + rlStep(p) * (1. - m.y); }\n`;
/* the plan of the village decides: kept in one place, so that bent ground and flat ground agree */
const MASK = { meadow: `uniform sampler2D mkPlan; uniform float mkOn; vec2 rlMask(vec2 p, out vec3 pl){ float path = smoothstep(.075, .0, abs(mkF(p * .035 + 3.) - .5)) * (1. - mkOn); pl = texture2D(mkPlan, p / 160. + .5 + (vec2(mkN(p * 1.7), mkN(p * 1.7 + 40.)) - .5) * .006).rgb * mkOn; return vec2(max(path, smoothstep(.12, .75, pl.r)), smoothstep(.3, .62, pl.g)); }\n`, stone: 'vec2 rlMask(vec2 p, out vec3 pl){ pl = vec3(0.); return vec2(0., 1.); }\n', plain: 'vec2 rlMask(vec2 p, out vec3 pl){ pl = vec3(0.); return vec2(0.); }\n',
  road: ([x, z]) => `vec2 rlMask(vec2 p, out vec3 pl){ pl = vec3(0.); vec2 l = p - vec2(${x}., ${z}.); return vec2(smoothstep(3.4, 1.8, abs(l.x + (mkF(vec2(l.y * .12, 1.)) - .5) * 5.)) * step(-14., l.y), 0.); }\n` };
/* before the colours: move along the view ray until it meets the relief. Gives rlP (the place that is really seen) and rlS (its little shadow) */
const MARCH = `vec2 rlP = mkW.xz; vec3 rlPl; vec2 rlM = rlMask(rlP, rlPl); float rlS = 0., rlFar = length(vViewPosition), rlFade = 0.; vec2 rlDx = dFdx(mkW.xz), rlDy = dFdy(mkW.xz); vec3 rlUp = inverseTransformDirection(normalize(vNormal), viewMatrix);
  #ifdef RL_KEEP
    float rlBent = 0.;
  #elif !defined(RL_PATCH)
    if (mkHole.z > 0. && distance(mkW.xz, mkHole.xy) < mkHole.z - .55) discard;
    float rlBent = 0.;
  #else
    float rlBent = rlF; if (distance(mkW.xz, mkHole.xy) > mkHole.z) discard;
  #endif
  if (mkTexOn > .5 && mkSteps > .5 && rlUp.y > .8) { rlFade = smoothstep(24., 15., rlFar) * mkDeep; float open = rlFade * (1. - rlBent);
    if (rlFade > .01) { float lod = max(0., log2(max(length(rlDx), length(rlDy)) * float(textureSize(mkStone, 0).x) * .19)), n = floor(mkSteps * mix(.5, 1., smoothstep(20., 5., rlFar))), at = rlBent > .5 ? rlDepth(rlP, rlM, lod) : 0.;
      if (open > .01) { vec3 V = inverseTransformDirection(normalize(vViewPosition), viewMatrix); vec2 way = -(V.xz - rlUp.xz * dot(V, rlUp)) / max(dot(V, rlUp), .16) * open; float z = 0., dz = RL_MAX / n, was = 0., d = 0.; for (int i = 0; i < 28; i++) { if (float(i) > n) break; d = rlDepth(mkW.xz + way * z, rlM, lod); if (d <= z) break; was = d - z; z += dz; } float over = z - d; z -= dz * clamp(over / max(over + was, 1e-5), 0., 1.) * step(1e-6, z); rlP = mkW.xz + way * z; at = z; }
    #if NUM_DIR_LIGHTS > 0
      vec3 L = inverseTransformDirection(directionalLights[0].direction, viewMatrix); if (L.y > .06) { vec2 to = L.xz / max(L.y, .22); for (int i = 1; i < 6; i++) { float up = at * float(i) / 6.; rlS = max(rlS, (at - up - rlDepth(rlP + to * up, rlM, lod)) * (1. - float(i) / 7.)); } rlS = clamp(rlS * 3.3 / RL_MAX, 0., 1.) * rlFade; }
    #endif
    } }
  vec2 rlG = vec2(0.); float rlH = 1.;\n`;
/* colour and slope from the pictures; tx: height, slope across, slope along, shade */
export const PICK = {
  path: `vec4 tx = textureGrad(mkPath, rlP * .6, rlDx * .6, rlDy * .6);`, turf: `vec4 tx = textureGrad(mkTurf, rlP * RL_BK, rlDx * RL_BK, rlDy * RL_BK);`,
  stone: `vec2 T, E, rk; vec4 cell = rlCell(rlP, T, E, rk); vec4 tx = textureGrad(mkStone, rlTile(cell), vec2(dot(rlDx, T), dot(rlDx, E)) * rk / 8., vec2(dot(rlDy, T), dot(rlDy, E)) * rk / 8.);`
};
const SLOPE = (axes) => axes ? '{ vec2 sl = (tx.yz - .5) * 3.; sl = T * sl.x + E * sl.y;' : '{ vec2 sl = (tx.yz - .5) * 3.;';
export const LAY = (kind, w) => `${SLOPE(kind === 'stone')} rlG = mix(rlG, sl, ${w}); rlH = mix(rlH, tx.r, ${w}); }`;
const NORMAL = `#include <normal_fragment_maps>\n if (mkTexOn > .5 && rlUp.y > .5) { if (mkTrailAt.w > .001) { float e0 = .016, s0 = rlStep(rlP), k0 = 1. - rlM.y; vec2 sg = vec2(rlStep(rlP + vec2(e0, 0.)) - s0, rlStep(rlP + vec2(0., e0)) - s0) / e0; rlG = mix(rlG, rlG * .35, clamp(s0 / mkTrailAt.w, 0., 1.) * k0) - sg * .55 * k0; diffuseColor.rgb *= mix(vec3(1.), vec3(.66, .7, .8), clamp(s0 / mkTrailAt.w, 0., 1.) * k0); } normal = normalize(normal - (viewMatrix * vec4(rlG.x, 0., rlG.y, 0.)).xyz * 1.15); }`;

const share = (s, g) => Object.assign(s.uniforms, { mkStone: detail.stone, mkPath: detail.path, mkTurf: detail[g.base || 'turf'], mkTexOn: detail.on, mkDeep: detail.deep, mkSteps: detail.steps, mkHole: detail.hole, mkTrail: detail.trail, mkTrailAt: detail.trailAt, mkPlan: plan.map, mkOn: plan.on });
const num = (v) => (Number.isInteger(v) ? v + '.' : String(v));
/* s: a ground shader whose colour code uses rlP, rlM and rlPl; name: one of GROUNDS */
export function relieve(s, name, patch) {
  const g = GROUNDS[name], sd = g.sd || .034, bd = g.d || .02; share(s, g); const pre = (g.slab ? `#define RL_SLAB ${num(g.slab)}\n` : '') + `#define RL_BK ${num(g.k || .55)}\n#define RL_BD ${num(bd)}\n#define RL_SD ${num(sd)}\n#define RL_MAX ${num(+((name === 'meadow' ? Math.max(sd, bd) : g.slab ? sd : Math.max(bd, g.road ? .022 : 0)) + (g.base === 'zone' ? .05 : 0) + .002).toFixed(4))}\n` + (patch ? '#define RL_PATCH\nvarying float rlF;\n' : g.keep ? '#define RL_KEEP\n' : ''), land0 = LAND + (name === 'meadow' ? MASK.meadow : g.slab ? MASK.stone : g.road ? MASK.road(g.road) : MASK.plain);
  s.fragmentShader = pre + '#define SF_GROUND\n' + s.fragmentShader.replace('void main() {', land0 + 'void main() {').replace('#include <color_fragment>', '#include <color_fragment>\n' + MARCH).replace('#include <normal_fragment_maps>', NORMAL);
  if (patch) s.vertexShader = pre + NOISE + s.vertexShader.replace('void main() {', land0 + 'void main() {').replace('#include <begin_vertex>', `#include <begin_vertex>
    { vec2 p = (modelMatrix * vec4(position, 1.)).xz; vec3 pl; vec2 m = rlMask(p, pl); rlF = (1. - smoothstep(mkHole.z - 1.7, mkHole.z - .6, distance(p, mkHole.xy))) * mkDeep; transformed.y -= rlDepth(p, m, max(0., log2(float(textureSize(mkStone, 0).x) * .19 * mkHole.w))) * rlF; }`);
}

export function createRelief({ renderer, scene, make }) {
  let level = '', jobs = [], mesh = null, cells = 0, built = 0, seen = '', laid = '', zone = 0; const own = {}, gl = renderer.capabilities, touch = matchMedia('(pointer:coarse)').matches, cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), room = new THREE.Scene(), brush = new THREE.ShaderMaterial({ uniforms: { what: { value: 0 }, size: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: BAKE, depthTest: false, depthWrite: false }), sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), brush); sheet.frustumCulled = false; room.add(sheet);
  const KINDS = ['stone', 'path', 'turf', 'rock', 'wood'], drop = () => { zone = 0; for (const k of [...KINDS, 'zone']) if (own[k]) { own[k].dispose(); delete own[k]; detail[k].value = blank; } jobs = []; detail.on.value = 0; };
  function plan_(n) {
    drop(); if (!n) return; const mem = navigator.deviceMemory || 4; let big = Math.min(n, gl.maxTextureSize); if (big > 4096 && (touch || mem < 8 || gl.maxTextureSize < 16384)) big = 4096; if (touch) big = Math.min(big, 2048); built = big;
    KINDS.forEach((k, i) => order(k, i, i === 0 ? big : Math.max(512, Math.min(4096, big / 2))));
  }
  function order(k, i, side) {
    const rt = own[k] || new THREE.WebGLRenderTarget(side, side, { depthBuffer: false, generateMipmaps: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: Math.min(touch ? 4 : 16, gl.getMaxAnisotropy()) }); own[k] = rt; const tile = Math.min(side, touch ? 512 : 2048), m = side / tile; for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) jobs.push([k, i, rt, x * tile, y * tile, tile, x === m - 1 && y === m - 1]);
  }
  function paint([k, i, rt, x, y, n, last]) {
    const old = renderer.getRenderTarget(), auto = renderer.autoClear, sh = renderer.shadowMap.autoUpdate, need = renderer.shadowMap.needsUpdate; renderer.autoClear = false; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = false; brush.uniforms.what.value = i; brush.uniforms.size.value = rt.width; rt.scissorTest = true; rt.scissor.set(x, y, n, n); rt.texture.generateMipmaps = last;
    renderer.setRenderTarget(rt); renderer.render(room, cam); renderer.setRenderTarget(old); renderer.autoClear = auto; renderer.shadowMap.autoUpdate = sh; renderer.shadowMap.needsUpdate = need; if (last) detail[k].value = rt.texture;
  }
  function weave(n, kind) {
    if (mesh) { scene.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose(); mesh = null; } cells = n; laid = kind; if (!n) return; const g = new THREE.PlaneGeometry(13.2, 13.2, n, n); g.rotateX(-Math.PI / 2); mesh = new THREE.Mesh(g, make(kind)); mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.name = 'bent ground'; scene.add(mesh);
  }
  return {
    get size() { return built; }, get busy() { return jobs.length; }, get bent() { return !!mesh && mesh.visible; },
    /* every frame before drawing; kind: the ground here ('meadow', 'stone' or nothing), flat: she is not on a hill */
    tick(l, hero, kind, flat, y = 0) {
      const o = opts(), key = l + o.detail + o.relief + kind; if (key !== seen) { seen = key; const [n, steps, mesh_] = PLAN[l] || PLAN.high; if ((o.detail ? n : 0) !== level) { level = o.detail ? n : 0; plan_(level); } detail.steps.value = o.relief && o.detail ? steps : 0; const want = o.relief && o.detail && kind ? mesh_ : 0; if (want !== cells || want && laid !== kind) weave(want, kind); const w = GROUNDS[kind] && GROUNDS[kind].what; if (level && w && w !== zone) { jobs = jobs.filter((j) => j[0] !== 'zone'); order('zone', w, Math.max(512, Math.min(4096, built / 2))); zone = w; } }
      if (jobs.length) { const t = performance.now(); do paint(jobs.shift()); while (jobs.length && jobs[0][5] <= 1024 && performance.now() - t < 12); if (!jobs.length) detail.on.value = 1; }
      detail.deep.value += ((detail.on.value && detail.steps.value ? 1 : 0) - detail.deep.value) * .08;
      if (mesh) { mesh.visible = detail.on.value > 0 && flat; const c = 13.2 / cells; mesh.position.set(Math.round(hero.x / c) * c, y, Math.round(hero.z / c) * c); detail.hole.value.set(mesh.position.x, mesh.position.z, mesh.visible ? 6.5 : 0, c); } else detail.hole.value.z = 0;
    },
    /* all pictures at once: for the loading screen and for tests */
    finish() { while (jobs.length) paint(jobs.shift()); if (level) detail.on.value = 1; }, dispose() { drop(); weave(0); brush.dispose(); detail.deep.value = 0; detail.hole.value.z = 0; }
  };
}
