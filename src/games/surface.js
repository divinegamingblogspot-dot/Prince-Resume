/* What things are made of. Every toon material of the games passes through here and gains a second, physical way of being lit:
   true falloff, shine that depends on how rough a surface is, fine grain (wood, stone, plaster, metal, cloth, skin) that appears when you come near,
   dirt near the ground, wetness and puddles. The three looks (Anime, Blend, Realistic) are one number, so changing them never rebuilds a shader. */
import * as THREE from 'three';
import { detail } from './relief.js';

export const real = { value: 1 }, fine = { value: 1 }, wet = { value: 0 }, gloss = { value: 0 }, rain = { value: 0 }, wetTime = { value: 0 }, sweat = { value: 0 }, caustic = { value: 0 };
export const skyLow = { value: new THREE.Color('#9fd3ff') }, skyHigh = { value: new THREE.Color('#2a63e0') }, indoors = { value: 0 };
export const STYLE = { anime: 0, mix: .5, real: 1 };

/* where water stands on the ground and the rings that raindrops make in it; the same rule in every shader that needs it */
export const PUDDLE = `
  float pdH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float pdN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(pdH(i), pdH(i + vec2(1., 0.)), f.x), mix(pdH(i + vec2(0., 1.)), pdH(i + 1.), f.x), f.y); }
  float mkPuddle(vec2 p, float w){ float n = pdN(p * .33 + 7.) * .62 + pdN(p * .95 + 3.) * .27 + pdN(p * 3.1) * .11, e = .8 - w * .24; return smoothstep(e, e + .035, n) * smoothstep(.12, .4, w); }
  vec2 mkDrops(vec2 p, float t){ vec2 sum = vec2(0.); for (int i = 0; i < 2; i++) { vec2 q = p * (1.7 + float(i) * .9) + float(i) * 5.3, id = floor(q); float n = pdH(id + float(i) * 3.), k = fract(t * (.7 + n * .5) + n * 9.); vec2 c = vec2(pdH(id + 1.7), pdH(id + 4.1)) * .5 + .25, d = fract(q) - c; float l = length(d), r = k * .46; sum += d / max(l, 1e-3) * sin((l - r) * 60.) * smoothstep(.07, 0., abs(l - r)) * (1. - k); } return sum; }\n`;

/* 0 paint, 1 wood, 2 stone, 3 plaster, 4 metal: read from the colour, because the world is built from plain coloured shapes */
export function kindOf(color) {
  const h = {}; new THREE.Color(color).getHSL(h, THREE.SRGBColorSpace); const a = h.h * 360;
  if (a > 38 && a < 56 && h.s > .8 && h.l > .5 && h.l < .75) return 4; if (a >= 12 && a <= 44 && h.s > .18 && h.s < .72 && h.l < .56) return 1; if (h.l > .8 && h.s < .75) return 3; if (h.s < .24) return h.l < .2 ? 4 : 2; return 0;
}

const VARY = 'varying vec3 sfW, sfO, sfA;\n';
const VERTEX = `#include <project_vertex>
  { vec4 sfP = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
    sfP = instanceMatrix * sfP;
  #endif
  sfW = (modelMatrix * sfP).xyz; vec3 sfS = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)); sfO = position * sfS; sfA = sfS.x > sfS.y * 1.2 && sfS.x >= sfS.z ? vec3(1., 0., 0.) : sfS.z > sfS.y * 1.2 ? vec3(0., 0., 1.) : vec3(0., 1., 0.); }`;
const PARS = `uniform sampler2D mkRock, mkWood; uniform float sfTex; uniform float mkReal, mkFine, mkWet, mkRain, mkClock, mkSweat, mkInside, sfK; uniform vec3 mkLow, mkHigh; uniform float mkCaus; float sfR = .75, sfNear = 0., sfPd = 0., sfMetal = 0., sfUp = 0.;
  float sfH3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float sfN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(sfH3(i), sfH3(i + vec3(1,0,0)), f.x), mix(sfH3(i + vec3(0,1,0)), sfH3(i + vec3(1,1,0)), f.x), f.y), mix(mix(sfH3(i + vec3(0,0,1)), sfH3(i + vec3(1,0,1)), f.x), mix(sfH3(i + vec3(0,1,1)), sfH3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  /* light that water has bent into a moving net */
  float sfCaus(vec2 p, float t){ mat2 r = mat2(.8, .6, -.6, .8); float c = 0., a = 1.; p *= 1.15; for (int i = 0; i < 3; i++) { p = r * p + vec2(t * .13, t * .09); vec2 q = p + .55 * vec2(sin(p.y * 1.7 + t * .9), cos(p.x * 1.5 - t * .7)); c += a * pow(1. - abs(sin(q.x) * cos(q.y * 1.1)), 7.); a *= .72; p *= 1.35; } return c * .62; }
  vec3 sfBend(vec3 n, float h, float amp){ vec3 vp = -vViewPosition, sx = dFdx(vp), sy = dFdy(vp), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1), dx = dFdx(h) * amp, dy = dFdy(h) * amp; vec3 g = sign(det) * (dx * r1 + dy * r2), o = abs(det) * n - g; float l = length(o); return l > 1e-12 ? mix(n, o / l, .999) : n; }\n` + PUDDLE;
/* the toon way and the physical way side by side; "wrap" lets light creep round soft things such as skin, leaves and hair */
const LIT = (wrap, two, thin) => `struct ToonMaterial { vec3 diffuseColor; };
  float sfGgx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (3.14159 * d * d + 1e-5); }
  void RE_Direct_Toon(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight) {
    vec3 cel = getGradientIrradiance(geometryNormal, directLight.direction) * directLight.color; float nl = dot(geometryNormal, directLight.direction);
    if (mkReal > 0.) { vec3 w = ${wrap}, soft = clamp((${thin ? 'max(nl, .5 - nl * .35)' : 'nl'} + w) / ((1. + w) * (1. + w * .5)), 0., 1.); cel = mix(cel, soft * directLight.color * 1.08, mkReal);
      float l = clamp(nl, 0., 1.); if (l > 0.) { vec3 h = normalize(directLight.direction + geometryViewDir); float nh = clamp(dot(geometryNormal, h), 0., 1.), vh = clamp(dot(geometryViewDir, h), 0., 1.), nv = clamp(dot(geometryNormal, geometryViewDir), .04, 1.), a = max(sfR * sfR, .004), k = (sfR + 1.) * (sfR + 1.) * .125; vec3 f0 = mix(vec3(.04), material.diffuseColor, sfMetal), f = f0 + (1. - f0) * pow(1. - vh, 5.); float g = 1. / (4. * (l * (1. - k) + k) * (nv * (1. - k) + k)), d = ${two ? 'mix(sfGgx(nh, a), sfGgx(nh, min(1., a * 2.6)), .6)' : 'sfGgx(nh, a)'}; reflectedLight.directSpecular += min(f * d * g, vec3(16.)) * l * directLight.color * mkReal; } }
    reflectedLight.directDiffuse += cel * BRDF_Lambert(material.diffuseColor) * (1. - sfMetal * .6 * mkReal);
  }
  void RE_IndirectDiffuse_Toon(const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight) {
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
    if (mkReal > 0.) { vec3 r = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix), sky = mix(mkLow, mkHigh, smoothstep(-.05, .6, r.y)) * smoothstep(-.35, .15, r.y); sky = mix(sky, mkLow * .35, mkInside); float nv = abs(dot(geometryNormal, geometryViewDir)); vec4 q = sfR * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; vec3 f0 = mix(vec3(.04), material.diffuseColor, sfMetal); reflectedLight.indirectSpecular += sky * (f0 * (-1.04 * a + q.z) + max(1.04 * a + q.w, 0.)) * mkReal * .85; }
  }
  #define RE_Direct RE_Direct_Toon
  #define RE_IndirectDiffuse RE_IndirectDiffuse_Toon\n`;

/* the grain of each kind of thing: height of the fine relief, its depth in metres, how rough it is */
const WORLD = `{ float far = length(vViewPosition); sfNear = smoothstep(24., 5., far) * mkReal * mkFine; sfR = sfK < .5 ? .55 : sfK < 1.5 ? .64 : sfK < 2.5 ? .84 : sfK < 3.5 ? .9 : .3; sfMetal = sfK > 3.5 ? .85 : 0.; sfUp = clamp(inverseTransformDirection(normal, viewMatrix).y, -1., 1.);
    if (sfNear > .01) { vec3 o = sfO; float h, amp, shade = 0.;
    #ifndef SF_GROUND
      /* painted wood and rock (relief.js) where there are pictures of it, seen from the side the surface faces */
      if (sfTex > .5 && sfK > .5 && sfK < 2.5) { vec3 dx = dFdx(o), dy = dFdy(o), g = abs(cross(dx, dy)); g /= max(g.x + g.y + g.z, 1e-12); vec4 tx;
        if (sfK < 1.5) { vec3 ax = g.x > g.y && g.x > g.z ? vec3(1., 0., 0.) : g.y > g.z ? vec3(0., 1., 0.) : vec3(0., 0., 1.), al = dot(ax, sfA) > .5 ? ax.yzx : sfA, ac = cross(ax, al); tx = textureGrad(mkWood, vec2(dot(o, ac) + dot(o, ax) * 3.7, dot(o, al)) * .85, vec2(dot(dx, ac), dot(dx, al)) * .85, vec2(dot(dy, ac), dot(dy, al)) * .85); amp = .006; shade = (tx.a - .5) * .6; }
        else { vec3 w = g * g * g; w /= w.x + w.y + w.z; tx = textureGrad(mkRock, o.zy * .42, dx.zy * .42, dy.zy * .42) * w.x + textureGrad(mkRock, o.xz * .42, dx.xz * .42, dy.xz * .42) * w.y + textureGrad(mkRock, o.xy * .42 + .3, dx.xy * .42, dy.xy * .42) * w.z; amp = .026; shade = (tx.a - .5) * .8; }
        h = tx.r; } else
    #else
      if (sfTex > .5) { h = sfN(o * 38.); amp = .0016; } else
    #endif
      if (sfK < .5) { h = sfN(o * 62.) * .3 + sfN(o * 13.) * .7; amp = .0012; } else if (sfK < 1.5) { vec3 g = o - sfA * dot(o, sfA) * .93; float ring = sfN(g * 9.); h = sfN(g * 46.) * .55 + sfN(g * 120.) * .2 + abs(fract(ring * 5.) - .5) * .5; amp = .0036; } else if (sfK < 2.5) { h = sfN(o * 5.) * .5 + sfN(o * 17.) * .3 + sfN(o * 52.) * .2; amp = .011; } else if (sfK < 3.5) { h = sfN(o * 11.) * .5 + sfN(o * 48.) * .5; amp = .0034; } else { h = sfN(o * vec3(9., 90., 9.)) * .6 + sfN(o * 30.) * .4; amp = .0006; }
      normal = sfBend(normal, h, amp * sfNear); float deep = sfK > .5 && sfK < 1.5 ? .5 : sfK < .5 || sfK > 3.5 ? .1 : .3; diffuseColor.rgb *= 1. + (h - .5) * deep * sfNear + shade * sfNear; sfR = clamp(sfR + (h - .5) * .22 * sfNear, .08, 1.); }
    /* dust and splashes gather on the lowest half metre of walls, posts and boxes */
    float low = smoothstep(.55, .0, sfW.y) * step(-.02, sfW.y) * (1. - smoothstep(.55, .9, abs(sfUp))) * mkReal; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .54, .46), low * (.3 + .6 * pdN(sfW.xz * 3. + sfW.y * 5.)));
    if (mkWet > .01 && mkInside < .5) { float soak = mkWet * (.45 + .55 * max(sfUp, 0.)); diffuseColor.rgb *= 1. - .36 * soak * (1. - sfMetal); sfR = mix(sfR, .24, soak * .8); if (abs(sfW.y) < .12 && sfUp > .85) { sfPd = mkPuddle(sfW.xz, mkWet); diffuseColor.rgb *= 1. - .5 * sfPd; sfR = mix(sfR, .06, sfPd); vec2 d = mkDrops(sfW.xz, mkClock) * mkRain * .3; normal = normalize(mix(normal, normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz), sfPd)); } } }\n`;
const SKIN = `{ float far = length(vViewPosition), px = length(fwidth(vBind)); sfNear = mkReal * mkFine * smoothstep(.0014, .0004, px); float oil = kFaceS * (exp(-pow(kFX.x / .02, 2.)) * .11 + smoothstep(1.51, 1.54, kFX.y) * .05); sfR = .5 - oil + (sfN(vBind * 120.) - .5) * .12; sfR = mix(sfR, .3, kLipS * .6);
    if (sfNear > .01) { float a = sfN(vBind * 1250.), b = sfN(vBind * 2600.), pore = smoothstep(.62, .3, a) * .7 + b * .3; normal = sfBend(normal, 1. - pore, .00011 * sfNear * (1. - kLipS)); if (kLipS > .1) normal = sfBend(normal, sfN(vec3(vBind.x * 900., vBind.y * 160., 1.)), .00016 * sfNear * kLipS); diffuseColor.rgb *= 1. - pore * .035 * sfNear; }
    /* small uneven colour: a little redder on nose, cheeks, knuckles and ears, as in life */
    diffuseColor.rgb *= mix(vec3(1.), vec3(1.035, .965, .95), mkReal * (sfN(vBind * 34.) * .8));
    /* folds that come and go with the face: smile lines, frown, raised brows */
    if (kFaceS > .01 && mkReal > 0.) { vec2 q = vec2(abs(vBind.x), vBind.y); float sm = uFold.x, fr = uFold.y, br = uFold.z, ln = 0.; vec2 e = q - vec2(.0285, 1.4365); float bow = abs(e.x - (.0035 - e.y * .42) ); ln += sm * exp(-pow(bow / .0016, 2.)) * smoothstep(.024, .008, abs(e.y)); ln += sm * .6 * exp(-pow((q.y - 1.4915 - sin((q.x - .056) * 420.) * .0005 + abs(q.x - .06) * .12) / .0009, 2.)) * smoothstep(.0535, .0565, q.x) * smoothstep(.067, .06, q.x);
      ln += fr * exp(-pow((q.x - .0052) / .0011, 2.)) * smoothstep(1.505, 1.511, q.y) * smoothstep(1.53, 1.522, q.y); for (int i = 0; i < 3; i++) ln += br * .7 * exp(-pow((q.y - 1.5405 - float(i) * .0085 + q.x * q.x * 1.6) / .0011, 2.)) * smoothstep(.042, .025, q.x); ln = min(ln, 1.) * kFaceS * mkReal; normal = sfBend(normal, -ln, .0006); diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .62, .58), ln * .5); }
    float damp = max(mkSweat * uDamp, mkWet * (1. - mkInside) * .75) * mkReal; if (damp > .02) { float bead = smoothstep(.72, .8, sfN(vBind * 330.)) * smoothstep(.0011, .0004, px); normal = sfBend(normal, bead, .0007 * damp); sfR = mix(sfR, .2, damp * (.45 + .55 * bead)); diffuseColor.rgb *= 1. - .07 * damp; } }\n`;
/* Cloth. First the folds: they gather in the elbow, the knee, under the arm and at the waist, and deepen as the joint bends (LK_FLEX), while skirts
   and capes fall in long soft lines (LK_HANGS). Then the thread itself, which is different for every fabric:
   uFinish 0 cotton, .2 wool, .3 knit, .4 denim, 1 satin, 2 velvet, 3 leather, 4 sequins, 5 metal. */
const CLOTH = `{ float px = length(fwidth(vBind)); sfNear = mkReal * mkFine * smoothstep(.0011, .00035, px); sfR = uFinish < .5 ? .86 : uFinish < 1.5 ? .4 : uFinish < 2.5 ? .92 : uFinish < 3.5 ? .44 : .5; sfMetal = uFinish > 4.5 ? .7 : 0.;
    float ckFar = mkReal * mkFine * smoothstep(.0075, .0022, px), ckSoft = uFinish < .5 ? 1. : uFinish < 1.5 ? .8 : uFinish < 2.5 ? .55 : uFinish < 3.5 ? .75 : uFinish < 4.5 ? .3 : 0.;
    if (ckFar * ckSoft > .01) { vec3 q = vec3(abs(vBind.x), vBind.yz); float n0 = sfN(vBind * vec3(31., 23., 31.)), n1 = sfN(vBind * vec3(9., 7., 9.) + 4.), h = 0., k = 0.;
    #ifdef LK_HANGS
      { float t = clamp((1.02 - q.y) / .8, 0., 1.), a = atan(vBind.x, vBind.z); h += (sin(a * 23. + n1 * 9. + q.y * 1.5) * .6 + sin(a * 41. + n1 * 14.) * .3) * smoothstep(.02, .5, t) * .55; }
    #else
      vec4 u = vec4(0.);
      #ifdef LK_FLEX
        u = vBind.x > 0. ? vec4(uFlexA.xz, uFlexB.xz) : vec4(uFlexA.yw, uFlexB.yw);
      #endif
      { vec3 e = q - vec3(.309, 1.094, .024); float t = dot(e, vec3(.68, -.733, .017)), g = exp(-t * t / .0036) * step(.19, q.x); k = g * (.22 + .95 * u.x) * mix(.5, 1., smoothstep(-.03, .04, e.z)); h += sin((t + (n0 - .5) * .016) * 235.) * k; }
      { vec2 e = q.xy - vec2(.168, 1.215); float d = length(e), g = exp(-d * d / .0062); h += sin(atan(e.y, e.x) * 8. + n0 * 3.) * g * (.62 - .42 * u.z); }
      { float t = q.y - 1.035; h += sin((q.y + sin(vBind.x * 17. + 1.) * .007 + (n0 - .5) * .018) * 175.) * exp(-t * t / .0022) * step(q.x, .19) * .34; }
      { float t = q.y - .498, g = exp(-t * t / .005) * step(q.x, .27); h += sin((t + (n0 - .5) * .02) * 185.) * g * (.18 + .95 * u.y); }
      { float t = q.y - .125; h += sin((q.y + (n0 - .5) * .014) * 250.) * exp(-t * t / .0016) * step(q.x, .27) * .45; }
      { float t = q.y - .86; h += sin((q.x * .8 + abs(q.y - .82) + (n0 - .5) * .02) * 150.) * exp(-t * t / .0026) * step(q.x, .2) * .2; }
    #endif
      h += (n1 - .5) * .9 + (n0 - .5) * .35; float w = ckFar * ckSoft; normal = sfBend(normal, h, .0029 * w); diffuseColor.rgb *= 1. + clamp(h, -1., 1.) * .11 * w; }
    if (sfNear > .01) { float h, amp = .00012, tint = .1; vec3 o = vBind;
      if (uFinish > 2.5 && uFinish < 3.5) { /* leather: pebbles, and fine cracks where it creases */ float a = sfN(o * 390.), b = sfN(o * 820.), c = abs(sfN(o * 130. + 7.) - .5); h = smoothstep(.2, .8, a) * .6 + b * .25 + smoothstep(.0, .07, c) * .3; amp = .00021; sfR += (sfN(o * 21.) - .5) * .22; tint = .16; }
      else if (uFinish > .15 && uFinish < .25) { /* wool: matted, a few loose fibres */ h = sfN(o * vec3(700., 260., 700.)) * .55 + sfN(o * vec3(260., 900., 260.)) * .45; amp = .00026; tint = .2; }
      else if (uFinish > .25 && uFinish < .35) { /* knit: rows of little Vs */ float a = atan(o.x, o.z + .01) * .16 * 1450., y = o.y * 1150.; h = pow(abs(sin(a + abs(sin(y * .5)) * 1.3)), .7) * (.65 + .35 * abs(sin(y * .5))); amp = .0003; tint = .22; }
      else if (uFinish > .35 && uFinish < .45) { /* denim: diagonal twill with pale threads */ float d = (o.y + (abs(o.x) + o.z) * .8) * 3300.; h = sin(d) * .5 + .5; amp = .00016; float pale = smoothstep(.55, .95, sfN(o * vec3(900., 240., 900.))); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.5 + .05, pale * .35 * sfNear); tint = .22; }
      else if (uFinish > .5 && uFinish < 1.5) { /* satin: long smooth threads */ h = sin(o.x * 5200. + sin(o.y * 900.) * .4) * .5 + .5; amp = .000035; tint = .05; }
      else if (uFinish > 1.5 && uFinish < 2.5) { /* velvet: a pile that has been stroked this way and that */ float s = sfN(o * vec3(26., 14., 26.)); h = sfN(o * 1500.); amp = .00012; diffuseColor.rgb *= .84 + .32 * smoothstep(.35, .7, s); tint = .12; }
      else if (uFinish > 4.5) { /* worn metal: brushed, with small dents and scratches */ h = sfN(o * vec3(60., 1500., 60.)) * .5 + smoothstep(.0, .012, abs(sfN(o * vec3(170., 40., 90.)) - .5)) * .6 + sfN(o * 34.) * 2.; amp = .00012; sfR = clamp(.34 + (sfN(o * 27.) - .5) * .4, .16, .7); tint = .1; }
      else { float th = 2850.; h = sin(o.x * th) * sin(o.y * th + 1.57 * step(0., sin(o.x * th * .5))) * .5 + .5; }
      normal = sfBend(normal, h, amp * sfNear); diffuseColor.rgb *= 1. + (min(h, 1.) - .5) * tint * sfNear; }
    if (mkWet > .01 && mkInside < .5) { diffuseColor.rgb *= 1. - .34 * mkWet; sfR = mix(sfR, .34, mkWet * .7); } }\n`;
const HAIR = `sfR = .62; if (mkWet > .01 && mkInside < .5) { diffuseColor.rgb *= 1. - .35 * mkWet; sfR = .4; }\n`;
/* a clear dome over the iris: sky and sun mirror in it, so the eyes look moist */
const EYE = `sfR = .07;\n`;
const KINDS = {
  world: ['vec3(.06)', WORLD], leaf: ['vec3(.35, .5, .2)', 'sfR = .6; if (mkWet > .01) { diffuseColor.rgb *= 1. - .22 * mkWet; sfR = .3; }\n'], skin: ['vec3(.5, .23, .14)', SKIN, true], cloth: ['vec3(.14)', CLOTH], hair: ['vec3(.35)', HAIR], eye: ['vec3(.3)', EYE], plain: ['vec3(.1)', 'sfR = .6;\n']
};
/* s: the shader about to be built · as: one of KINDS · kind: 0 to 4, only for "world" */
export function surface(s, as = 'world', kind = 0, extra = {}) {
  const [wrap, code, two] = KINDS[as];
  Object.assign(s.uniforms, { mkReal: real, mkFine: fine, mkWet: wet, mkRain: rain, mkClock: wetTime, mkSweat: sweat, mkCaus: caustic, mkInside: indoors, mkLow: skyLow, mkHigh: skyHigh, sfK: { value: kind }, sfTex: detail.on, mkRock: detail.rock, mkWood: detail.wood }, extra);
  s.vertexShader = VARY + s.vertexShader.replace('#include <project_vertex>', VERTEX);
  /* the grain and light functions read vViewPosition, so it is declared first */
  s.fragmentShader = VARY + s.fragmentShader.replace('#include <lights_toon_pars_fragment>', () => 'varying vec3 vViewPosition;\n' + PARS + LIT(wrap, two, as === 'leaf'));
  if (as === 'skin') s.fragmentShader = s.fragmentShader.replace('#include <lights_toon_fragment>', () => '#define kFaceS kFace\n#define kLipS kLip\nvec2 kFX = vec2(vBind.x, vBind.y);\n#include <lights_toon_fragment>');
  s.fragmentShader = s.fragmentShader.replace('#include <lights_toon_fragment>', () => code + '#include <lights_toon_fragment>').replace('#include <opaque_fragment>', () => 'outgoingLight += (reflectedLight.directSpecular + reflectedLight.indirectSpecular);\nif (mkCaus > .01) { float cu = clamp(inverseTransformDirection(normal, viewMatrix).y * .6 + .5, .12, 1.); outgoingLight += diffuseColor.rgb * vec3(.72, 1., .94) * sfCaus(sfW.xz + sfW.y * .45, mkClock) * cu * mkCaus; }\n#include <opaque_fragment>');
  return s;
}
/* wraps whatever a material already does to its shader */
export function dressed(m, as, kind, extra) { const before = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = function (s, r) { surface(s, as, kind, extra); before.call(m, s, r); }; m.customProgramCacheKey = () => 'sf-' + as + key.call(m); return m; }
