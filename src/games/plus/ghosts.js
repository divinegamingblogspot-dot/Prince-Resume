/* Ghost races: on every glide trial Aiko flies against her own best run and against the pace of a gold medal. */
import * as THREE from 'three';
import { add, light, bake } from './kit.js';
const KEY = 'mk:w3:ghosts', load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };

export function createGhosts({ scene, hero, places, cloud, say }) {
  const saved = load(), V = (a, b, c) => new THREE.Vector3(a, b, c); let run = null, rec = [], pair = [], gap = 0;
  const figure = (c) => { const g = new THREE.Group(), m = light(c, .42, 1.5); add(g, 'taper', m, [.5, .95, .34], [0, .6, 0]); add(g, 'ball', m, [.36, .4, .36], [0, 1.45, 0]); add(g, 'taper', m, [.3, .5, .24], [0, 1.1, 0], [Math.PI, 0, 0]); for (const s of [-1, 1]) add(g, 'taper', m, [.1, .8, .1], [s * .24, 1.65, .05], [0, 0, -s * .12]); const w = new THREE.Group(); for (const s of [-1, 1]) add(w, 'ball', m, [1.9, .06, .9], [s * .95, 2.16, -.1], [0, s * .22, s * .16]); g.add(w); g.userData.w = w; g.visible = false; scene.add(g); return g; };
  let me = null, gold = null;
  const goldPath = (z) => { const [sx, sz] = z.trial.from, pts = [V(sx, .2, sz)]; z.trial.rings.forEach((o, i) => { if (i % 3 === 0) { const c = z.columns[i / 3]; if (c) pts.push(V(c.p.x, 3, c.p.z)); } pts.push(V(o.p.x, o.p.y - 1, o.p.z)); }); return new THREE.CatmullRomCurve3(pts, false, 'centripetal'); };
  const place = (g, a, b, k, t) => { g.position.lerpVectors(a, b, k); const dx = b.x - a.x, dz = b.z - a.z; if (Math.hypot(dx, dz) > .02) g.rotation.y = Math.atan2(dx, dz); g.userData.w.visible = g.position.y > .6; g.rotation.x = g.position.y > .6 ? .4 : .1; };
  const at = (list, i) => { const k = Math.max(0, Math.min(list.length / 3 - 1, i)) * 3; return V(list[k] / 20, list[k + 1] / 20, list[k + 2] / 20); };
  return {
    best: (id) => (saved[id] ? saved[id].t : 0),
    tick(dt) {
      const r = places.run(); if (!r) { if (run) { run = null; for (const g of [me, gold]) if (g) g.visible = false; } return; }
      if (r !== run) { run = r; rec = []; gap = 0; if (!me) { me = figure('#8fd8ff'); gold = figure('#ffd166'); } r.curve = goldPath(r.z); r.mine = saved[r.z.id] || null; }
      const t = Math.max(0, r.t); gold.visible = r.t > 0 && t < 38; if (gold.visible) { const k = t / 38; place(gold, r.curve.getPointAt(k), r.curve.getPointAt(Math.min(1, k + .01)), 0); }
      me.visible = !!r.mine && r.t > 0 && t < r.mine.t; if (me.visible) { const i = t * 10, f = Math.floor(i); place(me, at(r.mine.p, f), at(r.mine.p, f + 1), i - f); }
      gap -= dt; if (gap <= 0) { gap = .07; for (const [g, c] of [[me, '#8fd8ff'], [gold, '#ffd166']]) if (g.visible) cloud.emit(g.position.x, g.position.y + 1, g.position.z, { n: 1, color: c, speed: .3, up: .2, grav: 0, size: .22, life: .7 }); }
      if (r.t >= 0) while (rec.length / 3 < r.t * 10 && rec.length < 3900) rec.push(Math.round(hero.position.x * 20), Math.round(hero.position.y * 20), Math.round(hero.position.z * 20));
    },
    finish(id, t) { const old = saved[id]; if (old && old.t <= t || rec.length < 30) return; saved[id] = { t, p: rec.slice() }; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* no room: the race still works */ } setTimeout(() => say(old ? 'New best run. Your ghost will fly this one next time.' : 'Your ghost is saved. Next time you race against it.', 3.4), 2600); }
  };
}
