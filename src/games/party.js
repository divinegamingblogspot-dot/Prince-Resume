/* Aiko's Quest: pullable allies with skills and team synergies, a pity-protected wish system that only spends
   Stardust earned by playing, loot chests with a choice of reward, and three endgame modes. */
import * as THREE from 'three';
import { makePerson, give3D, CAST } from './saga.js';
import { WEAPONS, weaponMesh, KINDS as ARMS } from './arms.js';
import { CONF } from './conf.js';
import * as G from './grow.js';
import { embrace } from './saga.js';
import { FOLKS } from './people.js';
import { FLOORS, PAR, starsFor, parse } from './abyss.js';
import { HALL } from './hall.js';

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const btn = (c, x, fn) => { const b = el('button', c, x); b.type = 'button'; b.onclick = fn; return b; };
const EL = [{ n: 'Fire', i: '🔥', c: '#ff6b35' }, { n: 'Ice', i: '❄️', c: '#6ecbff' }, { n: 'Volt', i: '⚡', c: '#c58bff' }, { n: 'Water', i: '💧', c: '#3f8cff' }, { n: 'Wind', i: '🌪️', c: '#5ff0c0' }, { n: 'Stone', i: '🪨', c: '#e0b04a' }];

const BURSTS = ['Sunfall Requiem', 'Winter Cathedral', 'Heaven Splitter', 'Tidal Sovereign', 'Tempest Waltz', 'Mountain Verdict'];

/* role: hit (area damage), heal, shield, buff, freeze, turret */
const R = (name, rare, elem, role, cd, skill, look) => ({ name, rare, elem, role, cd, skill, look });
const P4 = (skin, hair, top, trim, legs, more) => Object.assign({ skin, hair, top, trim, legs, boots: '#2b2440' }, more);
export const ROSTER = {
  kael: R('Kael', 4, 1, 'shield', 14, 'Frost Guard: a shield worth 35% of max HP', CAST.kael),
  rin: R('Rin', 4, 0, 'heal', 12, 'Warm Kit: restores 28% of max HP', CAST.rin),
  vex: R('Vex', 4, 2, 'hit', 8, 'Static Cut: heavy damage around you', CAST.vex),
  mira: R('Elder Mira', 4, 3, 'freeze', 13, 'Stillness: damages and slows every nearby enemy', CAST.mira),
  taro: R('Taro', 4, 5, 'turret', 15, 'Lantern Post: burns enemies for 8 seconds', P4('#d9a37c', '#2a1a10', '#b5451f', '#ffd166', '#3d2b1f', { wide: 1.1 })),
  nila: R('Nila', 4, 3, 'buff', 16, 'War Drum: +40% attack for 8 seconds', P4('#c98d6b', '#14101f', '#6d3fb8', '#ffd166', '#2a1d4a', { pony: true, skirt: true })),
  bram: R('Bram', 4, 5, 'shield', 15, 'Ember Wall: a shield worth 30% of max HP', P4('#e0b08c', '#7a3416', '#5a4632', '#ff9a4d', '#33281c', { wide: 1.3, size: 1.1 })),
  sora: R('Sora', 5, 1, 'hit', 9, 'Comet Blade: enormous frost damage', P4('#f3cdb5', '#bfe8ff', '#1f4f99', '#e8f6ff', '#16284d', { cape: '#3f86d6', long: true })),
  ashen: R('Ashen', 5, 0, 'hit', 10, 'Sunfall: enormous fire damage in a wide ring', P4('#d59a74', '#ff5a2e', '#2b1a1a', '#ffb347', '#1c1212', { cape: '#a3231a', wide: 1.15, size: 1.05 })),
  lumi: R('Lumi', 5, 4, 'heal', 14, 'Aurora Hymn: restores 45% HP and +20% attack', P4('#f6d5c2', '#f8f0ff', '#e9dcff', '#ffd166', '#8a6fd6', { long: true, skirt: true, cape: '#b39bff' })),
  orin: R('Orin', 5, 3, 'shield', 16, 'Glacier Oath: a shield worth 60% of max HP', P4('#b98160', '#dfe8ef', '#274b5e', '#9fe0ff', '#172e3a', { wide: 1.25, size: 1.12, cape: '#1d6b80' })),
  marisol: R('Captain Marisol', 5, 3, 'hit', 10, 'Broadside: a cannon volley that drenches everything near', P4('#d59a74', '#7a2b1c', '#8c2f2f', '#ffd166', '#241a14', { long: true })),
  kazan: R('Kazan', 5, 5, 'shield', 15, 'Unbroken: a stone shield and a crushing quake', P4('#a9745a', '#1c1414', '#4a3a22', '#e0b04a', '#2a2014', { wide: 1.3, size: 1.12 })),
  rhea: R('Rhea', 5, 4, 'buff', 16, 'Sky Banner: +60% attack on the wind', P4('#f1ceb6', '#8ff0d0', '#1d5f57', '#eafff8', '#123a36', { pony: true })),
  dorian: R('Dorian', 4, 0, 'hit', 8, 'Cinder Fang: a fast burning slash', P4('#e0b08c', '#d8b25a', '#6b1f1f', '#ffd166', '#2a1414', {})),
  mei: R('Mei', 4, 4, 'heal', 13, 'Breeze Tea: restores 28% of max HP', P4('#f6d5c2', '#2a1c2e', '#7fd0b0', '#fff0c2', '#3a5a52', { skirt: true })),
  suri: R('Suri', 4, 3, 'freeze', 13, 'Tide Snare: soaks and slows nearby enemies', P4('#c98d6b', '#2f6ad0', '#24508f', '#9fe0ff', '#182d55', { long: true })),
  zia: R('Zia', 5, 2, 'buff', 16, 'Overclock: +60% attack and resets ally skills', P4('#e8bb9a', '#ff4fa0', '#10131f', '#6ef3d6', '#1d2440', { pony: true }))
};
/* anyone with a name, whether they came from a wish or were met in the world */
export const person = (id) => ROSTER[id] || FOLKS[id] || { name: id };
const FIVE = Object.keys(ROSTER).filter((k) => ROSTER[k].rare === 5), FOUR = Object.keys(ROSTER).filter((k) => ROSTER[k].rare === 4);
export const featured = (now = Date.now()) => (FIVE.includes(CONF.featured) ? CONF.featured : FIVE[Math.floor(now / 6048e5) % FIVE.length]);
const AIKO = { name: 'Aiko', rare: 5, elem: 0, role: 'hit', cd: 3, skill: 'Element Wave: hits everything around you with her current element' };
const PASSIVE = { hit: ['Sharp Edge', '+8% crit chance', { crit: .08 }], heal: ['Kind Heart', '+10% max HP', { hp: .1 }], shield: ['Bulwark', '8% less damage taken', { guard: .08 }], buff: ['Rally', '+10% attack', { atk: .1 }], freeze: ['Deep Calm', '+15% skill damage', { skill: .15 }], turret: ['Tinkerer', '+15% skill damage', { skill: .15 }] };
const WIELD = { hit: 'starter', heal: 'codex', shield: 'cleaver', buff: 'pike', freeze: 'codex', turret: 'oakbow' };

/* characters added in admin borrow a built-in body */
export function addCustom() {
  for (const c of CONF.chars) {
    if (!c || !/^[a-z0-9-]{2,24}$/.test(c.id || '') || ROSTER[c.id]) continue;
    const base = ROSTER[c.body] ? c.body : 'sora', rare = Number(c.rare) === 5 ? 5 : 4;
    ROSTER[c.id] = { name: String(c.name || c.id).slice(0, 24), rare, elem: Math.max(0, Math.min(5, Number(c.elem) || 0)), role: PASSIVE[c.role] ? c.role : 'hit', cd: Math.max(3, Math.min(60, Number(c.cd) || 12)), skill: String(c.skill || 'A special technique').slice(0, 90), power: Math.max(.2, Math.min(5, Number(c.power) || 1)), look: ROSTER[base].look, body: base, tint: /^#[0-9a-f]{6}$/i.test(c.tint || '') ? c.tint : null };
    (rare === 5 ? FIVE : FOUR).push(c.id);
  }
}

/* one wish. pity5/pity4 count the pulls since the last one; losing the featured 50/50 guarantees the next */
export function wish(s, rng = Math.random) {
  s.pity5 = (s.pity5 || 0) + 1; s.pity4 = (s.pity4 || 0) + 1;
  const five = s.pity5 >= CONF.pity5 || rng() < CONF.rate5 / 100 + Math.max(0, s.pity5 - CONF.soft + 1) * .07, open = (a) => { const b = a.filter((k) => !CONF.off.includes(k)); return b.length ? b : a; };
  if (five) { s.pity5 = 0; const f = featured(); let id = f; if (!s.guar && rng() < .5) { const rest = open(FIVE.filter((k) => k !== f)); id = rest[Math.floor(rng() * rest.length)]; s.guar = true; } else s.guar = false; return { id, rare: 5 }; }
  if (s.pity4 >= CONF.pity4 || rng() < CONF.rate4 / 100) { s.pity4 = 0; const pool = open(FOUR); return { id: pool[Math.floor(rng() * pool.length)], rare: 4 }; }
  return { id: null, rare: 3 };
}

export function createParty(x) {
  const { scene, hero, foes, foe, hurt, P, save, story, box, burst, say, gain, chest, keep, pause } = x;
  const d = save.gacha || (save.gacha = {});
  d.roster = d.roster || {}; d.weapons = d.weapons || { starter: 1, oakbow: 1 }; d.wield = d.wield || { aiko: 'starter' }; d.team = d.team || []; G.ensure(d); d.team = d.team.filter((id) => ROSTER[id]); d.relic = d.relic || { atk: 0, hp: 0, guard: 0 };
  if (d.dust == null) { d.dust = CONF.startDust + (save.quest || 0) * CONF.chapterDust; d.quest = save.quest || 0; }
  const today = new Date().toDateString(); if (d.day !== today) { if (d.day) d.dust += CONF.dailyDust; d.day = today; }
  const gift = (id) => { if (d.roster[id]) return; d.roster[id] = 1; if (d.team.length < 3) d.team.push(id); say(ROSTER[id].name + ' joined your team!', 3); };
  const storyFriends = () => { if (save.quest >= 4) gift('rin'); if (save.quest >= 5) gift('kael'); if (save.quest >= 7 && save.vex) gift('vex'); };
  gift('mira'); storyFriends();

  /* ---------- stats and synergies ---------- */
  const baseMax = () => 100 + ((save.level || 1) - 1) * 12;
  let mode = null, bless = { atk: 0, cd: 0 }, buffT = 0, buff = 0, turret = null, open = false;
  const energy = {};
  function synergies() {
    const t = d.team.map((id) => ROSTER[id]), n = (e) => t.filter((c) => c.elem === e).length, out = [];
    if (n(0) >= 2) out.push({ name: 'Blaze Pact', text: '+20% attack', atk: .2 });
    if (n(1) >= 2) out.push({ name: 'Frost Pact', text: '15% less damage taken', guard: .15 });
    if (n(2) >= 2) out.push({ name: 'Storm Pact', text: 'skills recharge 20% faster', cd: .2 });
    if (n(3) >= 2) out.push({ name: 'Tide Pact', text: '+10% max HP, +8% attack', hp: .1, atk: .08 });
    if (n(5) >= 2) out.push({ name: 'Stone Pact', text: '12% less damage taken', guard: .12 });
    if (t.length === 3 && new Set(t.map((c) => c.elem)).size === 3) out.push({ name: 'Trinity', text: '+12% attack, burst charges faster', atk: .12, charge: .5 });
    if (t.some((c) => c.role === 'heal') && t.some((c) => c.role === 'shield')) out.push({ name: 'Guardians', text: '+15% max HP', hp: .15 });
    return out;
  }
  const sum = (k) => synergies().reduce((a, s) => a + (s[k] || 0), 0);
  let act = 'aiko', swapCd = 0, swing = 0, castT = 0, combo = 0, arm_ = ARMS.sword;
  const who = () => (act === 'aiko' ? AIKO : ROSTER[act]);
  const weaponId = (id = act) => d.wield[id] || (id === 'aiko' ? 'starter' : WIELD[ROSTER[id].role]);
  const bonus = (id = act) => { const s = G.stats(d, id); if (id !== 'aiko') for (const k in PASSIVE[ROSTER[id].role][2]) s[k] += PASSIVE[ROSTER[id].role][2][k]; return s; };
  let cur = bonus();
  function refresh() {
    cur = bonus(); const w = weaponId(), rank = d.weapons[w] || 1;
    const max = Math.round(baseMax() * (1 + sum('hp') + d.relic.hp * .05 + cur.hp)), full = P.hp >= P.max, frac = P.hp / P.max; P.max = max; P.hp = full ? max : Math.min(max, max * frac);
    P.mul = (1 + sum('atk') + d.relic.atk * .05 + bless.atk + buff + cur.atk) * (1 + WEAPONS[w].atk + (rank - 1) * .03);
    P.guard = Math.min(.7, sum('guard') + d.relic.guard * .03 + cur.guard); P.crit = Math.min(1, cur.crit); P.critd = cur.critd;
  }

  /* ---------- allies in the world ---------- */
  const figs = {}, cool = {}, dash = {}, held = {};
  const hold = (id, f) => { const w = weaponId(id); if (held[id] && held[id].w === w) return; if (held[id]) f.g.remove(held[id].m); const m = weaponMesh(w); m.position.set(.36, .92, .08); m.rotation.x = .85; m.scale.setScalar(.66); f.g.add(m); held[id] = { w, m }; };
  const fig = (id) => figs[id] || (figs[id] = (() => { const c = ROSTER[id], f = makePerson(c.look); f.g.position.copy(hero.position); scene.add(f.g); give3D(f, c.body || id, x.load3d, c.tint); return f; })());
  const near = (r) => foes.filter((f) => Math.hypot(f.g.position.x - hero.position.x, f.g.position.z - hero.position.z) < r);
  const ring = (color, r) => { for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; burst(hero.position.x + Math.sin(a) * r, .5, hero.position.z + Math.cos(a) * r, color, 1); } };
  const heal = (k) => { P.hp = Math.min(P.max, P.hp + P.max * k); ring('#7dffa8', 1.4); };

  /* ---------- switching ---------- */
  const lineup = () => ['aiko', ...d.team];
  function swap(i) {
    const id = lineup()[i]; if (!id || id === act || swapCd > 0 || pause() || open) return;
    const c = id === 'aiko' ? AIKO : ROSTER[id]; act = id; swapCd = 1; castT = .35; refresh();
    ring(EL[c.elem].c, 1.2); burst(hero.position.x, 1, hero.position.z, EL[c.elem].c, 16); say(c.name, 1.2);
  }

  /* ---------- the active character's own skill and burst ---------- */
  const power = (id) => { const c = id === 'aiko' ? AIKO : ROSTER[id]; return P.atk * (1 + ((d.roster[id] || 1) - 1) * .12) * (c.power || 1); };
  function skill() {
    if (act === 'aiko') return false;                 // Aiko's wave is handled by the game itself
    if ((cool[act] || 0) > 0 || pause() || open) return true;
    const c = ROSTER[act], k = 1 + (G.talent(d, act, 'skill') - 1) * .09, dmg = power(act) * k * (1 + cur.skill), col = EL[c.elem].c;
    cool[act] = c.cd * (1 - Math.min(.6, sum('cd') + bless.cd + cur.cdr)); castT = .9; energy[act] = Math.min(100, (energy[act] || 0) + 25 * (1 + sum('charge')));
    say(c.name + ' · ' + c.skill.split(':')[0], 1.4);
    if (c.role === 'hit') { const r = c.rare === 5 ? 8 : 6; ring(col, r * .8); ring(col, r * .4); for (const f of near(r)) hurt(f, dmg * (c.rare === 5 ? 4 : 2.6), c.elem); }
    if (c.role === 'heal') { heal(Math.min(.8, (c.rare === 5 ? .45 : .28) * k)); if (c.rare === 5) { buff = .2; buffT = 8; } }
    if (c.role === 'shield') { P.shield = P.max * Math.min(.9, ({ orin: .6, kael: .35 }[act] || .3) * k); ring(col, 1.6); for (const f of near(4)) hurt(f, dmg * 1.4, c.elem); }
    if (c.role === 'buff') { buff = (c.rare === 5 ? .6 : .4) * k; buffT = 8; ring(col, 2); if (act === 'zia') d.team.forEach((o) => { if (o !== act) cool[o] = 0; }); }
    if (c.role === 'freeze') { ring(col, 6); for (const f of near(10)) { hurt(f, dmg * 1.5, c.elem); f.slow = 6 * k; } }
    if (c.role === 'turret') { if (!turret) { turret = { m: new THREE.Mesh(new THREE.OctahedronGeometry(.45), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.6 })) }; scene.add(turret.m); } turret.m.visible = true; turret.m.position.set(hero.position.x, 1.6, hero.position.z); turret.t = 8; turret.cd = 0; turret.dmg = dmg * .9; }
    refresh(); return true;
  }
  function burstAll() {
    if ((energy[act] || 0) < 100 || pause() || open) return; energy[act] = 0; castT = 1.6;
    const c = who(), elem = act === 'aiko' ? P.el : c.elem, k = 1 + (G.talent(d, act, 'burst') - 1) * .09, dmg = power(act) * k * (1 + cur.burst) * (c.rare === 5 ? 6 : 4.2);
    say(c.name + ' · ' + BURSTS[elem], 2.2); if (x.cinema) x.cinema([EL[elem].c, '#ffffff', EL[elem].c], elem, c.name, BURSTS[elem]); if (x.note) x.note('burst');
    for (const f of near(14)) hurt(f, dmg, elem);
    if (c.role === 'heal') heal(.5); if (c.role === 'shield') P.shield = P.max * .5; if (c.role === 'buff') { buff = .5; buffT = 10; } if (c.role === 'freeze') for (const f of near(14)) f.slow = 8;
    refresh();
  }
  /* the active character swings their weapon; returns how the game should treat the hit */
  function attack() { swing = .42; combo++; const w = WEAPONS[weaponId()], arm = arm_ = ARMS[w.kind]; return { kind: arm, mult: arm.mult * (1 + (G.talent(d, act, 'attack') - 1) * .09), elem: act === 'aiko' ? null : arm.elemental ? who().elem : null, weapon: weaponId() }; }

  /* ---------- loot chests: pick one of three ---------- */
  const spot = () => { const a = Math.random() * 6.28, r = 14 + Math.random() * 40; return [Math.sin(a) * r, Math.cos(a) * r]; };
  const loot = [0, 1, 2, 3, 4].map(() => { const c = chest(...spot()); c.g.scale.setScalar(.85); const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.22), new THREE.MeshBasicMaterial({ color: '#8ff0ff' })); gem.position.y = 1.5; c.g.add(gem); c.gem = gem; c.wait = 0; return c; });
  function openLoot(c) {
    c.g.visible = false; c.wait = 90; if (x.note) x.note('chests'); burst(c.x, 1, c.z, '#8ff0ff', 20); gain(30);
    const stat = ['atk', 'hp', 'guard'][Math.floor(Math.random() * 3)], label = { atk: 'Blade Relic (+5% attack)', hp: 'Heart Relic (+5% HP)', guard: 'Ward Relic (+3% guard)' }[stat], dust = 60 + 10 * Math.floor(Math.random() * 7);
    story.choose('A loot chest! Take one.', ['✦ ' + dust + ' Stardust', d.relic[stat] < 10 ? label : '✦ 100 Stardust', 'Full heal + XP'], (i) => {
      if (i === 0) d.dust += dust; else if (i === 1) { if (d.relic[stat] < 10) d.relic[stat]++; else d.dust += 100; } else { P.hp = P.max; gain(120); }
      refresh(); keep();
    });
  }
  function interact() { if (mode) return true; const c = loot.find((c) => c.g.visible && Math.hypot(c.x - hero.position.x, c.z - hero.position.z) < 2.4); if (!c || story.busy()) return false; openLoot(c); return true; }

  /* ---------- endgame ---------- */
  const F = () => x.fights();
  const abyss = () => { const a = d.abyss || (d.abyss = { best: 0, stars: {} }), week = Math.floor(Date.now() / 6048e5); if (a.week !== week) { a.week = week; a.stars = {}; } return a; };
  const sky = scene.background.clone(), haze = scene.fog.color.clone();
  const MODES = {
    abyss: { name: 'Spiral Abyss', need: 0, theme: 'abyss', text: 'Twelve floors, three chambers each. Bosses, duels and up to three stars per floor. Star rewards return every week.' },
    raid: { name: 'Dungeon Raider', need: 0, theme: 'raid', text: 'Clear floors, pick a blessing after each, boss every 5th. Stardust per floor.' },
    arena: { name: 'Arena Battle', need: 0, theme: 'arena', text: 'Duel one named fighter after another in front of a crowd. A boss every 5th round. New best rounds pay extra.' },
    spar: { name: 'Friendly spar', need: 0, theme: 'spar', text: 'A practice duel with someone you know.' },
    rush: { name: 'Boss Rush', need: 3, theme: 'rush', text: 'The Violet Titan, the Static Queen, then the Hollow King. A big Stardust reward once a week.' },
    ...Object.fromEntries(Object.entries(G.SETS).map(([k, s]) => ['set_' + k, { name: 'Domain: ' + s.name, need: 2, set: k, theme: 'domain', text: 'Two waves, then claim artifacts with resin. 2pc ' + s.two[0] + ', 4pc ' + s.four[0] + '.' }])),
    books: { name: 'Domain: Library of Deeds', need: 2, theme: 'domain', text: 'Claim level-up books with resin.' },
    sigils: { name: 'Domain: Hall of Talents', need: 2, theme: 'domain', text: 'Claim talent sigils with resin.' }
  };
  const domain = (id) => MODES[id].set || id === 'books' || id === 'sigils';
  function claim(id) {
    mode.claimed = true;
    story.choose('Domain clear! Spend ' + CONF.resinCost + ' resin to claim? (You have ' + G.resin(d) + ')', ['Claim reward', 'Leave'], (i) => {
      if (i !== 0 || !G.spendResin(d, CONF.resinCost)) return exit(i === 0 ? 'Not enough resin yet.' : 'You left the domain.');
      let got;
      if (MODES[id].set) { const n = 1 + (Math.random() < .5 ? 1 : 0), arts = Array.from({ length: n }, () => G.rollArtifact(MODES[id].set)); d.arts.push(...arts); while (d.arts.length > 80) { const worn = new Set(Object.values(d.equip).flatMap(Object.values)), at = d.arts.findIndex((a) => !worn.has(a.id)); d.arts.splice(at, 1); d.essence += 20; } d.essence += 60; got = arts.map((a) => '★' + a.rare + ' ' + G.SLOTS[a.slot]).join(', ') + ' · +60 essence'; }
      else if (id === 'books') { d.books += 24; got = '+24 books'; } else { d.sigils += 12; got = '+12 sigils'; }
      exit(got);
    });
  }
  const clear = () => { for (const f of foes) scene.remove(f.g); foes.length = 0; };
  function enter(id, o = {}) {
    if ((save.quest || 0) < MODES[id].need || story.busy() || (id === 'abyss' && o.floor > abyss().best + 1)) return;
    if (x.realm && x.realm().zone() !== 'home') x.realm().home();
    close(); if (x.reset) x.reset(); clear();
    mode = { id, wave: 0, wait: 2, time: 0, clock: 0, floor: o.floor || 1, room: 0, rival: o.rival }; bless = { atk: 0, cd: 0 }; P.hp = P.max; leave.style.display = ''; soon.style.display = 'none';
    const top = x.hall.show(MODES[id].theme); x.skyTop(top); scene.background.set(top); scene.fog.color.set(top); hero.position.set(HALL.x, 0, HALL.z + 9); P.face = Math.PI; P.zone = { x: HALL.x, z: HALL.z, r: 16.6 }; x.snap(); F().pen({ x: HALL.x, z: HALL.z, r: 16.6 });
    if (id !== 'spar') d.team.slice(0, 2).forEach((o, i) => { const n = x.figure(o); if (n && !n.away) F().join(o, n, [HALL.x + (i ? 2.4 : -2.4), HALL.z + 10]); });
    story.banner(id === 'abyss' ? 'Spiral Abyss · Floor ' + mode.floor : 'Endgame', id === 'abyss' ? FLOORS[mode.floor - 1].name : id === 'spar' ? 'Spar with ' + person(o.rival).name : MODES[id].name);
  }
  function exit(message) {
    if (!mode) return; mode = null; clear(); F().clear(); F().dismiss(); F().pen(null); x.hall.hide(); x.skyTop(null); bless = { atk: 0, cd: 0 }; leave.style.display = 'none'; soon.style.display = ''; scene.background.copy(sky); scene.fog.color.copy(haze); P.zone = null; hero.position.set(0, 0, 3); P.hp = P.max; x.snap(); refresh(); keep(); if (message) say(message, 4);
  }
  const pay = (n) => { d.dust += n; say('+' + n + ' Stardust', 2); keep(); };
  const spawn = (kind, boost) => { const a = Math.PI + (Math.random() - .5) * 3.4; return foe(kind, HALL.x + Math.sin(a) * 11, HALL.z + Math.cos(a) * 11, boost); };
  const BOSS = { titan: 'The Violet Titan', queen: 'The Static Queen', king: 'The Hollow King' };
  const big = (id, boost) => { const zone = x.zones[id], f = foe(id === 'queen' ? 'queen' : id === 'king' ? 'king' : 'boss', HALL.x, HALL.z - 10, boost); if (zone) x.realm().shape(f.g, id, zone.boss[1], f.mark); return F().boss(f, id, BOSS[id] || zone.boss[0]); };
  const duel = (id, i, boost, o) => F().duelist(id, HALL.x + (i ? (i % 2 ? 4 : -4) : 0), HALL.z - 8, boost, o);
  /* one chamber of the abyss */
  function chamber(m) { const fl = FLOORS[m.floor - 1], b = .8 + m.floor * .3 + m.floor * m.floor * .05, hard = 1 + m.floor * .1; let i = 0;
    for (const e of parse(fl.rooms[m.room])) { if (e.duel) duel(e.duel, i++, b * 3.4, { name: 'Echo of ' + person(e.duel).name }); else if (e.boss) big(e.boss, b * (e.boss === 'king' ? .5 : .6)); else for (let n = 0; n < e.n; n++) spawn(e.kind, b); }
    for (const f of foes) { f.weak = fl.weak; f.dmg *= hard; if (f.power) f.power *= hard; } story.banner('Floor ' + m.floor + ' · Chamber ' + (m.room + 1), fl.text); m.room++; }
  function floorDone(m) {
    const a = abyss(), won = starsFor(m.clock), had = a.stars[m.floor] || 0, first = m.floor > a.best, dust = Math.max(0, won - had) * (50 + m.floor * 10); a.stars[m.floor] = Math.max(had, won); a.best = Math.max(a.best, m.floor); d.dust += dust; if (first) { d.books += 8 + m.floor; d.sigils += 4 + Math.floor(m.floor / 2); } P.hp = P.max; keep();
    const next = m.floor < FLOORS.length;
    story.choose('Floor ' + m.floor + ' cleared in ' + clockText(m.clock) + '  ' + '★'.repeat(won) + '☆'.repeat(3 - won) + (dust ? '  +' + dust + ' Stardust' : '') + (first ? '  +books and sigils' : ''), next ? ['Climb to floor ' + (m.floor + 1), 'Leave the Abyss'] : ['Leave the Abyss'], (i) => {
      if (!next || i === 1) return exit('Abyss: floor ' + a.best + ' reached.'); Object.assign(m, { floor: m.floor + 1, room: 0, clock: 0, wait: 1.5 }); story.banner('Spiral Abyss · Floor ' + m.floor, FLOORS[m.floor - 1].name); });
  }
  const clockText = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const RIVALS = ['taro', 'nila', 'dorian', 'mei', 'bram', 'vex', 'suri', 'kael', 'rhea', 'zia', 'ashen', 'sora', 'kazan', 'lumi', 'orin', 'marisol'];
  function run(dt) {
    const m = mode; if (m.id === 'abyss' && (foes.length || m.room)) m.clock += dt;
    if (m.id === 'arena' && foes.length) { m.time -= dt; if (m.time <= 0) return exit('Time up at round ' + m.wave + '.'); }
    if (foes.length || story.busy()) return;
    m.wait -= dt; if (m.wait > 0) return; m.wait = 1.5;
    if (m.id === 'spar') { if (m.wave) return sparDone(m); m.wave = 1; const f = duel(m.rival, 0, 5 * Math.max(1, P.atk * (P.mul || 1) / 13)); f.lines = ['Do not hold back!', 'Nice footwork!', 'Ha! Got you thinking.', 'One more round after this!']; return story.play([[person(m.rival).name, 'Friendly rules: first one to kneel buys the tea.'], ['Aiko', 'I hope you brought your purse.']]); }
    if (m.id === 'abyss') return m.room >= 3 ? floorDone(m) : chamber(m);
    if (m.wave) {
      if (domain(m.id) && m.wave >= 2) { if (!m.claimed) claim(m.id); return; }
      if (m.id === 'raid') { pay(40 + m.wave * 10); d.floor = Math.max(d.floor || 0, m.wave); if (!m.blessed) { m.blessed = true; return story.choose('Floor ' + m.wave + ' clear. Choose a blessing.', ['+15% attack', 'Heal 50%', 'Faster skills'], (i) => { if (i === 0) bless.atk += .15; else if (i === 1) heal(.5); else bless.cd = Math.min(.4, bless.cd + .1); refresh(); }); } }
      if (m.id === 'arena') { if (m.wave > (d.arena || 0)) { d.arena = m.wave; pay(80); } else pay(20); }
      if (m.id === 'rush' && m.wave >= 3) { const week = Math.floor(Date.now() / 6048e5); if (d.week !== week) { d.week = week; pay(CONF.rushReward); return exit('Abyss cleared! Weekly reward claimed.'); } return exit('Abyss cleared! Weekly reward already claimed.'); }
    }
    m.wave++; m.blessed = false; const boost = 1 + m.wave * .16;
    if (m.id === 'rush') big(['titan', 'queen', 'king'][m.wave - 1], 1.1);
    else if (m.id === 'arena') { if (m.wave % 5 === 0) big(['titan', 'queen', 'king'][(m.wave / 5 - 1) % 3], boost * .6); else { const at = (m.wave - 1 - Math.floor(m.wave / 5)) % RIVALS.length; duel(RIVALS[at], 0, 2.4 * boost); if (m.wave > 6) duel(RIVALS[(at + 5) % RIVALS.length], 1, 1.8 * boost); } }
    else if (m.id === 'raid' && m.wave % 5 === 0) { big(m.wave % 10 === 0 ? 'queen' : 'titan', boost * .7); for (let i = 0; i < 3; i++) spawn('wisp', boost); }
    else for (let i = 0; i < Math.min(9, 2 + m.wave); i++) spawn(['slime', 'wisp', 'brute', 'hollow'][Math.floor(Math.random() * Math.min(4, 1 + m.wave / 2))], boost);
    m.time = 90;
    story.banner(MODES[m.id].name, (m.id === 'raid' ? 'Floor ' : 'Round ') + m.wave);
  }
  function sparDone(m) { const id = m.rival; exit(null); const n = d.sparred || (d.sparred = {}), today = new Date().toDateString(), paid = n[id] !== today; if (paid) { n[id] = today; d.dust += 60; } if (x.fond) x.fond(id, 6); say(person(id).name + ' kneels, laughing. You win' + (paid ? ' · +60 Stardust' : '') + '.', 4); keep(); }
  function kill(f) {
    energy[act] = Math.min(100, (energy[act] || 0) + 9 * (1 + sum('charge')));
    d.books += /^(boss|queen|king)$/.test(f.kind) ? 6 : Math.random() < .25 ? 1 : 0; d.essence += 2;
    d.dust += /^(boss|queen|king)$/.test(f.kind) ? 120 : 3;
  }

  /* ---------- screen ---------- */
  const bar = el('div', 'w3-team'), menu = btn('w3-menu', '☰ Party & Wishes', () => (open ? close() : show('team'))), soon = btn('w3-menu w3-endgame', '⚔ Endgame', () => (open ? close() : show('end'))), leave = btn('w3-leave', 'Leave', () => exit('You left.')), panel = el('div', 'w3-panel');
  const slots = [0, 1, 2, 3].map((i) => btn('w3-ally', '', () => swap(i))), sk = btn('w3-ally w3-skill', 'Skill', () => { if (!skill()) x.press('skill'); }), ult = btn('w3-ally w3-ult', 'Burst', burstAll);
  bar.append(...slots, sk, ult); panel.style.display = leave.style.display = 'none'; box.append(bar, menu, soon, leave, panel);
  let tab = 'team', pickId = 'aiko';
  const close = () => { open = false; panel.style.display = 'none'; keep(); };
  const card = (id, extra) => { const c = ROSTER[id], e = el('div', 'w3-unit r' + c.rare); e.style.setProperty('--el', EL[c.elem].c); e.append(el('strong', '', EL[c.elem].i + ' ' + c.name), el('small', '', '★'.repeat(c.rare) + ' · ' + c.role + (d.roster[id] > 1 ? ' · rank ' + d.roster[id] : '')), el('span', '', c.skill)); if (extra) e.append(extra); return e; };
  function show(next, results) {
    if (story.busy() || story.cine() || (next === 'end' && mode)) return;
    tab = next; open = true; panel.style.display = '';
    const head = el('div', 'w3-tabs'); head.append(...[['team', 'Team'], ['grow', 'Characters'], ['wish', 'Wish'], ['arms', 'Weapons'], ['map', 'Map'], ['end', 'Endgame'], ['bag', 'Bag'], ...(x.extra || []).map((e) => [e.id, e.label])].map(([k, l]) => btn(k === tab ? 'on' : '', l, () => show(k))), el('b', '', '✦ ' + d.dust), btn('x', '✕', close));
    const body = el('div', 'w3-body');
    if (tab === 'team') {
      const s = synergies(); body.append(el('p', '', 'Pick up to 3 allies, then switch with keys 1 to 4. ' + (s.length ? 'Active: ' + s.map((k) => k.name + ' (' + k.text + ')').join(', ') : 'Match elements or pair a healer with a shield for bonuses.')));
      const grid = el('div', 'w3-roster'); for (const id of Object.keys(d.roster)) { const on = d.team.includes(id); grid.append(card(id, btn(on ? 'on' : '', on ? 'In team' : 'Add', () => { if (on) d.team = d.team.filter((o) => o !== id); else { if (d.team.length >= 3) d.team.shift(); d.team.push(id); } refresh(); show('team'); }))); } body.append(grid);
    }
    if (tab === 'grow') {
      const ids = ['aiko', ...Object.keys(d.roster).filter((i) => ROSTER[i])]; if (!ids.includes(pickId)) pickId = 'aiko';
      const c = pickId === 'aiko' ? AIKO : ROSTER[pickId], s = bonus(pickId), pct = (v) => '+' + Math.round(v * 100) + '%', again = () => { refresh(); keep(); show('grow'); };
      const chips = el('div', 'w3-row w3-chips'); chips.append(...ids.map((i) => btn(i === pickId ? 'on' : '', i === 'aiko' ? 'Aiko' : ROSTER[i].name, () => { pickId = i; show('grow'); })));
      body.append(chips, el('h4', '', c.name + ' ' + '★'.repeat(c.rare) + ' · Level ' + G.level(d, pickId) + ' / ' + CONF.maxLevel),
        el('p', 'fine', 'Books ' + d.books + ' · Sigils ' + d.sigils + ' · Essence ' + d.essence + ' · Resin ' + G.resin(d) + '/' + CONF.resinMax));
      const up = el('div', 'w3-row'); const b1 = btn('pull', 'Level up · ' + G.levelCost(d, pickId) + ' books', () => { G.levelUp(d, pickId); again(); }); b1.disabled = d.books < G.levelCost(d, pickId);
      up.append(b1, btn('', 'Level ×10', () => { for (let i = 0; i < 10 && G.levelUp(d, pickId); i++); again(); })); body.append(up);
      const tal = el('div', 'w3-roster'); for (const [k, n] of [['attack', 'Normal attack'], ['skill', c.skill.split(':')[0]], ['burst', pickId === 'aiko' ? 'Burst' : BURSTS[c.elem]]]) { const e = el('div', 'w3-unit'), b = btn('', G.talent(d, pickId, k) >= 10 ? 'Max' : 'Train · ' + G.talentCost(d, pickId, k) + ' sigils', () => { G.talentUp(d, pickId, k); again(); }); b.disabled = G.talent(d, pickId, k) >= 10 || d.sigils < G.talentCost(d, pickId, k); e.append(el('strong', '', n), el('small', '', 'Talent ' + G.talent(d, pickId, k) + '/10'), el('span', '', '+9% per level'), b); tal.append(e); } body.append(tal);
      if (pickId !== 'aiko') body.append(el('p', '', 'Passive · ' + PASSIVE[c.role][0] + ': ' + PASSIVE[c.role][1]));
      body.append(el('p', '', 'Attack ' + pct(s.atk) + ' · HP ' + pct(s.hp) + ' · Crit ' + Math.round(s.crit * 100) + '% / ' + pct(s.critd) + ' · Skill ' + pct(s.skill) + ' · Burst ' + pct(s.burst) + (s.sets.length ? ' · ' + s.sets.join(', ') : '')));
      const eq = d.equip[pickId] || {}; body.append(btn('', 'Equip best artifacts', () => { G.autoEquip(d, pickId); again(); }));
      const grid = el('div', 'w3-roster'); G.SLOTS.forEach((n, slot) => { const a = d.arts.find((v) => v.id === eq[slot]), e = el('div', 'w3-unit' + (a ? ' r' + a.rare : ''));
        if (!a) e.append(el('strong', '', n), el('span', '', 'Empty. Domains drop artifacts.'));
        else { const b = btn('', 'Upgrade · ' + G.upgradeCost(a) + ' essence', () => { G.upgradeArtifact(d, a); again(); }); b.disabled = d.essence < G.upgradeCost(a) || a.lv >= (a.rare === 5 ? 20 : 16);
          e.append(el('strong', '', G.SETS[a.set].name + ' ' + n), el('small', '', '★'.repeat(a.rare) + ' +' + a.lv), el('span', '', G.STATS[a.main][0] + ' ' + pct(G.mainValue(a))), el('span', 'fine', Object.entries(a.subs).map(([k, v]) => G.STATS[k][0] + ' ' + pct(v)).join(', ')), b, btn('', 'Change ▸', () => { const all = d.arts.filter((v) => v.slot === slot), next = all[(all.indexOf(a) + 1) % all.length]; for (const o in d.equip) if (d.equip[o][slot] === next.id) delete d.equip[o][slot]; (d.equip[pickId] = d.equip[pickId] || {})[slot] = next.id; again(); })); }
        grid.append(e); }); body.append(grid);
    }
    if (tab === 'wish') {
      const f = featured(); body.append(el('p', '', 'Featured this week: ' + ROSTER[f].name + ' ★5. Guaranteed ★5 within ' + Math.max(1, CONF.pity5 - (d.pity5 || 0)) + ' wishes, ★4 or better within ' + Math.max(1, CONF.pity4 - (d.pity4 || 0)) + '. ' + (d.guar ? 'Your next ★5 is the featured one.' : 'A ★5 has a 50% chance to be featured.')), el('p', 'fine', 'Stardust comes only from playing. Nothing here costs real money. Base odds: ★5 ' + CONF.rate5 + '%, rising from wish ' + CONF.soft + '; ★4 ' + CONF.rate4 + '%.'));
      const roll = (n) => btn('pull', 'Wish ×' + n + ' · ✦' + n * CONF.cost, () => { if (d.dust < n * CONF.cost) return; d.dust -= n * CONF.cost; const got = []; for (let i = 0; i < n; i++) { const w = wish(d); if (w.id) { if (!d.roster[w.id]) { d.roster[w.id] = 1; if (d.team.length < 3) d.team.push(w.id); w.fresh = true; } else if (d.roster[w.id] < 6) d.roster[w.id]++; else d.dust += w.rare === 5 ? 320 : 80; } else d.dust += 20; got.push(w); } refresh(); keep(); show('wish', got); });
      const row = el('div', 'w3-row'), one = roll(1), ten = roll(10); one.disabled = d.dust < CONF.cost; ten.disabled = d.dust < CONF.cost * 10; row.append(one, ten); body.append(row);
      if (results) { const grid = el('div', 'w3-roster w3-got'); results.forEach((w, i) => { const e = w.id ? card(w.id, w.fresh ? el('em', '', 'NEW') : null) : el('div', 'w3-unit r3'); if (!w.id) e.append(el('strong', '', 'Shard'), el('small', '', '★★★'), el('span', '', '+20 Stardust')); e.style.animationDelay = i * .09 + 's'; grid.append(e); }); body.append(grid); }
    }
    if (tab === 'arms') {
      body.append(el('p', '', 'Weapon wish ✦' + CONF.cost + '. A ★5 weapon is guaranteed within 50 (' + (50 - (d.wpity || 0)) + ' left). Base odds: ★5 1%, ★4 10%.'));
      const pull = btn('pull', 'Weapon wish · ✦' + CONF.cost, () => { if (d.dust < CONF.cost) return; d.dust -= CONF.cost; d.wpity = (d.wpity || 0) + 1; const roll = Math.random(), rare = d.wpity >= 50 || roll < .01 ? 5 : roll < .11 ? 4 : 3; if (rare === 5) d.wpity = 0; const pool = Object.keys(WEAPONS).filter((k) => WEAPONS[k].rare === rare && k !== 'starter'), id = pool[Math.floor(Math.random() * pool.length)]; d.weapons[id] = Math.min(5, (d.weapons[id] || 0) + 1); say(WEAPONS[id].name + ' ' + '★'.repeat(rare), 2); keep(); show('arms'); });
      pull.disabled = d.dust < CONF.cost; body.append(pull);
      const grid = el('div', 'w3-roster'), owners = ['aiko', ...Object.keys(d.roster)];
      for (const id of Object.keys(d.weapons)) { const w = WEAPONS[id], e = el('div', 'w3-unit r' + w.rare), who = owners.find((o) => d.wield[o] === id);
        e.append(el('strong', '', w.name), el('small', '', '★'.repeat(w.rare) + ' · ' + w.kind + ' · rank ' + d.weapons[id]), el('span', '', w.text + ' +' + Math.round(w.atk * 100) + '% attack'),
          btn(d.wield.aiko === id ? 'on' : '', d.wield.aiko === id ? 'Aiko has it' : 'Give to Aiko', () => { for (const o in d.wield) if (d.wield[o] === id) delete d.wield[o]; d.wield.aiko = id; refresh(); keep(); show('arms'); }),
          btn('', who && who !== 'aiko' ? 'With ' + ROSTER[who].name + ' ▸' : 'Give to ally ▸', () => { if (d.wield.aiko === id) return; const allies = owners.slice(1), at = allies.indexOf(who); if (who) delete d.wield[who]; const next = allies[at + 1]; if (next) d.wield[next] = id; keep(); show('arms'); }));
        grid.append(e); }
      body.append(grid);
    }
    if (tab === 'map' && x.realm) {
      const R = x.realm(), s = R.status(), folk = x.folk && x.folk();
      const here = folk && !mode ? folk.list() : []; if (here.length) { const row = el('div', 'w3-row w3-chips'); row.append(...here.map((f) => btn('', '💬 ' + f.name, () => { close(); folk.go(f.id); }))); body.append(el('h4', '', 'People here'), el('p', '', 'Tap a name to go straight to them.'), row, el('h4', '', 'Places')); }
      body.append(el('p', '', 'Daily reset in ' + s.reset + '. World bosses and commissions return then; the Abyss reward returns weekly.'));
      const grid = el('div', 'w3-roster'); for (const [id, z] of Object.entries(x.zones)) { const e = el('div', 'w3-unit'); e.append(el('strong', '', '📍 ' + z.name), el('span', '', z.text), el('small', '', z.boss ? (s.beat[id] ? 'Boss defeated today' : 'Boss is waiting') : 'Safe haven'), btn(R.zone() === id ? 'on' : '', R.zone() === id ? 'You are here' : 'Teleport', () => { if (mode) return; close(); R.travel(id); })); grid.append(e); } body.append(grid);
      body.append(el('p', '', 'Daily commissions (+100 ✦ each, +200 for all three)'), ...s.tasks.map(([t, n, of, done]) => el('p', 'fine', (done ? '✅ ' : '▫️ ') + t + ' · ' + n + '/' + of)));
    }
    if (tab === 'end') {
      const a = abyss(), total = Object.values(a.stars).reduce((n, v) => n + v, 0), head = (t, text) => body.append(el('h4', '', t), el('p', '', text));
      head('🌀 Spiral Abyss  ★ ' + total + '/' + FLOORS.length * 3, MODES.abyss.text);
      const floors = el('div', 'w3-floors'); FLOORS.forEach((f, i) => { const n = i + 1, ok = n <= a.best + 1, st = a.stars[n] || 0, last = f.rooms[2], b = btn('w3-floor' + (n === a.best + 1 ? ' next' : ''), '', () => enter('abyss', { floor: n })); b.disabled = !ok; b.append(el('strong', '', (ok ? '' : '🔒 ') + n + '. ' + f.name), el('small', '', '★'.repeat(st) + '☆'.repeat(3 - st)), el('span', '', f.text + (last[0] === '!' ? ' · Boss' : last[0] === '@' ? ' · Duel' : ''))); floors.append(b); }); body.append(floors);
      const cards = (ids) => { const grid = el('div', 'w3-roster'); for (const id of ids) { const m = MODES[id], ok = (save.quest || 0) >= m.need, e = el('div', 'w3-unit'), b = btn(ok ? 'pull' : '', ok ? 'Enter' : 'Unlocks at chapter ' + (m.need + 1), () => enter(id)); b.disabled = !ok; e.append(el('strong', '', m.name), el('span', '', m.text), el('small', '', id === 'raid' ? 'Best floor ' + (d.floor || 0) : id === 'arena' ? 'Best round ' + (d.arena || 0) : ''), b); grid.append(e); } body.append(grid); };
      head('⚔️ Arena and challenges', 'Your first two team members fight beside you.'); cards(['arena', 'rush', 'raid']);
      if (x.realm) { const R = x.realm(), beat = R.status().beat; head('👹 World bosses', 'Seven bosses, one in each region. They return every day.'); const grid = el('div', 'w3-roster');
        for (const [id, z] of Object.entries(x.zones)) { if (!z.boss) continue; const e = el('div', 'w3-unit'); e.append(el('strong', '', z.boss[0]), el('span', '', z.name), el('small', '', beat[id] ? 'Defeated today' : z.boss[2] + ' HP')); const b = btn(beat[id] ? '' : 'pull', beat[id] ? 'Back tomorrow' : 'Fight', () => { close(); R.fight(id); }); b.disabled = !!beat[id]; e.append(b); grid.append(e); } body.append(grid); }
      head('📖 Domains', 'Two waves, then claim the reward with resin (' + G.resin(d) + '/' + CONF.resinMax + ').'); cards(Object.keys(MODES).filter(domain));
      const jump = { arena: 1, boss: 2 }[results]; if (jump) setTimeout(() => { const h = body.querySelectorAll('h4')[jump]; if (h) body.scrollTop = h.offsetTop - body.offsetTop - 6; }, 0);
    }
    if (tab === 'bag') body.append(el('p', '', 'Stardust: ' + d.dust), el('p', '', 'Blade relics ' + d.relic.atk + '/10 · +' + d.relic.atk * 5 + '% attack'), el('p', '', 'Heart relics ' + d.relic.hp + '/10 · +' + d.relic.hp * 5 + '% max HP'), el('p', '', 'Ward relics ' + d.relic.guard + '/10 · ' + d.relic.guard * 3 + '% less damage'), el('p', 'fine', 'Earn Stardust from chapters (320), loot chests, enemies, bosses, endgame modes and a daily visit (160).'));
    const extra = (x.extra || []).find((e) => e.id === tab); if (extra) extra.render(body, el, btn, close, () => show(tab));
    panel.replaceChildren(head, body);
  }
  const onKey = (code) => { if (/^Digit[1-4]$/.test(code)) swap(Number(code[5]) - 1); else if (code === 'KeyK') skill(); else if (code === 'KeyR') burstAll(); else if (code === 'KeyP') menu.click(); else if (code === 'Escape' && open) close(); };

  let saveT = 5, hudT = 0, lastX = hero.position.x, lastZ = hero.position.z;
  function tick(dt, t, frozen) {
    if ((save.quest || 0) > (d.quest || 0)) { pay(CONF.chapterDust * (save.quest - d.quest)); d.quest = save.quest; storyFriends(); }
    hudT -= dt; if (hudT <= 0) { hudT = .2; storyFriends(); refresh();
      slots.forEach((b, i) => { const id = lineup()[i]; b.style.display = id ? '' : 'none'; if (!id) return; const c = id === 'aiko' ? AIKO : ROSTER[id]; b.textContent = (i + 1) + ' ' + (id === 'aiko' ? '🌸' : EL[c.elem].i) + ' ' + c.name + ((energy[id] || 0) >= 100 ? ' ✦' : ''); b.classList.toggle('on', id === act); });
      const w = Math.ceil(cool[act] || 0); sk.textContent = 'K Skill' + (act !== 'aiko' && w > 0 ? ' ' + w + 's' : ''); sk.disabled = act !== 'aiko' && w > 0;
      ult.textContent = 'R Burst ' + Math.floor(energy[act] || 0) + '%'; ult.disabled = (energy[act] || 0) < 100; }
    if (!frozen && !open) {
      swapCd -= dt; swing -= dt; castT -= dt;
      for (const id in cool) if (cool[id] > 0) cool[id] -= dt;
      if (buffT > 0) { buffT -= dt; if (buffT <= 0) { buff = 0; refresh(); } }
      if (turret && turret.t > 0) { turret.t -= dt; turret.cd -= dt; turret.m.rotation.y += dt * 3; if (turret.cd <= 0) { turret.cd = .9; const f = foes.find((f) => f.g.position.distanceTo(turret.m.position) < 11); if (f) hurt(f, turret.dmg, 0); } if (turret.t <= 0) turret.m.visible = false; }
      for (const c of loot) if (!c.g.visible) { c.wait -= dt; if (c.wait <= 0) { const [px, pz] = spot(); c.x = px; c.z = pz; c.g.position.set(px, 0, pz); c.g.visible = true; } }
      if (mode) run(dt);
      saveT -= dt; if (saveT <= 0) { saveT = 5; keep(); }
    }
    for (const c of loot) { c.gem.rotation.y = t * 2; c.gem.position.y = 1.5 + Math.sin(t * 3 + c.x) * .15; }
    if (act !== 'aiko' && !d.team.includes(act)) { act = 'aiko'; refresh(); }
  }
  /* runs after the game has moved the player: draw whoever is on the field in Aiko's place */
  function pose(dt, t) {
    const moved = Math.hypot(hero.position.x - lastX, hero.position.z - lastZ); lastX = hero.position.x; lastZ = hero.position.z;
    const scene_ = story.cine(), on = scene_ ? 'aiko' : act;
    if (x.showAiko) x.showAiko(on === 'aiko');
    for (const id in figs) figs[id].g.visible = id === on;
    if (on === 'aiko') return;
    const f = fig(on); hold(on, f); f.g.visible = true; f.g.position.copy(hero.position); f.g.rotation.y = hero.rotation.y;
    const walking = moved > dt * .8, sw = walking ? Math.sin(t * 10) * .6 : 0, lift = castT > 0 ? Math.sin(Math.min(1, castT) * Math.PI) : 0;
    f.g.position.y += lift * .35;
    f.legs.forEach((l, j) => { l.rotation.x = j ? sw : -sw; });
    if (f.m) { const cast = castT > .1, name = swing > 0 ? arm_.shot ? 'shoot' : arm_ === ARMS.spear ? 'thrust' : ['slash1', 'slash2', 'slash3'][combo % 3] : cast ? 'cast' : null;
      f.m.step(dt, walking ? 'Walk' : 'Idle', name, swing > 0 ? 1 - swing / .42 : 1 - Math.min(1, castT / 1.1)); if (f.m.rig && held[on]) f.m.rig.hold(held[on].m); }
    else f.arms.forEach((a) => { a.sh.rotation.set(swing > 0 || castT > 0 ? -2 : a.s < 0 ? sw : -sw, 0, a.s * .12); a.el.rotation.set(-.2, 0, 0); });
  }
  refresh();
  return { data: d, gift, tick, pose, skill, attack, weapon: () => weaponId(), field: () => act, stats: bonus, claim, kill, interact, hint: () => (!mode && loot.some((c) => c.g.visible && Math.hypot(c.x - hero.position.x, c.z - hero.position.z) < 2.4) ? 'Open the loot chest' : null), onKey, exit, refresh, enter, open: () => open, show, abyss: () => abyss().best, active: () => !!mode, title: () => mode.id === 'spar' ? 'Spar with ' + person(mode.rival).name : mode.id === 'abyss' ? 'Abyss floor ' + mode.floor + ' · Chamber ' + Math.max(1, mode.room) + '/3 · ' + clockText(mode.clock) + ' (★★★ under ' + clockText(PAR[1]) + ')' : MODES[mode.id].name + ' · ' + (mode.id === 'raid' ? 'Floor ' : 'Round ') + mode.wave + (mode.id === 'arena' ? ' · ' + Math.max(0, Math.ceil(mode.time)) + 's' : '') };
}
