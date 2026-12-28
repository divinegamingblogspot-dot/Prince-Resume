/* Your home: living room, bedroom and garden balcony. Buy furniture, arrange it, change walls and light,
   save three layouts, use what you placed, and invite a companion. */
import * as THREE from 'three';
import { makeMirror } from './plus/mirror.js';
import { toon } from './gfx.js';
import { ROSTER } from './party.js';
import { createLivein } from './livein.js';
import { daylight } from './life.js';

export const HOUSE = { x: -600, z: -600 };
/* where the scenes at home are played: [x, z, which way the camera looks from (1 = from the garden, -1 = from the house)] */
const STAGE = { nook: [9, 1.4, 1], kitchen: [9, -4.95, 1], counter: [9, -2.9, 1], living: [0, -2.4, 1], floor: [0, .9, 1], bedroom: [-8.6, -1.5, 1], hall: [-8, 1.6, 1], balcony: [0, 12.4, -1] };
/* key: [name, price, parts as [w,h,d,x,y,z,colour,round], solid radius, what it does] */
const ITEMS = {
  bed: ['Bed', 300, [[2.2, .3, 3, 0, .2, 0, '#8a5a32'], [2.1, .26, 2.8, 0, .47, 0, '#f6f1ff', 2], [2.14, .12, 1.75, 0, .63, .5, '#b86bd6', 2], [1.6, .2, .5, 0, .69, -1.1, '#ffffff', 2], [2.2, 1, .16, 0, .62, -1.55, '#6b4428']], 1.2, 'Sleep'],
  sofa: ['Sofa', 200, [[2.6, .24, 1, 0, .2, 0, '#c2506a'], [2.34, .3, .92, 0, .47, .03, '#d9637a', 2], [2.6, .8, .3, 0, .9, -.4, '#c2506a'], [.3, .7, 1, -1.3, .65, 0, '#c2506a'], [.3, .7, 1, 1.3, .65, 0, '#c2506a']], 1.1, 'Sit'],
  table: ['Tea table', 90, [[1.3, .1, 1.3, 0, .62, 0, '#a5713f'], [.16, .6, .16, 0, .3, 0, '#6b4428'], [.22, .2, .22, .2, .77, .1, '#ffffff', 1]], .7, 'Tea'],
  chair: ['Chair', 60, [[.7, .1, .7, 0, .5, 0, '#a5713f'], [.7, .8, .1, 0, .95, -.3, '#a5713f'], [.1, .5, .1, -.28, .25, .28, '#6b4428'], [.1, .5, .1, .28, .25, .28, '#6b4428']], .45, 'Sit'],
  wardrobe: ['Wardrobe', 220, [[1.8, 2.6, .7, 0, 1.3, 0, '#7a5a44'], [.05, 2.3, .06, 0, 1.3, .37, '#ffd166'], [1.9, .14, .8, 0, 2.65, 0, '#5a3d22']], .9, 'Change outfit'],
  mirror: ['Mirror', 120, [[1, 2, .12, 0, 1.15, 0, '#c9a35a'], [.84, 1.82, .05, 0, 1.15, .08, '#cfeeff']], .5, 'Photo mode'],
  lamp: ['Floor lamp', 70, [[.1, 1.7, .1, 0, .85, 0, '#3a3140'], [.6, .45, .6, 0, 1.85, 0, '#ffe2a8', 1], [.5, .08, .5, 0, .04, 0, '#3a3140']], .3, 'Switch light'],
  rug: ['Rug', 80, [[3, .04, 2.2, 0, .05, 0, '#2f9e8f'], [2.4, .05, 1.6, 0, .06, 0, '#ffd166']], 0, ''],
  plant: ['Plant', 50, [[.55, .5, .55, 0, .25, 0, '#c26a3f'], [.9, .9, .9, 0, .95, 0, '#3f9e4c', 1], [.55, .55, .55, .2, 1.45, .1, '#57b862', 1]], .4, 'Water'],
  shelf: ['Bookshelf', 130, [[1.8, 2.2, .45, 0, 1.1, 0, '#6b4428'], [1.6, .35, .1, 0, .6, .25, '#e4572e'], [1.6, .35, .1, 0, 1.15, .25, '#4f8cff'], [1.6, .35, .1, 0, 1.7, .25, '#8ce99a']], .9, 'Read'],
  piano: ['Piano', 400, [[1.9, 1.1, .7, 0, .75, 0, '#1a1420'], [1.7, .08, .35, 0, .95, .48, '#ffffff'], [.14, .7, .14, -.8, .35, .4, '#1a1420'], [.14, .7, .14, .8, .35, .4, '#1a1420']], 1, 'Play'],
  trophy: ['Trophy case', 160, [[1.4, 1, .5, 0, .5, 0, '#5a3d22'], [.3, .5, .3, -.35, 1.3, 0, '#ffd166', 1], [.3, .7, .3, .25, 1.4, 0, '#cfd8e3', 1]], .7, 'Admire']
};
const WALLS = [['Cream', '#efe3cf'], ['Rose', '#e9bcc6'], ['Sage', '#b9cfb4'], ['Midnight', '#353a63'], ['Sea', '#9fd0d6']];
const LIGHTS = [['Warm', '#ffcf8f', 14], ['Daylight', '#f4f8ff', 16], ['Candle', '#ff9a4d', 7], ['Violet', '#b98cff', 11]];
const BOOKS = ['A page on lighthouse keeping: the lamp is for others.', 'Somebody has drawn a slime in the margin, wearing a crown.', 'Rule one of wishing: the pity counter never lies.'];
const START = [['rug', 0, 1, 0], ['sofa', 0, -2.5, 0], ['table', 0, .8, 0], ['bed', -8, -2, 0], ['plant', 4, -4, 0]];

const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function createHome(x) {
  const { scene, hero, save, story, say, keep, party, solids, life, audio } = x;
  const d = save.house || (save.house = { items: START.map(([t, px, pz, r]) => ({ t, x: px, z: pz, r })), wall: 0, light: 0, owned: {}, slots: [], lamps: 1 });
  let live = null, panes = []; let g = null, walls = [], lamp = null, guest = null, inside = false;
  const mine = [];
  const geo = new THREE.BoxGeometry(1, 1, 1), ball = new THREE.SphereGeometry(.5, 18, 12);
  const part = (parent, w, h, dp, px, py, pz, c, round) => { const m = new THREE.Mesh(round ? ball : geo, toon({ color: c })); m.scale.set(w, h, dp); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  function build() {
    if (g) return; g = new THREE.Group(); g.position.set(HOUSE.x, 0, HOUSE.z); scene.add(g);
    part(g, 26, .1, 14, 0, -.02, 0, '#b98a5a'); part(g, 26, .1, 8, 0, -.03, 11, '#8fbf7a');
    for (let i = -12; i <= 12; i += 2) part(g, .04, .11, 14, i, -.01, 0, '#a5764a');
    const w = (px, pz, sx, sz, h = 2.4) => walls.push(part(g, sx, h, sz, px, h / 2, pz, WALLS[d.wall][1]));
    w(0, -7, 26, .3, 3.4); w(-13, 0, .3, 14); w(13, 0, .3, 14); w(-4.5, -4.2, .3, 5.6); w(-4.5, 4.8, .3, 4.4); w(-10.5, 7, 5, .3, 1); w(9, 7, 8, .3, 1);
    for (const px of [-8, 0, 8]) { panes.push(part(g, 2.6, 1.6, .1, px, 1.9, -6.82, '#9fd3ff')); part(g, .1, 1.6, .14, px, 1.9, -6.8, '#ffffff'); for (const s of [-1, 1]) part(g, .5, 1.9, .2, px + s * 1.55, 1.85, -6.75, '#7c6cff'); }
    for (let px = -12; px <= 12; px += 3) { part(g, .15, 1, .15, px, .5, 14.8, '#ffffff'); part(g, 3, .12, .12, px, 1, 14.8, '#ffffff'); }
    for (const [px, pz] of [[-11, 12], [11, 12], [6, 13]]) { part(g, .9, .6, .9, px, .3, pz, '#c26a3f'); part(g, 1.5, 1.4, 1.5, px, 1.2, pz, '#3f9e4c', true); }
    /* the tall mirror on the living room wall */
    { const m = makeMirror(1.7, 2.1); m.position.set(-4.295, 1.27, 4.7); m.rotation.y = Math.PI / 2; g.add(m); part(g, .06, 2.26, 1.86, -4.34, 1.27, 4.7, '#c9973a'); part(g, .05, .1, 1.98, -4.31, 2.42, 4.7, '#e0b352'); }
    /* the kitchen: a counter under the window, a stove, shelves and an island to cook at */
    part(g, 6.4, .86, .06, 8.9, .43, -6.72, '#4a3558'); part(g, 6.4, .12, .8, 8.9, .06, -6.35, '#7a5a8c'); part(g, 6.4, .04, .7, 8.9, .24, -6.35, '#5f4570'); for (let i = 0; i < 6; i++) part(g, .1, .86, .78, 5.9 + i * 1.2, .43, -6.35, '#7a5a8c'); part(g, 6.6, .07, .9, 8.9, .89, -6.35, '#f3ead6'); part(g, .9, .06, .6, 6.7, .94, -6.35, '#2c2f3a'); for (const [px, pz] of [[6.5, -6.5], [6.9, -6.5], [6.5, -6.2], [6.9, -6.2]]) part(g, .26, .02, .26, px, .98, pz, '#5b6070', true);
    part(g, .7, .1, .5, 10.4, .9, -6.35, '#cfd8e3'); part(g, .05, .34, .05, 10.4, 1.08, -6.58, '#cfd8e3'); part(g, .05, .05, .26, 10.4, 1.24, -6.46, '#cfd8e3');
    for (const px of [5.6, 11.9]) { part(g, 1.3, .06, .34, px, 1.75, -6.65, '#a5713f'); ['#e4572e', '#ffd166', '#7fbf5a', '#8fc8ea'].forEach((c, i) => part(g, .16, .22, .16, px - .42 + i * .28, 1.89, -6.65, c)); }
    part(g, 2.9, .86, .74, 9, .43, -4.36, '#8f6fa6'); part(g, 3.1, .06, .9, 9, .89, -4.36, '#d9a56a'); for (const px of [8, 10]) { part(g, .3, .05, .3, px, .62, -3.55, '#c0413a'); part(g, .06, .6, .06, px, .3, -3.55, '#3a3140'); part(g, .3, .03, .3, px, .02, -3.55, '#3a3140'); }
    for (const px of [8.2, 9.8]) { part(g, .02, 1.1, .02, px, 2.7, -4.36, '#3a3140'); part(g, .34, .2, .34, px, 2.1, -4.36, '#ffe2a8', true); }
    for (const [px, pz, r] of [[6, -6.3, .8], [7.4, -6.3, .8], [8.8, -6.3, .8], [10.2, -6.3, .8], [11.6, -6.3, .8], [8, -4.36, .62], [9, -4.36, .62], [10, -4.36, .62]]) solids.push({ x: HOUSE.x + px, z: HOUSE.z + pz, r, h: 1 });
    lamp = new THREE.PointLight(LIGHTS[d.light][1], 0, 30, 1.4); lamp.position.set(0, 4.5, 1); g.add(lamp);
    live = createLivein({ g, d, hero, solids, audio, say, keep, base: HOUSE, walls, panes, mine, heal: () => x.heal(), day: () => life.state.day, daylight: () => daylight(life.hour()) });
    furnish();
  }
  function furnish() {
    for (const m of mine) { g.remove(m.g); m.g.traverse((o) => { if (o.isReflector) o.dispose(); else if (o.material) o.material.dispose(); }); const i = solids.indexOf(m.solid); if (i >= 0) solids.splice(i, 1); }
    mine.length = 0; if (live) live.drop();
    for (const it of d.items) {
      const spec = ITEMS[it.t]; if (!spec) continue; const o = new THREE.Group(); o.position.set(it.x, 0, it.z); o.rotation.y = it.r; let shade = null; for (const p of spec[2]) { if (p[7] === 2 && live) live.soft(o, ...p); else { const m = part(o, ...p); if (it.t === 'lamp' && p[7]) shade = m; } } if (it.t === 'mirror') { const m = makeMirror(.84, 1.82); m.position.set(0, 1.15, .108); o.add(m); } g.add(o);
      const solid = spec[3] ? { x: HOUSE.x + it.x, z: HOUSE.z + it.z, r: spec[3] * .8, h: 2 } : null; if (solid) solids.push(solid);
      mine.push({ g: o, it, solid, shade });
    } if (live) live.settle();
  }
  const look = () => { if (!g) return; for (const w of walls) w.material.color.set(WALLS[d.wall][1]); lamp.color.set(LIGHTS[d.light][1]); lamp.intensity = d.lamps ? LIGHTS[d.light][2] : 2; };
  /* the kitchen is part of the house, not furniture */
  const atKitchen = () => Math.abs(hero.position.x - HOUSE.x - 9) < 2.4 && hero.position.z - HOUSE.z < -2.6 && hero.position.z - HOUSE.z > -6.2;
  const nearest = () => mine.map((m) => [m, Math.hypot(hero.position.x - HOUSE.x - m.it.x, hero.position.z - HOUSE.z - m.it.z)]).sort((a, b) => a[1] - b[1]).find((a) => a[1] < 2.4);
  const spotAhead = () => ({ x: Math.max(-12, Math.min(12, Math.round((hero.position.x - HOUSE.x + Math.sin(hero.rotation.y) * 2) * 4) / 4)), z: Math.max(-6, Math.min(14, Math.round((hero.position.z - HOUSE.z + Math.cos(hero.rotation.y) * 2) * 4) / 4)) });

  function enter() { build(); inside = true; look(); }
  function leave() { inside = false; if (lamp) lamp.intensity = 0; }
  /* a scene at home, from wherever Aiko is: the rooms light up, and furniture standing where the scene happens is put aside until it ends */
  function stage(room, dim) {
    const s = STAGE[room]; if (!s) return null; build(); const was = inside, [px, pz, look_] = s, hidden = []; look(); if (!d.lamps) lamp.intensity = LIGHTS[d.light][2] * .6; if (dim) lamp.intensity = LIGHTS[d.light][2] * dim;
    for (const m of mine) { const dx = m.it.x - px, dz = (m.it.z - pz) * look_; if (Math.hypot(dx, dz) < 3.3 || (dz > 0 && dz < 6 && Math.abs(dx) < 1.9)) { m.g.visible = false; hidden.push(m.g); } }
    return { x: HOUSE.x + px, z: HOUSE.z + pz, sx: 0, sz: look_, reach: 0, back() { for (const o of hidden) o.visible = true; if (was) look(); else lamp.intensity = 0; } };
  }

  function use() {
    if (!inside || story.busy()) return false; const f = nearest(), near = live.target(); if (near && (live.holding() || !f || near.d < f[1] - .45 || !ITEMS[f[0].it.t][4])) { near.go(); return true; } if ((!f || f[1] > 1.8) && atKitchen()) { x.heal(); audio.sfx('clink'); story.play([[guest ? ROSTER[guest].name : 'Narrator', guest ? pick(['I washed two cups. One of them was already clean. I panicked.', 'Your spice shelf is in alphabetical order. I respect that.', 'Shall we cook? I know one recipe. It is toast.']) : pick(['You make toast with too much jam. Your health is restored.', 'Rice, an egg, and whatever was left. It is perfect. Your health is restored.'])]]); return true; } if (!f || !ITEMS[f[0].it.t][4]) return false; const t = f[0].it.t;
    if (t === 'bed') story.choose('Sleep until morning?', ['Sleep', 'Sit on the bed', 'Not yet'], (i) => { if (i === 1) { const q = f[0].it, c = Math.cos(q.r), s = Math.sin(q.r), dx = hero.position.x - HOUSE.x - q.x, dz = hero.position.z - HOUSE.z - q.z, side = dx * c - dz * s < 0 ? -1 : 1; x.sit(HOUSE.x + q.x + side * .62 * c + .35 * s, HOUSE.z + q.z - side * .62 * s + .35 * c, q.r + side * Math.PI / 2, .56); return; } if (i) return; life.sleep(); x.heal(); story.play([['Narrator', 'You sleep well. It is morning, day ' + life.clock().split(' ')[1] + '.']]); });
    else if (t === 'sofa' || t === 'chair') { const q = f[0]; if (!x.sit || !x.sit(HOUSE.x + q.it.x + (t === 'sofa' && guest ? .55 : 0), HOUSE.z + q.it.z, q.it.r, t === 'sofa' ? .62 : .55)) x.pose(t === 'sofa' ? 'Think' : 'Talk'); story.play([['Aiko', guest ? 'Stay a while. There is room.' : 'Five quiet minutes. I have earned them.']].concat(guest ? [[ROSTER[guest].name, 'Gladly.']] : [])); }
    else if (t === 'table') { x.heal(); story.play([['Narrator', 'Warm tea. Your health is restored.']]); }
    else if (t === 'wardrobe') { audio.sfx('creak', f[0].g.getWorldPosition(new THREE.Vector3())); if (x.dress) x.dress(); else say('Use the outfit list at the top of the screen.', 4); }
    else if (t === 'mirror') x.photo();
    else if (t === 'lamp') { f[0].it.on = f[0].it.on === 0 ? 1 : 0; audio.sfx('switch', f[0].g.getWorldPosition(new THREE.Vector3())); keep(); }
    else if (t === 'plant') { say('You water the plant. It looks pleased.', 2.5); }
    else if (t === 'shelf') story.play([['Narrator', BOOKS[Math.floor(Math.random() * BOOKS.length)]]]);
    else if (t === 'piano') { [0, 4, 7, 12, 11, 7, 9, 7].forEach((s, i) => setTimeout(() => audio.note(s), i * 260)); x.pose('Dance'); say('You play a little tune.', 2.5); }
    else if (t === 'trophy') say('Stories completed: ' + Object.values(save.hearts || {}).filter((v) => v >= 3).length + ' · Home day ' + life.clock().split(' ')[1], 4);
    return true;
  }

  /* drawn inside the party menu's Home tab */
  function panel(body, el, btn, close, refresh) {
    if (!inside) { body.append(el('p', '', 'Your home has a living room, a bedroom and a garden balcony.'), btn('', 'Go home', () => { close(); x.travel(); })); return; }
    const row = (title, ...kids) => { const r = el('div', 'w3-row'); r.append(el('strong', '', title), ...kids); body.append(r); };
    const n = nearest();
    row('Edit nearest' + (n ? ': ' + ITEMS[n[0].it.t][0] : ' (stand beside furniture)'),
      btn('', 'Rotate', () => { if (!n) return; n[0].it.r += Math.PI / 4; furnish(); keep(); refresh(); }),
      btn('', 'Move in front of me', () => { if (!n) return; Object.assign(n[0].it, spotAhead()); furnish(); keep(); close(); }),
      btn('', 'Store', () => { if (!n) return; d.items.splice(d.items.indexOf(n[0].it), 1); d.owned[n[0].it.t] = (d.owned[n[0].it.t] || 0) + 1; furnish(); keep(); refresh(); }));
    const shop = el('div', 'w3-roster');
    for (const [t, [name, price]] of Object.entries(ITEMS)) {
      const have = d.owned[t] || 0, e = el('div', 'w3-unit');
      e.append(el('strong', '', name), el('small', '', have ? have + ' in storage' : '✦' + price), btn('', have ? 'Place' : 'Buy and place', () => {
        if (d.items.length >= 40) return say('The house is full.', 2);
        if (have) d.owned[t]--; else { if (party.data.dust < price) return say('You need ✦' + price + '.', 2); party.data.dust -= price; }
        d.items.push(Object.assign({ t, r: 0 }, spotAhead())); furnish(); keep(); close();
      })); shop.append(e);
    }
    row('Walls', ...WALLS.map(([name], i) => btn(d.wall === i ? 'on' : '', name, () => { d.wall = i; look(); keep(); refresh(); })));
    row('Light', ...LIGHTS.map(([name], i) => btn(d.light === i ? 'on' : '', name, () => { d.light = i; d.lamps = 1; look(); keep(); refresh(); })));
    for (let s = 0; s < 3; s++) row('Layout ' + (s + 1), btn('', 'Save', () => { d.slots[s] = JSON.stringify([d.items, d.wall, d.light, d.owned]); keep(); say('Layout saved.', 2); refresh(); }),
      btn('', d.slots[s] ? 'Load' : 'Empty', () => { if (!d.slots[s]) return; const [items, wall, light, owned] = JSON.parse(d.slots[s]); Object.assign(d, { items, wall, light, owned }); furnish(); look(); keep(); refresh(); }));
    row('Invite over', ...x.friends().map((id) => btn(guest === id ? 'on' : '', ROSTER[id].name, () => { guest = guest === id ? null : id; if (guest) { life.remember(id, 'home'); say(ROSTER[id].name + ' is on the sofa side of the living room.', 3); } close(); })));
    body.append(shop);
  }
  /* every frame at home: what moves, what is lit and who sits where */
  function tick(dt, hand, sitters) { if (!inside || !live) return; live.tick(dt, hand); live.press(dt, sitters, mine); live.lights(dt, lamp, LIGHTS[d.light][2], mine.filter((m) => m.it.t === 'lamp')); }
  const hint = () => { if (!inside || story.busy()) return null; const f = nearest(), near = live.target(); if (near && (live.holding() || !f || near.d < f[1] - .45 || !ITEMS[f[0].it.t][4])) return near.hint; return f && f[1] <= 1.8 && ITEMS[f[0].it.t][4] ? ITEMS[f[0].it.t][4] : atKitchen() ? 'Cook something' : f && ITEMS[f[0].it.t][4] || null; };
  return { tick, hint, holding: () => !!live && inside && live.holding(), get live() { return live; }, enter, leave, stage, use, panel, inside: () => inside, guest: () => guest, guestSpot: () => [HOUSE.x + 2.5, HOUSE.z + .5] };
}
