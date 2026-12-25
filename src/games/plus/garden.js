/* Aiko's garden on the green: six beds that keep growing while the game is closed, for plants the kitchen needs. */
import * as THREE from 'three';
import { add, bake, el, btn, box, seeded, glow } from './kit.js';
import { ITEMS } from './data.js';
import { clearSpot } from '../saga.js';

const H = 36e5, HOURS = { home: 2, sand: 3, frost: 3, cove: 3, neon: 4, grove: 4, ember: 5, skyreach: 6, moon: 8, reef: 8 }, WATER = 45 * 6e4;
export const growHours = (k) => HOURS[(ITEMS[k] || [])[2]] || 3;
export function createGarden(x) {
  const { scene, hero, solids, d, say, sfx, keep, reward, tally, cloud, vfx, places, move } = x, s = d.garden || (d.garden = { beds: [null, null, null, null, null, null], n: 0 });
  let g = null, at = null, shown = [], pick = -1;
  const part = (b, now = Date.now()) => (b ? Math.min(1, (now - b.at) / b.need) : 0), ripe = (b) => part(b) >= 1, dry = (b) => !!b && !ripe(b) && Date.now() - (b.wet || 0) > WATER;
  const left = (b) => { const m = Math.max(0, Math.ceil((b.at + b.need - Date.now()) / 6e4)); return m > 59 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' min'; };
  function build() {
    const p = places.spot('home', seeded('aiko garden'), 18, 32, 4.4); at = { x: p[0], z: p[1] }; g = new THREE.Group(); const face = Math.atan2(-p[0], -p[1]);
    for (let i = 0; i < 6; i++) { const bx = (i % 3 - 1) * 2.3, bz = (i < 3 ? -1 : 1) * 1.25; add(g, 'box', '#8a5a32', [1.9, .34, 1.7], [bx, .17, bz]); add(g, 'box', '#4a2f1e', [1.66, .1, 1.46], [bx, .33, bz]); }
    for (let i = 0; i < 26; i++) { const t = i / 26 * 4, e = Math.floor(t), u = (t - e) * 2 - 1, q = [[u * 4, -2.9], [4, u * 2.9], [-u * 4, 2.9], [-4, -u * 2.9]][e]; if (e === 2 && Math.abs(u) < .24) continue; add(g, 'box', '#f4ead8', [.12, .8, .12], [q[0], .4, q[1]]); add(g, 'cone', '#f4ead8', [.17, .16, .17], [q[0], .88, q[1]]); }
    for (const [w, px, pz, r] of [[8, 0, -2.9, 0], [5.8, 4, 0, 1.571], [5.8, -4, 0, 1.571]]) for (const y of [.35, .62]) add(g, 'box', '#f4ead8', [w, .07, .05], [px, y, pz], [0, r, 0]);
    add(g, 'cyl', '#8a5a32', [.1, 1.9, .1], [3.2, .95, -2.2]); add(g, 'box', '#8a5a32', [1.4, .09, .09], [3.2, 1.35, -2.2]); add(g, 'ball', '#e8c37a', .5, [3.2, 1.75, -2.2]); add(g, 'cone', '#c9803a', [.95, .45, .95], [3.2, 2.05, -2.2]); add(g, 'taper', '#5f8fd0', [.6, .9, .4], [3.2, 1, -2.2]);
    add(g, 'taper', '#6fb0c9', [.42, .4, .42], [-3.2, .24, 2.3], [Math.PI, 0, 0]); add(g, 'cyl', '#6fb0c9', [.07, .5, .07], [-2.9, .36, 2.3], [0, 0, -.9]); bake(g); g.position.set(at.x, 0, at.z); g.rotation.y = face; scene.add(g); clearSpot(solids, at.x, at.z); paint();
  }
  function paint() { if (!g) return; s.beds.forEach((b, i) => { const k = part(b), stage = b ? (k >= 1 ? 3 : k > .5 ? 2 : k > .15 ? 1 : 0) : -1, key = b ? b.k + stage : ''; if (shown[i] && shown[i].key === key) return; if (shown[i] && shown[i].o) g.remove(shown[i].o); let o = null; if (b) { o = new THREE.Group(); const bx = (i % 3 - 1) * 2.3, bz = (i < 3 ? -1 : 1) * 1.25; for (let n = 0; n < 4; n++) { const q = stage === 0 ? new THREE.Group() : places.plant(b.k); if (stage === 0) { add(q, 'ball', '#6fbf5a', [.1, .16, .1], [0, .08, 0]); add(q, 'ball', '#8fd86f', [.16, .05, .08], [.07, .15, 0]); } q.position.set(bx + (n % 2 ? .42 : -.42), .37, bz + (n < 2 ? .36 : -.36)); q.scale.setScalar([1, .5, .85, 1.25][stage]); q.rotation.y = n * 1.7; o.add(q); } if (stage === 3) add(o, 'oct', glow('#fff2a8', 2.2), .2, [bx, 1.5, bz]); g.add(o); } shown[i] = { key, o }; }); }
  const near = () => at && g.visible && Math.hypot(hero.position.x - at.x, hero.position.z - at.z) < 5.4;
  function harvest(i) { const b = s.beds[i]; if (!ripe(b)) return; const n = 3 + (Math.random() < .25 ? 2 : 0) + (b.care > 2 ? 1 : 0); d.items[b.k] = (d.items[b.k] || 0) + n; s.beds[i] = null; s.n++; tally('harvest'); sfx('chime'); cloud.emit(at.x, .8, at.z, { n: 26, color: '#ffe9a8', speed: 2.4, up: 4, size: .2, spread: 1.4 }); say(ITEMS[b.k][1] + ' ' + ITEMS[b.k][0] + ' ×' + n + (b.care > 2 ? '. Well looked after!' : ''), 2.4); if (s.n % 10 === 0) reward({ dust: 80 }, s.n + ' harvests'); }
  function water(i) { const b = s.beds[i]; if (!dry(b)) return; b.wet = Date.now(); b.care = (b.care || 0) + 1; b.need -= Math.max(0, b.at + b.need - Date.now()) * .18; sfx('drip'); cloud.emit(at.x, 1.4, at.z, { n: 18, color: '#9fe0ff', speed: 1.2, up: .4, grav: 7, size: .12, spread: 1.6, life: .7 }); }
  function page(b, again) {
    const have = Object.keys(ITEMS).filter((k) => d.items[k] != null); b.append(el('p', 'px-note', 'One plant from your bag becomes three or more. Watering shortens the wait. The garden keeps growing while you are away.'));
    if (pick >= 0) { const l = box('px-chips'); for (const k of have) { const c = btn(d.items[k] > 0 ? 'pull' : '', ITEMS[k][1] + ' ' + ITEMS[k][0] + ' (' + d.items[k] + ') · ' + growHours(k) + ' h', () => { d.items[k]--; s.beds[pick] = { k, at: Date.now(), need: growHours(k) * H, wet: 0, care: 0 }; pick = -1; move('pickup', .8); sfx('pop'); paint(); keep(); again(); }); c.disabled = !(d.items[k] > 0); l.append(c); } b.append(box('q-head px-head', el('h4', '', 'Plant in bed ' + (pick + 1)), have.length ? null : el('p', '', 'Your bag is empty. Gather plants in any region first.')), l, btn('q-more', 'Back', () => { pick = -1; again(); })); return; }
    const all = box('px-row'), full = s.beds.filter(ripe).length, thirsty = s.beds.filter(dry).length; if (full > 1) all.append(btn('pull', 'Harvest all (' + full + ')', () => { s.beds.forEach((o, i) => ripe(o) && harvest(i)); paint(); keep(); again(); })); if (thirsty > 1) all.append(btn('', 'Water all (' + thirsty + ')', () => { s.beds.forEach((o, i) => dry(o) && water(i)); keep(); again(); })); b.append(all);
    s.beds.forEach((o, i) => { const m = o && box('q-meter', el('i')); if (m) m.firstChild.style.width = part(o) * 100 + '%'; b.append(box('px-line', el('i', 'px-ico', o ? (ripe(o) ? ITEMS[o.k][1] : '🌱') : '🟫'), box('px-text', el('strong', '', o ? ITEMS[o.k][0] : 'Empty bed'), el('span', '', o ? (ripe(o) ? 'Ready to pick' : 'Ready in ' + left(o) + (dry(o) ? ' · thirsty' : ' · watered')) : 'Bed ' + (i + 1)), m), box('px-acts', o ? (ripe(o) ? btn('pull', 'Harvest', () => { harvest(i); paint(); keep(); again(); }) : dry(o) ? btn('pull', 'Water', () => { water(i); keep(); again(); }) : null) : btn('pull', 'Plant', () => { pick = i; again(); })))); });
    b.append(el('p', 'px-note', 'Harvests so far: ' + s.n));
  }
  let slow = 0;
  return { build, page, near, open: () => { pick = -1; }, ready: () => s.beds.filter(ripe).length, mark: () => at && ({ x: at.x, z: at.z, icon: '🌱', name: 'Garden' }), tick(dt, zone) { if (!g) return; g.visible = zone === 'home'; slow -= dt; if (slow <= 0) { slow = 2; paint(); } } };
}
