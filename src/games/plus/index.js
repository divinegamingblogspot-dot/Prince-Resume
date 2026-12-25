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
import { TALK } from '../saga.js';

export { NEW_KINDS, isNew, ease, comfort, comfortPage, dressBox };
const LOOKS = { home: [1.24, '#fff3e6', 1.06], sand: [1.18, '#ffe6bd', 1.08], frost: [1.08, '#e6f1ff', 1.05], neon: [1.38, '#f3e4ff', 1.1], cove: [1.3, '#f4fbff', 1.05], ember: [1.2, '#ffd9c2', 1.12], grove: [1.26, '#f0ffe2', 1.05], skyreach: [1.14, '#eef2ff', 1.04], moon: [1.3, '#f2f4ff', 1.12], house: [1.16, '#ffeeda', 1.04] };

export function createPlus(x) {
  const { box, scene, cam, renderer, pipe, hero, P, foes, foe, hurt, burst, say, audio, ELEMENTS, quest, lite, save, touch } = x, sfx = (k) => audio.sfx(k), calm = () => comfort().calm;
  dressBox(box); const cloud = createCloud(scene, renderer, lite ? 380 : 900), stage = createStage(scene), gone = x.gone;
  const vfx = createVfx({ scene, hero, foes, cam, renderer, cloud, stage, lite, calm, sfx, face: () => P.face, shake: (n) => { if (!calm()) x.shake(n); }, blocked: (px, pz) => x.solids.some((o) => Math.hypot(o.x - px, o.z - pz) < o.r + 1.6), emote: quest ? (...a) => x.saga().emote(...a) : null, zap: (f) => { if (foes.includes(f)) hurt(f, P.atk * .5, null, true); } });
  const beings = createNewFoes({ scene, hero, P, foes, damage: x.damage, burst, cloud, stage, vfx, collide: x.collide, ELEMENTS, sfx, gone });

  /* ---------- what the save remembers ---------- */
  const d = quest ? save.plus || (save.plus = {}) : {}; for (const [k, v] of Object.entries({ items: {}, dishes: {}, cooked: {}, fish: {}, seen: {}, notes: {}, count: {} })) if (!d[k]) d[k] = v;
  const keep = () => quest && x.keep(), party = () => x.party();
  let pages = null, places = null, steed = null, fishing = null, fest = null, remind = null, first = null, act5 = null, trader = null;
  function tally(k, n = 1) { d.count[k] = (d.count[k] || 0) + n; if (pages) { const w = pages.week(); w.n[k] = (w.n[k] || 0) + n; } if (x.track && /^(fish|dishes|trials|camps|worldevents|festivals)$/.test(k)) x.track({ fish: 'fish', dishes: 'cook', trials: 'glide', camps: 'camp', worldevents: 'event', festivals: 'fest' }[k]); }
  function reward(r, why) { const o = party().data; for (const k in r) o[k] = (o[k] || 0) + r[k]; sfx('coin'); say((why ? why + ': ' : '') + words(r), 3); keep(); }
  const power = () => Math.max(1, Math.min(14, P.atk * (P.mul || 1) / 13));

  const root = el('div', 'px-root'), pill = el('div', 'px-pill'); box.append(root); pill.hidden = true; root.append(pill); let pillText = '';
  const setPill = (t) => { if (t === pillText) return; pillText = t; pill.textContent = t; pill.hidden = !t; };

  /* ---------- account, shown over the game ---------- */
  const signedIn = () => !!(window.MKCloud && window.MKCloud.signedIn && window.MKCloud.signedIn());
  function account() { const c = window.MKCloud; if (!c || !c.overlay) return say('Accounts cannot be reached right now.', 3); const veil = el('div', 'px-panel px-account'), body = el('div', 'px-body'), shut = () => { back(); veil.remove(); keep(); }; const top = el('div', 'px-top'); top.append(el('b', 'px-title', 'Your account'), btn('px-x', '✕', shut)); veil.append(top, body); root.append(veil); const back = c.overlay(body); }

  if (quest) {
    places = createPlaces({ scene, hero, P, foes, foe, solids: x.solids, save, d, say, story: x.story, keep, tally, reward, vfx, cloud, sfx, ELEMENTS, party, realm: x.realm, stage, power, collide: x.collide, damage: x.damage, move: x.move, away: () => !!party().active(), riding: () => steed.on(), pill: setPill, cook: () => pages.open('kitchen'), shrine: () => pages.open('shrine'), fish: (z, w) => { steed.mount(false); fishing.start(z, w); } });
    steed = createSteed({ hero, d, sfx, cloud, vfx });
    fishing = createFishing({ scene, hero, P, root, d, say, keep, sfx, tally, reward, vfx, cloud, story: x.story, life: x.life, buzz: x.buzz, kind: () => (ease().hp < 1 ? 1.25 : 1) * ((d.shrine || 0) >= 4 ? 1.15 : 1), framed: (on) => box.classList.toggle('w3-fishing', on) });
    fest = createFestivals({ scene, hero, save, d, story: x.story, say, sfx, vfx, cloud, reward, keep, tally, saga: x.saga, life: x.life, move: x.move, gone, fireworks: x.fireworks, wearing: x.wearing, nameOf: x.nameOf, away: () => !!party().active() || x.realm().zone() !== 'home' });
    pages = createPages({ d, root, party, say, keep, sfx, reward, save, places, story: x.story, tally, fest, account, signedIn, canRide, recoat: () => steed.rebuild(), coat: (k) => k === 'moss' || (k === 'frost' && (d.shrine || 0) >= 3) || (k === 'ember' && (d.shrine || 0) >= 6) || (k === 'moon' && save.quest >= 34) || (k === 'festival' && Object.keys(d.fest || {}).length > 0), shine: () => { const s = places.here().shrine; if (s) { vfx.orb(s.position.x, 1.6, s.position.z, '#9ff0ff', 4, .9); vfx.ring(s.position.x, .2, s.position.z, '#9ff0ff', 7, 1); } } });
    remind = createReminder({ d, root, save, keep, signedIn, account, busy: () => busy() || x.realm().zone() !== 'home' });
    first = createFirstSteps({ d, save, root, box, hero, sfx, reward, keep, yaw: x.yaw });
    try { const f = new URLSearchParams(location.search).get('friend'); if (/^[A-Z0-9]{6,8}$/i.test(f || '')) localStorage.setItem('mk:friend', f.toUpperCase()); } catch (e) { /* private mode */ }
    d.seen['place-home'] = 1;
  }
  const busy = () => x.story.busy() || party().open() || !!party().active() || (fishing && fishing.on()) || (pages && pages.isOpen()) || !!root.querySelector('.px-account');
  function canRide() { return save.quest >= 3 || (d.shrine || 0) >= 1 || (save.level || 1) >= 8; }

  /* ---------- fights ---------- */
  /* before the damage lands: guards, immunity, and the player's difficulty is already in the enemy's numbers */
  function before(f, dmg, element) { if (f.block) dmg = f.block(f, dmg, element); if (f.immune != null && element === f.immune) { if (quest && Math.random() < .5) x.saga().emote('Immune', new THREE.Vector3(f.g.position.x, 2.6, f.g.position.z), '#cfd6ff', .8, .8); dmg *= .1; } return dmg * (1 + (P.boon || 0)); }
  const own = () => { if (!quest || party().field() === 'aiko') return P.el; const r = ROSTER[party().field()]; return r ? r.elem : P.el; };
  let hold = 0, charged = 0;
  function chargeTick(dt, held, able) {
    if (held && able && !(steed && steed.on())) { hold += dt; if (hold > .3) { const k = Math.min(1, (hold - .3) / .75); if (!charged) x.move('windup', 30, true); charged = Math.max(.01, k); vfx.charging(k, ELEMENTS[own()].c, dt); if (k >= 1 && hold < 1.07 + dt) { sfx('zen'); vfx.ring(hero.position.x, .3, hero.position.z, ELEMENTS[own()].c, 1.8, .3); } } return; }
    if (charged) { const k = charged, e = own(), c = ELEMENTS[e].c; charged = 0; vfx.charging(0); x.move(null); if (k > .35 && able) { x.move('whirl', .55); P.cd = .5; P.inv = Math.max(P.inv, .25); P.drawn = 1.4; sfx('slam'); x.buzz(80); if (!calm()) x.shake(.2 + k * .25); const reach = 3 + k * 1.4; vfx.release(c, reach); P.heavy = true; const n = foes.length; x.strike(reach, P.atk * (1.2 + k * 1.5), e, false); if (k >= .98) vfx.flying(c, 12, (px, pz) => { P.heavy = true; for (const f of foes.slice()) if (Math.hypot(f.g.position.x - px, f.g.position.z - pz) < 1.7 + f.r && f.cut !== hold0) { f.cut = hold0; hurt(f, P.atk * 1.3, e); } if (places) places.strike(1.6, e, { x: px, z: pz }); P.heavy = false; }); P.heavy = false; if (n) tally('charged'); hold0++; } }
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
  const HOLD = (f, dt) => { if (f.hold > 0) { f.hold -= dt; return true; } if (f.push) { f.push.t -= dt; f.g.position.x += f.push.x * dt; f.g.position.z += f.push.z * dt; x.collide(f.g.position, f.r); if (f.push.t <= 0) f.push = null; } return false; };
  return {
    d, vfx, places, pages, fest, cloud, steed, fishing, reward, tally, power, signedIn,
    /* enemies */
    dress(kind, g, f) { if (kind === 'prism') f.own = Math.floor(Math.random() * ELEMENTS.length); beings.shape(kind, g, f); },
    think(f, dt, dx, dz, q, t) { if (f.zone === 'moon' && f.g.userData.wings) flap(f.g, t); if (HOLD(f, dt)) return true; return !!f.brain && f.brain(f, dt, dx, dz, q, t); },
    before, luck: () => P.luck || 0, react(name, f, el2) { vfx.react(name, f, el2 != null ? ELEMENTS[el2].c : null); if (quest) tally('reactions'); }, struck: (f, color, crit) => vfx.hit(f, color, crit),
    swing: (combo, color, size) => vfx.arc(combo, color, size), strike: (r, e) => { if (places) places.strike(r, e); },
    kill(f) { if (!quest) return; if (f.thief) return; tally('kills'); d.seen[f.kind] = (d.seen[f.kind] || 0) + 1; if (/^(boss|queen|king)$/.test(f.kind)) tally('bosses'); if (first) first.mark('kill'); if (act5) act5.kill(f); },
    /* moving */
    walk(dt, acts, held, able) { if (quest) { if (acts.ride) ride(); if (acts.sight) sight(); if ((acts.attack || acts.skill) && steed.on()) steed.mount(false); places.lift(dt, held.jump); for (const k of ['jump', 'attack', 'skill', 'swap', 'dodge']) if (acts[k]) first.mark(k); } chargeTick(dt, held.attack, able); },
    speed: () => (steed && steed.on() ? 1.95 : charged ? .35 : 1) * mult, riding: () => !!steed && steed.on(), charging: () => charged > 0,
    foot(zone, wet) { if (!(steed && steed.on())) vfx.step(zone, wet); },
    pose(rig, pace) { if (steed) steed.pose(rig, pace); if (fishing) fishing.pose(rig); },
    /* every frame */
    tick(dt, t, o) {
      cloud.tick(dt); stage.tick(dt); vfx.tick(dt); beings.tick(dt); if (!quest) return; const zone = x.realm().zone(), day = daylight(x.life().hour());
      vfx.sky(dt, t, { zone, day: zone === 'moon' ? .55 : zone === 'neon' || zone === 'ember' ? .4 : day, state: x.weather(), inside: zone === 'house' || !!party().active() || o.inside }); if (sightT > 0) sightT -= dt;
      places.tick(dt, t); steed.tick(dt, o.pace); fishing.tick(dt, t); boons(dt); if (!busy()) { fest.tick(dt, t); traderTick(); } if (act5 && zone === 'moon' && !x.story.busy()) act5.tick(dt); introTick(dt); if (!o.still) meet();
      if (steed.on() && (party().active() || zone === 'house' || x.story.cine())) steed.mount(false);
      root.classList.toggle('off', o.cine || party().open() || !!intro); first.tick(o.cine || busy()); remind.tick(dt);
      /* the light of each place */
      const want = LOOKS[party().active() ? 'neon' : zone] || LOOKS.home, k = Math.min(1, dt * 2), sat = want[0] - (places.seeing() > 0 ? .75 : 0) - (1 - day) * .06; look[0] += (sat - look[0]) * k; look[1].lerp(new THREE.Color(want[1]), k); look[2] += (want[2] - look[2]) * k; if (pipe.grade) pipe.grade(look[0], look[1], look[2]);
      /* nobody stands like a statue */
      idle = o.pace > .1 || o.cine || busy() || foes.some((f) => f.g.position.distanceTo(hero.position) < 16) || o.moving || hero.position.y > .1 || steed.on() ? 0 : idle + dt; if (idle > 9) { idle = -rnd(4, 10); const m = pick([['stretch', 2.6], ['dust', 2.2], ['lookout', 2.8]]); x.move(m[0], m[1], false, true); }
      if (!told && zone === 'home' && !busy() && save.quest > 0) { told = true; const s = Object.keys(FESTIVALS).find((id) => inSeason(id) && !fest.done(id)); if (s) setTimeout(() => { if (!gone()) say(FESTIVALS[s].icon + ' ' + FESTIVALS[s].of + ' story: open Menu, Voyage log.', 6); }, 16000); }
    },
    camera, paused: () => !!intro || (fishing && fishing.on()) || (pages && pages.isOpen()) || !!root.querySelector('.px-account'), quiet: () => !!intro || (fishing && fishing.on()),
    /* people and stories come before the talks of the older systems, things on the ground after them */
    hint(last) { if (!quest || busy()) return null; if (last) return places.hint(); return (act5 && x.realm().zone() === 'moon' && act5.hint()) || fest.hint() || (nearTrader() ? 'Trade with Tobin' : null); },
    use(last) { if (!quest || party().active()) return false; if (last) return places.use(); if (act5 && x.realm().zone() === 'moon' && act5.use()) return true; if (fest.use()) return true; if (nearTrader()) { pages.open('trader'); return true; } return false; },
    mark() { if (!quest) return null; const m = places.mark(); if (m) return m; if (fest.on()) return fest.mark(); return act5 && x.realm().zone() === 'moon' ? act5.mark() : null; },
    title() { return (places && places.title()) || (fest && fest.on() && fest.goal()) || (act5 && x.realm().zone() === 'moon' && act5.goal()) || ''; },
    arrive(id) { if (!quest) return; steed.mount(false); beings.clear(); places.arrive(id); fishing.stop(); if (act5) act5.arrive(id); },
    follow(a) { act5 = a; }, account, sight, ride, close: () => { if (pages) pages.close(); }, dispose() { if (fishing) fishing.dispose(); }
  };
}
