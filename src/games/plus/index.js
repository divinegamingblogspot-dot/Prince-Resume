/* Joins the newer systems and gives the engine one object to talk to. Fighting effects run in every 3D game that has enemies;
   everything about the island (places, steed, fishing, notes, festivals) only in Aiko's Quest. */
import * as THREE from 'three';
import { createCloud, createStage, el, btn, rnd, pick } from './kit.js';
import { createVfx } from './vfx.js';
import { NEW_KINDS, isNew, createNewFoes } from './foes.js';
import { createPlaces } from './world.js';
import { createSteed, COATS } from './steed.js';
import { createFishing } from './fishing.js';
import { createFestivals, FESTIVALS, inSeason } from './festivals.js';
import { createPages } from './pages.js';
import { DISHES, words } from './data.js';
import { flap } from './isles.js';
import { comfort, ease, dressBox, comfortPage, createReminder, createFirstSteps } from './comfort.js';
import { AGE } from '../conf.js';
import { daylight } from '../life.js';
import { ROSTER } from '../party.js';
import { ZONES } from '../realm.js';
import { TALK } from '../saga.js';
import { createBody } from './body.js';
import { createGhosts } from './ghosts.js';
import { createTemples } from './temples.js';
import { createGarden } from './garden.js';
import { createForge } from './forge.js';
import { createCards } from './cards.js';
import { createTitles } from './titles.js';
import { createCoop } from './coop.js';
import { createRich } from './rich.js';
import { startLang, stopLang } from './lang.js';
import { createPhysics } from './physics.js';
import { createNature, createMarks } from './nature.js';
import { createReact } from './react.js';
import { createFall } from './ragdoll.js';
import { createInstinct } from './instinct.js';
import { createGlassCorner, dropGlass } from './glass.js';
import { createEmotes, L, DOWN } from './emotes.js';
import { createMinds } from './minds.js';
import { createVillage } from './village.js';
import { createErrands } from './errands.js';
import { createTracks } from './tracks.js';
import { stage as body3d } from '../stride.js';
import { opts } from '../opts.js';
import { hill } from '../hill.js';
import { createLenses } from './lenses.js';
import { snowfall } from '../realism.js';
import { writhe } from './reef.js';

export { NEW_KINDS, isNew, ease, comfort, comfortPage, dressBox };
const LOOKS = { home: [1.24, '#fff3e6', 1.06], sand: [1.18, '#ffe6bd', 1.08], frost: [1.08, '#e6f1ff', 1.05], neon: [1.38, '#f3e4ff', 1.1], cove: [1.3, '#f4fbff', 1.05], ember: [1.2, '#ffd9c2', 1.12], grove: [1.26, '#f0ffe2', 1.05], skyreach: [1.14, '#eef2ff', 1.04], moon: [1.3, '#f2f4ff', 1.12], house: [1.16, '#ffeeda', 1.04], reef: [1.3, '#e6fffb', 1.08] };
const FAR = /^(moon|reef|skyreach)$/;
/* something small in the right hand, also while walking */
const CARRY = L([[.3, .16, -.92], [.82, -.38, .2]], DOWN, { fist: true, walk: true });

export function createPlus(x) {
  const { box, scene, cam, renderer, pipe, hero, P, foes, foe, hurt, burst, say, audio, ELEMENTS, quest, lite, save, touch } = x, sfx = (k, p) => audio.sfx(k, p), calm = () => comfort().calm;
  dressBox(box); const cloud = createCloud(scene, renderer, lite ? 380 : 900), stage = createStage(scene), gone = x.gone;
  const vfx = createVfx({ soft: () => tracks.on, scene, hero, foes, cam, renderer, cloud, stage, lite, calm, sfx, face: () => P.face, shake: (n) => { if (!calm()) x.shake(n); }, blocked: (px, pz) => x.solids.some((o) => Math.hypot(o.x - px, o.z - pz) < o.r + 1.6), emote: quest ? (...a) => x.saga().emote(...a) : null, zap: (f) => { if (foes.includes(f)) hurt(f, P.atk * .5, null, true); } });
  const beings = createNewFoes({ scene, hero, P, foes, damage: x.damage, burst, cloud, stage, vfx, collide: x.collide, ELEMENTS, sfx, gone });

  /* ---------- what the save remembers ---------- */
  const d = quest ? save.plus || (save.plus = {}) : {}; for (const [k, v] of Object.entries({ items: {}, dishes: {}, cooked: {}, fish: {}, seen: {}, notes: {}, count: {} })) if (!d[k]) d[k] = v;
  const keep = () => quest && x.keep(), party = () => x.party();
  let glassy = null, pages = null, places = null, steed = null, fishing = null, fest = null, remind = null, first = null, act5 = null, trader = null, body = null, ghosts = null, temples = null, garden = null, forge = null, cards = null, titles = null, coop = null, physics = null, lenses = null;
  const nature = createNature({ pipe, P, hemi: x.hemi, sfx, calm, body: () => { const m = x.model && x.model(); return m && m.userData.damp; } }), marks = createMarks(scene);
  const away = () => !!party().active() || !!(temples && temples.on()), tracks = createTracks(renderer), rich = createRich({ tracks, scene, hero, renderer, lite, quest, mode: x.mode, calm });
  function tally(k, n = 1) { d.count[k] = (d.count[k] || 0) + n; if (pages) { const w = pages.week(); w.n[k] = (w.n[k] || 0) + n; } if (x.track && /^(fish|dishes|trials|camps|worldevents|festivals)$/.test(k)) x.track({ fish: 'fish', dishes: 'cook', trials: 'glide', camps: 'camp', worldevents: 'event', festivals: 'fest' }[k]); }
  function reward(r, why) { const o = party().data; for (const k in r) o[k] = (o[k] || 0) + r[k]; sfx('coin'); say((why ? why + ': ' : '') + words(r), 3); keep(); }
  const power = () => Math.max(1, Math.min(14, P.atk * (P.mul || 1) / 13));

  const root = el('div', 'px-root'), pill = el('div', 'px-pill'); box.append(root); pill.hidden = true; root.append(pill); let pillText = '';
  const setPill = (t) => { if (t === pillText) return; pillText = t; pill.textContent = t; pill.hidden = !t; };

  /* ---------- account, shown over the game ---------- */
  const signedIn = () => !!(window.MKCloud && window.MKCloud.signedIn && window.MKCloud.signedIn());
  function account() { const c = window.MKCloud; if (!c || !c.overlay) return say('Accounts cannot be reached right now.', 3); const veil = el('div', 'px-panel px-account'), body = el('div', 'px-body'), shut = () => { back(); veil.remove(); keep(); }; const top = el('div', 'px-top'); top.append(el('b', 'px-title', 'Your account'), btn('px-x', '✕', shut)); veil.append(top, body); root.append(veil); const back = c.overlay(body); }

  if (quest) {
    startLang(box); places = createPlaces({ ore: (n) => forge && forge.ore(n), pace: (id, t) => ghosts && ghosts.finish(id, t), scene, hero, P, foes, foe, solids: x.solids, save, d, say, story: x.story, keep, tally, reward, vfx, cloud, sfx, ELEMENTS, party, realm: x.realm, stage, power, collide: x.collide, damage: x.damage, move: x.move, away, riding: () => steed.on() || !!(body && body.on()), pill: setPill, cook: () => pages.open('kitchen'), shrine: () => pages.open('shrine'), fish: (z, w) => { steed.mount(false); fishing.start(z, w); } });
    steed = createSteed({ hero, d, sfx, cloud, vfx });
    fishing = createFishing({ scene, hero, P, root, d, say, keep, sfx, tally, reward, vfx, cloud, story: x.story, life: x.life, buzz: x.buzz, kind: () => (ease().hp < 1 ? 1.25 : 1) * ((d.shrine || 0) >= 4 ? 1.15 : 1), framed: (on) => box.classList.toggle('w3-fishing', on) });
    fest = createFestivals({ scene, hero, save, d, story: x.story, say, sfx, vfx, cloud, reward, keep, tally, saga: x.saga, life: x.life, move: x.move, gone, fireworks: x.fireworks, wearing: x.wearing, nameOf: x.nameOf, away: () => !!party().active() || x.realm().zone() !== 'home' });
    pages = createPages({ d, root, party, say, keep, sfx, reward, save, places, story: x.story, tally, fest, account, signedIn, canRide, recoat: () => steed.rebuild(), coat: (k) => k === 'moss' || (k === 'frost' && (d.shrine || 0) >= 3) || (k === 'ember' && (d.shrine || 0) >= 6) || (k === 'moon' && save.quest >= 34) || (k === 'festival' && Object.keys(d.fest || {}).length > 0), shine: () => { const s = places.here().shrine; if (s) { vfx.orb(s.position.x, 1.6, s.position.z, '#9ff0ff', 4, .9); vfx.ring(s.position.x, .2, s.position.z, '#9ff0ff', 7, 1); } } });
    remind = createReminder({ d, root, save, keep, signedIn, account, busy: () => busy() || x.realm().zone() !== 'home' });
    first = createFirstSteps({ d, save, root, box, hero, sfx, reward, keep, yaw: x.yaw });
    try { const f = new URLSearchParams(location.search).get('friend'); if (/^[A-Z0-9]{6,8}$/i.test(f || '')) localStorage.setItem('mk:friend', f.toUpperCase()); } catch (e) { /* private mode */ }
    d.seen['place-home'] = 1;
    titles = createTitles({ save, d, hero, say, sfx, keep, story: x.story, reward });
    body = createBody({ scene, hero, P, solids: x.solids, d, say, sfx, cloud, vfx, keep, reward, tally, places, root, story: x.story, dome: x.dome, life: x.life, lite, away, riding: () => steed.on(), dismount: () => steed.mount(false) });
    ghosts = createGhosts({ scene, hero, places, cloud, say });
    temples = createTemples({ scene, hero, P, solids: x.solids, d, say, sfx, keep, reward, tally, cloud, vfx, places, story: x.story, ELEMENTS, snap: x.snap, skyTop: x.skyTop, note: (s) => audio.note(s) });
    physics = createPhysics({ scene, hero, P, foes, solids: x.solids, cloud, vfx, sfx, say, hurt, places, tally, d, keep, reward, lite, away });
    glassy = createGlassCorner({ scene, places, solids: x.solids });
    lenses = createLenses({ hero, P, cam, pipe, say, box, model: () => x.model(), calm, blocked: (px, pz) => x.solids.some((o) => (o.h || 3) > 1.4 && Math.hypot(o.x - px, o.z - pz) < o.r + .35) });
    garden = createGarden({ scene, hero, solids: x.solids, d, say, sfx, keep, reward, tally, cloud, vfx, places, move: x.move });
    forge = createForge({ scene, hero, solids: x.solids, d, say, sfx, keep, tally, cloud, vfx, places, party, story: x.story, buzz: x.buzz, move: x.move });
    cards = createCards({ scene, hero, solids: x.solids, d, say, sfx, keep, reward, tally, places, ELEMENTS, story: x.story, pages });
    coop = createCoop({ scene, hero, P, d, save, say, keep, sfx, foes, hurt, load3d: x.load3d, tally, titles, vfx, zone: () => x.realm().zone(), travel: (id) => (id === 'home' ? (x.realm().home(), true) : x.realm().travel(id)), snap: x.snap, away, wearing: x.wearing, body: () => (body.swimming() ? 'swim' : body.climbing() ? 'climb' : ''), emote: (...a) => x.saga().emote(...a), banner: (a, b) => x.story.banner(a, b), moveNow: (m, s) => x.move(m, s, false, true) });
  }
  const react = createReact({ hero, physics, nature }), fall = createFall({ hero, P, rig: x.rig, solids: x.solids, sfx, shake: (n) => { if (!calm()) x.shake(n); }, floor: () => (body ? Math.max(0, body.floor()) : 0), dust: (px, pz) => { vfx.step(quest ? x.realm().zone() : x.mode, false); if (px != null) tracks.press(px, pz, .24, .24, 0, .9); } });
  /* everybody else leaves tracks too */
  const trod = new WeakMap(); function tread() { if (!tracks.on) return; const step = (g, heavy) => { const p = g.position; if (!g.visible || p.y > .12 || Math.abs(p.x - hero.position.x) > 8 || Math.abs(p.z - hero.position.z) > 8) return; let q = trod.get(g); if (!q) trod.set(g, q = { x: p.x, z: p.z, s: 1 }); const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < (heavy ? heavy * .8 : .4)) return; q.x = p.x; q.z = p.z; if (d > 2) return; q.s = -q.s; const a = g.rotation.y; if (heavy) tracks.press(p.x, p.z, heavy * .55, heavy * .55, 0, .75); else tracks.foot(p.x + Math.cos(a) * q.s * .1, p.z - Math.sin(a) * q.s * .1, a, false); }; if (minds) for (const m of minds.all.values()) if (m.here) step(m.n.g); for (const f of foes) if (f.kind !== 'wisp') step(f.g, f.person ? 0 : f.r); }
  /* things on the ground that open a page: the garden, the forge and the card tables */
  const spots = () => [[garden, 'Look after the garden', () => { garden.open(); pages.card('Garden', (b) => garden.page(b, pages.again)); }], [forge, 'Work at the forge', () => pages.card('Garron\'s old forge', (b) => forge.page(b, pages.again))], [cards, 'Play cards with ' + cards.who(), () => { cards.stop(); pages.card('Lantern cards', (b) => cards.page(b, pages.again)); }]], spot = () => (away() ? null : spots().find(([o]) => o.near()));
  const busy = () => x.story.busy() || party().open() || !!party().active() || (fishing && fishing.on()) || (pages && pages.isOpen()) || !!root.querySelector('.px-account');
  function canRide() { return save.quest >= 3 || (d.shrine || 0) >= 1 || (save.level || 1) >= 8; }

  /* ---------- fights ---------- */
  /* before the damage lands: guards, immunity, and the player's difficulty is already in the enemy's numbers */
  function before(f, dmg, element) { if (f.block) dmg = f.block(f, dmg, element); if (f.immune != null && element === f.immune) { if (quest && Math.random() < .5) x.saga().emote('Immune', new THREE.Vector3(f.g.position.x, 2.6, f.g.position.z), '#cfd6ff', .8, .8); dmg *= .1; } return dmg * (1 + (P.boon || 0)); }
  const own = () => { if (!quest || party().field() === 'aiko') return P.el; const r = ROSTER[party().field()]; return r ? r.elem : P.el; };
  let hold = 0, charged = 0;
  function chargeTick(dt, held, able) {
    if (held && able && !(steed && steed.on())) { hold += dt; if (hold > .3) { const k = Math.min(1, (hold - .3) / .75); if (!charged) x.move('windup', 30, true); charged = Math.max(.01, k); vfx.charging(k, ELEMENTS[own()].c, dt); if (k >= 1 && hold < 1.07 + dt) { sfx('zen'); vfx.ring(hero.position.x, .3, hero.position.z, ELEMENTS[own()].c, 1.8, .3); } } return; }
    if (charged) { const k = charged, e = own(), c = ELEMENTS[e].c; charged = 0; vfx.charging(0); x.move(null); if (k > .35 && able) { x.move('whirl', .55); P.cd = .5; P.inv = Math.max(P.inv, .25); P.drawn = 1.4; sfx('slam'); x.buzz(80); if (!calm()) x.shake(.2 + k * .25); const reach = 3 + k * 1.4; vfx.release(c, reach); P.heavy = true; const n = foes.length; x.strike(reach, P.atk * (1.2 + k * 1.5), e, false); if (k >= .98) vfx.flying(c, 12, (px, pz) => { P.heavy = true; for (const f of foes.slice()) if (Math.hypot(f.g.position.x - px, f.g.position.z - pz) < 1.7 + f.r && f.cut !== hold0) { f.cut = hold0; hurt(f, P.atk * 1.3, e); } if (places) hits(1.6, e, { x: px, z: pz }); P.heavy = false; }); P.heavy = false; if (n) tally('charged'); hold0++; } }
    hold = 0;
  }
  let hold0 = 1;

  /* ---------- a great beast arrives ---------- */
  let intro = null; function meet() { if (!quest || intro || calm()) return; const f = foes.find((o) => /^(boss|queen|king)$/.test(o.kind) && o.zone && !o.met && o.name); if (!f) return; f.met = true; if (x.story.cine() || party().active()) return; intro = { f, t: 0 }; if (steed) steed.mount(false); box.classList.add('w3-intro'); sfx('slam'); P.inv = 4; }
  function introTick(dt) { if (!intro) return; intro.t += dt; const p = intro.f.g.position; if (Math.random() < dt * 30) cloud.emit(p.x + rnd(-3, 3), .3, p.z + rnd(-3, 3), { n: 2, color: intro.f.tint || '#ff8a8a', speed: 1, up: 6, grav: -1, size: .3, life: 1 }); if (intro.t > 1.1 && !intro.roar) { intro.roar = 1; sfx('slam'); x.shake(.5); vfx.ring(p.x, .2, p.z, intro.f.tint || '#ffffff', 12, .8); vfx.ring(p.x, 3, p.z, intro.f.tint || '#ffffff', 8, .7, false); } if (intro.t > 2.7 || !foes.includes(intro.f)) { intro = null; box.classList.remove('w3-intro'); P.inv = Math.max(P.inv, 1.2); } }
  function camera(cam_) {
    if (fishing && fishing.camera(cam_)) return true; if (!intro) return false; const f = intro.f.g.position, k = Math.min(1, intro.t / 2.7), s = k * k * (3 - 2 * k), a = Math.atan2(hero.position.x - f.x, hero.position.z - f.z) + .7 - s * 1.1, r = (10 + s * 4.5) * (cam_.aspect < 1 ? 1.45 : 1); cam_.position.set(f.x + Math.sin(a) * r, .9 + s * 3.2, f.z + Math.cos(a) * r); cam_.lookAt(f.x, 4.2 - s * .9, f.z); return true;
  }

  /* ---------- element sight ---------- */
  let sightT = 0; function sight() { if (!places || !places.here() || sightT > 1) return; sightT = 9; places.sight(8); sfx('zen'); box.classList.remove('w3-sight'); void box.offsetWidth; box.classList.add('w3-sight'); vfx.ring(hero.position.x, .2, hero.position.z, '#8fd8ff', 16, 1); for (const f of foes) { if (f.g.position.distanceTo(hero.position) > 30) continue; const t = f.kind === 'prism' ? 'Not ' + ELEMENTS[f.own].i : f.kind === 'shell' ? 'Go behind' : f.kind === 'mimic' ? 'Not a chest' : f.weak != null ? 'Weak: ' + ELEMENTS[f.weak].i : null; if (t) x.saga().emote(t, new THREE.Vector3(f.g.position.x, /boss|queen|king/.test(f.kind) ? 6 : 2.7, f.g.position.z), '#bfeaff', .9, 5); } }
  function ride() { if (!steed) return; if (steed.on()) return steed.mount(false); if (!canRide()) return say('The Moss Stag does not know you yet. Finish chapter 3 or bring motes to the shrine.', 3); if (x.realm().zone() === 'house' || party().active() || hero.position.y > .3) return say('Not here.', 1.2); steed.mount(true); }

  /* ---------- the travelling trader ---------- */
  function traderTick() { if (trader || save.quest < 1) return; const s = x.saga(); trader = s.place('tobin', 12.6, 9.4, -2.2); }
  const nearTrader = () => trader && trader.g.visible && x.realm().zone() === 'home' && trader.g.position.distanceTo(hero.position) < TALK;

  /* ---------- hooks ---------- */
  let regen = 0, idle = 0, told = false, mult = 1, look = [1.24, new THREE.Color('#fff3e6'), 1.06];
  function boons(dt) {
    const lv = d.shrine || 0, b = d.buff && d.buff.until > Date.now() ? DISHES[d.buff.id][3] : null; if (d.buff && !b) { d.buff = null; say('The meal has worn off.', 2); }
    P.boon = lv * .03 + (b && b.atk || 0); P.ward = lv * .015 + (b && b.guard || 0); P.luck = b && b.crit || 0; mult = 1 + (lv >= 2 ? .06 : 0) + (b && b.speed || 0); if (b && b.regen && P.hp > 0 && P.hp < P.max) P.hp = Math.min(P.max, P.hp + P.max * b.regen * dt);
  }
  const hits = (r, e, at) => { if (physics) physics.strike(r, e, at); if (e != null && !at && r >= 4 && hero.position.y < .4) marks.add(hero.position.x, 0, hero.position.z, r * .62, e); if (temples && temples.strike(r, e, at)) return; places.strike(r, e, at); };
  const emotes = createEmotes({ emoted: (id, page) => minds && minds.emoted(id, page), home: () => quest && x.realm().zone() === 'home' && !away(), box, hero, P, cam, scene, sfx, say, burst, calm, busy, gait: () => x.gait(), mood: x.mood, yaw: x.yaw, folk: () => (quest && x.folk ? x.folk() : []), emote: (text, at) => { if (quest) x.saga().emote(text, at, '#ffffff', .9, 1.8); }, blocked: (px, pz) => x.solids.some((o) => (o.h || 3) > 1.2 && Math.hypot(o.x - px, o.z - pz) < o.r + .3),
    ready: () => !!x.gait() && !!x.rig() && P.hp > 0 && !fall.on && !(steed && steed.on()) && !(body && body.on()) && !(physics && physics.holding()) && !(x.still && x.still()) && hero.position.y < (body ? body.floor() : 0) + .3 });
  /* the village thinks for itself: see minds.js and village.js */
  const nameOf = (id) => (ROSTER[id] && ROSTER[id].name) || x.nameOf(id); let minds = null, village = null, errands = null; const crowd = () => [...new Set(x.romance().friends().concat(x.romance().folk().map((f) => f.id)))].filter((id) => id !== 'tobin');
  if (quest) {
    village = createVillage({ scene, life: x.life(), say, keep, solids: x.solids, nameOf, friends: () => crowd() });
    minds = createMinds({ scene, hero, P, cam, box, foes, story: x.story, audio, life: x.life(), nameOf, head: body3d.head, temper: (id) => x.temper(id), weather: () => x.weather(), feast: () => fest.on(), seat: () => emotes.on === '_sit', lastBuilt: () => village.lastBuilt(), news: (kind, a, b) => village.mended(a, b),
      people: () => { const R = x.romance(), npc = x.saga().npc, seen = new Set(), out = []; for (const id of R.friends()) { const n = R.figure(id); if (n && !seen.has(n)) { seen.add(n); out.push({ id, n, walks: n !== npc[id] }); } } for (const id in npc) if (!seen.has(npc[id])) out.push({ id, n: npc[id], walks: false }); return out; } });
  }
  if (quest) errands = createErrands({ d, hero, scene, life: x.life(), story: x.story, say, keep, reward, sfx, places, nameOf, friends: () => crowd(), tiff: (a, b) => village.tiff(a, b), mended: (a, b) => { x.life().befriend(a, b, 12); const k = [a, b].sort().join('|'); delete x.life().state.tiff[k]; village.mended(a, b); }, fond: (id, n) => x.romance().add(id, n), here: () => x.realm().zone() === 'home' && !away(), where: (id) => { const n = id && x.realm().zone() === 'home' && x.romance().figure(id); return n && n.g.visible ? n.g.position : null; } });
  const ear3 = new THREE.Vector3();
  /* what she notices when nobody steers her; instinct.js turns it into a gesture */
  const feel = { fought: 0, won: 0 }, instinct = createInstinct(); let waits = 0;
  function notice(zone, day) {
    const h = x.life().hour(), wet = x.weather() === 'rain' && zone !== 'house', p = hero.position, inside = zone === 'house' || away(), someone = (x.folk ? x.folk() : []).reduce((m, g) => (g && g.visible ? Math.min(m, g.position.distanceTo(p)) : m), 99);
    return { rain: wet ? 1 : 0, cold: inside ? 0 : zone === 'frost' ? 1 : zone === 'skyreach' ? .55 : Math.max(snowfall.value, (1 - day) * .3), heat: inside ? 0 : zone === 'ember' ? 1 : zone === 'sand' ? .35 + day * .65 : 0, night: zone === 'home' || zone === 'grove' || zone === 'cove' ? 1 - day : zone === 'moon' ? .8 : .2, dawn: Math.max(0, 1 - Math.abs(h - 6.6) / 2), tired: nature.tired || 0, hurt: 1 - Math.max(0, Math.min(1, P.hp / P.max)), won: feel.won, friend: someone < 9 ? 1 - someone / 12 : 0, sea: zone === 'cove' || zone === 'reef' ? .8 : zone === 'home' && Math.hypot(p.x, p.z) > 62 ? 1 : 0, height: Math.min(1, zone === 'skyreach' ? .9 : hill(p.x, p.z) / 4.5), wait: Math.min(1, waits / 4), fought: feel.fought, feast: fest.on() ? 1 : 0 };
  }
  const HOLD = (f, dt) => { if (f.hold > 0) { f.hold -= dt; return true; } if (f.push) { f.push.t -= dt; f.g.position.x += f.push.x * dt; f.g.position.z += f.push.z * dt; x.collide(f.g.position, f.r); if (f.push.t <= 0) f.push = null; } return false; };
  return {
    d, vfx, places, pages, fest, cloud, steed, fishing, reward, tally, power, signedIn,
    /* enemies */
    dress(kind, g, f) { if (kind === 'prism') f.own = Math.floor(Math.random() * ELEMENTS.length); beings.shape(kind, g, f); },
    think(f, dt, dx, dz, q, t) { if (f.zone === 'moon' && f.g.userData.wings) flap(f.g, t); if (f.g.userData.arms) writhe(f.g, t); if (HOLD(f, dt)) return true; return !!f.brain && f.brain(f, dt, dx, dz, q, t); },
    before, luck: () => P.luck || 0, react(name, f, el2) { vfx.react(name, f, el2 != null ? ELEMENTS[el2].c : null); if (quest) tally('reactions'); }, struck: (f, color, crit) => vfx.hit(f, color, crit),
    swing: (combo, color, size) => vfx.arc(combo, color, size), strike: (r, e) => { if (places) hits(r, e); },
    kill(f) { if (!quest) return; if (errands) errands.kill(); if (minds && !f.thief) minds.won(/^(boss|queen|king|rival)$/.test(f.kind)); feel.won = 1; feel.fought = 1; if (f.thief) return; tally('kills'); d.seen[f.kind] = (d.seen[f.kind] || 0) + 1; if (/^(boss|queen|king)$/.test(f.kind)) tally('bosses'); if (first) first.mark('kill'); if (act5) act5.kill(f); },
    /* moving */
    walk(dt, acts, held, able) { if (acts.view && lenses) lenses.next(); if (physics && physics.holding()) { if (acts.attack) physics.throw(); else if (acts.dodge || acts.ride) physics.lift(); acts.attack = acts.skill = false; held.attack = false; } if (quest) { if (acts.ride) ride(); if (acts.sight) sight(); if ((acts.attack || acts.skill) && steed.on()) steed.mount(false); places.lift(dt, held.jump); for (const k of ['jump', 'attack', 'skill', 'swap', 'dodge']) if (acts[k]) first.mark(k); } chargeTick(dt, held.attack, able); },
    /* swimming, climbing and the ground that is not at height nought */
    motion: (dt, i) => !!body && body.step(dt, i), floor: () => (body ? Math.max(body.floor(), physics.floor(hero.position.y)) : 0), limit: (n) => (body ? body.limit(n) : n), off: () => !!body && body.on(), inside: () => !!temples && temples.on(), camUnder: () => !!body && body.under(),
    pre: (cam_) => { rich.pre(cam_); if (body) body.pre(cam_); }, post: () => { if (body) body.post(); },
    speed: () => (steed && steed.on() ? 1.95 : charged ? .35 : 1) * mult * (physics ? physics.slow() : 1), riding: () => !!steed && steed.on() || !!body && body.on(), charging: () => charged > 0,
    foot(zone, wet) { if (steed && steed.on()) return; vfx.step(zone, wet); rich.foot(wet ? 'beach' : zone, wet ? -.13 : 0); },
    /* the sound of a shoe on this ground */
    step(zone, sandy) { if (steed && steed.on()) return 'gallop'; if (zone === 'house' || physics && physics.floor(hero.position.y) > .1) return 'step-wood'; if (sandy || /^(sand|cove|reef|survival)$/.test(zone)) return 'step-sand'; if (zone === 'frost' || zone === 'home' && snowfall.value > .4) return 'step-snow'; if (nature.wet > .45) return 'step-wet'; if (zone === 'neon' || zone === 'arena') return 'step-metal'; if (/^(dungeon|skyreach|moon|ember|city|quest)$/.test(zone) || zone === 'home' && Math.hypot(hero.position.x, hero.position.z) < 9.2) return 'step-stone'; return 'step-grass'; },
    /* a blow from an enemy: the body gives way and finds its balance */
    struckBy(f, power) { emotes.stop(); const p = f ? f.g.position : hero.position; if (quest) feel.fought = 1; if (power > 1.6 && opts().body && !(body && body.on()) && !(physics && physics.holding())) { const up = steed && steed.on(); if (up) steed.mount(false); if (fall.fall(p.x, p.z, power * (up ? .85 : .7))) return; } react.hit(p.x, p.z, power); },
    /* she has lost: she falls and stays down until somebody calls free() */
    collapse(f) { emotes.stop(); if (!opts().body || body && body.on()) return false; if (steed && steed.on()) steed.mount(false); const p = f ? f.g.position : hero.position; return fall.fall(p.x, p.z, 1.1, true); }, rise: () => fall.free(), fallen: () => fall.on, fall,
    fling: (f) => !!physics && physics.fling(f),
    /* other cameras; o comes from the engine */
    view(dt, t, o) { if (lenses) lenses.frame(dt, t, { ...o, free: o.free && !emotes.on && !busy() && !intro && !(steed && steed.on()) && !(body && body.on()) && !(temples && temples.on()) }); emotes.view(dt, o); }, emotes, tracks, get minds() { return minds; }, get village() { return village; }, get errands() { return errands; }, /* how much she carries, 0 to 1 */ load: () => { const h = physics && physics.holding(); return h ? Math.min(1, h.t.kg / 26) : 0; }, /* how out of breath she is */ exert: () => Math.min(1, (nature.tired || 0) * .75 + (quest ? feel.fought * .35 : 0)), stance: () => emotes.stance() || (quest && x.home() && x.home().holding() ? CARRY : null), touched() { if (lenses) lenses.touched(); }, get firstPerson() { return !!lenses && lenses.first; },
    pose(rig, pace, dt) { if (fall.on) return fall.pose(rig, dt || 0); if (emotes.on) return emotes.pose(rig); if (steed) steed.pose(rig, pace); if (fishing) fishing.pose(rig); if (body) body.pose(rig); if (dt && !(steed && steed.on()) && !(body && body.on()) && !(fishing && fishing.on())) react.pose(rig, dt, { pace: pace || 0, busy: busy() }); },
    /* every frame */
    tick(dt, t, o) {
      { const z = quest ? x.realm().zone() : x.mode, h = quest ? x.life().hour() : null; nature.tick(dt, t, { zone: z, hour: h, day: quest ? (z === 'moon' || z === 'reef' ? .55 : z === 'neon' || z === 'ember' ? .3 : daylight(h)) : x.mode === 'survival' ? 1 : .3, state: x.weather(), inside: z === 'house' || o.inside, hall: quest && away(), under: !!body && body.under(), pace: o.pace, cine: o.cine }); marks.tick(dt); }
      if (audio.hear) { cam.getWorldDirection(ear3); const l = Math.hypot(ear3.x, ear3.z) || 1, z = quest ? x.realm().zone() : ''; audio.hear({ x: cam.position.x * .35 + hero.position.x * .65, z: cam.position.z * .35 + hero.position.z * .65, rx: -ear3.z / l, rz: ear3.x / l, solids: x.solids, zone: z, away: quest && !!party().active(), temple: !!(temples && temples.on()), weather: x.weather(), hour: quest ? x.life().hour() : 12, fire: quest && z === 'home' && forge ? forge.mark() : null }, dt); }
      emotes.tick(dt, o); cloud.tick(dt); stage.tick(dt); vfx.tick(dt); beings.tick(dt); rich.set(x.pipe.level); rich.tick(dt, t, quest ? { x: ZONES[x.realm().zone()].x, z: ZONES[x.realm().zone()].z, zone: x.realm().zone(), day: daylight(x.life().hour()), state: x.weather(), inside: x.realm().zone() === 'house' || o.inside, hall: away(), under: body.under(), pace: o.pace } : { zone: x.mode, day: x.mode === 'survival' ? 1 : .3, pace: o.pace }); if (!quest) return; const zone = x.realm().zone(), day = daylight(x.life().hour());
      vfx.sky(dt, t, { zone, day: zone === 'moon' || zone === 'reef' ? .55 : zone === 'neon' || zone === 'ember' ? .4 : day, state: x.weather(), inside: zone === 'house' || away() || body.swimming() || o.inside }); if (sightT > 0) sightT -= dt;
      if (!o.still) physics.tick(dt, t);
      { const away_ = away(); minds.tick(dt, t, zone === 'home' && !away_ && !o.still && !(coop && coop.hosting && coop.hosting())); village.tick(dt, zone === 'home' && !away_); errands.tick(dt); tread(); }
      places.tick(dt, t); steed.tick(dt, o.pace); fishing.tick(dt, t); boons(dt); body.tick(dt, t); ghosts.tick(dt); temples.tick(dt, t); garden.tick(dt, zone); forge.tick(dt, t, zone); cards.tick(zone); titles.tick(dt, o.cine || busy()); coop.tick(dt); if (!busy()) { fest.tick(dt, t); traderTick(); } if (act5 && FAR.test(zone) && !x.story.busy() && !away()) act5.tick(dt); introTick(dt); if (!o.still) meet();
      if (steed.on() && (party().active() || zone === 'house' || x.story.cine())) steed.mount(false);
      root.classList.toggle('off', o.cine || party().open() || !!intro); first.tick(o.cine || busy()); remind.tick(dt);
      /* the light of each place */
      const want = LOOKS[away() ? 'neon' : zone] || LOOKS.home, k = Math.min(1, dt * 2), sat = want[0] - (places.seeing() > 0 ? .75 : 0) - (1 - day) * .06; look[0] += (sat - look[0]) * k; look[1].lerp(new THREE.Color(want[1]), k); look[2] += (want[2] - look[2]) * k; if (pipe.grade) pipe.grade(look[0], look[1], look[2]);
      /* nobody stands like a statue */
      idle = emotes.on || emotes.open || o.pace > .1 || o.cine || busy() || foes.some((f) => f.g.position.distanceTo(hero.position) < 16) || o.moving || hero.position.y > .1 || body.on() || steed.on() ? 0 : idle + dt; if (idle > 9) { idle = -rnd(4, 10); const m = instinct.choose(notice(zone, day)); waits++; x.move(m[0], m[1], false, true); } if (o.pace > .1) waits = 0; instinct.tick(dt, o.pace <= .1); feel.fought = Math.max(0, feel.fought - dt / 50); feel.won = Math.max(0, feel.won - dt / 45);
      if (!told && zone === 'home' && !busy() && save.quest > 0) { told = true; const s = Object.keys(FESTIVALS).find((id) => inSeason(id) && !fest.done(id)); if (s) setTimeout(() => { if (!gone()) say(FESTIVALS[s].icon + ' ' + FESTIVALS[s].of + ' story: open Menu, Voyage log.', 6); }, 16000); }
    },
    camera, paused: () => !!intro || (fishing && fishing.on()) || (pages && pages.isOpen()) || !!root.querySelector('.px-account'), quiet: () => !!intro || (fishing && fishing.on()),
    /* people and stories come before the talks of the older systems, things on the ground after them */
    hint(last) { if (!quest || busy()) return null; if (physics.holding()) return physics.hint(); if (last) { const s = spot(); return s ? s[1] : places.hint() || (body.on() ? null : physics.hint() || (emotes.seat() ? 'Sit down' : null)); } const fav = errands && errands.hint(); if (fav && !last) return fav; const door = temples.hint(); if (door || temples.on()) return door; if (body.on()) return null; return (act5 && FAR.test(x.realm().zone()) && act5.hint()) || fest.hint() || (nearTrader() ? 'Trade with Tobin' : null); },
    use(last) { if (!quest || party().active()) return false; if (physics.holding()) return physics.lift(); if (last) { const s = spot(); if (s) { s[2](); return true; } return places.use() || !body.on() && (physics.lift() || emotes.sitNear()); } if (errands && errands.use()) return true; if (temples.hint() || temples.on()) return temples.use(); if (body.on()) return true; if (act5 && FAR.test(x.realm().zone()) && act5.use()) return true; if (fest.use()) return true; if (nearTrader()) { pages.open('trader'); return true; } return false; },
    reach: () => (away() || body.on() ? 1e9 : spot() ? 2 : places.reach()),
    marks: () => places.marks().concat(errands && x.realm().zone() === 'home' ? errands.marks() : [], [garden.mark(), forge.mark(), cards.mark(), temples.mark(), coop.mark()].filter(Boolean), body.marks()).filter((o) => o.name === 'Garden' || o.name === 'Forge' ? x.realm().zone() === 'home' : true),
    mark() { if (!quest || temples.on()) return null; const m = places.mark(); if (m) return m; if (fest.on()) return fest.mark(); return act5 && FAR.test(x.realm().zone()) ? act5.mark() : null; },
    title() { return (temples && temples.title()) || (places && places.title()) || (fest && fest.on() && fest.goal()) || (act5 && FAR.test(x.realm().zone()) && act5.goal()) || ''; },
    arrive(id) { fall.free(); emotes.stop(); if (!quest) return; steed.mount(false); beings.clear(); temples.arrive(id); places.arrive(id); body.arrive(id); cards.arrive(id); fishing.stop(); if (id === 'home' && !garden.mark()) { garden.build(); forge.build(); } if (act5) act5.arrive(id); if (body) body.fresh(); physics.arrive(id); },
    follow(a) { act5 = a; }, account, sight, ride, close: () => { if (pages) pages.close(); }, titles, coop, garden, forge, cards, temples, body, ghosts, rich, physics, nature, scars: marks, lenses, reactions: react, get glass() { return glassy; }, dispose() { dropGlass(); tracks.dispose(); emotes.dispose(); if (minds) minds.dispose(); if (village) village.dispose(); if (physics) physics.dispose(); if (fishing) fishing.dispose(); if (coop) coop.dispose(); if (quest) stopLang(); }
  };
}
