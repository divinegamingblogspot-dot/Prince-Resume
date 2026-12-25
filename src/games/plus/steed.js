/* The Moss Stag: a friend to ride. It lives inside the hero's own group, so it turns and moves with her. */
import * as THREE from 'three';
import { MOVES } from '../moves.js';
import { add, bake, glow } from './kit.js';

/* sitting astride: thighs forward and out, calves down, hands low on the reins */
const SIT = { ru: [.5, .18, -.78], rl: [.86, -.24, -.12], lu: [.5, .18, -.78], ll: [.86, -.24, -.12], tr: [.66, .62, -.42], cr: [-.24, .1, -.96], tl: [.66, .62, -.42], cl: [-.24, .1, -.96], lean: .05, head: -.03 };
const RUN = { ...SIT, ru: [.62, .2, -.7], rl: [.92, -.2, .02], lu: [.62, .2, -.7], ll: [.92, -.2, .02], lean: .24, head: -.14 };
MOVES.ride = [1, [[0, SIT], [1, RUN]]];
MOVES.rod = [1, [[0, { ru: [.62, .28, -.62], rl: [.86, -.1, .42], lu: [.5, .3, -.75], ll: [.8, -.62, .16], lean: .04, twist: .12 }], [1, { ru: [.3, .4, -.2], rl: [.42, -.1, .92], lu: [.36, .3, -.8], ll: [.72, -.5, .4], lean: -.16, twist: .22, tr: [.3, .16, -.92], cr: [-.2, 0, -.97] }]]];
MOVES.stretch = [2.6, [[0, {}], [.22, { ru: [.1, .3, 1], rl: [-.1, -.35, .95], lu: [.1, .3, 1], ll: [-.1, -.35, .95], lean: -.14, head: -.2 }], [.6, { ru: [.1, .35, 1], rl: [-.1, -.4, .95], lu: [.1, .35, 1], ll: [-.1, -.4, .95], lean: -.17, head: -.24, twist: .16 }], [1, {}]]];
MOVES.dust = [2.2, [[0, {}], [.2, { ru: [.42, -.15, -.88], rl: [.5, -.4, -.7], lean: .3, head: .34 }], [.35, { ru: [.5, 0, -.82], rl: [.7, .1, -.6], lean: .3, head: .34 }], [.5, { ru: [.42, -.15, -.88], rl: [.5, -.4, -.7], lean: .3, head: .34 }], [.65, { ru: [.5, 0, -.82], rl: [.7, .1, -.6], lean: .26, head: .3 }], [1, {}]]];
MOVES.lookout = [2.8, [[0, {}], [.2, { ru: [.62, .5, .5], rl: [-.1, -.9, .5], lean: .05, twist: -.3 }], [.5, { ru: [.62, .5, .5], rl: [-.1, -.9, .5], lean: .05, twist: -.45 }], [.75, { ru: [.62, .5, .5], rl: [-.1, -.9, .5], lean: .05, twist: .3 }], [1, {}]]];
MOVES.windup = [1, [[0, { ru: [-.5, .5, -.55], rl: [-.8, .1, -.3], lu: [.6, .2, -.6], ll: [.85, -.3, .1], twist: -.6, lean: .16, sink: .1, tr: [.45, .2, -.86], cr: [-.3, 0, -.95], tl: [-.3, .2, -.93], cl: [-.5, 0, -.86] }], [1, { ru: [-.55, .5, -.5], rl: [-.85, .1, -.25], lu: [.6, .2, -.6], ll: [.85, -.3, .1], twist: -.72, lean: .22, sink: .15, tr: [.5, .2, -.84], cr: [-.36, 0, -.93], tl: [-.34, .2, -.92], cl: [-.58, 0, -.8] }]]];
MOVES.whirl = [.62, [[0, { ru: [-.5, .6, -.4], rl: [-.8, .3, -.1], twist: -.8, lean: .2, sink: .14 }], [.35, { ru: [.7, .7, .05], rl: [.7, .7, .05], lu: [-.5, .7, -.3], ll: [-.6, .5, -.2], twist: .7, lean: .1 }], [.7, { ru: [-.1, 1, .1], rl: [-.4, .9, .1], lu: [-.2, .9, -.2], ll: [.1, .9, -.2], twist: 1.1, lean: .06 }], [1, {}]]];

export const COATS = { moss: ['Moss', '#8a6a4a', '#f0e2c6', '#6fae5a', 'Your first friend on four legs'], frost: ['Frost', '#dfe9f5', '#ffffff', '#8fd8ff', 'Reach shrine level 3'], ember: ['Ember', '#5a2f2a', '#ffb27a', '#ff8a3a', 'Reach shrine level 6'], moon: ['Moonlit', '#3f4a86', '#dfe6ff', '#b9c9ff', 'Finish act five'], festival: ['Festival', '#c9753a', '#fff1d0', '#ff5d8f', 'Finish a festival story'] };

export function createSteed(x) {
  const { hero, d, sfx, cloud, vfx } = x; let g = null, coat = '', on = false, ph = 0, rise = 0, legs = [], head = null, tail = null, body = null;
  function build() {
    const c = COATS[d.coat] ? d.coat : 'moss'; if (g && coat === c) return; if (g) hero.remove(g); coat = c; const [, a, b, leaf] = COATS[c]; g = new THREE.Group(); legs = []; body = new THREE.Group(); g.add(body);
    add(body, 'ball', a, [.62, .7, 1.5], [0, 1.12, 0]); add(body, 'ball', a, [.6, .74, .7], [0, 1.16, .44]); add(body, 'ball', b, [.46, .5, 1.16], [0, .98, .06]);
    for (let i = 0; i < 7; i++) add(body, 'ball', leaf, [.34, .16, .3], [Math.sin(i * 2.4) * .17, 1.45, .5 - i * .17]);
    add(body, 'ball', '#7a3a48', [.5, .14, .5], [0, 1.47, -.04]); add(body, 'box', '#ffd166', [.54, .05, .06], [0, 1.52, .2]);
    head = new THREE.Group(); head.position.set(0, 1.42, .7); body.add(head); add(head, 'taper', a, [.34, .86, .36], [0, .3, .1], [.42, 0, 0]); add(head, 'ball', a, [.3, .3, .46], [0, .78, .36]); add(head, 'ball', b, [.2, .18, .24], [0, .72, .56]); add(head, 'ball', '#1a1418', [.09, .07, .06], [0, .75, .68]);
    for (const s of [-1, 1]) { add(head, 'ball', '#17131a', [.05, .08, .07], [s * .135, .83, .4]); add(head, 'cone', a, [.12, .32, .07], [s * .21, .94, .24], [0, 0, -s * 1.05]); const horn = c === 'moon' || c === 'ember' ? glow(leaf, 1.2) : '#e6d2ad'; add(head, 'taper', horn, [.06, .56, .06], [s * .15, 1.18, .2], [-.25, 0, -s * .5]); add(head, 'taper', horn, [.05, .4, .05], [s * .33, 1.46, .12], [-.2, 0, -s * .15]); add(head, 'taper', horn, [.04, .3, .04], [s * .2, 1.36, .27], [.6, 0, -s * .2]); add(head, 'ball', leaf, [.13, .1, .13], [s * .36, 1.66, .08]); add(head, 'ball', glow(leaf, .8), .07, [s * .24, 1.28, .2]); }
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const l = new THREE.Group(); l.position.set(sx * .2, 1, sz * .46); add(l, 'taper', a, [.2, .56, .22], [0, -.22, 0], [Math.PI, 0, 0]); const k = new THREE.Group(); k.position.y = -.48; l.add(k); add(k, 'taper', b, [.11, .48, .12], [0, -.22, 0], [Math.PI, 0, 0]); add(k, 'cyl', '#3a2a22', [.13, .09, .15], [0, -.47, .01]); g.add(l); bake(k); legs.push([l, k, sx * sz]); }
    tail = add(body, 'ball', b, [.16, .3, .16], [0, 1.3, -.74], [-.5, 0, 0]); bake(head); bake(body, [head, tail]); g.visible = on; hero.add(g);
  }
  function mount(v) { if (v === on) return; build(); on = v; g.visible = on; rise = 0; const p = hero.position; vfx.ring(p.x, .1, p.z, COATS[coat][3], 2.2, .5); cloud.emit(p.x, .8, p.z, { n: 30, color: COATS[coat][3], speed: 3, up: 4, size: .24, life: .8 }); sfx(on ? 'gallop' : 'pop'); }
  function tick(dt, speed) { if (!on) return; rise = Math.min(1, rise + dt * 5); ph += dt * (2 + speed * 9); const k = Math.min(1, speed); for (const [l, c, s] of legs) { const a = Math.sin(ph + (s > 0 ? 0 : Math.PI) + (l.position.z > 0 ? 0 : .7)); l.rotation.x = a * .75 * k; c.rotation.x = Math.max(0, -Math.cos(ph + (s > 0 ? 0 : Math.PI) + (l.position.z > 0 ? 0 : .7))) * 1.15 * k; } body.position.y = Math.abs(Math.sin(ph)) * .09 * k; body.rotation.x = Math.sin(ph * 2) * .035 * k; head.rotation.x = Math.sin(ph * 2 + 1) * .08 * k + Math.sin(ph * .3) * .04; tail.rotation.z = Math.sin(ph * .7) * .3; }
  /* seat the rider: lift the model onto the saddle and bend the legs round it */
  function pose(rig, speed) { if (!on || !rig) return; rig.shift(0, .6 * rise + body.position.y, -.04); rig.model.updateMatrixWorld(true); rig.play('ride', Math.min(1, speed * .8), rise); }
  return { mount, tick, pose, on: () => on, rebuild: () => { if (g) { const v = on; coat = ''; build(); g.visible = v; } }, build };
}
