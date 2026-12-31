// Everyone who lives in this city: bodies, faces, hair and clothes. Pure maths, runs on worker threads.
import { cap, ell, box, cyl, tor, hex, sculptData, mergeData, strands } from './core.js';
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const AD = [.64, -.768, 0]; // relaxed modelling pose for the arms

export const BONES = (() => {
  const b = [['hips', null, 0, .88, 0], ['spine', 'hips', 0, 1.0, 0], ['chest', 'spine', 0, 1.16, 0], ['neck', 'chest', 0, 1.35, 0], ['head', 'neck', 0, 1.42, 0]];
  for (const [s, k] of [['L', 1], ['R', -1]]) b.push(['arm' + s, 'chest', .165 * k, 1.305, 0], ['fore' + s, 'arm' + s, (.165 + AD[0] * .26) * k, 1.305 + AD[1] * .26, 0], ['hand' + s, 'fore' + s, (.165 + AD[0] * .49) * k, 1.305 + AD[1] * .49, 0], ['thigh' + s, 'hips', .088 * k, .85, 0], ['shin' + s, 'thigh' + s, .096 * k, .46, .008], ['foot' + s, 'shin' + s, .1 * k, .075, 0]);
  return b;
})();

function bodyParts(c, cell) {
  const sk = hex(c.skin), top = hex(c.top), bot = hex(c.bottom || c.top), shoe = hex(c.shoe || '#4a2c1c'), b = c.belly || 0, fem = c.female ? 1 : 0, P = [];
  const T = { bone: 'chest', k: .07 }, cov = c.kurta || c.long;
  const skirt = (y0) => (x, y) => { const t = ss(.92, .55, y) * .8, l = ss(-.09, .09, x), q = y0 < .4 ? ss(.55, .2, y) : 0; return [['hips', 1 - t], ['thighL', t * l * (1 - q)], ['thighR', t * (1 - l) * (1 - q)], ['shinL', t * l * q], ['shinR', t * (1 - l) * q]]; };
  const SKIRT = (P) => { if (c.kurta) P.push(cap([0, .92, 0], [0, .5, .004], .14 + b * .7, .182 + b * .4, top, { sz: .78, bone: skirt(.6), k: .05, clip: .55 }), box([0, .3, 0], [.5, .25, .5], .001, top, { sub: 1, k: .008 })); if (c.long) P.push(cap([0, .9, 0], [0, .06, .01], .145, .19, bot, { sz: .8, bone: skirt(.1), k: .03, clip: .06 }), box([0, -.2, 0], [.5, .26, .5], .001, bot, { sub: 1, k: .008 })); };
  P.push(ell([0, 1.2, -.004], [.158 - fem * .014, .15, .104 + b * .3], top, T), ell([0, 1.02, .008 + b * .4], [.128 + b * .5 - fem * .01, .14, .094 + b], c.midriff ? sk : top, { bone: 'spine', k: .08, m: c.midriff ? 1 : 0 }), ell([0, .885, 0], [.146 + fem * .012, .1, .112 + b * .4], c.kurta ? top : bot, { bone: 'hips', k: .07 }));
  if (fem) P.push(ell([.058, 1.19, .078], [.054, .05, .044], top, { bone: 'chest', k: .05 }), ell([-.058, 1.19, .078], [.054, .05, .044], top, { bone: 'chest', k: .05 }));
  for (const k of [1, -1]) P.push(cap([.02 * k, 1.325, -.012], [.142 * k, 1.292, -.006], .05, .047, top, { bone: 'chest', k: .045 }));
  SKIRT(P);
  P.push(cap([0, 1.3, -.012], [0, 1.45, 0], .05, .047, sk, { bone: (x, y) => { const t = ss(1.33, 1.42, y); return [['chest', 1 - t], ['neck', t]]; }, k: .03, m: 1 }));
  if (c.collar) P.push(cap([-.03, 1.352, -.006], [.03, 1.352, -.006], .052, .052, hex(c.collar), { bone: 'chest', k: .012, sz: 1 }));
  for (const [s, k] of [['L', 1], ['R', -1]]) {
    const S = [.165 * k, 1.305, 0], E = [(.165 + AD[0] * .26) * k, 1.305 + AD[1] * .26, 0], W = [(.165 + AD[0] * .49) * k, 1.305 + AD[1] * .49, 0], at = (f) => [S[0] + (E[0] - S[0]) * f, S[1] + (E[1] - S[1]) * f, 0];
    P.push(cap(S, E, .045, .036, sk, { bone: 'arm' + s, k: .03, m: 1 }), cap(E, W, .036, .026, sk, { bone: 'fore' + s, k: .025, m: 1 }));
    const sl = c.sleeve ?? .55;
    if (sl > 0) P.push(cap(S, at(Math.min(sl, 1)), .049, .049, top, { bone: 'arm' + s, k: .03 }));
    if (sl > 1) P.push(cap(E, [E[0] + (W[0] - E[0]) * (sl - 1), E[1] + (W[1] - E[1]) * (sl - 1), 0], .047, .04, top, { bone: 'fore' + s, k: .03 }));
    if (!c.long) {
      const w = c.loose ? .014 : 0, H = [.088 * k, .85, 0], K = [.096 * k, .46, .008], F = [.1 * k, .1, -.004], sh = c.shorts;
      if (sh) P.push(cap(K, F, .046, .034, sk, { bone: 'shin' + s, k: .02, m: 1 }), cap([.09 * k, .7, 0], K, .06, .047, sk, { bone: 'thigh' + s, k: .02, m: 1 }));
      P.push(cap(H, sh ? [.094 * k, .53, .004] : K, .082, .06 + w + (sh ? .018 : 0), bot, { bone: 'thigh' + s, k: cov ? .004 : sh ? .012 : .035 }));
      if (!sh) P.push(cap(K, F, .056 + w, .042 + w, bot, { bone: 'shin' + s, k: cov ? .012 : .035 }), cap(F, [.1 * k, .06, 0], .032, .03, sk, { bone: 'shin' + s, k: .004, m: 1 }));
    }
    const fc = c.chappal ? sk : shoe, fm = c.chappal ? 1 : 0;
    P.push(ell([.1 * k, .045, .0], [.036, .04, .046], fc, { bone: 'foot' + s, k: .02, m: fm }), ell([.105 * k, .036, .078], [.04, .026, .07], fc, { bone: 'foot' + s, k: .03, m: fm }), box([.104 * k, .011, .042], [.043, .011, .112], .01, c.chappal ? shoe : [.75, .73, .68], { bone: 'foot' + s, k: .004 }));
    if (c.chappal) P.push(cap([.075 * k, .04, .045], [.104 * k, .066, .085], .009, .009, shoe, { bone: 'foot' + s, k: .004 }), cap([.138 * k, .04, .045], [.104 * k, .066, .085], .009, .009, shoe, { bone: 'foot' + s, k: .004 }));
  }
  if (c.pallu) { const pc = hex(c.pallu); P.push(cap([-.13, .96, .075], [.12, 1.3, .06], .055, .05, pc, { bone: (x, y) => { const t = ss(.95, 1.12, y); return [['spine', 1 - t], ['chest', t]]; }, k: .02, sz: .8 }), cap([.12, 1.33, .02], [.13, 1.3, -.09], .05, .05, pc, { bone: 'chest', k: .03 }), cap([.13, 1.28, -.1], [.12, .72, -.17], .055, .1, pc, { sz: .32, bone: (x, y) => { const t = ss(.85, 1.15, y); return [['hips', 1 - t], ['chest', t]]; }, k: .02 })); }
  const hands = [['L', 1], ['R', -1]].map(([s, k]) => {
    const W = [(.165 + AD[0] * .49) * k, 1.305 + AD[1] * .49, 0], o = (d, n, z) => [W[0] + (AD[0] * d - .768 * n) * k, W[1] + AD[1] * d - .64 * n, z], B = { bone: 'hand' + s, k: .012, m: 1 }, F = { ...B, k: .005 };
    const H = [cap(o(-.03, 0, 0), o(.02, 0, 0), .0255, .024, sk, { ...B, k: .02, bone: 'hand' + s }), ell(o(.05, .002, .002), [.03, .034, .036], sk, { ...B, k: .02 })];
    for (const [z, l, r] of [[.027, .062, .0095], [.009, .07, .0098], [-.009, .065, .0095], [-.026, .05, .0085]]) H.push(cap(o(.072, .002, z), o(.072 + l * .52, .006, z * 1.08), r, r * .96, sk, F), cap(o(.072 + l * .52, .006, z * 1.08), o(.072 + l * .96, .024, z * 1.06), r * .95, r * .82, sk, F), ell(o(.072 + l * 1.0, .02, z * 1.06), [r * .55, r * .55, r * .5], mixc(sk, [1, .8, .74], .5), { ...F, k: .002 }));
    H.push(cap(o(.02, .004, .024), o(.055, .014, .05), .013, .011, sk, F), cap(o(.055, .014, .05), o(.085, .022, .054), .011, .009, sk, F));
    return { prims: H, cell: Math.min(.0062, cell * .55) };
  });
  return [{ prims: P, cell, colorFn: c.paint && ((x, y, z, k, s) => { if (s > .5 || y < .055) return null; const o = [0, 0, 0], h = cell * .42; for (const [a, b] of [[0, 0], [1, .4], [-1, -.4], [.4, -1], [-.4, 1], [.8, .8], [-.8, -.8], [.8, -.8], [-.8, .8]]) { const q = c.paint(x + a * h, y + b * h, z, k) || k; o[0] += q[0] / 9; o[1] += q[1] / 9; o[2] += q[2] / 9; } return o; }) }, ...hands];
}

function headData(c, cell) {
  const sk = hex(c.skin), lip = mixc(sk, hex(c.female ? '#b0353f' : '#8a3a34'), c.female ? .42 : .4), blush = mixc(sk, [.75, .16, .1], .3), f = c.face || {}, w = f.w || 1, kid = c.kid ? 1 : 0, S = { m: 1, k: .04 }, P = [];
  P.push(ell([0, .16, -.012], [.097 * w, .106, .11], sk, S), ell([0, .118, .022], [.083 * w, .09, .078], sk, { ...S, k: .03 }), ell([0, .062, .034], [(.063 + kid * .004) * w, .04, .054], sk, { ...S, k: .035 }), ell([0, .034, .07], [.027, .017 + (f.chin || 0), .021], sk, { ...S, k: .028 }));
  for (const k of [1, -1]) P.push(ell([.05 * k * w, .092, .06], [.026 + kid * .004, .023, .023], sk, { ...S, k: .03 }), cap([.014 * k, .1535, .0905], [.05 * k, .1535, .0745], .0105, .0095, sk, { ...S, k: .025 }), ell([.036 * k, .124, .113], [.027, .0195, .024], sk, { sub: 1, k: .018 }), ell([.1 * k * w, .115, -.008], [.012, .031, .021], sk, { ...S, k: .01, rot: [0, .4 * k, -.14 * k] }), ell([.113 * k * w, .118, .003], [.008, .02, .012], sk, { sub: 1, k: .006 }));
  const nz = f.nose || 0; P.push(cap([0, .14, .092], [0, .104, .1125 + nz], .008, .0112 + nz * .3, sk, { ...S, k: .016 }), ell([.0125, .0985, .103 + nz * .5], [.0085, .0072, .0095], sk, { ...S, k: .01 }), ell([-.0125, .0985, .103 + nz * .5], [.0085, .0072, .0095], sk, { ...S, k: .01 }));
  for (const k of [1, -1]) P.push(cap([.003 * k, .0685, .0985], [.026 * k, .0635, .0865], .0066, .0036, lip, { ...S, k: .004 }), cap([0, .0565, .0965], [.021 * k, .06, .088], .0076, .0042, lip, { ...S, k: .005 })); for (const k of [1, -1]) P.push(cap([0, .0628, .1055], [.0225 * k, .0625, .0935], .0015, .0012, sk, { sub: 1, k: .0025 }));
  P.push(cap([0, -.05, -.012], [0, .05, 0], .046, .048, sk, { ...S, k: .035 }));
  const old = c.old, g = sculptData(P, cell, null, (x, y, z, k, s, nx) => {
    if (old && z > .05) { const w = Math.max(0, Math.sin(y * 420 + Math.abs(x) * 60)) * ss(.155, .175, y) + ss(.02, .0, Math.abs(Math.abs(x) - .034 - (.09 - y) * .3)) * ss(.1, .06, y) * .3; k = mixc(k, [k[0] * .62, k[1] * .55, k[2] * .5], Math.min(1, w) * .45); }
    if (z > .02) k = mixc(k, blush, .5 * Math.exp(-(((Math.abs(x) - .05) / .022) ** 2 + ((y - .088) / .018) ** 2))); const eye = Math.exp(-(((Math.abs(x) - .036) / .03) ** 2 + ((y - .122) / .02) ** 2)); if (z > .04) k = mixc(k, [k[0] * .72, k[1] * .62, k[2] * .6], eye * (old ? .55 : .3));
    if (c.stubble && z > .0) k = mixc(k, [.09, .08, .08], .16 * ss(.095, .06, y) * ss(-.03, .02, y + 0) * ss(.0, .05, z)); return k;
  });
  const N = g.pos.length / 3, jaw = new Float32Array(N * 3), smile = new Float32Array(N * 3), blow = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const x = g.pos[i * 3], y = g.pos[i * 3 + 1], z = g.pos[i * 3 + 2], fr = ss(.0, .06, z);
    jaw[i * 3 + 1] = -.017 * ss(.0635, .0605, y) * fr * ss(-.02, .02, y + .01); jaw[i * 3 + 2] = -.004 * ss(.0635, .055, y) * fr;
    const cw = Math.exp(-(((Math.abs(x) - .025) / .013) ** 2 + ((y - .062) / .012) ** 2)) * fr, ck = Math.exp(-(((Math.abs(x) - .044) / .02) ** 2 + ((y - .088) / .018) ** 2)) * fr;
    smile[i * 3] = Math.sign(x) * (.0065 * cw + .002 * ck); smile[i * 3 + 1] = .0075 * cw + .005 * ck; smile[i * 3 + 2] = -.002 * cw + .003 * ck;
    const bw = Math.exp(-(((y - .152) / .014) ** 2)) * fr; blow[i * 3 + 1] = .005 * bw;
  }
  g.morph = [jaw, smile, blow]; return g;
}

export function wearPrims(c) { // everything that sits on a head
  const P = [], cc = hex(c.capCol || c.pagdi || c.topi || '#fff');
  if (c.capCol) P.push(ell([0, .195, -.014], [.11, .086, .122], cc, { k: .01 }), box([0, .12, 0], [.2, .07, .2], .01, cc, { sub: 1, k: .006 }), ell([0, .197, .125], [.076, .009, .07], cc, { k: .012, rot: [.16, 0, 0] }), ell([0, .283, -.014], [.012, .008, .012], cc, { k: .004 }));
  if (c.pagdi) { const d = mixc(cc, [.9, .86, .78], .22); for (let i = 0; i < 4; i++) P.push(tor([0, .2 + i * .022, -.012], .098 - i * .014, .027, i % 2 ? d : cc, { k: .008, rot: [1.45, 0, .1 * (i % 2 ? 1 : -1)] })); P.push(ell([0, .262, -.02], [.075, .045, .08], cc, { k: .02 }), cap([.06, .2, -.11], [.075, .06, -.13], .022, .03, cc, { k: .02, sz: .5 })); }
  if (c.topi) P.push(cyl([0, .245, -.012], .042, .104, .018, cc, { k: .006 }), cyl([0, .216, -.012], .016, .108, .008, hex(c.topiBand || '#d9a033'), { k: .003 }));
  return P;
}
function hairPrims(style, col) {
  const c = hex(col), h = { k: .02 }, P = [], face = (y = .09, r = .088, z = .124) => ell([0, y, z], [.092, r, .088], c, { sub: 1, k: .018 }), tuft = (a, b, r1 = .024, r2 = .008) => P.push(cap(a, b, r1, r2, c, { k: .014 }));
  const base = (x = .108, y = .114, z = .13) => P.push(ell([0, .168, -.018], [x, y, z], c, h));
  if (style === 'boy') { base(); P.push(face(.1, .085)); for (const [x, t] of [[-.07, -.02], [-.045, .0], [-.018, .012], [.012, .02], [.04, .026], [.066, .022]]) tuft([x - .01, .245 - Math.abs(x) * .25, .045], [x + .022, .178 + t * .3, .1 - Math.abs(x) * .25], .027, .009); tuft([.02, .27, -.03], [.055, .305, -.01], .02, .004); tuft([-.02, .272, -.04], [-.01, .312, -.05], .02, .004); }
  if (style === 'man') { base(.106, .111, .128); P.push(face(.1, .092)); for (const x of [-.05, -.02, .012, .044]) tuft([x, .252 - Math.abs(x) * .3, .06], [x + .045, .212, .085 - Math.abs(x) * .2], .026, .014); }
  if (style === 'bald') { P.push(ell([0, .135, -.03], [.114, .062, .106], c, h), face(.13, .12, .112), ell([0, .25, .0], [.1, .07, .14], c, { sub: 1, k: .015 })); }
  if (style === 'bun') { base(.107, .113, .13); P.push(face(.098, .092, .122), cap([0, .285, .07], [0, .27, .02], .005, .003, c, { sub: 1, k: .01 }), ell([0, .135, -.148], [.05, .048, .042], c, { k: .012 }), cap([.045, .245, .05], [.092, .14, .03], .024, .014, c, { k: .02 }), cap([-.045, .245, .05], [-.092, .14, .03], .024, .014, c, { k: .02 })); }
  if (style === 'braid') { base(.107, .113, .13); P.push(face(.098, .092, .122), cap([.045, .245, .05], [.095, .12, .02], .024, .016, c, { k: .02 }), cap([-.045, .245, .05], [-.095, .12, .02], .024, .016, c, { k: .02 }), ell([0, .1, -.115], [.04, .06, .035], c, { k: .03 })); }
  if (style === 'cap') { base(.106, .09, .124); P.push(ell([0, .3, .0], [.2, .1, .2], c, { sub: 1, k: .005 }), face(.09, .098)); }
  return P;
}

const line = (x, w) => { const f = Math.abs(((x / w) % 1 + 1) % 1 - .5) * 2; return f; };
export const CAST = {
  hero: { name: 'Kabir', s: .84, head: 1.16, kid: 1, skin: '#a87754', top: '#e8502f', bottom: '#2f4a7a', shoe: '#d9d4c8', hair: 'boy', sleeve: .62, smile: .35, watch: 1, face: { w: 1.03 }, paint: (x, y, z, k) => y > 1.13 && y < 1.175 && Math.abs(x) < .19 ? [.93, .82, .6] : y > 1.175 && y < 1.187 ? [.1, .16, .33] : null },
  mummy: { name: 'Mummy', s: .95, female: 1, skin: '#a97855', top: '#0f7a72', bottom: '#c62f68', long: 1, midriff: 1, pallu: '#c62f68', sleeve: .5, chappal: 1, shoe: '#5a2c1c', hair: 'bun', bindi: '#c01020', earrings: 1, bangles: '#c8102e', mala: 1, smile: .3, paint: (x, y, z, k) => { if (y < .1 || (y < .165 && y > .115)) return [.85, .55, .14]; if (z < -.12 && y < .74) return [.85, .55, .14]; return y < .9 && line(y + x * .5, .07) > .93 && line(y - x * .5, .07) > .85 ? [.9, .62, .2] : null; } },
  dadi: { name: 'Dadi', s: .88, female: 1, old: 1, skin: '#9c7052', top: '#d8d2c4', bottom: '#ece7da', long: 1, pallu: '#ece7da', sleeve: .8, chappal: 1, hair: 'bun', hairCol: '#cfcac4', browCol: '#a8a29c', glasses: 1, earrings: 1, bangles: '#e8d9b0', hunch: .16, sit: 1, seat: .47, cross: 1, smile: .45, belly: .015, paint: (x, y, z, k) => y < .14 || (z < -.12 && y < .76) ? [.2, .33, .52] : null },
  raju: { name: 'Raju', s: 1, skin: '#8a5e42', top: '#e9e4d6', bottom: '#3c6e9e', long: 1, sleeve: .0, chappal: 1, hair: 'man', moustache: 1, stubble: 1, towel: '#ecdcc0', belly: .03, smile: .4, paint: (x, y, z, k) => y < .88 && (line(x, .062) > .9 || line(y, .062) > .9) ? [.86, .85, .8] : y < .88 && (line(x, .062) < .12 || line(y, .062) < .12) ? [.1, .22, .36] : null },
  sharma: { name: 'Sharma ji', s: 1, skin: '#b58561', top: '#efe9dc', bottom: '#ddd5c4', kurta: 1, loose: 1, sleeve: 1.85, vest: '#5a2433', belly: .07, collar: '#efe9dc', shoe: '#3a2115', hair: 'bald', hairCol: '#4b4643', moustache: 1, glasses: 1, smile: .3, face: { w: 1.08, nose: .003 }, paint: (x, y, z, k) => { if (Math.abs(x) < .152 - ss(1.2, 1.32, y) * .05 && y > .9 && y < 1.335) { const v = z > 0 ? Math.max(0, (y - 1.13) * .42) : 0; if (Math.abs(x) > v + (z > 0 && y > 1.13 ? 0 : -1)) return z > .05 && Math.abs(x) < .008 && y < 1.12 && line(y, .055) > .7 ? [.85, .7, .3] : z > 0 && Math.abs(x) < .003 ? [.05, .02, .03] : [.105, .018, .034]; } return null; } },
  kavya: { name: 'Kavya', s: .84, head: 1.14, kid: 1, female: 1, skin: '#ab7a56', top: '#7a2fb0', bottom: '#2f4a7a', shoe: '#e6e2da', hair: 'braid', sleeve: .62, smile: .4, watch: 1, paint: (x, y, z, k) => y > 1.13 && y < 1.175 && Math.abs(x) < .19 ? [.98, .78, .2] : null },
  chintu: { name: 'Chintu', s: .84, head: 1.15, kid: 1, skin: '#8f6446', top: '#1f63c4', bottom: '#1b2f58', shorts: 1, shoe: '#e6e2da', hair: 'cap', capCol: '#1b3f8f', sleeve: .62, smile: .5, rest: 'hip', face: { w: 1.0, chin: .003 }, paint: (x, y, z, k) => y > .92 && Math.abs(Math.abs(x) - .115) < .012 ? [1, .55, .12] : y > 1.12 && y < 1.2 && z > .05 && ((Math.abs(x - (.028 - (1.19 - y) * .45)) < .009) || (y > 1.185 && x > -.03 && x < .035)) ? [.95, .93, .9] : null },
  gudiya: { name: 'Gudiya', s: .95, female: 1, skin: '#b88964', top: '#e3a21a', bottom: '#7a1f4d', kurta: 1, loose: 1, sleeve: 1.4, shoe: '#a8502c', hair: 'braid', bindi: '#5a1030', earrings: 1, bangles: '#7a1f4d', smile: .35, paint: (x, y, z, k) => y < .52 ? null : y < .56 ? [.45, .07, .25] : line(y + x, .06) > .86 && line(y - x, .06) > .86 ? [.98, .92, .8] : null },
  doctor: { name: 'Doctor Didi', s: .97, female: 1, skin: '#b08058', top: '#eef2f2', bottom: '#2f6f8f', kurta: 1, loose: 1, sleeve: 1.85, collar: '#2f6f8f', shoe: '#e6e2da', hair: 'bun', bindi: '#2f6f8f', earrings: 1, glasses: 1, watch: 1, smile: .4, paint: (x, y, z, k) => z > .05 && Math.abs(x) < .02 && y > .9 ? [.06, .2, .32] : z > .05 && x > .05 && x < .1 && Math.abs(y - 1.16) < .008 ? [.7, .1, .1] : null },
  halwai: { name: 'Mithailal', s: 1, skin: '#a8744e', top: '#efe9dc', bottom: '#efe2c4', long: 1, sleeve: .5, belly: .1, chappal: 1, hair: 'man', moustache: 1, pagdi: '#e8842a', smile: .6, face: { w: 1.1 }, paint: (x, y, z, k) => y < .16 && y > .11 ? [.75, .3, .05] : null },
  kumhaar: { name: 'Ramu kaka', s: .95, old: 1, skin: '#7d5439', top: '#e4dcc8', bottom: '#e4dcc8', long: 1, sleeve: .5, chappal: 1, hair: 'bald', hairCol: '#b8b2aa', browCol: '#a8a29c', moustache: 1, pagdi: '#a8431f', hunch: .1, smile: .4 },
  mistri: { name: 'Salim mistri', s: 1.01, skin: '#8f6346', top: '#2f5a8f', bottom: '#2f5a8f', sleeve: 1.2, shoe: '#2a1c12', hair: 'man', stubble: 1, capCol: '#f2b32a', collar: '#2f5a8f', smile: .3, paint: (x, y, z, k) => Math.abs(y - .97) < .02 ? [.12, .07, .03] : z > .06 && x > .04 && x < .1 && y > 1.14 && y < 1.2 ? [.85, .5, .05] : null },
  kewat: { name: 'Kishan kewat', s: 1, skin: '#74492f', top: '#d8d0bc', bottom: '#c23a24', long: 1, sleeve: 0, chappal: 1, hair: 'man', stubble: 1, moustache: 1, pagdi: '#f2e6c8', smile: .35, paint: (x, y, z, k) => y < .88 && line(y, .09) > .86 ? [.9, .8, .55] : null },
  chaudhary: { name: 'Chaudhary', s: 1.06, skin: '#96664a', top: '#f2eee4', bottom: '#f2eee4', kurta: 1, loose: 1, sleeve: 1.85, vest: 1, belly: .05, collar: '#f2eee4', shoe: '#5a2c14', hair: 'man', hairCol: '#5a5450', moustache: 1, pagdi: '#d81f6a', smile: .3, face: { w: 1.06 } },
  pehelwan: { name: 'Balwaan', s: 1.08, skin: '#94603f', top: '#94603f', bottom: '#c21f1a', shorts: 1, sleeve: .4, belly: .045, chappal: 1, hair: 'man', moustache: 1, smile: .45, face: { w: 1.1, chin: .005 }, bare: 1 },
  begum: { name: 'Begum Noor', s: .98, female: 1, skin: '#b88a68', top: '#3a1f5a', bottom: '#4a2a72', long: 1, pallu: '#2a1644', sleeve: 1.7, shoe: '#c9973c', hair: 'bun', earrings: 1, bangles: '#c9973c', mala: 1, smile: .2, paint: (x, y, z, k) => y < .15 && y > .06 ? [.75, .5, .12] : line(y + x, .1) > .9 && line(y - x, .1) > .9 ? [.8, .55, .15] : null },
  tashi: { name: 'Ustad Tashi', s: .98, skin: '#b8845c', top: '#7a1f24', bottom: '#5a1418', long: 1, sleeve: 1.85, shoe: '#3a2418', hair: 'man', topi: '#5a5450', topiBand: '#c23a24', collar: '#e8b02a', smile: .5, old: 1, hairCol: '#6a6460', paint: (x, y, z, k) => Math.abs(y - .95) < .03 ? [.8, .45, .05] : z > 0 && Math.abs(x - (1.3 - y) * .25) < .012 && y > .98 ? [.85, .6, .2] : null },
  pinky: { name: 'Pinky didi', s: .92, head: 1.05, female: 1, skin: '#a87650', top: '#d81f6a', bottom: '#1b2f58', sleeve: .62, shoe: '#f0ece2', hair: 'braid', earrings: 1, watch: 1, smile: .5, paint: (x, y, z, k) => Math.abs(Math.abs(x) - .11) < .012 && y > .92 ? [1, .75, .1] : null },
  schoolboy: { name: 'Student', s: .8, head: 1.17, kid: 1, skin: '#9c6a48', top: '#f0eee8', bottom: '#2b3a5a', shorts: 1, sleeve: .62, collar: '#f0eee8', shoe: '#1a1210', hair: 'boy', smile: .4, paint: (x, y, z, k) => z > .05 && Math.abs(x) < .018 - (1.28 - y) * .01 && y > .98 ? [.5, .02, .03] : null },
  schoolgirl: { name: 'Student', s: .8, head: 1.16, kid: 1, female: 1, skin: '#a8744e', top: '#c8d8ea', bottom: '#2b3a5a', kurta: 1, sleeve: .62, collar: '#f0eee8', shoe: '#1a1210', hair: 'braid', smile: .45, paint: (x, y, z, k) => y > .96 && y < 1.0 ? [.02, .04, .12] : y < .9 && line(x, .05) > .85 ? [.3, .42, .6] : null },
  auntie: { name: 'Aunty ji', s: .96, female: 1, skin: '#9c6c4c', top: '#c23a24', bottom: '#2f7a3a', long: 1, midriff: 1, pallu: '#2f7a3a', sleeve: .5, chappal: 1, hair: 'bun', bindi: '#c01020', earrings: 1, bangles: '#2f7a3a', smile: .3, belly: .025, paint: (x, y, z, k) => (y < .17 && y > .1) || (z < -.12 && y < .76) ? [.8, .55, .1] : y < .9 && line(x, .05) > .9 ? [.7, .75, .3] : null },
  farmer: { name: 'Kisaan', s: 1, skin: '#74492f', top: '#c8b48a', bottom: '#e4dcc8', kurta: 1, loose: 1, sleeve: 1.3, chappal: 1, hair: 'man', stubble: 1, moustache: 1, pagdi: '#e8b02a', towel: '#c23a24', smile: .3 },
  gang: { name: 'Kabaadi Gang', s: 1.02, skin: '#8a5e42', top: '#26262c', bottom: '#4a4a52', sleeve: 1.1, collar: '#f2b32a', shoe: '#14100e', hair: 'man', capCol: '#26262c', stubble: 1, smile: -.1, paint: (x, y, z, k) => z > .04 && y > 1.1 && y < 1.2 && Math.abs(Math.abs(x) - (1.2 - y) * .5) < .012 ? [.9, .5, .05] : Math.abs(y - .96) < .018 ? [.6, .4, .05] : null },
  seth: { name: 'Kabaadi Seth', s: 1.05, skin: '#b8866a', top: '#1a1a20', bottom: '#1a1a20', kurta: 1, sleeve: 1.85, belly: .11, collar: '#c9973c', mala: 1, shoe: '#c9973c', hair: 'man', moustache: 1, glasses: 1, watch: 1, smile: .2, face: { w: 1.12 }, paint: (x, y, z, k) => z > .06 && Math.abs(x) < .008 ? [.7, .48, .1] : y < .6 ? [.7, .48, .1] : null },
  hillgirl: { name: 'Pema', s: .9, head: 1.06, female: 1, skin: '#c08a62', top: '#2f6f8f', bottom: '#7a1f4d', long: 1, sleeve: 1.85, shoe: '#3a2418', hair: 'braid', topi: '#c23a24', topiBand: '#ffd24a', earrings: 1, smile: .55, paint: (x, y, z, k) => y < .2 && line(y, .04) > .5 ? [.9, .7, .2] : Math.abs(y - .94) < .035 ? line(y, .02) > .5 ? [.8, .2, .2] : [.9, .7, .2] : null },
  bhaiya: { name: 'Pappu bhaiya', s: 1.03, skin: '#7e553b', top: '#7fa3b8', bottom: '#4a4238', sleeve: 1.6, collar: '#7fa3b8', shoe: '#23160f', hair: 'man', stubble: 1, moustache: 1, watch: 1, smile: .15, paint: (x, y, z, k) => y > .9 && (line(x, .045) > .88 || line(y, .045) > .9) ? [.88, .9, .92] : null },
};

/** faces composed from the MakeHuman base mesh (CC0); data/heads.json, loaded once per thread */
export const FACES = { ready: null, d: null };
const dec = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
export const loadFaces = () => FACES.ready ||= fetch(new URL('../data/heads.json', import.meta.url)).then(r => r.json()).then(d => { d.T = dec(d.tri, Uint16Array); d.M = d.morphs.map(k => dec(d.mor[k], Int16Array)); d.L = dec(d.lip, Uint8Array); FACES.d = d; }).catch(() => { });
function faceData(key, c) {
  const D = FACES.d, h = D.heads[key], N = D.n, P = dec(h.p, Int16Array), cav = dec(h.c, Uint8Array), lid = dec(h.l, Uint8Array), pos = new Float32Array(N * 3), col = new Float32Array(N * 3), data = new Float32Array(N * 3), nor = new Float32Array(N * 3), idx = D.T.slice(), sk = hex(c.skin), fem = c.female, kid = c.kid, lip = mixc(sk, hex(fem ? '#a8323c' : '#8f4038'), fem ? (kid ? .3 : .5) : .34), warm = mixc(sk, [.72, .14, .08], .3), hc = hex(c.hairCol || '#17100d'), [ex, ey, ez, er] = h.eye, m = h.mouth;
  for (let i = 0; i < N * 3; i++) pos[i] = P[i] / 1.2e5;
  for (let t = 0; t < idx.length; t += 3) { const a = idx[t] * 3, b = idx[t + 1] * 3, e = idx[t + 2] * 3, ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[e] - pos[a], vy = pos[e + 1] - pos[a + 1], vz = pos[e + 2] - pos[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (const q of [a, b, e]) { nor[q] += nx; nor[q + 1] += ny; nor[q + 2] += nz; } }
  for (let i = 0; i < N; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], l = Math.hypot(nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]) || 1; nor[i * 3] /= l; nor[i * 3 + 1] /= l; nor[i * 3 + 2] /= l; const ax = Math.abs(x), G = (px, py, r) => Math.exp(-(((ax - px) / r) ** 2 + ((y - py) / r) ** 2)) * ss(0, .04, z);
    let k = mixc(sk, warm, .34 * G(ex * 1.45, m[1] + .032, .019) + .3 * G(0, m[1] + .034, .012) + .25 * ss(.062, .075, ax) * ss(.075, .085, y) * ss(.152, .14, y)); k = mixc(k, [k[0] * .66, k[1] * .55, k[2] * .53], Math.min(1, .3 * G(ex, ey - er * 1.25, .013) + .22 * G(ex, ey + er * .8, .014)) * (c.old ? 1.5 : 1));
    if (c.stubble || c.moustache) { const b = ss(m[1] + .026, m[1] + .012, y) * ss(-.045, -.02, y) * ss(-.005, .03, z) * (1 - ss(.02, .012, ax) * ss(m[1] + .03, m[1] + .04, y)); k = mixc(k, [.075, .07, .072], (c.stubble ? .3 : .13) * b); }
    if (c.old && z > .03) { const w = Math.max(0, Math.sin(y * 560 + ax * 40)) * ss(ey + .034, ey + .05, y) * .5 + Math.max(0, Math.sin(Math.atan2(y - ey, ax - ex) * 9)) * Math.exp(-(((ax - ex - .026) / .01) ** 2 + ((y - ey) / .014) ** 2)) * .8; k = mixc(k, [k[0] * .6, k[1] * .5, k[2] * .46], Math.min(1, w) * .4); }
    const L = ss(.45, .8, D.L[i] / 255) * (z > .03 ? 1 : 0), li = ss(.35, .95, lid[i] / 255); k = mixc(k, lip, L * .92); k = mixc(k, [.02, .012, .012], li * (fem ? .92 : .6)); if (c.hair && c.hair !== 'bald') { const q = ss(.196, .212, y) + ss(-.035, -.06, z) * ss(.055, .08, y); k = mixc(k, hc, Math.min(1, q) * .85); }
    const o = 1 - .62 * cav[i] / 255; for (let a = 0; a < 3; a++) col[i * 3 + a] = k[a] * o; data[i * 3] = 1 - li; data[i * 3 + 2] = L * .45;
  }
  return { pos, nor, col, data, rest: pos.slice(), idx, si: null, sw: null, morph: D.M.map(a => Float32Array.from(a, v => v / 2e5)) };
}
/** hair that grows from the real scalp: a shell lifted off the skull with a natural hairline */
const HL = [[-.13, .05], [-.07, .052], [-.04, .075], [-.024, .142], [.006, .146], [.013, .108], [.024, .114], [.036, .158], [.052, .184], [.072, .194], [.1, .197]];
function scalp(c, h, style) {
  const col = hex(c.hairCol || '#17100d'), N = h.pos.length / 3, w = new Float32Array(N), th = { boy: .0155, man: .011, bun: .0075, braid: .0075, cap: .006, bald: .005 }[style], lo = { boy: .004, man: 0, bun: -.004, braid: -.004 }[style] || 0;
  for (let i = 0; i < N; i++) { const x = h.pos[i * 3], y = h.pos[i * 3 + 1], z = h.pos[i * 3 + 2]; let q = 0; while (q < HL.length - 2 && HL[q + 1][0] < z) q++; const [a, b] = [HL[q], HL[q + 1]], t = Math.min(1, Math.max(0, (z - a[0]) / (b[0] - a[0]))); let yb = a[1] + (b[1] - a[1]) * t - lo + (style === 'man' || style === 'boy' ? .006 * Math.sin(x * 60 + 1) : z > .04 ? -.012 * Math.max(0, 1 - Math.abs(x) / .05) + .004 : 0); if (style === 'bald') { yb = Math.max(yb, z > .02 ? 9 : 0); w[i] = ss(0, .012, y - yb) * ss(.168, .15, y); } else w[i] = ss(-.002, .016, y - yb); if (Math.abs(x) > .067 && y < .143 && z > -.024 && z < .02) w[i] = 0; }
  const map = new Int32Array(N).fill(-1), idx = [], keep = []; for (let t = 0; t < h.idx.length; t += 3) { const A = [h.idx[t], h.idx[t + 1], h.idx[t + 2]]; if (Math.max(...A.map(v => w[v])) <= 0) continue; for (const v of A) if (map[v] < 0) { map[v] = keep.length; keep.push(v); } idx.push(...A.map(v => map[v])); }
  const M = keep.length, d = { pos: new Float32Array(M * 3), nor: new Float32Array(M * 3), col: new Float32Array(M * 3), data: new Float32Array(M * 3), rest: null, idx: new Uint32Array(idx), w: new Float32Array(M) };
  keep.forEach((v, i) => { const x = h.pos[v * 3], y = h.pos[v * 3 + 1], z = h.pos[v * 3 + 2], k = w[v], up = style === 'boy' || style === 'man' ? 1 + .9 * ss(.17, .225, y) * (style === 'boy' ? 1 : .7) : 1, o = (k > 0 ? th * k * up : -.003) + (style === 'boy' ? .0035 * k * Math.sin(x * 95 + z * 40) * Math.sin(z * 70) : 0); for (let a = 0; a < 3; a++) { d.pos[i * 3 + a] = h.pos[v * 3 + a] + h.nor[v * 3 + a] * o; d.nor[i * 3 + a] = h.nor[v * 3 + a]; d.col[i * 3 + a] = col[a] * (.75 + .25 * k); } d.w[i] = k; });
  d.rest = d.pos.slice(); return d;
}
function hairFor(key, c, h, cell) {
  const hat = c.capCol || c.pagdi || c.topi, style = hat && /boy|man/.test(c.hair) ? 'man' : c.hair === 'cap' ? 'man' : c.hair, s = scalp(c, h, style), hc = hex(c.hairCol || '#17100d'), k = { k: .012 }, fem = style === 'bun' || style === 'braid', out = {};
  if (style === 'bun') { const b = sculptData([ell([0, .128, -.128], [.038, .036, .03], hc, k), ell([.012, .136, -.142], [.022, .021, .018], hc, k)], .006); out.hair = mergeData([s, { ...b }]); } else if (style === 'braid') { const b = sculptData([ell([0, .092, -.108], [.026, .036, .024], hc, k)], .006); out.hair = mergeData([s, b]); } else out.hair = s;
  if (cell < .0165) { const HI = cell < .0135, T = (o, m) => strands(s, { w: .00085, fly: .004, seg: 4, tint: .8, seed: 5, shade: .55, ...o, keep: null }), top = {}; const n = HI ? 5200 : 2400;
    if (fem) { // parted in the middle and drawn back
      const L = [1, -1].map(q => { const m = { ...s }; return strands(m, { n: n >> 1, len: .05, w: .0009, lift: .02, comb: [.32 * q, -.28, -1], clump: .1, fly: .003, seg: 4, tint: .7, shade: .7, seed: 7 + q, keep: (x, y, z) => x * q >= -.001 }); }); out.strands = mergeStrands(L); }
    else { const len = style === 'bald' ? .014 : style === 'boy' ? .034 : .027, R = [strands(s, { n: n >> 1, len, w: .0009, lift: style === 'boy' ? .2 : .1, comb: style === 'boy' ? [.55, .1, .75] : [.75, .05, .35], clump: .32, fly: .01, seg: 4, tint: .8, shade: .55, keep: (x, y, z) => y > .19 && !(hat && y > .2) }), strands(s, { n: n >> 1, len: len * .55, w: .0008, lift: .05, comb: [0, -1, -.35], clump: .12, fly: .004, seg: 3, tint: .8, shade: .6, seed: 11, keep: (x, y, z) => y <= .197 })]; out.strands = mergeStrands(R); } }
  return out;
}
function mergeStrands(L) { L = L.filter(l => l.pos.length); const J = (k) => { const T = L.reduce((a, l) => a + l[k].length, 0), o = new Float32Array(T); let p = 0; for (const l of L) { o.set(l[k], p); p += l[k].length; } return o; }, idx = []; let b = 0; for (const l of L) { for (const i of l.idx) idx.push(i + b); b += l.pos.length / 3; } return { pos: J('pos'), nor: J('nor'), col: J('col'), aT: J('aT'), si: null, sw: null, idx: new Uint32Array(idx) }; }
const near = (g, x, y, z) => { let b = 0, bd = 9; for (let i = 0; i < g.pos.length; i += 3) { const d = (g.pos[i] - x) ** 2 + (g.pos[i + 1] - y) ** 2 + (g.pos[i + 2] - z) ** 2; if (d < bd) { bd = d; b = i; } } return [g.pos[b], g.pos[b + 1], g.pos[b + 2]]; };

const COMB = { boy: [.45, -.6, .6], man: [.55, -.5, .45], bald: [0, -1, -.2], bun: [0, .1, -1], braid: [0, -.35, -1], cap: [0, -1, -.1] };
/** a look can carry changes after a bar: 'hero|{"top":"#1f63c4"}' */
const LOOKC = {}; export function castOf(key) { if (!key.includes('|')) return CAST[key]; if (LOOKC[key]) return LOOKC[key]; const i = key.indexOf('|'), o = JSON.parse(key.slice(i + 1)), c = { ...CAST[key.slice(0, i)], ...o }; if (o.pat) c.paint = PATS[o.pat](o); return LOOKC[key] = c; }
export const PATS = { plain: () => null, band: (o) => (x, y, z) => y > 1.13 && y < 1.175 && Math.abs(x) < .19 ? hex(o.trim || '#f0d49a') : y > 1.175 && y < 1.187 ? [.08, .08, .1] : null, stripe: (o) => (x, y) => y > .9 && line(y, .09) > .5 && Math.abs(x) < .19 ? hex(o.trim || '#f4ecd9') : null, check: (o) => (x, y) => y > .9 && (line(x, .06) > .8 || line(y, .06) > .8) ? hex(o.trim || '#f4ecd9') : null, jersey: (o) => (x, y, z) => y > .92 && Math.abs(Math.abs(x) - .115) < .014 ? hex(o.trim || '#ff8c1f') : z > .05 && y > 1.08 && y < 1.2 && Math.abs(x + (y - 1.14) * .25) < .012 ? hex(o.trim || '#ff8c1f') : null, print: (o) => (x, y) => y > .5 && line(y + x, .07) > .85 && line(y - x, .07) > .85 ? hex(o.trim || '#ffd24a') : null, bolt: (o) => (x, y, z) => z > .05 && y > 1.02 && y < 1.22 && Math.abs(x - (y > 1.12 ? (y - 1.12) * .35 : (y - 1.12) * .35 + .03)) < .02 ? hex(o.trim || '#ffd24a') : null };
export function sculptPerson(key, cell) {
  const c = castOf(key), full = key; key = key.split('|')[0]; const idx = Object.fromEntries(BONES.map((b, i) => [b[0], i])), o = {}, hc = c.hairCol || '#17100d'; o.body = mergeData(bodyParts(c, cell).map(p => sculptData(p.prims, p.cell, idx, p.colorFn))); const real = FACES.d?.heads[key]; o.head = real ? faceData(key, c) : headData(c, Math.min(.0062, cell * .5)); if (real) o.face = { eye: real.eye, mouth: real.mouth, brow: real.brow, lobe: real.lobe, bindi: near(o.head, 0, real.brow[0][1] + .004, .12) };
  if (c.hair && real) Object.assign(o, hairFor(key, c, o.head, cell)); else if (c.hair) { o.hair = sculptData(hairPrims((c.capCol || c.pagdi || c.topi) && /boy|man/.test(c.hair) ? 'cap' : c.hair, hc), cell * .62); if (cell < .0165) { const hat = c.capCol || c.pagdi || c.topi, long = c.hair === 'boy' || c.hair === 'man'; o.strands = strands(o.hair, { n: cell < .0135 ? 3400 : 1700, len: long ? .027 : .04, w: .0013, lift: long ? .15 : .04, comb: COMB[c.hair], clump: .25, fly: .008, seg: 3, tint: .7, keep: hat ? (x, y) => y < .19 : (x, y, z) => !(z > .06 && y < .15) }); } }
  if (c.moustache) o.mous = sculptData([1, -1].flatMap(k => [cap([.002 * k, .0805, .1085], [.022 * k, .0765, .101], .0068, .0062, hex(hc), { k: .004 }), cap([.022 * k, .0765, .101], [.038 * k, .083, .089], .006, .002, hex(hc), { k: .004 })]), .0035);
  const wear = wearPrims(c); if (wear.length) o.wear = sculptData(wear, .0068, null, c.capCol && key === 'chintu' ? (x, y, z) => Math.abs(x) < .034 && z > .07 && y > .215 && y < .25 ? [.95, .8, .2] : null : c.capCol && key === 'gang' ? (x, y, z) => Math.abs(y - .155) < .008 ? [.9, .5, .05] : null : null);
  if (c.towel) o.towel = sculptData([cap([.1, 1.36, -.02], [.13, 1.17, .115], .03, .034, hex(c.towel), { sz: .6, k: .02 }), cap([.1, 1.36, -.02], [.12, 1.12, -.12], .03, .036, hex(c.towel), { sz: .5, k: .02 })], .01, null, (x, y, z, k) => Math.sin(y * 160) > .82 || Math.sin(x * 200) > .9 ? [.75, .12, .1] : null);
  return o;
}
