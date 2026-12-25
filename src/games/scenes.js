/* Scenes between two people: they walk up to each other, the pose begins, moves and ends, and the film camera follows.
   Quick scenes happen where Aiko stands; the ones from evenings.js get a set of their own behind a short fade. Either person may stop at any moment. */
import * as THREE from 'three';
import { AGE } from './conf.js';
import { toon } from './gfx.js';
import { stage } from './stride.js';
import { pose2, embrace, lipPoint, glossLips, gloss } from './saga.js';
import { EVENINGS, createSets } from './evenings.js';
import { GAP, BESIDE, DROP, BENCH, OPEN, KISSES, FRIENDLY, MOOD, CUES, lean, rest, wave } from './poses.js';
import { createGear } from './rooms.js';
import { createDirector } from './director.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
/* rooms that belong to no place on the map (the club, the roof) stand far out at sea, where nobody walks */
/* thin things in the village that nobody can bump into but that would stand in the picture: [the shrine gate, lamp posts, flags] */
const POSTS = [[-2.7, -26, .5], [2.7, -26, .5], [0, 6.4, 2.6], [9, 9, .2], [-9, 7, .2], [7, -14, .2], [-8, -9, .2], [-15, 3, .2], [15, -1, .2], [-3.4, 18, .2], [6.6, 22, .2], [2.8, -22, .2], [22, 1.6, .2], [-21, -2.4, .2], [-29, 13, .2], [32, 9.5, .2], [-3.6, 8.6, .8], [3.6, 8.6, .8], [-7.4, -5.6, .8], [7.6, -4.4, .8], [5.5, -9, .6], [-4.5, -9, .6], [13.5, -5, .6]].map(([a, b, r]) => ({ x: a, z: b, r }));
export const LOT = { x: 1500, z: 0 };

export function createScenes(c) {
  const { x, scene, hero, P, story, npc, dist } = c, director = createDirector();
  let now = null, clock = 0, ending = null, stance = [], inked = [], curtain = false, aside = [], last = 0;
  const veil = document.createElement('div'), flash = document.createElement('div'), stopBtn = document.createElement('button'); veil.className = 'w3-fade'; flash.className = 'w3-flash'; stopBtn.type = 'button'; stopBtn.className = 'w3-stop'; stopBtn.textContent = '✕ Stop'; stopBtn.hidden = true; stopBtn.onclick = () => { if (ending) ending(); }; if (x.box) x.box.append(veil, flash, stopBtn);
  const fade = (fn, hold = 240) => { curtain = true; veil.classList.add('on'); setTimeout(() => { curtain = false; if (x.gone && x.gone()) return; fn(); setTimeout(() => veil.classList.remove('on'), hold); }, 420); };

  /* the picture stays black for a moment, with a line of text, and then whatever comes next begins */
  function dark(text, ms, fn) { if (curtain || now) return; curtain = true; veil.textContent = text; veil.classList.add('on'); setTimeout(() => { if (x.gone && x.gone()) return; curtain = false; veil.textContent = ''; fn(); if (!curtain) veil.classList.remove('on'); }, ms); }

  /* ---------- light, motes and the bench ---------- */
  const dot = (() => { const k = document.createElement('canvas'); k.width = k.height = 32; const g = k.getContext('2d'), grd = g.createRadialGradient(16, 16, 0, 16, 16, 16); grd.addColorStop(0, '#fff'); grd.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = grd; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(k); })();
  const glowLight = new THREE.PointLight('#ffd6c8', 0, 7), faceLight = new THREE.PointLight('#fff1e6', 0, 7); scene.add(glowLight, faceLight);   // a warm key, and a soft fill from the camera side so faces read clearly
  const motes = (() => { const n = 70, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const r = .8 + Math.random() * 1.8, t = Math.random() * 6.28; a[i * 3] = Math.sin(t) * r; a[i * 3 + 1] = .4 + Math.random() * 2.2; a[i * 3 + 2] = Math.cos(t) * r; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: dot, color: '#ffd1dc', size: .07, transparent: true, opacity: .8, depthWrite: false })); p.visible = false; scene.add(p); return p; })();
  /* the same slatted bench as the ones on the plaza */
  const bench = (() => { const g = new THREE.Group(), slat = [toon({ color: '#a87547' }), toon({ color: '#9b6a3d' })], iron = toon({ color: '#41454f' }), box = new THREE.BoxGeometry(1, 1, 1);
    for (const [w, h, d, px, py, pz, m0] of [[1.6, .06, .15, 0, .45, -.24, 0], [1.6, .06, .15, 0, .45, -.06, 1], [1.6, .06, .15, 0, .45, .12, 0], [1.6, .13, .05, 0, .68, -.35, 1], [1.6, .13, .05, 0, .87, -.37, 0], ...[-.7, .7].flatMap((s) => [[.07, .44, .06, s, .22, .14, 2], [.07, .94, .06, s, .47, -.38, 2], [.07, .05, .52, s, .4, -.12, 2], [.08, .05, .5, s * 1.09, .66, -.12, 2], [.06, .24, .05, s * 1.09, .55, .1, 2]])]) { const m = new THREE.Mesh(box, m0 === 2 ? iron : slat[m0]); m.scale.set(w, h, d); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; g.add(m); }
    g.visible = false; scene.add(g); return g; })();
  const sets = createSets({ scene, solids: x.solids || [], lite: !!x.lite, note: x.note, sfx: x.sfx, load3d: x.load3d }), gear = createGear({ scene, lite: !!x.lite });

  /* the nearest open ground with room for the set and a clear line to the camera, away from everyone else */
  const people = () => Object.values(npc).concat(x.others ? x.others() : []);
  function openSpot(n, E) {
    const b0 = (x.bounds && x.bounds()) || { x: 0, z: 0, r: 66, home: true }, p = n.g.position, run = E.pose === 'stroll' ? 5 : 0, depth = 4.8, shut = b0.home ? [[46, 39, 11], [52, -31.5, 7.8], [0, -26, 4.4], [0, 6.4, 3], [-3.6, 8.6, 1.3], [3.6, 8.6, 1.3], [-7.4, -5.6, 1.3], [7.6, -4.4, 1.3], [5.5, -9, 1], [-4.5, -9, 1], [13.5, -5, 1]] : [];   // water, the shrine gate, the fountain, the plaza benches and the flags
    const folk = people().filter((o) => o !== n && o.g.visible).map((o) => ({ x: o.g.position.x, z: o.g.position.z, r: .3 })), things = (x.solids || []).concat(folk, shut.map(([a, b, r]) => ({ x: a, z: b, r }))).filter((o) => Math.hypot(o.x - p.x, o.z - p.z) < 34 + o.r);
    const open = (px, pz, r) => Math.hypot(px - b0.x, pz - b0.z) < b0.r - 2 && !things.some((o) => Math.hypot(o.x - px, o.z - pz) < o.r + r);
    let best = null;
    for (let ring = 0; ring <= 21; ring += 1.5) { for (let i = 0, m = ring ? 12 : 1; i < m; i++) { const a = i / m * 6.283 + ring, cx = p.x + Math.sin(a) * ring, cz = p.z + Math.cos(a) * ring; if (!open(cx, cz, E.room + .5)) continue;
        for (let j = 0; j < 12; j++) { const b = j / 12 * 6.283, sx = Math.sin(b), sz = Math.cos(b); let len = 0; while (len < run + depth && open(cx + sx * len, cz + sz * len, len < 1.5 ? E.room : 1.2)) len += .5; if (len >= depth && (!best || len - ring * .2 > best.score)) best = { x: cx, z: cz, sx, sz, reach: Math.max(0, len - depth), score: len - ring * .2 }; } }
      if (best && best.reach >= run * .7) break; }
    return best;
  }

  /* the animation mixer only rewrites bones that move, so remember the standing pose and put it back afterwards;
     the ink line on skin draws stray strokes across faces seen close, so it is lifted for the length of a scene */
  const snapshot = (...roots) => { stance = []; for (const r of roots) r.traverse((o) => { if (o.isBone) stance.push([o, o.quaternion.clone()]); else if ((o.userData.skinLine || (o.isMesh && o.material.name === 'Blush')) && o.visible) { o.visible = false; inked.push(o); } }); };
  const restore = () => { for (const [b, q] of stance) b.quaternion.copy(q); stance = []; for (const o of inked) o.visible = true; inked = []; };
  const faces = (fn) => { const a = x.life && x.life(), b = now && now.n.m && now.n.m.life; if (a) fn(a); if (b) fn(b); };

  /* where both stand for a pose: Aiko on the +along side of the middle */
  function marks(s) {
    const g = (GAP[s.kind] || .46) / 2, al = s.along, sd = s.side, m = s.mid, y = DROP[s.kind] || 0, H = V(m.x + al.x * g, y, m.z + al.z * g), N = V(m.x - al.x * g, y, m.z - al.z * g);
    /* across the knees: the one who sits below faces forward, she faces along the bench */
    if (s.kind === 'onLap') { const f = Math.atan2(sd.x, sd.z), tall = clamp((headOf(s.n.g, V(0, 0, 0)).y - (s.n.g.position.y || 0)) / 1.72, .86, 1.12); return { H: V(m.x + sd.x * .25 + al.x * .15, y + .1 + (tall - 1) * .5, m.z + sd.z * .25 + al.z * .15), N: V(m.x, y, m.z), hr: Math.atan2(-al.x + sd.x * .62, -al.z + sd.z * .62), nr: f }; }
    if (BESIDE[s.kind]) { const f = Math.atan2(sd.x, sd.z); return { H, N, hr: f, nr: f }; }
    const [a, b] = OPEN[s.kind] || [0, 0]; return { H, N, hr: Math.atan2(-al.x + sd.x * a, -al.z + sd.z * a), nr: Math.atan2(al.x + sd.x * b, al.z + sd.z * b) };
  }
  /* start a pose from wherever they are now; over: seconds to get there */
  function begin(kind, over) {
    const s = now; s.kind = kind; s.from = { h: hero.position.clone(), n: s.n.g.position.clone(), hr: hero.rotation.y, nr: s.n.g.rotation.y }; s.over = over; s.t0 = clock; s.cue = 0; s.lips = null; s.offH = V(0, 0, 0); s.offN = V(0, 0, 0); s.win = s.win == null ? Math.floor(Math.random() * 3) - 1 : s.win; gloss.value = 0; Object.assign(s, marks(s));
    s.n.pose = kind; bench.visible = !!BENCH[kind]; if (bench.visible) { bench.position.set(s.mid.x, 0, s.mid.z); bench.rotation.y = Math.atan2(s.side.x, s.side.z); }
    gear.show(kind, { hero, partner: s.n.g, mid: s.mid, side: s.side, item: s.item, rigs: [x.rig && x.rig(), s.n.m && s.n.m.rig] }); if (MOOD[kind]) faces((l) => l.mood(MOOD[kind], 7)); if (KISSES[kind]) { if (x.hd) x.hd(true); if (x.stat) x.stat('kisses'); }
  }

  /* o: { ev: a set from evenings.js, item: what they hold or work on, win: who wins a game, title } */
  function play(kind, id, lines, done, stopped, ev, o = {}) {
    const n = typeof id === 'string' ? npc[id] : id; if (!n || now) return; n.move = null; if (n.m && n.m.rig) n.m.rig.restore(); if (x.calm) x.calm();
    const p = n.g.position, E = EVENINGS[ev], indoors = !!(x.indoors && x.indoors()), start = { a: hero.position.clone(), ar: hero.rotation.y, b: p.clone(), br: n.g.rotation.y, h: x.hour ? x.hour() : null }, gap = GAP[kind] || .46;
    const dir = V(hero.position.x - p.x, 0, hero.position.z - p.z); if (dir.lengthSq() < .01) dir.set(0, 0, 1); dir.normalize(); let mid, side, along, k = 1, reach = 0, unroom = null;
    const spot = !E ? null : E.lot ? { x: LOT.x + (E.lot - 1) * 80, z: LOT.z, sx: 0, sz: 1, reach: 0 } : E.home && x.room ? x.room(E.home, E.dim) : indoors ? null : openSpot(n, E);
    if (spot) { mid = V(spot.x, 0, spot.z); side = V(spot.sx, 0, spot.sz); along = V(spot.sz, 0, -spot.sx); reach = spot.reach || 0; unroom = spot.back; }
    else {
      /* find a way to stand so that no tree, rock or wall sits between the pair and the camera */
      const near_ = (x.solids || []).concat(x.bounds && x.bounds() && !x.bounds().home || indoors ? [] : POSTS).filter((q) => Math.hypot(q.x - p.x, q.z - p.z) < 9 + q.r), clear = (mx, mz, sx, sz) => Math.min(9, ...near_.map((q) => { const t = clamp((q.x - mx) * sx + (q.z - mz) * sz, 0, 3.6); return Math.hypot(q.x - mx - sx * t, q.z - mz - sz * t) - q.r - .8; }));
      const a0 = Math.atan2(dir.x, dir.z), cx = (p.x * 2 + hero.position.x) / 3, cz = (p.z * 2 + hero.position.z) / 3; let best = null;
      for (let i = 0; i < 8 && (!best || best.open < .35); i++) { const a = a0 + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 4, dx = Math.sin(a), dz = Math.cos(a); for (const q of [1, -1]) { const open = clear(cx, cz, -dz * q, dx * q); if (!best || open > best.open + (i ? .3 : 0)) best = { open, dx, dz, k: q }; } }
      k = best.k; along = V(best.dx, 0, best.dz); side = V(-best.dz * k, 0, best.dx * k); mid = V(cx, 0, cz);
    }
    snapshot(hero, n.g); P.vx = P.vz = P.vy = 0; n.cheek.forEach((q) => { q.visible = !FRIENDLY[kind]; }); clock = 0; last = 0;
    now = { n, mid, side, along, k, ev: E && ev, E, reach, gone: 0, item: o.item || (E && E.item), win: o.win, acts: E && E.acts, lineNo: -1, pal: !!FRIENDLY[kind] && !(E && E.love) };
    const far = Math.max(hero.position.distanceTo(V(mid.x + along.x * gap / 2, 0, mid.z + along.z * gap / 2)), p.distanceTo(V(mid.x - along.x * gap / 2, 0, mid.z - along.z * gap / 2)));
    begin(kind, spot || DROP[kind] ? 0 : clamp(far / 1.7, .3, 1.5)); if (!now.over) settleNow();
    const mood = E ? E.mood : now.pal ? 'friend' : ''; director.begin(kind, { k, big: E ? E.big || 1.06 : 1, walls: !!E && !!(E.lot || E.home) || indoors, plan: E && E.plan });
    x.aura.visible = false; if (x.framed) x.framed(true, mood);
    glowLight.position.set(mid.x + side.x * 1.1, /^(dance|waltz|waist|groove|longhug|playDance|partnerSpin|closeDance)$/.test(kind) ? 2.75 : 2.1, mid.z + side.z * 1.1); glowLight.color.set(E ? { stars: '#ffc98a', morning: '#fff0d4', club: '#ff5dd1' }[mood] || '#ffb869' : '#ffd6c8'); glowLight.intensity = E && E.dim ? 1 : E && E.home && E.home !== 'balcony' ? .5 : E ? { stars: .95, morning: .9, club: 2.4 }[mood] || 1.7 : KISSES[kind] ? 1.1 : now.pal ? .4 : .7; now.key = glowLight.intensity; motes.position.set(mid.x, 0, mid.z); motes.visible = !now.pal && mood !== 'club';
    if (E) { sets.show(ev, { mid, side, reach }, n.g, indoors || !!E.home); const h = start.h; if (x.hour && E.hour != null && (E.exact || h < E.hour - .6 && h > 4.5 || mood === 'stars' && h > 4)) x.hour(E.hour); if (x.still) x.still(mood === 'stars'); }
    if (x.love) x.love({ mood, title: o.title || (E && E.title), kind: KISSES[kind] ? 'kiss' : kind, mid, side, who: n.name || 'a friend', heat: x.heat ? x.heat(n) : 0 });
    const tidy = () => { const s = now; if (!s) return; if (x.loveEnd) x.loveEnd(); restore(); gear.hide(); for (const g of aside) g.visible = true; aside = []; gloss.value = 0; now = null; ending = null; stopBtn.hidden = true; bench.visible = false; glowLight.intensity = faceLight.intensity = 0; motes.visible = false; if (x.framed) x.framed(false); if (x.hd) x.hd(false); n.pose = 'idle'; n.walk = false; n.cheek.forEach((q) => { q.visible = false; }); x.aura.visible = true; for (const l of [x.life && x.life(), n.m && n.m.life]) if (l) l.mood('smile', .5);
      hero.position.y = 0; n.g.position.y = 0; hero.rotation.x = hero.rotation.z = 0;
      if (E) { sets.hide(); if (unroom) unroom(); if (x.still) x.still(false); if (x.hour) x.hour(start.h); hero.position.copy(start.a); hero.rotation.y = P.face = start.ar; n.g.position.copy(start.b); n.g.rotation.y = start.br; }
      else { const d = Math.max(0, 1.05 - hero.position.distanceTo(n.g.position)); hero.position.x += s.along.x * d; hero.position.z += s.along.z * d; P.face = hero.rotation.y = Math.atan2(n.g.position.x - hero.position.x, n.g.position.z - hero.position.z); } };
    ending = () => { story.abort(); tidy(); if (stopped) stopped(); }; stopBtn.hidden = false;
    /* an evening ends behind the same short fade it began with */
    story.play(lines, { scene: true, done: () => { const mine = now; if (!E) { tidy(); if (done) done(); return; } stopBtn.hidden = true; ending = null; fade(() => { if (now === mine) tidy(); if (done) done(); }, 220); } });
  }
  /* an evening: a short fade, the set and the hour change, then the scene */
  function evening(ev, n, lines, done, stopped, o = {}) {
    const E = EVENINGS[ev]; if (!E || !n || (AGE.minor && !E.anyone) || curtain || now) return false;
    fade(() => { play(E.pose, n, lines, done, stopped, ev, o); story.banner(o.card || 'An evening with ' + (n.name || 'a friend'), o.title || E.title); }); return true;
  }

  /* ---------- whoever is speaking, by the name on the line: story people first, then anyone else who is here ---------- */
  const named = (who) => people().find((n) => n.name === who && n.g.visible) || (now && now.n.name === who ? now.n : null);
  let speaker = null, spokeAt = 0, shownFor = null, cutNo = 0, flip = 1, talkCut = { v: 'ots', t: 0 };
  if (x.box) x.box.addEventListener('w3line', (e) => { const [who, text] = e.detail, n = who === 'Aiko' ? 'aiko' : named(who), life = n === 'aiko' ? x.life && x.life() : n && n.m && n.m.life, kissing = now && KISSES[now.kind] && clock - now.t0 > 1;
    if (life && !kissing) life.speak(text); if (n && n.g) stage.talkTo = n.g; speaker = n; spokeAt = 0; cutNo++; talkCut = { v: cutNo === 1 || cutNo % 5 === 4 ? 'two' : cutNo % 2 ? 'ots' : 'single', t: 0 };
    if (!now) return; now.lineNo++; const act = now.acts && now.acts.find((a) => a[0] === now.lineNo); if (act) { begin(act[1], .8); director.turn(act[1]); } else if (!kissing) director.line(n === 'aiko' ? 'hero' : n === now.n ? 'partner' : null); if (MOOD[now.kind]) faces((l) => l.mood(MOOD[now.kind], 6)); });

  /* ---------- a conversation that is not an embrace: two-shot, over the shoulder, clean single ---------- */
  const faceAt = V(0, 0, 0), headOf = (g, out) => { const h = g.getObjectByName('head'); return h ? h.getWorldPosition(out).add({ x: 0, y: .06, z: 0 }) : out.set(g.position.x, g.position.y + 1.6, g.position.z); };
  const setLens = (cam, deg) => { cam.userData.owned = deg !== null; if (deg !== null && Math.abs(cam.fov - deg) > .05) { cam.fov = deg; cam.updateProjectionMatrix(); } };
  function talkShot(cam) {
    const others = people().filter((n) => n.g.visible && dist(n.g.position) < 9).sort((a, b) => dist(a.g.position) - dist(b.g.position)), other = speaker !== 'aiko' && speaker && speaker.g.visible && dist(speaker.g.position) < 14 ? speaker : speaker === 'aiko' && shownFor && shownFor !== 'aiko' && shownFor.g.visible && dist(shownFor.g.position) < 9 ? shownFor : others[0]; if (!speaker || !other) return false;
    const a = hero.position, b = other.g.position, dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, mine = speaker === 'aiko'; if (other !== shownFor) { shownFor = other; cutNo = 1; talkCut = { v: 'two', t: 0 }; }
    hero.rotation.y = P.face = Math.atan2(ux, uz); other.g.rotation.y = Math.atan2(-ux, -uz); talkCut.t = spokeAt; if (spokeAt > 4.6 && talkCut.v !== 'two') talkCut.v = spokeAt > 9 ? 'two' : 'react';
    const u = smooth(spokeAt / 5), mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, tall = cam.aspect < 1;
    /* side-on, both in the picture, if nothing stands in the way */
    if (talkCut.v === 'two') { const r = (1.5 + d * .72) * (tall ? 1.45 : 1) * (1.08 - .1 * u), free = (s) => !(x.solids || []).some((q) => { const t = clamp((q.x - mx) * -uz * s + (q.z - mz) * ux * s, 0, r); return Math.hypot(q.x - mx + uz * s * t, q.z - mz - ux * s * t) < q.r + .5; }); if (!free(flip) && free(-flip)) flip = -flip;
      if (free(flip)) { const ang = (.38 - .22 * u) * flip, sx = -uz * flip * Math.cos(ang) - ux * Math.sin(ang) * flip, sz = ux * flip * Math.cos(ang) - uz * Math.sin(ang) * flip; cam.position.set(mx + sx * r, 1.62 - .08 * u, mz + sz * r); cam.lookAt(mx, 1.28, mz); faceLight.position.set(mx + sx * 1.2, 1.7, mz + sz * 1.2); faceLight.intensity = .45; setLens(cam, tall ? 50 : 42); return true; } talkCut.v = 'ots'; }
    const show = talkCut.v === 'react' ? !mine : mine, g = show ? hero : other.g, who = show ? a : b, h = headOf(g, faceAt).y, single = talkCut.v !== 'ots', back = (show ? 1 : -1) * (single ? 1.28 - .16 * u : 1.55 - .2 * u), off = (single ? .34 : .62) * (show ? -1 : 1) * flip;
    cam.position.set(who.x + ux * back - uz * off, h + (single ? .02 : .08) + Math.sin(spokeAt * 1.3) * .004, who.z + uz * back + ux * off); cam.lookAt(who.x, h - (single ? .1 : .15), who.z);   // the face sits above the words
    faceLight.position.copy(cam.position); faceLight.intensity = .38; setLens(cam, (tall ? 46 : 34) - (single ? 3 : 0)); return true;
  }

  /* ---------- the camera of a scene ---------- */
  const pts = { hero: V(0, 0, 0), partner: V(0, 0, 0), faces: V(0, 0, 0), mid: V(0, 0, 0), hands: V(0, 0, 0) }, turns = { hero: V(0, 0, 0), partner: V(0, 0, 0) };
  function camera(cam) {
    if (!now) { if (story.cine() && talkShot(cam)) return true; faceLight.intensity = 0; setLens(cam, null); shownFor = null; cutNo = 0; return false; }
    const s = now, m = s.mid, t = Math.max(0, clock - s.t0 - s.over), dt = clamp(clock - last, 0, .06); last = clock;
    headOf(hero, pts.hero); headOf(s.n.g, pts.partner); pts.faces.copy(pts.hero).add(pts.partner).multiplyScalar(.5); pts.mid.set((hero.position.x + s.n.g.position.x) / 2, pts.faces.y * (DROP[s.kind] < -.6 ? .82 : DROP[s.kind] ? .74 : .7), (hero.position.z + s.n.g.position.z) / 2); if (s.hold) pts.hands.copy(s.hold); else { const a = hero.getObjectByName('hand_l'), b = hero.getObjectByName('hand_r'); if (a && b) { a.getWorldPosition(pts.hands); b.getWorldPosition(faceAt); if (faceAt.distanceTo(s.n.g.position) < pts.hands.distanceTo(s.n.g.position)) pts.hands.copy(faceAt); } else pts.hands.copy(pts.mid); }
    turns.hero.set(Math.sin(hero.rotation.y), 0, Math.cos(hero.rotation.y)); turns.partner.set(Math.sin(s.n.g.rotation.y), 0, Math.cos(s.n.g.rotation.y)); s.view = director.focus;
    /* a kiss is filmed in three planned steps before the camera is free again: it moves in to the two faces, a little over the partner's shoulder so hair does not hide them */
    const deep = s.kind === 'deepkiss', long = deep || s.kind === 'longkiss'; s.near = false;
    const clubDance = s.kind === 'clubSequence' || s.kind === 'partnerSpin';
    if (clubDance && t < 8) {
      const orbit=Math.sin(t*.72)*.42, fx=-s.side.z, fz=s.side.x, dx=s.side.x*Math.cos(orbit)+fx*Math.sin(orbit), dz=s.side.z*Math.cos(orbit)+fz*Math.sin(orbit);
      cam.position.set(m.x+dx*3.15,1.72+Math.sin(t*1.35)*.07,m.z+dz*3.15);
      cam.lookAt(pts.faces.x,pts.faces.y-.08,pts.faces.z); setLens(cam,38); s.view=pts.faces; s.led=true; s.near=false;
    } else if ((s.kind === 'kiss' || long) && t > .05 && (deep || t < (long ? 11 : 8))) {
      const cycle = deep ? wave(t) : t, face = pts.faces.y, shot = cycle < 2 ? 0 : cycle < 4 ? 1 : cycle < 9.3 ? 2 : deep ? 3 : 1, u = clamp((cycle - [0, 2, 4, 9.3][shot === 1 && cycle > 9 ? 3 : shot]) / [2, 2, 5.2, 3.7][shot === 1 && cycle > 9 ? 3 : shot]), v = u * u * (3 - 2 * u), tall = [2.3, 1.05, .4 - .09 * v, .74 - .1 * v][shot], wide = [1.5, .85, .4 - .05 * v, .62][shot], sd = s.side, fx = -sd.z, fz = sd.x, lens = [40, 34, 30 - 2 * v, 32][shot] - (t > 2.4 ? Math.pow(Math.max(0, Math.sin(t * 6.2)), 8) * .35 : 0);   // the frame breathes with the heartbeat
      const r = Math.max(tall, wide / cam.aspect) / (2 * Math.tan(lens * Math.PI / 360)), y = [1.95 - .25 * v, face + .05, face + .03 - .03 * v, face + .02][shot], look = [1.15, face - .1, face - .03, face - .075][shot], sw = s.k * [-.35 + .25 * v, .95 - .22 * v, .08 + .16 * v, .5 - .12 * v][shot], dx = sd.x * Math.cos(sw) + fx * Math.sin(sw), dz = sd.z * Math.cos(sw) + fz * Math.sin(sw), l = shot === 2 && s.lips;
      if (l) { cam.position.set(l.x + dx * r, l.y - .06 + .08 * v, l.z + dz * r); cam.lookAt(l.x, l.y - r * .05, l.z); }   /* side-on, a little from below: no hairstyle hides the lips from there */ else { cam.position.set(m.x + dx * r, y, m.z + dz * r); cam.lookAt(m.x, look, m.z); } setLens(cam, lens); s.view = l || pts.faces; s.led = true; s.near = shot === 3 || shot === 2 && !!l;
    } else { if (s.led) { s.led = false; director.turn(s.kind); } setLens(cam, director.frame(cam, s, pts, turns, dt)); s.view = director.focus; }
/* a soft fill from beside the lens: strong enough at any distance, and never close to a raised arm */
    { const D = cam.position.distanceTo(pts.faces), v = D > 1.2 ? .72 : .85, r = D * v; faceLight.position.lerpVectors(pts.faces, cam.position, v); faceLight.position.y += .14; faceLight.intensity = (s.E ? s.E.mood === 'morning' ? .34 : .6 : s.pal ? .24 : .4) * Math.min(5, r * r) * (D > 2.6 ? .7 : 1) * (s.near ? .5 : 1); }
    /* anybody who wandered between the camera and the two of them steps out of the picture until it is over */
    for (const o of people()) { if (o === s.n || !o.g.visible) continue; const q = o.g.position, ax = pts.faces.x - cam.position.x, az = pts.faces.z - cam.position.z, L = ax * ax + az * az || 1, u = ((q.x - cam.position.x) * ax + (q.z - cam.position.z) * az) / L; if (u < -.25 || u > .86) continue; const w = clamp(u); if (Math.hypot(q.x - cam.position.x - ax * w, q.z - cam.position.z - az * w) < .55 + Math.sqrt(L) * w * .4 * Math.max(1, cam.aspect * .7)) { o.g.visible = false; aside.push(o.g); } }
    if (window.__MK_TEST) { window.__kissGap = s.apart; window.__shot = director.name; } return true;
  }

  /* ---------- arms, head, eyes and feet, applied after the animation clips ---------- */
  const turnTo = (a, b, u) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;
  function settleNow() { const s = now; hero.position.copy(s.H); s.n.g.position.copy(s.N); hero.rotation.y = P.face = s.hr; s.n.g.rotation.y = s.nr; }
  function pose() {
    for (const g of aside) g.visible = true; aside = []; if (!now) return;
    const s = now, n = s.n, t = clock - s.t0, tt = Math.max(0, t - s.over), kind = s.kind, m = s.mid, al = s.along, sd = s.side, w = lean(kind, tt), k = clamp((t - s.over * .72) * 1.7), closed = tt > .9, H = s.H, N = s.N, o = { t: tt, side: sd, lean: 1, k2: w, win: s.win, other: n.g }, q = { ...o, other: hero };
    let hr = s.hr, nr = s.nr; if (s.ev) sets.tick(clock); const scale = clamp((headOf(n.g, faceAt).y - (n.g.position.y || 0)) / 1.72, .86, 1.12), mid = (y, d = 0) => V(m.x + sd.x * d, y, m.z + sd.z * d); s.hold = null;
    /* side by side down the path, slowing to a stop before the open ground runs out */
    if (kind === 'stroll') { const dt = clamp(clock - (s.at || clock), 0, .06), v = Math.min(1, clock / 1.2) * Math.min(1, Math.max(0, s.reach - s.gone) / .8) * .78; s.at = clock; s.gone += v * dt; m.x += sd.x * v * dt; m.z += sd.z * v * dt; Object.assign(s, marks(s)); H.copy(s.H); N.copy(s.N); glowLight.position.set(m.x + sd.x * 1.1, 2.1, m.z + sd.z * 1.1); motes.position.x = m.x; motes.position.z = m.z; }
    if (kind === 'backhug') { const sway = Math.sin(tt * 1.1) * .022, face = Math.atan2(sd.x, sd.z) - .22 * s.k + Math.sin(tt * .5) * .07, fx = Math.sin(face), fz = Math.cos(face), rx = fz, rz = -fx, off = .19 + clamp(1.6 - 1.72 * scale + .1, 0, .2) * .5; s.hold = V(m.x + fx * .27 + rx * sway, 1.12, m.z + fz * .27 + rz * sway); H.set(m.x + fx * .1 + rx * sway, 0, m.z + fz * .1 + rz * sway); N.set(m.x - fx * .1 + rx * (off + sway), 0, m.z - fz * .1 + rz * (off + sway)); hr = nr = face; }
    /* turning together: a waltz drifts, a close dance rolls, a long hug spins once with her feet off the ground */
    const ring = { waltz: [Math.sin(tt * .45) * .92 + Math.sin(tt * .17) * .5, .26, Math.abs(Math.sin(tt * 1.57)) * .022, .12], dance: [Math.sin(tt * .8) * .55, .26, Math.abs(Math.sin(tt * 3.2)) * .03, 0], deepkiss: [Math.sin(tt * .38) * .16, .17, 0, .012], waist: [Math.sin(tt * .42) * .8, .2, Math.abs(Math.sin(tt * 2.5)) * .014, .05], hug: [Math.sin(tt * .55) * .12, .23, 0, .015], longhug: [smooth((tt - 1.3) / 2.4) * Math.PI * 2 + Math.sin(tt * .6) * .1, .21, 0, .01] }[kind];
    if (ring) { const [turn, r, up, drift] = ring, a = Math.atan2(al.z, al.x) + turn, cx = m.x + Math.sin(tt * .5) * drift, cz = m.z + Math.cos(tt * .5) * drift, ca = Math.cos(a), sa = Math.sin(a), air = kind === 'longhug' ? smooth((tt - 1.1) / .4) * (1 - smooth((tt - 3.5) / .45)) : 0; s.air = air; H.set(cx + ca * r, up + air * .13, cz + sa * r); N.set(cx - ca * r, kind === 'longhug' ? 0 : up, cz - sa * r); hr = Math.atan2(-ca, -sa); nr = Math.atan2(ca, sa); }
    if (kind === 'groove') { const hit = Math.abs(Math.sin(tt * 6.283)), slip = Math.sin(tt * 1.57) * .1; H.set(s.mid.x + al.x * (GAP.groove / 2) + sd.x * slip, -.03 * hit - .012, s.mid.z + al.z * (GAP.groove / 2) + sd.z * slip); N.set(s.mid.x - al.x * (GAP.groove / 2) - sd.x * slip, -.03 * Math.abs(Math.sin(tt * 6.283 + .35)) - .012, s.mid.z - al.z * (GAP.groove / 2) - sd.z * slip); hr += Math.sin(tt * 1.57) * .3; nr -= Math.sin(tt * 1.57 + .4) * .3; }
    /* the turn under a raised hand, twice in each loop */
    if (kind === 'partnerSpin') { const u = tt % 3.1, up = smooth((u - .35) / .6) * (1 - smooth((u - 2.05) / .55)); hr += smooth((u - .75) / 1.35) * Math.PI * 2; s.hold = mid(1.1 * scale).lerp(V(H.x + (N.x - H.x) * .3, 1.8 * scale, H.z + (N.z - H.z) * .3), up); }
    if (kind === 'onLap') s.hold = V(H.x - al.x * .2 + sd.x * .17, .82, H.z - al.z * .2 + sd.z * .17);
    const spot = { shoulderlean: [.67, .3], couch: [.75, .33], bedtalk: [.7, .27], dinner: [.86, -.13], tea: [.86, 0], highfive: [1.2 * scale, 0], shake: [1.09 * scale, 0], toast: [1.24 * scale, 0], coffee: [1.24, 0], game: [1.16 * scale, 0], read: [1.12 * scale, .36], craft: [.86, .42], cook: [.96, .46], hands: [.8, .06], stroll: [.8, .06] }[kind]; if (spot && !s.hold) s.hold = mid(...spot); o.hold = q.hold = s.hold;
    /* walk to the marks first, looking where they go, then turn to each other */
    const u = s.over ? smooth(t / s.over) : 1; s.walking = u < .97 && s.over > .25; n.walk = s.walking || kind === 'stroll';
    if (u < 1) { const f = s.from, go = (g, from, to, r0, r1) => { g.position.lerpVectors(from, to, u); const dx = to.x - from.x, dz = to.z - from.z, d = Math.hypot(dx, dz), way = d > .3 ? turnTo(r0, Math.atan2(dx, dz), clamp(u * 5)) : r0; g.rotation.y = turnTo(way, r1, smooth((u - .45) / .5)); }; go(hero, f.h, H, f.hr, hr); go(n.g, f.n, N, f.nr, nr); P.face = hero.rotation.y; }
    else { hero.position.copy(H).add(s.offH); n.g.position.copy(N).add(s.offN); hero.rotation.y = P.face = hr; n.g.rotation.y = nr; }
    if (k > 0) {
      const swap = kind === 'forehead' || kind === 'hand';
      if (kind === 'teach') { const rig = x.rig && x.rig(), other = n.m && n.m.rig, step = Math.floor(tt / 1.1), move = ['slash1', 'slash2', 'thrust', 'slash3', 'guard'][step % 5], v = (tt / 1.1) % 1; if (rig) rig.play(move, v, k); if (other) other.play(move, clamp(v * 1.06 - .05), k); }
      else if (KISSES[kind] || kind === 'hug' || kind === 'longhug') {
        const kissing = !!KISSES[kind], deep = kind === 'deepkiss', still = rest(kind, tt), wide = Math.max(w, still * .82), turn = deep ? Math.max(-1, Math.min(1, Math.cos(tt * .62) * 2.4)) * (1 - still) : 1; embrace(hero, k, kissing, closed && (!kissing || wide > .55), wide, turn); if (n.m) embrace(n.g, k, kissing, closed && (!kissing || wide > .55), wide, turn);
        /* foreheads together, eyes still closed, and a smile neither of them can hide */
        if (still > .05) for (const root of [hero, n.g]) root.traverse((m) => { const d = m.morphTargetDictionary; if (!d) return; if (d.Kiss != null) m.morphTargetInfluences[d.Kiss] = 1 - still; if (d.Smile != null) m.morphTargetInfluences[d.Smile] = still * .75; if (d.Talk != null) m.morphTargetInfluences[d.Talk] = still * .12 * (.5 + .5 * Math.sin(tt * 2.2)); });
        if (deep && n.m) { pose2(hero, k * smooth(tt / 1.6), 'clinch', 'hero', n.g.position, false, o); pose2(n.g, k * smooth(tt / 1.6), 'clinch', 'partner', hero.position, false, q); }
        /* the lips part, press and close again, each at a slightly different moment */
        if (kissing && n.m && kind !== 'peck' && w > .5) for (const [root, off] of [[hero, 0], [n.g, .9]]) { const beat = .5 + .5 * Math.sin(tt * (deep ? 2.5 : 1.7) + off), part = (deep ? .34 : .16) * beat * smooth((tt - 1.8) / .8); root.traverse((m) => { const d = m.morphTargetDictionary; if (!d) return; if (d.Talk != null) m.morphTargetInfluences[d.Talk] = part; if (d.Kiss != null) m.morphTargetInfluences[d.Kiss] = 1 - (deep ? .45 : .3) * beat; }); } if (kissing && n.m) meet(n, w, tt); const rig = x.rig && x.rig(); if (rig && (s.air > .02 || kissing && tt > 2.6 && w > .5)) rig.play('tiptoe', s.air > .02 ? s.air : clamp((tt - 2.6) / .7) * w); if (kind === 'longkiss' && tt > 3) pose2(hero, k * smooth((tt - 3) / .8), 'caress', 'hero', n.g.position, false, o);
      } else { const as = kind === 'stroll' ? 'hands' : kind === 'waltz' ? 'dance' : kind; pose2(hero, k, as, swap ? 'partner' : 'hero', n.g.position, closed && w > .55, o); if (n.m) { pose2(n.g, k, as, swap ? 'hero' : 'partner', hero.position, closed && w > .55, q); if (/^(nose|temple|cheek|forehead|neck)$/.test(kind)) touch(kind, n, w, tt); } }
    }
    gear.tick(tt, k, s.hold); const cues = CUES[kind]; if (cues && k >= 1) while (s.cue < cues.length && tt >= cues[s.cue][0]) moment(kind, cues[s.cue++][1]);
  }
  /* sound, sparks and signs at the right instant of a pose */
  function moment(kind, sound) { const s = now, at = s.hold || V(s.mid.x, 1.5, s.mid.z); if (x.sfx) x.sfx(sound); if (sound === 'clap' && x.burst) x.burst(at.x, kind === 'highfive' && s.cue === 1 ? 1.62 : 1.1, at.z, '#ffe08a', 7); if (sound === 'shutter') { flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on'); }
    if (kind === 'game' && sound === 'pop') { const hands = ['✊', '✋', '✌️'], mine = Math.floor(Math.random() * 3), theirs = s.win === 0 ? mine : (mine + (s.win > 0 ? 2 : 1)) % 3; headOf(hero, faceAt); c.emote(hands[mine], V(faceAt.x, faceAt.y + .42, faceAt.z), '#ffffff', .62, 2.2); headOf(s.n.g, faceAt); c.emote(hands[theirs], V(faceAt.x, faceAt.y + .42, faceAt.z), '#ffffff', .62, 2.2); } }
  /* close the last gap until the two pairs of lips rest against each other, and open it again when the kiss is over */
  function meet(n, w, tt) {
    const s = now, still = rest(s.kind, tt); if (still > .02 && w < .5) { const al = s.along, a = headOf(hero, V(0, 0, 0)).addScaledVector(al, -.086), b = headOf(n.g, V(0, 0, 0)).addScaledVector(al, .086), gap = (a.x - b.x) * al.x + (a.z - b.z) * al.z, p = gap / 2 * .14; s.offH.addScaledVector(al, -p); s.offN.addScaledVector(al, p); s.offN.y *= .97; gloss.value *= .97; s.lips = null; return; } if (w < .5) { s.offH.multiplyScalar(.9); s.offN.multiplyScalar(.9); gloss.value *= .9; s.lips = null; return; }
    hero.updateMatrixWorld(true); n.g.updateMatrixWorld(true); const al = s.along, a = lipPoint(hero, V(-al.x, 0, -al.z)), b = lipPoint(n.g, V(al.x, 0, al.z)); if (!a || !b) return;
    glossLips(hero); glossLips(n.g); gloss.value = 1; const pull = Math.min(1, tt / 2.2) * .2, gap = (a.x - b.x) * al.x + (a.z - b.z) * al.z + .004, line = (b.x - a.x) * al.x + (b.z - a.z) * al.z, sx = (b.x - a.x) - al.x * line, sz = (b.z - a.z) - al.z * line, dx = (-al.x * gap + sx) / 2 * pull, dz = (-al.z * gap + sz) / 2 * pull;
    s.offH.x += dx; s.offH.z += dz; s.offN.x -= dx; s.offN.z -= dz; s.offN.y += (a.y - b.y) * pull; s.lips = a.add(b).multiplyScalar(.5); s.apart = Math.abs(gap);
  }
  /* noses brush, or lips rest beside her eye: the same measuring as for a kiss, with a different place to arrive at */
  function touch(kind, n, w, tt) {
    const s = now; if (w < .62) { s.offH.multiplyScalar(.92); s.offN.multiplyScalar(.92); return; } hero.updateMatrixWorld(true); n.g.updateMatrixWorld(true); const al = s.along, on = (g, k, out, side, up) => headOf(g, V(0, 0, 0)).add(V(al.x * k * out + s.side.x * side, up, al.z * k * out + s.side.z * side)), b = kind === 'cheek' ? on(n.g, 1, .066, .045, -.03) : lipPoint(n.g, V(al.x, 0, al.z)), pull = Math.min(1, tt / 2) * .16; if (!b) return;
    const a = kind === 'temple' ? on(hero, -1, .068, .045, .035) : kind === 'neck' ? on(hero, -1, .03, .062, -.085) : kind === 'forehead' ? on(hero, -1, .088, .01, .055) : lipPoint(hero, V(-al.x, 0, -al.z)); if (!a) return; const room = kind === 'nose' ? .046 : .004, gap = (a.x - b.x) * al.x + (a.z - b.z) * al.z - room, line = (b.x - a.x) * al.x + (b.z - a.z) * al.z, sx = b.x - a.x - al.x * line, sz = b.z - a.z - al.z * line, dx = (-al.x * gap + sx) / 2 * pull, dz = (-al.z * gap + sz) / 2 * pull;
    s.offH.x += dx; s.offH.z += dz; s.offN.x -= dx; s.offN.z -= dz; s.offN.y = clamp(s.offN.y + (a.y - b.y) * pull, -.1, .1);
  }
  function tick(dt) { spokeAt += dt; if (!now) return; clock += dt; if (now.kind === 'deepkiss' && clock - now.t0 > (now.ev ? 1.5 : 9.5) && (now.hb = (now.hb || 0) - dt) <= 0) { now.hb = rest('deepkiss', clock - now.t0 - now.over) > .5 ? 1.3 : .86; if (x.sfx) x.sfx('heart'); } motes.rotation.y += dt * .25; motes.position.y = Math.sin(clock * .8) * .08; if (now.E && now.E.mood === 'club') { const b = clock * 2; glowLight.color.setHSL((.86 + Math.floor(b) * .17) % 1, .9, .62); glowLight.intensity = now.key * (.55 + .6 * Math.pow(1 - b % 1, 2)); } }
  const inside = () => !!(now && now.E && (now.E.home && now.E.home !== 'balcony' || now.E.lot === 1));
  return { near: () => !!now && !!now.near, inside, dark, play, evening, camera, pose, tick, named, people, crowd: (id) => sets.crowd(id), on: () => !!now, staging: () => !!now || curtain, moving: () => !!now && (now.kind === 'stroll' || !!now.walking), talking: () => !now && speaker === 'aiko' && spokeAt < 3, lips: () => now && now.lips, view: () => now && now.view, time: () => clock, kind: () => (now ? now.kind : ''), walking: (n) => !!now && now.n === n && (now.kind === 'stroll' || !!now.walking) };
}
