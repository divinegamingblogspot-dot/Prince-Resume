/*! Upscaler after AMD FidelityFX Super Resolution 1.0 (EASU), Copyright (c) 2021 Advanced Micro Devices, Inc., MIT License */
/* The picture after the scene is drawn. Everything here is worked out from the finished colours and their depth:
   light that bounces from one surface to the next and corners that darken (GTAO with one bounce of screen-space light), short contact shadows,
   mirrors on wet ground and water, fog with real shafts of sunlight, an eye that gets used to light and dark, lens flare,
   temporal smoothing, motion blur, colour looks (3D LUTs), film and lens effects, and an edge-aware upscaler for slow devices. */
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { opts } from './opts.js';
import { PUDDLE, wet, gloss, rain, wetTime } from './surface.js';

const VERT = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const quad = (frag, uniforms, defines) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, defines: defines || {}, depthTest: false, depthWrite: false, toneMapped: false });
/* how much work each graphics level may do. No entry: the plain picture without any of this */
export const POWER = {
  extreme: { slices: 3, steps: 6, bounce: 1, contact: 14, ssr: 48, vol: 30 },
  max: { slices: 2, steps: 4, bounce: 1, contact: 10, ssr: 32, vol: 20 },
  ultra: { slices: 1, steps: 4, bounce: 1, contact: 6, ssr: 20, vol: 11 }
};

/* view-space position from a picture coordinate and a distance; works with shifted cameras too */
const VIEW = `uniform sampler2D tZ; uniform mat4 uUnproj; uniform vec2 uPx;
  float zAt(vec2 p){ return textureLod(tZ, p, 0.).r; }
  vec3 rayAt(vec2 p){ vec4 r = uUnproj * vec4(p * 2. - 1., 1., 1.); r.xyz /= r.w; return r.xyz / -r.z; }
  vec3 posAt(vec2 p){ return rayAt(p) * zAt(p); }
  /* the flatter side of each pixel gives the cleaner surface direction */
  vec3 dirAt(vec2 p, vec3 P){ vec3 r = posAt(p + vec2(uPx.x, 0.)) - P, l = P - posAt(p - vec2(uPx.x, 0.)), u = posAt(p + vec2(0., uPx.y)) - P, d = P - posAt(p - vec2(0., uPx.y)); vec3 h = abs(r.z) < abs(l.z) ? r : l, k = abs(u.z) < abs(d.z) ? u : d; return normalize(cross(h, k)); }
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
  float bay(vec2 p){ vec2 q = floor(mod(p, 4.)); float a = mod(q.x + q.y * 2., 4.), b = mod(q.x * 2. + q.y * 3., 4.); return (a * 4. + b + .5) / 16.; }\n`;

const DEPTH = `uniform sampler2D tDepth; uniform float near, far; varying vec2 v; void main(){ float d = texture2D(tDepth, v).x; gl_FragColor = vec4(d >= 1. ? 9999. : near * far / (far - d * (far - near)), 0., 0., 1.); }`;

/* horizon search along a few directions: how much of the sky each point still sees, and the colour of what hides the rest */
const LIGHT = VIEW + `uniform sampler2D tDiffuse; uniform mat4 uProj; uniform vec3 uSun; uniform float uTurn, uReach; varying vec2 v;
  void main(){ float z = zAt(v); if (z > 90.) { gl_FragColor = vec4(0., 0., 0., 1.); return; }
    vec3 P = rayAt(v) * z, N = dirAt(v, P), V = normalize(-P); P += N * .004 * z; float n1 = fract(bay(gl_FragCoord.xy) + uTurn), n2 = fract(bay(gl_FragCoord.yx + 2.) + uTurn * .618);
    float px = uReach / z * uProj[1][1] * .5; px = clamp(px, uPx.y * 6., .32); vec2 asp = vec2(uPx.x / uPx.y, 1.); float seen = 0.; vec3 glow = vec3(0.);
    for (int s = 0; s < SLICES; s++) { float phi = (float(s) + n1) * 3.14159265 / float(SLICES); vec2 w = vec2(cos(phi), sin(phi)); vec3 D = vec3(w, 0.), oD = D - dot(D, V) * V, ax = normalize(cross(D, V)), pN = N - ax * dot(N, ax); float ln = length(pN), cN = clamp(dot(pN, V) / max(ln, 1e-4), -1., 1.), n = sign(dot(oD, pN)) * acos(cN), hz[2];
      for (int k = 0; k < 2; k++) { float side = k == 0 ? -1. : 1., top = cos(n + side * 1.5708); for (int j = 0; j < STEPS; j++) { float t = (float(j) + n2 + .15) / float(STEPS); t *= t; vec2 q = v + side * w * t * px * asp; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) break; vec3 S = posAt(q) - P; float l = length(S), f = clamp(1. - l / uReach, 0., 1.); f = f * (2. - f); vec3 sd = S / max(l, 1e-4); float c = mix(-1., dot(sd, V), f); if (c > top) { glow += min(textureLod(tDiffuse, q, 0.).rgb, vec3(3.)) * (c - top) * max(dot(N, sd), 0.) * f; top = c; } } hz[k] = top; }
      float h0 = n + clamp(-acos(clamp(hz[0], -1., 1.)) - n, -1.5708, 1.5708), h1 = n + clamp(acos(clamp(hz[1], -1., 1.)) - n, -1.5708, 1.5708), sn = sin(n);
      seen += ln * (cN + 2. * h0 * sn - cos(2. * h0 - n) + cN + 2. * h1 * sn - cos(2. * h1 - n)) * .25; }
    seen = clamp(seen / float(SLICES), 0., 1.); glow /= float(SLICES);
    float dark = 1.;
    #if CONTACT > 0
      /* a short walk towards the sun: finds the thin shadows under chins, cuffs, shoes and grass that the big shadow picture misses */
      if (z < 26. && dot(N, uSun) > .02) { float len = .09 + z * .018, thick = .05 + z * .012; vec3 st = uSun * len / float(CONTACT), q = P + N * .006 + st * n2; for (int i = 0; i < CONTACT; i++) { q += st; vec4 c = uProj * vec4(q, 1.); vec2 u = c.xy / c.w * .5 + .5; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) break; float gap = -q.z - zAt(u); if (gap > .004 * z * .3 && gap < thick) { dark = float(i) / float(CONTACT) * .5; break; } } dark = mix(dark, 1., smoothstep(16., 26., z)); }
    #endif
    gl_FragColor = vec4(glow, seen * mix(1., .62 + .38 * dark, step(dark, .999)));
  }`;

/* mirrors: water and wet ground send a ray through the picture; what it meets is what they show */
const MIRROR = VIEW + PUDDLE + `uniform sampler2D tDiffuse; uniform mat4 uProj, uCam; uniform vec3 uLow, uHigh; uniform float uTurn, uWet, uGloss, uRain, uTime, uSea; varying vec2 v;
  void main(){ gl_FragColor = vec4(0.); float z = zAt(v); if (z > 120.) return; vec3 P = rayAt(v) * z, W = (uCam * vec4(P, 1.)).xyz, wn; float much = 0., rough = 0.; bool sea = uSea > .5 && W.y < -.3 && W.y > -.52;
    if (!sea) { if (uWet + uGloss < .02 || abs(W.y) > .16) return; vec3 N = normalize(mat3(uCam) * dirAt(v, P)); if (N.y < .82) return; float pd = mkPuddle(W.xz, uWet); much = max(pd, max(uGloss, uWet * .22)); rough = (1. - pd) * .05; vec2 rp = mkDrops(W.xz, uTime) * uRain * pd; wn = normalize(vec3(rp.x * .35, 1., rp.y * .35)); wn = normalize(wn + vec3(N.x, 0., N.z) * (1. - pd) * .4); }
    else { vec2 p = W.xz; vec2 g = vec2(cos(p.x * .9 + uTime * 1.3) + cos(p.y * 1.7 - uTime * 1.9) * .6, sin(p.y * 1.1 + uTime * 1.1) + sin(p.x * 2.1 + uTime * 2.2) * .5) * .035; wn = normalize(vec3(g.x, 1., g.y)); much = .85; }
    vec3 eye = normalize(W - uCam[3].xyz), R = reflect(eye, wn); float fres = .04 + .96 * pow(1. - max(dot(-eye, wn), 0.), 5.); vec3 d = normalize((vec4(R, 0.) * uCam).xyz); d = normalize(d + (vec3(ign(gl_FragCoord.xy), ign(gl_FragCoord.xy + 17.), ign(gl_FragCoord.xy + 41.)) - .5) * rough);
    float len = min(40., 6. + z * 1.6), hit = 0., last = 0., t = 0.; vec2 at = vec2(0.); float j = .3 + .7 * fract(bay(gl_FragCoord.xy) + uTurn);
    for (int i = 0; i < SSR; i++) { float k = (float(i) + j) / float(SSR); t = len * k * k + .02 * z; vec3 q = P + d * t; if (q.z > -.12) break; vec4 c = uProj * vec4(q, 1.); vec2 u = c.xy / c.w * .5 + .5; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) break; float gap = -q.z - zAt(u);
      if (gap > 0. && gap < (t - last) * 1.4 + .25) { float a = last, b = t; for (int n = 0; n < 5; n++) { float m = (a + b) * .5; vec3 h = P + d * m; vec4 e = uProj * vec4(h, 1.); vec2 w = e.xy / e.w * .5 + .5; if (-h.z - zAt(w) > 0.) { b = m; at = w; } else a = m; } if (at == vec2(0.)) at = u; hit = 1.; break; } last = t; }
    vec3 sky = mix(uLow, uHigh, smoothstep(0., .55, R.y)); vec3 col = sky; if (hit > .5) { vec2 e = smoothstep(vec2(0.), vec2(.09), at) * smoothstep(vec2(0.), vec2(.09), 1. - at); col = mix(sky, min(textureLod(tDiffuse, at, 0.).rgb, vec3(sea ? 6. : 2.4)), e.x * e.y); }
    float strong = clamp(fres * 1.5 + (sea ? .02 : .1), 0., .92) * much * (sea ? smoothstep(120., 60., z) : smoothstep(52., 14., z)); if (sea) strong *= hit > .5 ? 1. : 0.; gl_FragColor = vec4(col * strong, strong); }`;

/* air between the eye and the world: thin mist near the ground that lights up where the sun really reaches it */
const AIR = VIEW + `#include <packing>
  uniform sampler2D tShadow; uniform mat4 uCam, uShadow; uniform vec3 uSunW, uSunC, uMist; uniform float uThick, uBeam, uTurn, uTime, uHasShadow; varying vec2 v;
  float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + 1.), f.x), f.y); }
  void main(){ float z = min(zAt(v), 58.); vec3 r = rayAt(v), o = uCam[3].xyz, d = mat3(uCam) * r; float len = length(d) * z; d = normalize(d); float mu = dot(d, uSunW), g = .72, ph = (1. - g * g) / pow(1. + g * g - 2. * g * mu, 1.5) * .0796 * 2.2 + .05, st = len / float(VOL), T = 1.; vec3 sum = vec3(0.); float j = fract(bay(gl_FragCoord.xy) + uTurn);
    for (int i = 0; i < VOL; i++) { vec3 p = o + d * (float(i) + j) * st; float dens = uThick * (exp(-max(p.y, 0.) * .32) * (.45 + 1.1 * n1(p.xz * .16 + vec2(uTime * .11, uTime * .05) + p.y * .2)) + .16); float lit = 1.;
      if (uHasShadow > .5) { vec4 s = uShadow * vec4(p, 1.); vec3 c = s.xyz / s.w; if (c.x > 0. && c.x < 1. && c.y > 0. && c.y < 1. && c.z < 1.) lit = step(c.z - .0015, unpackRGBAToDepth(textureLod(tShadow, c.xy, 0.))); }
      float a = 1. - exp(-dens * st); sum += T * a * (uMist + uSunC * lit * ph * uBeam); T *= 1. - a; }
    gl_FragColor = vec4(sum, T); }`;

/* the noise of the passes above repeats every four pixels, so a four by four average that respects edges removes it */
const SOFT = `uniform sampler2D tSrc, tZ; uniform vec2 uStep; varying vec2 v; void main(){ float z = textureLod(tZ, v, 0.).r; vec4 sum = vec4(0.); float w = 0.; for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) { vec2 q = v + (vec2(float(x), float(y)) - 1.5) * uStep; float d = textureLod(tZ, q, 0.).r, k = exp(-abs(d - z) / (.03 * z + .02) * 2.) + 1e-4; sum += textureLod(tSrc, q, 0.) * k; w += k; } gl_FragColor = sum / w; }`;

/* puts it all together, still in unlimited brightness */
const JOIN = `uniform sampler2D tDiffuse, tLight, tMirror, tAir, tZ, tEye; uniform mat4 uCam, uUnproj; uniform vec2 uHalf; uniform vec3 uFlareC; uniform vec4 uFlare; uniform float uAo, uBounce, uMir, uAirOn, uExpo, uUnder, uTime, uAsp; varying vec2 v;
  vec4 up(sampler2D t, float z){ vec4 s = vec4(0.); float w = 0.; for (int i = 0; i < 4; i++) { vec2 q = v + (vec2(float(i & 1), float(i >> 1)) - .5) * uHalf, f = q; float d = textureLod(tZ, f, 0.).r, k = 1. / (.02 + abs(d - z) / (z * .05 + .01)); s += textureLod(t, f, 0.) * k; w += k; } return s / w; }
  float net(vec2 p){ float t = uTime * .8; vec2 q = p + vec2(sin(p.y * 1.3 + t), cos(p.x * 1.1 - t * .8)) * .7; float a = sin(q.x * 1.7 + sin(q.y * 1.4 + t) * 1.2) + sin(q.y * 1.9 + sin(q.x * 1.2 - t) * 1.3); return pow(1. - min(1., abs(a)), 5.); }
  float disc(vec2 p, vec2 c, float r, float soft){ return smoothstep(r, r * soft, length((p - c) * vec2(uAsp, 1.))); }
  void main(){ vec4 c = texture2D(tDiffuse, v); float z = textureLod(tZ, v, 0.).r, l = dot(c.rgb, vec3(.299, .587, .114));
    if (uAo > 0. && z < 90.) { vec4 L = up(tLight, z); float a = mix(1., L.a, uAo * (1. - smoothstep(1.1, 2.2, l)) * smoothstep(90., 55., z)); vec3 tone = c.rgb / (l + .22); c.rgb = c.rgb * mix(vec3(a), pow(vec3(a), vec3(1.) - .35 * clamp(tone, 0., 1.)), .6) + tone * L.rgb * uBounce; }
    if (uUnder > .5 && z < 60.) { vec4 r = uUnproj * vec4(v * 2. - 1., 1., 1.); r.xyz /= r.w; vec3 W = (uCam * vec4(r.xyz / -r.z * z, 1.)).xyz; c.rgb *= 1. + net(W.xz * .9 + W.y * .3) * 1.1 * smoothstep(40., 4., z); }
    if (uMir > 0.) { vec4 m = texture2D(tMirror, v); c.rgb = c.rgb * (1. - m.a) + m.rgb; }
    if (uAirOn > 0.) { vec4 f = up(tAir, min(z, 9000.)); c.rgb = c.rgb * mix(1., f.a, uAirOn) + f.rgb * uAirOn; }
    if (uExpo > 0.) c.rgb *= mix(1., textureLod(tEye, vec2(.5), 0.).r, uExpo);
    /* lens flare: only as strong as the part of the sun that is not hidden */
    if (uFlare.z > .01) { float open = 0.; for (int i = 0; i < 9; i++) { float a = float(i) * 2.4, r = .004 * sqrt(float(i)); vec2 q = uFlare.xy + vec2(cos(a) / uAsp, sin(a)) * r; open += q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1. ? step(1000., textureLod(tZ, q, 0.).r) : 0.; } open *= uFlare.z / 9.;
      if (open > 0.) { vec2 s = uFlare.xy, m = vec2(.5) - s, q = (v - s) * vec2(uAsp, 1.); float d = length(q), star = pow(max(0., 1. - abs(sin(atan(q.y, q.x) * 3. + .4))), 26.) * smoothstep(.42, 0., d); vec3 f = vec3(1., .9, .7) * (.05 / (d * 9. + .16) * smoothstep(.75, .0, d) + star * .16);
        f += vec3(.3, .75, 1.) * disc(v, s + m * 1.35, .045, .86) * .055 + vec3(1., .55, .3) * disc(v, s + m * 1.75, .09, .92) * .04 + vec3(.55, 1., .6) * disc(v, s + m * .62, .022, .7) * .07 + vec3(.75, .5, 1.) * disc(v, s + m * 2.25, .14, .94) * .03; f += vec3(.35, .55, 1.) * exp(-abs(q.y) * 95.) * smoothstep(.85, 0., abs(q.x)) * .07; c.rgb += f * uFlareC * open; } }
    gl_FragColor = c; }`;

/* the average brightness of the picture, followed slowly like an eye does */
const EYE = `uniform sampler2D tDiffuse, tOld; uniform float uEase; void main(){ float s = 0., w = 0.; for (int x = 0; x < 12; x++) for (int y = 0; y < 8; y++) { vec2 q = (vec2(float(x), float(y)) + .5) / vec2(12., 8.); vec3 c = min(textureLod(tDiffuse, q, 0.).rgb, vec3(4.)); float k = 1.4 - length(q - .5); s += log(dot(c, vec3(.299, .587, .114)) + .02) * k; w += k; } float want = clamp(pow(.34 / exp(s / w), .42), .9, 1.4), old = textureLod(tOld, vec2(.5), 0.).r; if (!(old > .1 && old < 9.)) old = want; gl_FragColor = vec4(mix(old, want, uEase), 0., 0., 1.); }`;

/* temporal smoothing: last picture, moved to where things are now and kept inside the colours around each pixel */
const TEMPORAL = `uniform sampler2D tDiffuse, tOld, tZ; uniform mat4 uBack; uniform vec2 uPx; uniform float uFresh; varying vec2 v;
  vec3 yc(vec3 c){ c = c / (1. + dot(c, vec3(.25, .5, .25))); return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); } vec3 cy(vec3 y){ float t = y.x - y.z; vec3 c = max(vec3(t + y.y, y.x + y.z, t - y.y), 0.); return c / max(1. - dot(c, vec3(.25, .5, .25)), 1e-3); }
  void main(){ vec3 now = yc(texture2D(tDiffuse, v).rgb), m1 = vec3(0.), m2 = vec3(0.); float z = 1e9; vec2 zq = v; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) { vec2 q = v + vec2(float(x), float(y)) * uPx; vec3 c = yc(textureLod(tDiffuse, q, 0.).rgb); m1 += c; m2 += c * c; float d = textureLod(tZ, q, 0.).r; if (d < z) { z = d; zq = q; } }
    vec4 o = uBack * vec4(v * 2. - 1., 1., 1. / max(z, .01)); vec2 was = o.xy / o.w * .5 + .5; if (uFresh > .5 || was.x < 0. || was.y < 0. || was.x > 1. || was.y > 1.) { gl_FragColor = vec4(cy(now), 1.); return; }
    m1 /= 9.; vec3 sd = sqrt(max(m2 / 9. - m1 * m1, 0.)) * 1.15, old = yc(textureLod(tOld, was, 0.).rgb); old = clamp(old, m1 - sd, m1 + sd); float move = length((was - v) / uPx); gl_FragColor = vec4(max(cy(mix(old, now, clamp(.08 + move * .02, .08, .35))), 0.), 1.); }`;
const SMEAR = `uniform sampler2D tDiffuse, tZ; uniform mat4 uBack; uniform float uBlur; varying vec2 v; void main(){ vec4 c = texture2D(tDiffuse, v); if (uBlur > 0.) { float z = textureLod(tZ, v, 0.).r; vec4 o = uBack * vec4(v * 2. - 1., 1., 1. / max(z, .01)); vec2 d = (v - (o.xy / o.w * .5 + .5)) * uBlur; float l = length(d); d *= min(1., .03 / max(l, 1e-5)); d *= smoothstep(3., 9., z); if (l > .0004) { float n = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))), w = 1.; for (int i = 1; i < 9; i++) { vec2 q = v + d * ((float(i) + n) / 9. - .5); float k = step(3., textureLod(tZ, q, 0.).r); c += textureLod(tDiffuse, q, 0.) * k; w += k; } c /= w; } } gl_FragColor = c; }`;

const HALTON = Array.from({ length: 8 }, (_, i) => { const h = (n, b) => { let f = 1, r = 0; while (n > 0) { f /= b; r += f * (n % b); n = Math.floor(n / b); } return r; }; return [h(i + 1, 2) - .5, h(i + 1, 3) - .5]; });
const half = (w, h, o) => new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), Object.assign({ type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, o));

/* one pass that does all of the above. world() tells it what the weather and the place are like */
export class WorldLight extends Pass {
  constructor(renderer, camera, sun, power, dome) {
    super(); this.cam = camera; this.sun = sun; this.power = power; this.dome = dome; this.frame = 0; this.was = null; this.fresh = 1; this.w = this.h = 0;
    const full = renderer.extensions.has('EXT_color_buffer_float'); this.zType = full ? THREE.FloatType : THREE.HalfFloatType; this.q = new FullScreenQuad(null); this.eyes = [half(1, 1), half(1, 1)]; this.back = new THREE.Matrix4(); this.m = new THREE.Matrix4(); this.sunV = new THREE.Vector3(); this.sunW = new THREE.Vector3(); this.at = new THREE.Vector3(); this.white = null;
    this.state = { mist: .35, beam: 1, under: false, sea: true, day: 1, haze: 1, dt: .016 };
    const U = (o) => { const u = {}; for (const k in o) u[k] = { value: o[k] }; return u; }, px = () => new THREE.Vector2(), mat = () => new THREE.Matrix4(), col = () => new THREE.Color(), p = power;
    this.mDepth = quad(DEPTH, U({ tDepth: null, near: .1, far: 400 }));
    this.mLight = quad(LIGHT, U({ tZ: null, tDiffuse: null, uUnproj: mat(), uProj: mat(), uPx: px(), uSun: new THREE.Vector3(), uTurn: 0, uReach: 1.5 }), { SLICES: p.slices, STEPS: p.steps, CONTACT: p.contact });
    this.mMirror = quad(MIRROR, U({ tZ: null, tDiffuse: null, uUnproj: mat(), uProj: mat(), uCam: mat(), uPx: px(), uLow: col(), uHigh: col(), uTurn: 0, uWet: 0, uGloss: 0, uRain: 0, uTime: 0, uSea: 1 }), { SSR: p.ssr });
    this.mAir = quad(AIR, U({ tZ: null, tShadow: null, uUnproj: mat(), uCam: mat(), uShadow: mat(), uPx: px(), uSunW: new THREE.Vector3(), uSunC: col(), uMist: col(), uThick: .01, uBeam: 1, uTurn: 0, uTime: 0, uHasShadow: 0 }), { VOL: p.vol });
    this.mSoft = quad(SOFT, U({ tSrc: null, tZ: null, uStep: px() })); this.mEye = quad(EYE, U({ tDiffuse: null, tOld: null, uEase: .05 }));
    this.mJoin = quad(JOIN, U({ tDiffuse: null, tLight: null, tMirror: null, tAir: null, tZ: null, tEye: null, uCam: mat(), uUnproj: mat(), uHalf: px(), uFlareC: col(), uFlare: new THREE.Vector4(), uAo: 1, uBounce: .5, uMir: 1, uAirOn: 1, uExpo: 1, uUnder: 0, uTime: 0, uAsp: 1.6 }));
    this.mOld = quad(TEMPORAL, U({ tDiffuse: null, tOld: null, tZ: null, uBack: mat(), uPx: px(), uFresh: 1 })); this.mSmear = quad(SMEAR, U({ tDiffuse: null, tZ: null, uBack: mat(), uBlur: 0 }));
  }
  setSize(w, h) {
    w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.free(); const a = Math.ceil(w / 2), b = Math.ceil(h / 2); this.a = a; this.b = b; this.fresh = 1;
    this.Z = new THREE.WebGLRenderTarget(w, h, { type: this.zType, format: THREE.RedFormat, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.t = {};
  }
  target(k, w, h, o) { return this.t[k] || (this.t[k] = half(w, h, o)); }
  free() { if (this.Z) this.Z.dispose(); for (const k in this.t || {}) this.t[k].dispose(); this.t = {}; }
  draw(r, mat, to) { this.q.material = mat; r.setRenderTarget(to); this.q.render(r); }
  soften(r, src, tmp) { const u = this.mSoft.uniforms; u.tSrc.value = src.texture; u.tZ.value = this.Z.texture; u.uStep.value.set(1 / this.a, 1 / this.b); this.draw(r, this.mSoft, tmp); return tmp; }
  /* moves the camera by part of a pixel, so that a few pictures together see between the pixels */
  jitter(on) { const c = this.cam, e = c.projectionMatrix.elements; if (on) { this.keep = [e[8], e[9]]; const [x, y] = HALTON[this.frame % 8]; e[8] += x * 2 / this.w; e[9] += y * 2 / this.h; } else if (this.keep) { e[8] = this.keep[0]; e[9] = this.keep[1]; this.keep = null; } c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }
  render(r, write, read) {
    const o = opts(), c = this.cam, s = this.state, P = this.power, turn = o.smooth === 'taa' ? (this.frame % 8) / 8 : 0, clear = r.autoClear; r.autoClear = false; this.frame++;
    c.updateMatrixWorld(); const shared = (m) => { const u = m.uniforms; if (u.tZ) u.tZ.value = this.Z.texture; if (u.uUnproj) u.uUnproj.value.copy(c.projectionMatrixInverse); if (u.uProj) u.uProj.value.copy(c.projectionMatrix); if (u.uCam) u.uCam.value.copy(c.matrixWorld); if (u.uPx) u.uPx.value.set(1 / this.w, 1 / this.h); if (u.uTurn) u.uTurn.value = turn; if (u.uTime) u.uTime.value = wetTime.value; if (u.tDiffuse) u.tDiffuse.value = read.texture; return u; };
    { const u = this.mDepth.uniforms; u.tDepth.value = read.depthTexture; u.near.value = c.near; u.far.value = c.far; this.draw(r, this.mDepth, this.Z); }
    this.sunW.copy(this.sun.position).sub(this.sun.target.position).normalize(); this.sunV.copy(this.sunW).transformDirection(c.matrixWorldInverse);
    const j = shared(this.mJoin); j.uHalf.value.set(1 / this.a, 1 / this.b); j.uAsp.value = this.w / this.h; j.uUnder.value = s.under ? 1 : 0;
    j.uAo.value = o.light ? .9 : 0; j.uBounce.value = o.light && P.bounce ? .42 : 0;
    if (o.light) { const u = shared(this.mLight); u.uSun.value.copy(this.sunV); this.draw(r, this.mLight, this.target('light', this.a, this.b)); j.tLight.value = this.soften(r, this.t.light, this.target('light2', this.a, this.b)).texture; }
    const wetNow = wet.value + gloss.value > .02 || s.sea, mirror = o.mirror && P.ssr && wetNow && !s.under; j.uMir.value = mirror ? 1 : 0;
    if (mirror) { const u = shared(this.mMirror), d = this.dome && this.dome.material.uniforms; u.uWet.value = wet.value; u.uGloss.value = gloss.value; u.uRain.value = rain.value; u.uSea.value = s.sea ? 1 : 0; if (d && d.low) { u.uLow.value.copy(d.low.value); u.uHigh.value.copy(d.high.value); } this.draw(r, this.mMirror, this.target('mirror', this.a, this.b)); j.tMirror.value = this.soften(r, this.t.mirror, this.target('mirror2', this.a, this.b)).texture; }
    const air = o.fog && P.vol && !s.under && s.haze > .02; j.uAirOn.value = air ? Math.min(1, s.haze) : 0;
    if (air) { const wide = this.wide || this.sun, u = shared(this.mAir), map = wide.shadow.map; u.tShadow.value = map ? map.texture : null; u.uHasShadow.value = map && wide.castShadow ? 1 : 0; u.uShadow.value.copy(wide.shadow.matrix); u.uSunW.value.copy(this.sunW); u.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity); u.uThick.value = .0012 + .021 * s.mist; u.uBeam.value = s.beam; if (this.dome && this.dome.material.uniforms.low) u.uMist.value.copy(this.dome.material.uniforms.low.value).multiplyScalar(.5); this.draw(r, this.mAir, this.target('air', this.a, this.b)); j.tAir.value = this.soften(r, this.t.air, this.target('air2', this.a, this.b)).texture; }
    { const [now, old] = this.eyes, u = this.mEye.uniforms; u.tDiffuse.value = read.texture; u.tOld.value = old.texture; u.uEase.value = this.fresh ? 1 : 1 - Math.exp(-s.dt * 1.6); this.draw(r, this.mEye, now); j.tEye.value = now.texture; this.eyes.reverse(); j.uExpo.value = o.expo ? 1 : 0; }
    { this.at.copy(this.dome ? SUNDIR : this.sunW).multiplyScalar(200).add(c.position); const ahead = this.at.clone().sub(c.position).dot(c.getWorldDirection(new THREE.Vector3())) > 0; this.at.project(c); const edge = Math.max(Math.abs(this.at.x), Math.abs(this.at.y)); j.uFlare.value.set(this.at.x * .5 + .5, this.at.y * .5 + .5, o.flare && ahead && !s.under ? Math.max(0, 1.12 - edge) * 1.6 * Math.max(0, s.day - .15) * Math.min(1, s.haze) : 0, 0); if (j.uFlare.value.z > 1) j.uFlare.value.z = 1; j.uFlareC.value.set('#fff2d6'); }
    const move = o.smooth === 'taa' || o.blur;
    if (!move) { this.was = null; this.draw(r, this.mJoin, this.renderToScreen ? null : write); r.autoClear = clear; this.fresh = 0; return; }
    /* where each point of this picture was in the last one. The matrix takes (ndc, 1, 1/z), see TEMPORAL */
    /* a picture point (ndc) becomes a ray at distance one, then a place in the world, then a point in the old picture; all divided by the distance */
    const pe = c.projectionMatrix.elements, e8 = this.keep ? this.keep[0] : pe[8], e9 = this.keep ? this.keep[1] : pe[9], steady = this.m.copy(c.projectionMatrix); steady.elements[8] = e8; steady.elements[9] = e9;
    const calm = new THREE.Matrix4().multiplyMatrices(steady, c.matrixWorldInverse), ray = new THREE.Matrix4().set(1 / pe[0], 0, e8 / pe[0], 0, 0, 1 / pe[5], e9 / pe[5], 0, 0, 0, -1, 0, 0, 0, 0, 1);
    this.back.multiplyMatrices(this.was || calm, c.matrixWorld).multiply(ray);
    const joined = this.target('join', this.w, this.h); this.draw(r, this.mJoin, joined); let src = joined;
    if (o.smooth === 'taa') { const a = this.target('old' + (this.frame & 1), this.w, this.h), b = this.target('old' + (1 - (this.frame & 1)), this.w, this.h), u = shared(this.mOld); u.tDiffuse.value = joined.texture; u.tOld.value = b.texture; u.uBack.value.copy(this.back); u.uFresh.value = this.was ? 0 : 1; this.draw(r, this.mOld, a); src = a; }
    const u = shared(this.mSmear); u.tDiffuse.value = src.texture; u.uBack.value.copy(this.back); u.uBlur.value = o.blur && this.was ? Math.min(1, .0167 / Math.max(s.dt, .004)) * .55 : 0; this.draw(r, this.mSmear, this.renderToScreen ? null : write);
    this.was = (this.was || new THREE.Matrix4()).copy(calm); r.autoClear = clear; this.fresh = 0;
  }
  dispose() { this.free(); for (const k in this) if (this[k] && this[k].isMaterial) this[k].dispose(); for (const e of this.eyes) e.dispose(); this.q.dispose(); }
}
/* where the painted sun stands in the sky (see makeSky) */
export const SUNDIR = new THREE.Vector3(-.35, .28, .9).normalize();

/* ---------- colour looks: small cubes of colour, made here instead of downloaded ---------- */
const mixv = (a, b, k) => a + (b - a) * k, lumOf = (r, g, b) => .299 * r + .587 * g + .114 * b, curve = (x, k) => x + (x * x * (3 - 2 * x) - x) * k;
const LOOKS = {
  natural: (r, g, b) => [r, g, b],
  cinema: (r, g, b) => { const l = lumOf(r, g, b), t = Math.max(0, 1 - l * 2.1), h = Math.max(0, l * 1.7 - .7); return [curve(r, .35) - t * .045 + h * .05, curve(g, .3) + t * .012 + h * .012, curve(b, .25) + t * .06 - h * .06]; },
  golden: (r, g, b) => { const l = lumOf(r, g, b); return [r * 1.05 + .02 * l, g * 1.0 + .008, b * (.86 + .04 * (1 - l)) + .012]; },
  moonlit: (r, g, b) => { const l = lumOf(r, g, b); return [mixv(r, l, .28) * .88, mixv(g, l, .18) * .95 + .005, mixv(b, l, .08) * 1.06 + .03 * (1 - l)]; },
  film: (r, g, b) => { const l = lumOf(r, g, b), f = (x) => .035 + curve(x, .28) * .93; return [f(mixv(r, l, .16)) + .012, f(mixv(g, l, .16)) + .004, f(mixv(b, l, .22)) - .012 + .02 * (1 - l)]; },
  vivid: (r, g, b) => { const l = lumOf(r, g, b); return [curve(l + (r - l) * 1.28, .22), curve(l + (g - l) * 1.24, .22), curve(l + (b - l) * 1.28, .22)]; },
  noir: (r, g, b) => { const l = curve(.34 * r + .5 * g + .16 * b, .75); return [l * 1.01, l, l * .985]; }
};
const cubes = {};
export function lutFor(name) {
  if (cubes[name]) return cubes[name]; const N = 24, d = new Uint8Array(N * N * N * 4), f = LOOKS[name] || LOOKS.natural; let i = 0;
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) { const c = f(r / (N - 1), g / (N - 1), b / (N - 1)); for (let k = 0; k < 3; k++) d[i++] = Math.max(0, Math.min(255, Math.round(c[k] * 255))); d[i++] = 255; }
  const t = new THREE.Data3DTexture(d, N, N, N); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return (cubes[name] = t);
}

/* final colour: richer colour, gentle contrast, colour look, then lens and film: bending, colour fringes, grain, drops of rain, vignette */
export const Grade = { uniforms: { tDiffuse: { value: null }, tLut: { value: null }, sat: { value: 1.2 }, contrast: { value: 1.06 }, tint: { value: new THREE.Color('#ffffff') }, px: { value: new THREE.Vector2(1, 1) }, sharp: { value: .22 }, lut: { value: 0 }, bend: { value: 0 }, fringe: { value: 0 }, grain: { value: 0 }, drops: { value: 0 }, clock: { value: 0 }, dark: { value: .42 } },
  vertexShader: VERT,
  fragmentShader: `precision highp sampler3D; uniform sampler2D tDiffuse; uniform sampler3D tLut; uniform float sat, contrast, sharp, lut, bend, fringe, grain, drops, clock, dark; uniform vec3 tint; uniform vec2 px; varying vec2 v;
  float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main(){ vec2 q = v - .5; float r2 = dot(q, q); vec2 p = .5 + q * (1. + bend * (r2 - .32));
    if (drops > .01) { vec2 g = vec2(px.y / px.x, 1.) * 7., w = v * g; w.y += clock * .02; vec2 id = floor(w), f = fract(w) - .5; float n = h2(id), life = fract(n * 7. + clock * .11), on = step(1. - drops * .42, h2(id + 9.)) * smoothstep(0., .12, life) * smoothstep(1., .55, life) * smoothstep(.07, .2, r2); vec2 c = (vec2(h2(id + 3.), h2(id + 5.)) - .5) * .5; vec2 d = f - c; float s = .1 + .1 * n, k = smoothstep(s, s * .55, length(d)) * on; p -= d / g * k * .9; }
    vec3 c; if (fringe > 0.) { vec2 d = q * r2 * fringe; c = vec3(texture2D(tDiffuse, p + d).r, texture2D(tDiffuse, p).g, texture2D(tDiffuse, p - d).b); } else c = texture2D(tDiffuse, p).rgb;
    if (sharp > 0.) { vec3 nb = texture2D(tDiffuse, p + vec2(px.x, 0.)).rgb + texture2D(tDiffuse, p - vec2(px.x, 0.)).rgb + texture2D(tDiffuse, p + vec2(0., px.y)).rgb + texture2D(tDiffuse, p - vec2(0., px.y)).rgb; c = clamp(c + clamp(c * 4. - nb, -.25, .25) * sharp, 0., 1.); }
    float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, sat); c = (c - .5) * contrast + .5; c *= mix(vec3(1.), tint, smoothstep(.3, 1., l));
    if (lut > 0.) c = mix(c, texture(tLut, clamp(c, 0., 1.) * (23. / 24.) + .5 / 24.).rgb, lut);
    c *= 1. - r2 * dark; if (grain > 0.) { float n = h2(gl_FragCoord.xy + fract(clock) * 311.) + h2(gl_FragCoord.yx + fract(clock * 1.7) * 173.) - 1.; c += n * grain * (1. - .7 * l); }
    c += (h2(gl_FragCoord.xy) - .5) / 255.; gl_FragColor = vec4(c, 1.); }` };

/* Edge-aware upscaling after AMD's FidelityFX Super Resolution 1 (EASU): twelve samples around each pixel, weighted along the local edge,
   so a picture drawn at 60 to 90 percent keeps clean lines when it is shown at full size. */
export const Upscale = { uniforms: { tDiffuse: { value: null }, src: { value: new THREE.Vector2(1, 1) } }, vertexShader: VERT,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 src; varying vec2 v; vec3 T(vec2 p){ return textureLod(tDiffuse, (p + .5) / src, 0.).rgb; } float L(vec3 c){ return c.b * .5 + c.r * .5 + c.g; }
  void set(inout vec2 dir, inout float len, float w, float a, float b, float c, float d, float e){ float dc = d - c, cb = c - b, lx = max(abs(dc), abs(cb)); float dx = d - b; dir.x += dx * w; lx = clamp(abs(dx) / max(lx, 1e-5), 0., 1.); len += lx * lx * w; float ec = e - c, ca = c - a, ly = max(abs(ec), abs(ca)), dy = e - a; dir.y += dy * w; ly = clamp(abs(dy) / max(ly, 1e-5), 0., 1.); len += ly * ly * w; }
  void tap(inout vec3 s, inout float w, vec2 o, vec2 dir, vec2 len, float lob, float clp, vec3 c){ vec2 r = vec2(dot(o, dir), dot(o, vec2(-dir.y, dir.x))) * len; float d2 = min(dot(r, r), clp), b = .4 * d2 - 1., a = lob * d2 - 1.; b *= b; a *= a; b = 1.5625 * b - .5625; float k = b * a; s += c * k; w += k; }
  void main(){ vec2 pp = v * src - .5, fp = floor(pp); pp -= fp; vec3 b = T(fp + vec2(0., -1.)), c = T(fp + vec2(1., -1.)), e = T(fp + vec2(-1., 0.)), f = T(fp), g = T(fp + vec2(1., 0.)), h = T(fp + vec2(2., 0.)), i = T(fp + vec2(-1., 1.)), j = T(fp + vec2(0., 1.)), k = T(fp + vec2(1., 1.)), l = T(fp + vec2(2., 1.)), n = T(fp + vec2(0., 2.)), o = T(fp + vec2(1., 2.));
    float bL = L(b), cL = L(c), eL = L(e), fL = L(f), gL = L(g), hL = L(h), iL = L(i), jL = L(j), kL = L(k), lL = L(l), nL = L(n), oL = L(o); vec2 dir = vec2(0.); float len = 0.;
    set(dir, len, (1. - pp.x) * (1. - pp.y), bL, eL, fL, gL, jL); set(dir, len, pp.x * (1. - pp.y), cL, fL, gL, hL, kL); set(dir, len, (1. - pp.x) * pp.y, fL, iL, jL, kL, nL); set(dir, len, pp.x * pp.y, gL, jL, kL, lL, oL);
    float dr = dot(dir, dir); if (dr < 1. / 32768.) dir = vec2(1., 0.); else dir *= inversesqrt(dr); len = len * .5; len *= len; float st = dot(dir, dir) / max(abs(dir.x), abs(dir.y)); vec2 l2 = vec2(1. + (st - 1.) * len, 1. - .5 * len); float lob = .5 + (.21 - .5) * len, clp = 1. / lob; vec3 s = vec3(0.); float w = 0.;
    tap(s, w, vec2(0., -1.) - pp, dir, l2, lob, clp, b); tap(s, w, vec2(1., -1.) - pp, dir, l2, lob, clp, c); tap(s, w, vec2(-1., 1.) - pp, dir, l2, lob, clp, i); tap(s, w, vec2(0., 1.) - pp, dir, l2, lob, clp, j); tap(s, w, -pp, dir, l2, lob, clp, f); tap(s, w, vec2(-1., 0.) - pp, dir, l2, lob, clp, e);
    tap(s, w, vec2(1., 1.) - pp, dir, l2, lob, clp, k); tap(s, w, vec2(2., 1.) - pp, dir, l2, lob, clp, l); tap(s, w, vec2(2., 0.) - pp, dir, l2, lob, clp, h); tap(s, w, vec2(1., 0.) - pp, dir, l2, lob, clp, g); tap(s, w, vec2(1., 2.) - pp, dir, l2, lob, clp, o); tap(s, w, vec2(0., 2.) - pp, dir, l2, lob, clp, n);
    gl_FragColor = vec4(clamp(s / w, min(min(f, g), min(j, k)), max(max(f, g), max(j, k))), 1.); }` };
