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
  chorus: W('Island Chorus', 'catalyst', 5, .24, 'Sings in your element.')
};
export function weaponMesh(id) {
  const w = WEAPONS[id] || WEAPONS.starter, g = new THREE.Group(), tint = { 3: '#bfe4ff', 4: '#c58bff', 5: '#ffd166' }[w.rare];
  const glow = new THREE.MeshStandardMaterial({ color: tint, emissive: tint, emissiveIntensity: 1.5, metalness: .6, roughness: .3 }), dark = new THREE.MeshStandardMaterial({ color: '#4a3526', roughness: .7 });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; }, box = (a, b, c) => new THREE.BoxGeometry(a, b, c);
  if (w.kind === 'sword') { add(box(.08, .04, 1.1), glow, 0, 0, .68); add(box(.3, .08, .08), glow, 0, 0, .1); add(box(.06, .06, .22), dark, 0, 0, -.04); }
  if (w.kind === 'claymore') { add(box(.26, .07, 1.5), glow, 0, 0, .95); add(box(.5, .1, .1), dark, 0, 0, .18); add(box(.09, .09, .4), dark, 0, 0, -.06); }
  if (w.kind === 'spear') { add(box(.05, .05, 1.9), dark, 0, 0, .6); add(new THREE.ConeGeometry(.1, .45, 4), glow, 0, 0, 1.75).rotation.x = Math.PI / 2; }
  if (w.kind === 'bow') { add(new THREE.TorusGeometry(.6, .035, 8, 32, Math.PI), glow, 0, 0, .1).rotation.set(0, Math.PI / 2, -Math.PI / 2); add(box(.008, 1.2, .008), dark, 0, 0, .1); }
  if (w.kind === 'catalyst') { add(box(.34, .06, .44), dark, 0, .1, .45); add(box(.3, .08, .4), glow, 0, .1, .45); add(new THREE.OctahedronGeometry(.13), glow, 0, .45, .45); }
  return g;
}
