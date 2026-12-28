/* What goes on in the village without Aiko: friendships that grow and quarrel, and small things that people build and that stay. Time that passes
   while the game is closed counts too. Everything is written into the long memory (life.js), so it can be read in the Journal and talked about. */
import * as THREE from 'three';
import { add, bake, glow, pick } from './kit.js';
import { NEWS, MENDED, BUILT } from './talks.js';
import { tr } from './lang.js';

const flowers = (g, list) => { for (const [x, y, z, c] of list) { add(g, 'cyl', '#4f8f46', [.03, .22, .03], [x, y + .1, z]); add(g, 'ball', c, [.13, .09, .13], [x, y + .24, z]); add(g, 'ball', '#ffe28a', .05, [x, y + .29, z]); } };
/* name, x, z, turn, how it is made, room it takes */
export const BUILDS = [
  ['a flower bed', -5.7, 12.3, .5, (g) => { add(g, 'box', '#8a5a34', [2, .34, .7], [0, .17, 0]); add(g, 'box', '#4a3324', [1.86, .06, .56], [0, .34, 0]); flowers(g, Array.from({ length: 9 }, (_, i) => [-.8 + i * .2, .34 + (i % 3) * .04, (i % 2 ? .13 : -.12), ['#ff7a9e', '#ffd166', '#c79bff', '#ff9f6b'][i % 4]])); }, .8],
  ['a notice board', 6.6, 12.6, -.5, (g) => { for (const s of [-.7, .7]) add(g, 'box', '#6b4428', [.1, 1.8, .1], [s, .9, 0]); add(g, 'box', '#a8713d', [1.6, .9, .06], [0, 1.3, 0]); add(g, 'box', '#7a4a2c', [1.8, .08, .34], [0, 1.86, 0], [.2, 0, 0]); [['#fff6e2', -.5, 1.4, .1], ['#ffe0ea', -.1, 1.25, -.08], ['#dff0ff', .32, 1.42, .05], ['#fff6e2', .52, 1.12, -.12]].forEach(([c, x, y, r]) => add(g, 'box', c, [.3, .36, .01], [x, y, .04], [0, 0, r])); }, .6],
  ['a bird house', -12.4, 5.4, .9, (g) => { add(g, 'cyl', '#6b4428', [.1, 2.4, .1], [0, 1.2, 0]); add(g, 'box', '#e8c07a', [.42, .42, .42], [0, 2.55, 0]); add(g, 'box', '#c0503c', [.62, .05, .4], [0, 2.86, .13], [.62, 0, 0]); add(g, 'box', '#c0503c', [.62, .05, .4], [0, 2.86, -.13], [-.62, 0, 0]); add(g, 'cyl', '#2a1c16', [.13, .02, .13], [0, 2.58, .215], [Math.PI / 2, 0, 0]); add(g, 'cyl', '#6b4428', [.03, .18, .03], [0, 2.42, .28], [Math.PI / 2, 0, 0]); }, .3],
  ['a picnic corner', -10.6, 13.6, .3, (g) => { for (let i = 0; i < 6; i++) add(g, 'box', i % 2 ? '#fff3e2' : '#d9534f', [.4, .02, 1.8], [-1 + i * .4, .03, 0]); add(g, 'box', '#c08a4e', [.62, .34, .4], [.4, .2, -.2]); add(g, 'tor', '#a5713f', [.5, .5, .3], [.4, .4, -.2]); add(g, 'ball', '#e4572e', .15, [-.3, .1, .3]); add(g, 'ball', '#ffd166', .15, [-.46, .1, .16]); add(g, 'cyl', '#f6efe6', [.12, .12, .12], [-.1, .1, -.4]); }, 0],
  ['a lantern arch', 0, 15.6, 0, (g) => { for (const s of [-2.3, 2.3]) { add(g, 'box', '#6b4428', [.18, 3.1, .18], [s, 1.55, 0]); add(g, 'box', '#8f8a80', [.42, .3, .42], [s, .15, 0]); } add(g, 'box', '#6b4428', [5, .18, .18], [0, 3.1, 0]); add(g, 'box', '#c0503c', [5.4, .1, .4], [0, 3.26, 0]); for (let i = -2; i <= 2; i++) { add(g, 'cyl', '#4a3324', [.02, .22, .02], [i * .9, 2.92, 0]); add(g, 'ball', glow(['#ff9a5a', '#ffd166', '#ff7a9e'][(i + 2) % 3], 1.3), [.28, .34, .28], [i * .9, 2.66, 0]); } }, 0],
  ['a wind chime', 13.2, 5.6, -.6, (g) => { add(g, 'cyl', '#6b4428', [.1, 2.6, .1], [0, 1.3, 0]); add(g, 'box', '#6b4428', [.9, .08, .08], [.38, 2.56, 0]); for (let i = 0; i < 5; i++) add(g, 'cyl', '#d8e2ea', [.035, .34 + i * .07, .035], [.2 + i * .13, 2.3 - i * .035, 0]); }, .3],
  ['a stone cat', -2.6, 13.4, .7, (g) => { add(g, 'ball', '#9a97a4', [.44, .5, .56], [0, .26, 0]); add(g, 'ball', '#9a97a4', [.34, .32, .32], [0, .62, .16]); for (const s of [-1, 1]) add(g, 'cone', '#9a97a4', [.12, .16, .1], [s * .1, .82, .14]); add(g, 'tor', '#9a97a4', [.3, .3, .5], [.2, .1, -.24], [Math.PI / 2, 0, 0]); add(g, 'box', '#c0503c', [.3, .05, .3], [0, .47, .12]); }, .35],
  ['a rain barrel', 9.6, -6.6, 0, (g) => { add(g, 'cyl', '#8a5a34', [.8, 1, .8], [0, .5, 0]); for (const y of [.2, .8]) add(g, 'cyl', '#3c3a44', [.83, .06, .83], [0, y, 0]); add(g, 'cyl', '#4aa8d8', [.7, .02, .7], [0, .98, 0]); flowers(g, [[.55, -.02, .3, '#ff7a9e'], [-.5, -.02, .35, '#ffd166']]); }, .5]
];

export function createVillage(x) {
  const { scene, life, say, keep, solids } = x, s = life.state, built = s.built || (s.built = []), news = s.news || (s.news = []), group = new THREE.Group(); scene.add(group); let wait = 60 + Math.random() * 50, last = s.day * 24 + s.hour;
  const names = (id) => x.nameOf(id), tiff = s.tiff || (s.tiff = {});
  function put(i) { const [, px, pz, r, make, room] = BUILDS[i], g = new THREE.Group(); make(g); bake(g); g.position.set(px, 0, pz); g.rotation.y = r; group.add(g); if (room) solids.push({ x: px, z: pz, r: room, h: 1.4 }); }
  for (const b of built) if (BUILDS[b[0]]) put(b[0]);
  function tell(kind, text, a, b, thing) { news.unshift([s.day, kind, text, a || '', b || '', thing || '']); news.length = Math.min(news.length, 30); if (a) life.note(kind, a, b); keep(); }
  /* one thing happens between two people who know each other */
  function event(quiet) {
    const ids = x.friends(); if (ids.length < 2) return; const old = Object.keys(tiff).find((k) => s.day - tiff[k] >= 2);
    if (old) { const [a, b] = old.split('|'); delete tiff[old]; life.befriend(a, b, 8); return tell('mend', MENDED, a, b); }
    if (built.length < BUILDS.length && ids.length > 2 && s.day - (built.length ? built[built.length - 1][1] : -2) >= 2 && Math.random() < .5) { const i = BUILDS.findIndex((_, k) => !built.some((b) => b[0] === k)); built.push([i, s.day]); put(i); tell('built', BUILT, '', '', BUILDS[i][0]); if (!quiet) say(BUILT.replace('{}', BUILDS[i][0]), 4); return; }
    const a = pick(ids), b = pick(ids.filter((i) => i !== a)), key = [a, b].sort().join('|'), [text, n] = pick(NEWS.filter((q) => q[1] > 0 || life.bond(a, b) > 12 && !tiff[key])); life.befriend(a, b, n); if (n < -5) tiff[key] = s.day; tell(n < 0 ? 'tiff' : 'chat', text, a, b);
  }
  /* the hours while the game was closed */
  const away = s.seen ? (Date.now() - s.seen) / 36e5 : 0; if (away > 5 && x.friends().length > 1) for (let i = 0; i < Math.min(4, 1 + Math.floor(away / 12)); i++) event(true); s.seen = Date.now();
  return {
    event, news: () => news.map(([day, kind, text, a, b, thing]) => { let t = tr(text); for (const v of [a && names(a), b && names(b), thing && tr(thing)]) if (v) t = t.replace('{}', v); return { day, kind, text: t }; }), lastBuilt: () => { const b = built[built.length - 1]; return b && s.day - b[1] < 4 ? BUILDS[b[0]][0] : ''; }, mended: (a, b) => tell('mend', MENDED, a, b), tiff: (a, b) => !!tiff[[a, b].sort().join('|')],
    fresh: () => news.filter((n) => n[0] > (s.read || 0)).length, read: () => { s.read = s.day; },
    tick(dt, on) { group.visible = on; const now = s.day * 24 + s.hour; wait -= dt + (now - last > 3 ? 60 : 0); last = now; if (wait <= 0) { wait = 95 + Math.random() * 70; if (on) event(); s.seen = Date.now(); } },
    dispose() { scene.remove(group); }
  };
}
