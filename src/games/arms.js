/* Weapons for Aiko and every companion: five kinds, found by weapon wishes. */
import * as THREE from 'three';

const W = (name, kind, rare, atk, text) => ({ name, kind, rare, atk, text });
export const KINDS = { sword: { range: 2.6, mult: 1, cd: .38 }, claymore: { range: 3.1, mult: 1.9, cd: .72 }, spear: { range: 3.8, mult: .9, cd: .32 }, bow: { range: 14, mult: .85, cd: .5, shot: true }, catalyst: { range: 11, mult: .95, cd: .55, shot: true, elemental: true } };
export const WEAPONS = {
  starter: W('Scout Blade', 'sword', 3, 0, 'A plain, honest sword.'),
  oakbow: W('Oak Bow', 'bow', 3, .03, 'Arrows that find the nearest foe.'),
  pike: W('Harbor Pike', 'spear', 4, .1, 'Quick thrusts with a long reach.'),
  cleaver: W('Stonebreaker', 'claymore', 4, .12, 'Slow, wide and very heavy.'),
  codex: W('Tide Codex', 'catalyst', 4, .1, 'Every hit carries your element.'),
  gale: W('Gale Bow', 'bow', 4, .11, 'A light draw and a long flight.'),
  dawn: W('Dawnbreaker', 'sword', 5, .25, 'The first light, sharpened.'),
  titan: W('Titan Fall', 'claymore', 5, .3, 'Forged from the Violet Titan.'),
  comet: W('Comet Lance', 'spear', 5, .24, 'Strikes before you see it move.'),
  chorus: W('Island Chorus', 'catalyst', 5, .24, 'Sings in your element.'),
  /* only from the forge on the green, never from a wish */
  skyglass: { ...W('Skyglass Edge', 'sword', 5, .27, 'So clear that you only see where it has been.'), forge: 1 },
  emberjaw: { ...W('Emberjaw', 'claymore', 5, .33, 'Still warm. It has never quite cooled down.'), forge: 1 },
  tidefork: { ...W('Tidefork', 'spear', 5, .27, 'The sea lent it out and forgot to ask for it back.'), forge: 1 },
  mothwing: { ...W('Mothwing Bow', 'bow', 5, .3, 'Its arrows go to the brightest thing around.'), forge: 1 },
  rootsong: { ...W('Rootsong', 'catalyst', 5, .28, 'The trees taught it one very low note.'), forge: 1 }
};
/* colours of each weapon: blade, metal trim, inner light, grip */
const SKIN = { starter: ['#dbe4f2', '#b98b4e', '#9fd4ff', '#5a3d2a'], oakbow: ['#9a6a3c', '#6fae54', '#c9f29a', '#4a3220'], pike: ['#d5e6ee', '#3f9aa0', '#7fe9e0', '#2f4a58'], cleaver: ['#8d86a8', '#54487a', '#c58bff', '#33283f'], codex: ['#2d5fa8', '#e0c070', '#7fd0ff', '#f3ead2'], gale: ['#eef6f4', '#4fb8a4', '#8dffe0', '#2f5d58'],
  dawn: ['#fff3d2', '#e8a93a', '#ffc94d', '#8c2f3a'], titan: ['#6b3fc0', '#e2b65a', '#c07bff', '#2b1848'], comet: ['#e6f2ff', '#4a7fe0', '#7fc4ff', '#1f3468'], chorus: ['#f7e3f0', '#e58ab8', '#ff9fd6', '#fff6fb'],
  skyglass: ['#d9f1ff', '#9fb4ff', '#8fe0ff', '#3a4a8a'], emberjaw: ['#5a2a22', '#ff8a2a', '#ff5a1f', '#2a1614'], tidefork: ['#cfeef2', '#2f8f8a', '#6ff0e0', '#1f4a58'], mothwing: ['#c9d2ff', '#7f8cff', '#fff0b0', '#2f356e'], rootsong: ['#6fae54', '#c9a24a', '#b8ff8a', '#4a3220'] };
/* a flat shape with bevelled edges; drawn as [across, along] and laid so that "along" is the blade direction (+z) */
function plate(points, depth, m, bevel = .014) {
  const sh = new THREE.Shape(); points.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -depth / 2); g.rotateX(Math.PI / 2); return new THREE.Mesh(g, m);
}
const both = (half) => half.concat(half.slice().reverse().filter(([x]) => x > .0001).map(([x, y]) => [-x, y]));
/* a crescent for bow limbs: outer and inner curve sampled from two functions of t (0 to 1) */
const arc = (fn, inner) => { const a = [], b = []; for (let i = 0; i <= 22; i++) { const t = i / 22; a.push(fn(t)); b.unshift(inner(t)); } return a.concat(b); };
export function weaponMesh(id) {
  const key = WEAPONS[id] ? id : 'starter', w = WEAPONS[key], g = new THREE.Group(), [cb, ct, cg, ch] = SKIN[key], fine = w.rare === 5;
  const blade = new THREE.MeshStandardMaterial({ color: cb, metalness: .45, roughness: .26, emissive: cb, emissiveIntensity: .1 }), trim = new THREE.MeshStandardMaterial({ color: ct, metalness: .6, roughness: .3, emissive: ct, emissiveIntensity: .12 }), glow = new THREE.MeshStandardMaterial({ color: cg, emissive: cg, emissiveIntensity: 1.5, roughness: .3 }), grip = new THREE.MeshStandardMaterial({ color: ch, roughness: .75 });
  const put = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; }, rod = (r0, r1, len, m, z) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 12), m); o.rotation.x = Math.PI / 2; return put(o, 0, 0, z); }, gem = (r, z, y = 0, m = glow) => { const o = new THREE.Mesh(new THREE.OctahedronGeometry(r), m); o.scale.z = 1.35; return put(o, 0, y, z); };
  if (w.kind === 'sword') {
    put(plate(both(fine ? [[.05, .08], [.082, .22], [.058, .42], [.07, .82], [.052, 1.06], [0, 1.3]] : [[.045, .08], [.062, .2], [.055, .86], [0, 1.12]]), .022, blade)); put(plate(both(fine ? [[.018, .14], [.026, .4], [.018, .98], [0, 1.1]] : [[.014, .14], [.012, .84], [0, .9]]), .05, glow, .003));
    if (fine) { for (const s of [-1, 1]) { put(plate([[0, .06], [s * .16, .0], [s * .3, .1], [s * .36, .26], [s * .26, .16], [s * .15, .13], [0, .16]], .04, trim)); put(plate([[s * .05, .02], [s * .2, -.09], [s * .3, -.08], [s * .16, .02]], .03, trim, .008)); } const halo = put(new THREE.Mesh(new THREE.TorusGeometry(.085, .014, 8, 28), trim), 0, 0, .1); halo.rotation.x = Math.PI / 2; gem(.055, .1); }
    else { put(plate(both([[.07, .1], [.2, .07], [.23, .02], [.19, .03], [.05, .02]]), .045, trim)); gem(.035, .07); }
    rod(.026, .03, .22, grip, -.08); for (let i = 0; i < 4; i++) { const r = put(new THREE.Mesh(new THREE.TorusGeometry(.03, .007, 6, 16), trim), 0, 0, -.16 + i * .05); r.scale.set(1, 1, 1); } gem(.045, -.22, 0, trim);
  }
  if (w.kind === 'claymore') {
    put(plate(both(fine ? [[.1, .16], [.2, .3], [.15, .52], [.21, .78], [.165, 1.02], [.2, 1.24], [.1, 1.52], [0, 1.72]] : [[.12, .16], [.15, .3], [.15, 1.2], [.19, 1.34], [.1, 1.52], [0, 1.58]]), .05, blade, .02)); put(plate(both([[.03, .26], [.055, .6], [.04, 1.2], [0, 1.4]]), .09, glow, .004));
    for (const s of [-1, 1]) { put(plate([[0, .1], [s * .2, .12], [s * .36, .02], [s * .4, .2], [s * .28, .24], [s * .12, .22], [0, .24]], .07, trim)); if (fine) for (const z of [.5, .92]) { const c = gem(.06, z); c.position.x = s * .2; c.rotation.y = s * .5; } }
    gem(.07, .17, 0); rod(.032, .036, .44, grip, -.12); gem(.06, -.37, 0, trim);
  }
  if (w.kind === 'spear') {
    rod(.022, .022, 1.72, grip, .38); for (const z of [-.42, .1, 1.1]) rod(.034, .034, .07, trim, z);
    put(plate(both(fine ? [[.03, 1.2], [.13, 1.36], [.07, 1.48], [.085, 1.66], [0, 2.02]] : [[.03, 1.22], [.085, 1.36], [.06, 1.62], [0, 1.86]]), .024, blade)); put(plate(both([[.014, 1.28], [.022, 1.5], [0, 1.76]]), .05, glow, .003));
    for (const s of [-1, 1]) put(plate(fine ? [[0, 1.18], [s * .1, 1.14], [s * .26, 1.26], [s * .24, 1.5], [s * .17, 1.34], [s * .06, 1.28]] : [[0, 1.2], [s * .11, 1.14], [s * .15, 1.3], [s * .06, 1.28]], .03, trim)); gem(.05, 1.2); gem(.04, -.52, 0, trim); for (const o of g.children) o.position.z -= .42;          // held nearer the middle
  }
  if (w.kind === 'bow') {
    /* limbs stand upright (y), the arrow leaves along +z */
    const limb = new THREE.Group(), R = fine ? .8 : .72, curve = (o) => (t) => { const a = (t - .5) * 2, y = a * R, bend = .3 * (1 - a * a) - .13 * Math.pow(Math.abs(a), 6) * -1; return [y, bend + o * (1 - .82 * Math.abs(a))]; }; const m = plate(arc(curve(.045), curve(-.03)), .03, blade, .01); limb.add(m); limb.add(plate(arc(curve(.018), curve(-.004)), .06, key === 'gale' ? glow : trim, .003));
    for (const s of [-1, 1]) { limb.add(plate([[s * .16, .24], [s * .4, .36], [s * .56, .4], [s * .42, .26], [s * .2, .18]], .026, trim, .008)); } limb.rotation.z = Math.PI / 2; put(limb);
    const st = put(new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, R * 1.96, 6), glow), 0, 0, .1 * -1 + .1); st.position.z = 0; const h = new THREE.Mesh(new THREE.CylinderGeometry(.034, .034, .2, 12), grip); put(h, 0, 0, .3); gem(.04, .34);
  }
  if (w.kind === 'catalyst') {
    if (key === 'chorus') { const b = put(new THREE.Mesh(new THREE.IcosahedronGeometry(.12, 1), glow), 0, .16, .4); b.scale.setScalar(1); for (const [r, t] of [[.21, .3], [.27, -.5]]) { const o = put(new THREE.Mesh(new THREE.TorusGeometry(r, .012, 8, 44), trim), 0, .16, .4); o.rotation.set(Math.PI / 2 + t, t, 0); } for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, p = plate(both([[.03, 0], [.085, .1], [.06, .22], [0, .32]]), .014, i % 2 ? blade : trim, .006); p.rotation.set(-.62, a, 0, 'YXZ'); put(p, Math.sin(a) * .05, -.06, .4 + Math.cos(a) * .05); } }
    else { for (const s of [-1, 1]) { const cover = put(new THREE.Mesh(new THREE.BoxGeometry(.27, .025, .4), blade), s * .135, .02 + .035, .42); cover.rotation.z = s * .22; const pages = put(new THREE.Mesh(new THREE.BoxGeometry(.24, .045, .36), grip), s * .125, .085, .42); pages.rotation.z = s * .2; for (const z of [.25, .59]) { const c = put(new THREE.Mesh(new THREE.BoxGeometry(.06, .04, .06), trim), s * .245, .085, z); c.rotation.z = s * .22; } for (let i = 0; i < 4; i++) { const l = put(new THREE.Mesh(new THREE.BoxGeometry(.15, .004, .012), trim), s * .125, .112, .31 + i * .07); l.rotation.z = s * .2; } }
      rod(.02, .02, .42, trim, .42).position.y = .035; gem(.085, .42, .34); const o = put(new THREE.Mesh(new THREE.TorusGeometry(.15, .008, 8, 36), glow), 0, .34, .42); o.rotation.set(1.2, .3, 0); }
  }
  return g;
}
