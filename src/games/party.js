import { stage } from './stride.js';
import { COMBO } from './moves.js';
import { createWardrobe } from './wardrobe.js';
/* Aiko's Quest: pullable allies with skills and team synergies, a pity-protected wish system that only spends
   Stardust earned by playing, loot chests with a choice of reward, and three endgame modes. */
import * as THREE from 'three';
import { makePerson, give3D, CAST } from './saga.js';
import { WEAPONS, weaponMesh, KINDS as ARMS } from './arms.js';
import { CONF, AGE } from './conf.js';
import * as G from './grow.js';
import { embrace } from './saga.js';
import { FOLKS } from './people.js';
import { FLOORS, starsFor, parse } from './abyss.js';
import { HALL } from './hall.js';
import { createTabs } from './tabs.js';
import { createExtras } from './extras.js';
import { art, img, face, setBody, tabLook, tabOrder, icon } from './art.js';
import { event } from './events.js';
import { dayKey } from './realm.js';
import { seeded } from './plus/kit.js';
import { createShop } from './shop.js';
import { createMail } from './mail.js';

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
  const bonus = (id = act) => { const s = G.stats(d, id); if (id !== 'aiko') for (const k in PASSIVE[ROSTER[id].role][2]) s[k] += PASSIVE[ROSTER[id].role][2][k]; const lit = starsOf(id); for (let i = 0; i < lit; i++) for (const k in G.STARS[i][2]) s[k] += G.STARS[i][2][k]; const up = (d.asc || {})[id] || 0; s.atk += up * .1; s.hp += up * .08; return s; };
  const starsOf = (id) => (id === 'aiko' ? Math.min(6, Math.floor((save.quest || 0) / 4)) : Math.min(6, d.roster[id] || 0));
  d.trophies = d.trophies || 0; d.asc = d.asc || {}; d.tier = d.tier || 1; d.stat = d.stat || {}; const stat = (k, n = 1, top) => { d.stat[k] = top ? Math.max(d.stat[k] || 0, n) : (d.stat[k] || 0) + n; };
  let cur = bonus();
  function refresh() {
    cur = bonus(); const w = weaponId(), rank = d.weapons[w] || 1;
    const max = Math.round(baseMax() * (1 + sum('hp') + d.relic.hp * .05 + cur.hp)), full = P.hp >= P.max, frac = P.hp / P.max; P.max = max; P.hp = full ? max : Math.min(max, max * frac);
    P.mul = (1 + sum('atk') + d.relic.atk * .05 + bless.atk + buff + cur.atk) * (1 + WEAPONS[w].atk + (rank - 1) * .03 + ((d.temper || {})[w] || 0) * .015);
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
    say(c.name + ' · ' + BURSTS[elem], 2.2); if (x.cinema) x.cinema([EL[elem].c, '#ffffff', EL[elem].c], elem, c.name, BURSTS[elem], act); if (x.note) x.note('burst');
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
    if (stage.act) stage.act('open'); c.g.visible = false; c.wait = 90; if (x.note) x.note('chests'); burst(c.x, 1, c.z, '#8ff0ff', 20); gain(30);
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
    abyss: { name: CONF.abyssName || 'Spiral Abyss', need: 0, theme: 'abyss', text: 'Twelve floors, three chambers each. Bosses, duels and up to three stars per floor. Star rewards return every week.' },
    raid: { name: 'Dungeon Raider', need: 0, theme: 'raid', text: 'Clear floors, pick a blessing after each, boss every 5th. The first ' + CONF.raidCap + ' floors each day pay in full.' },
    arena: { name: 'Arena Battle', need: 0, theme: 'arena', text: 'Duel one named fighter after another in front of a crowd. A boss every 5th round. New best rounds pay extra.' },
    spar: { name: 'Friendly spar', need: 0, theme: 'spar', text: 'A practice duel with someone you know.' },
    rush: { name: 'Boss Rush', need: CONF.rushNeed, theme: 'rush', text: 'The Violet Titan, the Static Queen, then the Hollow King. A big Stardust reward once a week.' },
    gauntlet: { name: 'Boss Gauntlet', need: CONF.rushNeed, theme: 'rush', text: 'Every great beast of the island, one after another, against the clock. They grow with you, so skill decides. The fastest of the week are on the board.' },
    daily: { name: 'Daily Challenge', need: 3, theme: 'arena', text: 'Five waves and a great beast. Everybody gets the same fight today, with one special rule. The fastest of the day are on the board.' },
    ...Object.fromEntries(Object.entries(G.SETS).map(([k, s]) => ['set_' + k, { name: 'Domain: ' + s.name, need: 2, set: k, theme: 'domain', text: 'Two waves, then claim artifacts with resin. 2pc ' + s.two[0] + ', 4pc ' + s.four[0] + '.' }])),
    books: { name: 'Domain: Library of Deeds', need: 2, theme: 'domain', text: 'Claim level-up books with resin.' },
    sigils: { name: 'Domain: Hall of Talents', need: 2, theme: 'domain', text: 'Claim talent sigils with resin.' },
    forge: { name: 'Domain: Essence Forge', need: 2, theme: 'domain', text: 'Claim essence for artifacts with resin.' }
  };
  /* domain difficulty: [enemy strength, account level it opens at] */
  const TIER = { 1: [1, 1], 2: [1.7, 8], 3: [2.8, 16], 4: [4.4, 28] }, pay_ = () => (d.tier > 1 ? CONF['tier' + d.tier] : 1) * event().drops, resinCost = () => Math.max(1, Math.round(CONF.resinCost * event().resin)), tough = () => Math.max(1, P.atk * (P.mul || 1) / 16);
  const domain = (id) => MODES[id].set || id === 'books' || id === 'sigils' || id === 'forge';
  /* things that can be repeated without end pay in full only so many times a day */
  const today_ = (k) => { const t = d.limit && d.limit.day === dayKey() ? d.limit : (d.limit = { day: dayKey() }); return t[k] || 0; }, count = (k) => { today_(k); d.limit[k] = (d.limit[k] || 0) + 1; };
  const raidLeft = () => Math.max(0, CONF.raidCap - today_('raid')), bossPay = () => { if (!mode) return 120; const full = today_('boss') < CONF.bossFull; count('boss'); return full ? 120 : CONF.bossAfter; };
  function claim(id) {
    mode.claimed = true;
    const more = G.resin(d) >= resinCost() * 2;
    story.choose('Domain clear! Spend ' + resinCost() + ' resin to claim? (You have ' + G.resin(d) + ')', more ? ['Claim reward', 'Claim and go again', 'Leave'] : ['Claim reward', 'Leave'], (i) => {
      const again = more && i === 1; if (i === (more ? 2 : 1) || !G.spendResin(d, resinCost())) return exit(i === (more ? 2 : 1) ? 'You left the domain.' : 'Not enough resin yet.');
      let got;
      if (MODES[id].set) { const n = Math.round((1 + (Math.random() < .5 ? 1 : 0)) * pay_()), arts = Array.from({ length: n }, () => G.rollArtifact(MODES[id].set)); const out = arts.filter((a) => G.addArtifact(d, a)).length, ess = Math.round(CONF.essClaim * pay_()); d.essence += ess; got = arts.map((a) => '★' + a.rare + ' ' + G.SLOTS[a.slot]).join(', ') + ' · +' + ess + ' essence' + (out ? ' · bag full, ' + out + ' weak piece' + (out > 1 ? 's' : '') + ' recycled' : ''); }
      else if (id === 'books') { const n = Math.round(24 * pay_()); d.books += n; got = '+' + n + ' books'; } else if (id === 'forge') { const n = Math.round(CONF.essForge * pay_()); d.essence += n; got = '+' + n + ' essence'; } else { const n = Math.round(12 * pay_()); d.sigils += n; got = '+' + n + ' sigils'; }
      exit(got); if (again) setTimeout(() => { if (!mode && !story.busy()) enter(id); }, 60);
    });
  }
  const clear = () => { for (const f of foes) scene.remove(f.g); foes.length = 0; };
  function enter(id, o = {}) {
    if ((save.quest || 0) < MODES[id].need || story.busy() || (id === 'abyss' && o.floor > abyss().best + 1)) return;
    if (x.realm && x.realm().zone() !== 'home') x.realm().home();
    close(); if (x.track) x.track(domain(id) ? 'domain' : id, true); if (x.reset) x.reset(); clear();
    mode = { id, wave: 0, wait: 2, time: 0, clock: 0, floor: o.floor || 1, room: 0, rival: o.rival }; bless = { atk: 0, cd: 0 }; P.hp = P.max; leave.style.display = ''; soon.style.display = 'none';
    const top = x.hall.show(MODES[id].theme); x.skyTop(top); scene.background.set(top); scene.fog.color.set(top); hero.position.set(HALL.x, 0, HALL.z + 9); P.face = Math.PI; P.zone = { x: HALL.x, z: HALL.z, r: 16.6 }; x.snap(); F().pen({ x: HALL.x, z: HALL.z, r: 16.6 });
    if (id === 'daily') { mode.plan = dailyPlan(); if (mode.plan.rule.atk) bless.atk = mode.plan.rule.atk; refresh(); }
    if (id !== 'spar' && !(mode.plan && mode.plan.rule.alone)) d.team.slice(0, 2).forEach((o, i) => { const n = x.figure(o); if (n && !n.away) F().join(o, n, [HALL.x + (i ? 2.4 : -2.4), HALL.z + 10]); });
    story.banner(id === 'abyss' ? MODES.abyss.name + ' · Floor ' + mode.floor : 'Endgame', id === 'abyss' ? FLOORS[mode.floor - 1].name : id === 'spar' ? 'Spar with ' + person(o.rival).name : MODES[id].name);
  }
  function exit(message) {
    if (!mode) return; if (mode.id === 'gauntlet' && mode.wave > 1 && foes.length) message = 'You reached beast ' + mode.wave + ' of ' + BEASTS.length + '.'; mode = null; clear(); F().clear(); F().dismiss(); F().pen(null); x.hall.hide(); x.skyTop(null); bless = { atk: 0, cd: 0 }; leave.style.display = 'none'; soon.style.display = ''; scene.background.copy(sky); scene.fog.color.copy(haze); P.zone = null; hero.position.set(0, 0, 3); P.hp = P.max; x.snap(); refresh(); keep(); if (message) say(message, 4);
  }
  const pay = (n) => { n = Math.round(n * event().dust); d.dust += n; say('+' + n + ' Stardust', 2); keep(); };
  const spawn = (kind, boost) => { const a = Math.PI + (Math.random() - .5) * 3.4; return foe(kind, HALL.x + Math.sin(a) * 11, HALL.z + Math.cos(a) * 11, boost); };
  const RULES = [{ name: 'Glass day', text: 'You hit 60% harder. So do they.', atk: .6, hurt: 1.6 }, { name: 'Alone today', text: 'No friends beside you. You hit 40% harder.', alone: 1, atk: .4 }, { name: 'Crowded day', text: 'Twice as many, half as strong.', crowd: 2 }, { name: 'No rest', text: 'You do not heal between the waves.', noheal: 1 }, { name: 'Calm day', text: 'No special rule. Just be fast.' }, { name: 'Strong arms', text: 'You hit twice as hard.', atk: 1 }];
  const BOSS = { titan: 'The Violet Titan', queen: 'The Static Queen', king: 'The Hollow King' };
  const big = (id, boost) => { const zone = x.zones[id], f = foe(id === 'queen' ? 'queen' : id === 'king' ? 'king' : 'boss', HALL.x, HALL.z - 10, boost); if (zone) x.realm().shape(f.g, id, zone.boss[1], f.mark); return F().boss(f, id, BOSS[id] || zone.boss[0]); };
  const duel = (id, i, boost, o) => F().duelist(id, HALL.x + (i ? (i % 2 ? 4 : -4) : 0), HALL.z - 8, boost, o);
  /* one chamber of the abyss */
  function chamber(m) { const fl = FLOORS[m.floor - 1], b = (.8 + m.floor * .3 + m.floor * m.floor * .05) * CONF.abyssHp, hard = 1 + m.floor * .1; let i = 0;
    for (const e of parse(fl.rooms[m.room])) { if (e.duel) duel(e.duel, i++, b * 3.4, { name: 'Echo of ' + person(e.duel).name }); else if (e.boss) big(e.boss, b * (e.boss === 'king' ? .5 : .6)); else for (let n = 0; n < e.n; n++) spawn(e.kind, b); }
    for (const f of foes) { f.weak = fl.weak; f.dmg *= hard; if (f.power) f.power *= hard; } story.banner('Floor ' + m.floor + ' · Chamber ' + (m.room + 1), fl.text); m.room++; }
  function floorDone(m) {
    const a = abyss(), won = starsFor(m.clock, CONF), had = a.stars[m.floor] || 0, first = m.floor > a.best, dust = Math.max(0, won - had) * (CONF.abyssStar + m.floor * 10); a.stars[m.floor] = Math.max(had, won); a.best = Math.max(a.best, m.floor); d.dust += dust; if (first) { d.books += 8 + m.floor; d.sigils += 4 + Math.floor(m.floor / 2); } P.hp = P.max; keep();
    const next = m.floor < FLOORS.length;
    story.choose('Floor ' + m.floor + ' cleared in ' + clockText(m.clock) + '  ' + '★'.repeat(won) + '☆'.repeat(3 - won) + (dust ? '  +' + dust + ' Stardust' : '') + (first ? '  +books and sigils' : ''), next ? ['Climb to floor ' + (m.floor + 1), 'Leave the Abyss'] : ['Leave the Abyss'], (i) => {
      if (!next || i === 1) return exit('Abyss: floor ' + a.best + ' reached.'); Object.assign(m, { floor: m.floor + 1, room: 0, clock: 0, wait: 1.5 }); story.banner(MODES.abyss.name + ' · Floor ' + m.floor, FLOORS[m.floor - 1].name); });
  }
  const clockText = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const RIVALS = ['taro', 'nila', 'dorian', 'mei', 'bram', 'vex', 'suri', 'kael', 'rhea', 'zia', 'ashen', 'sora', 'kazan', 'lumi', 'orin', 'marisol'];
  const BEASTS = ['titan', 'sand', 'frost', 'queen', 'neon', 'cove', 'grove', 'ember', 'skyreach', 'moon', 'reef', 'king'].filter((k) => BOSS[k] || (x.zones[k] && x.zones[k].boss));
  function gauntletDone(m) { const g = d.gauntlet || (d.gauntlet = {}), week = Math.floor((Date.now() - 4 * 864e5) / 6048e5), s = Math.round(m.clock), best = !g.best || s < g.best; g.best = best ? s : g.best; g.last = s; g.sent = 0; g.wins = (g.wins || 0) + 1; const first = g.week !== week; g.week = week; exit('All ' + BEASTS.length + ' great beasts in ' + clockText(s) + (best ? '. Your best time!' : '.')); pay(first ? CONF.rushReward : 120); if (first) d.trophies += 2; keep(); setTimeout(() => show('end', 'gauntlet'), 1600); }
  /* the fight of the day: the date decides everything, so that it is the same for every player. A new one at midnight, Indian time */
  function dailyPlan(day = Math.floor((Date.now() + 198e5) / 864e5)) {
    const r = seeded('daily' + day), any = (a) => a[Math.floor(r() * a.length)], rule = any(RULES), kinds = ['slime', 'wisp', 'brute', 'hollow', 'shell', 'prism', 'thorn'];
    return { day, rule, beast: any(BEASTS), waves: Array.from({ length: 5 }, (_, i) => { const a = any(kinds), b = any(kinds), n = Math.round((3 + i) * (rule.crowd || 1)); return Array.from({ length: n }, (_2, k) => [k % 2 ? b : a, r() * 6.283]); }) };
  }
  function dailyDone(m) { const g = d.daily && d.daily.day === m.plan.day ? d.daily : { day: m.plan.day, run: d.daily && d.daily.day === m.plan.day - 1 ? d.daily.run || 0 : 0, n: (d.daily || {}).n || 0 }, first = !g.best, s = Math.round(m.clock), best = first || s < g.best; g.best = best ? s : g.best; g.last = s; g.sent = 0; if (first) { g.run++; g.n++; } d.daily = g; exit('Daily Challenge done in ' + clockText(s) + (best ? '. Your best time today!' : '.')); pay(first ? 150 + Math.min(7, g.run) * 20 : 30); keep(); setTimeout(() => show('end', 'daily'), 1600); }
  function dailyRun(m, dt) {
    if (m.wave) m.clock += dt; if (foes.length || story.busy()) return; m.wait -= dt; if (m.wait > 0) return; m.wait = 1.2; const { rule, waves, beast } = m.plan, k = tough();
    if (m.wave > waves.length) return dailyDone(m); if (m.wave) heal(rule.noheal ? 0 : .25); const i = m.wave++, soft = 1 / (rule.crowd || 1);
    if (i < waves.length) { for (const [kind, a] of waves[i]) { const f = foe(kind, HALL.x + Math.sin(a) * 11, HALL.z + Math.cos(a) * 11, (1.1 + i * .22) * k * soft); if (rule.hurt) f.dmg *= rule.hurt; if (rule.weak) f.weak = rule.weak; f.angry = true; } return story.banner('Wave ' + (i + 1) + ' of 6', rule.name); }
    const f = big(beast, .5 * k); if (f) { if (rule.hurt && f.power) f.power *= rule.hurt; if (rule.weak) f.weak = rule.weak; } story.banner('Wave 6 of 6', BOSS[beast] || x.zones[beast].boss[0]);
  }
  function run(dt) {
    const m = mode; if (m.id === 'daily') return dailyRun(m, dt); if (m.id === 'gauntlet') { if (m.wave) m.clock += dt; if (foes.length || story.busy()) return; m.wait -= dt; if (m.wait > 0) return; m.wait = 1.4; if (m.wave >= BEASTS.length) return gauntletDone(m); if (m.wave) heal(.35); const id = BEASTS[m.wave++]; big(id, (id === 'king' ? .42 : id === 'queen' ? .55 : .5) * tough() * (1 + m.wave * .07)); return story.banner('Beast ' + m.wave + ' of ' + BEASTS.length, BOSS[id] || x.zones[id].boss[0]); } if (m.id === 'abyss' && (foes.length || m.room)) m.clock += dt;
    if (m.id === 'arena' && foes.length) { m.time -= dt; if (m.time <= 0) return exit('Time up at round ' + m.wave + '.'); }
    if (foes.length || story.busy()) return;
    m.wait -= dt; if (m.wait > 0) return; m.wait = 1.5;
    if (m.id === 'spar') { if (m.wave) return sparDone(m); m.wave = 1; const f = duel(m.rival, 0, 5 * Math.max(1, P.atk * (P.mul || 1) / 13)); f.lines = ['Do not hold back!', 'Nice footwork!', 'Ha! Got you thinking.', 'One more round after this!']; return story.play([[person(m.rival).name, 'Friendly rules: first one to kneel buys the tea.'], ['Aiko', 'I hope you brought your purse.']]); }
    if (m.id === 'abyss') return m.room >= 3 ? floorDone(m) : chamber(m);
    if (m.wave) {
      if (domain(m.id) && m.wave >= (d.tier > 1 ? 3 : 2)) { if (!m.claimed) { stat('domains'); claim(m.id); } return; }
      if (domain(m.id) && m.wave === 2) { m.wave = 3; big(Object.keys(x.zones).filter((k) => x.zones[k].boss)[(m.id.length + d.tier) % 7], .32 * TIER[d.tier][0] * tough()); story.banner(MODES[m.id].name, 'The guardian wakes'); return; }
      if (m.id === 'raid') { const full = raidLeft() > 0; count('raid'); pay((40 + m.wave * 10) * (full ? 1 : CONF.raidAfter / 100)); if (full && !raidLeft()) say('That was today\'s last floor with full pay.', 4); d.floor = Math.max(d.floor || 0, m.wave); if (!m.blessed) { m.blessed = true; return story.choose('Floor ' + m.wave + ' clear. Choose a blessing.', ['+15% attack', 'Heal 50%', 'Faster skills'], (i) => { if (i === 0) bless.atk += .15; else if (i === 1) heal(.5); else bless.cd = Math.min(.4, bless.cd + .1); refresh(); }); } }
      if (m.id === 'arena') { const week = Math.floor((Date.now() + 198e5 - 4 * 864e5) / 6048e5), w = d.arenaWeek && d.arenaWeek.week === week ? d.arenaWeek : (d.arenaWeek = { week }); if (m.wave > (w.best || 0)) Object.assign(w, { best: m.wave, last: m.wave, sent: 0 }); if (m.wave > (d.arena || 0)) { d.arena = m.wave; pay(80); } else pay(20); }
      if (m.id === 'rush' && m.wave >= 3) { const week = Math.floor(Date.now() / 6048e5); if (d.week !== week) { d.week = week; pay(CONF.rushReward); return exit('Abyss cleared! Weekly reward claimed.'); } return exit('Abyss cleared! Weekly reward already claimed.'); }
    }
    m.wave++; m.blessed = false; const boost = (1 + m.wave * .16) * (domain(m.id) ? TIER[d.tier][0] : 1);
    if (m.id === 'rush') big(['titan', 'queen', 'king'][m.wave - 1], 1.1);
    else if (m.id === 'arena') { if (m.wave % CONF.arenaBoss === 0) big(['titan', 'queen', 'king'][(m.wave / CONF.arenaBoss - 1) % 3], boost * .6); else { const at = (m.wave - 1 - Math.floor(m.wave / CONF.arenaBoss)) % RIVALS.length; duel(RIVALS[at], 0, 2.4 * boost); if (m.wave > 6) duel(RIVALS[(at + 5) % RIVALS.length], 1, 1.8 * boost); } }
    else if (m.id === 'raid' && m.wave % 5 === 0) { big(m.wave % 10 === 0 ? 'queen' : 'titan', boost * .7); for (let i = 0; i < 3; i++) spawn('wisp', boost); }
    else for (let i = 0; i < Math.min(9, 2 + m.wave); i++) spawn(['slime', 'wisp', 'brute', 'hollow'][Math.floor(Math.random() * Math.min(4, 1 + m.wave / 2))], boost);
    m.time = CONF.arenaTime;
    story.banner(MODES[m.id].name, (m.id === 'raid' ? 'Floor ' : 'Round ') + m.wave);
  }
  function sparDone(m) { const id = m.rival; exit(null); stat('spars'); const n = d.sparred || (d.sparred = {}), today = new Date().toDateString(), paid = n[id] !== today; if (paid) { n[id] = today; d.dust += CONF.sparDust; } if (x.fond) x.fond(id, 6); say(person(id).name + ' kneels, laughing. You win' + (paid ? ' · +' + CONF.sparDust + ' Stardust' : '') + '.', 4); keep(); }
  function kill(f) {
    energy[act] = Math.min(100, (energy[act] || 0) + 9 * (1 + sum('charge')));
    d.books += /^(boss|queen|king)$/.test(f.kind) ? 6 : Math.random() < .25 ? 1 : 0; d.essence += 2;
    const big_ = /^(boss|queen|king)$/.test(f.kind); d.dust += Math.round((big_ ? bossPay() : 3) * event().dust); stat('kills'); if (big_) stat('bosses');
  }

  /* ---------- screen ---------- */
  const bar = el('div', 'w3-team'), menu = btn('w3-menu', '☰ Menu', () => (open ? close() : show('team'))), soon = btn('w3-menu w3-endgame', '⚔ Challenges', () => (open ? close() : show('end'))), leave = btn('w3-leave', 'Leave', () => exit('You left.')), panel = el('div', 'w3-panel');
  const slots = [0, 1, 2, 3].map((i) => btn('w3-ally', '', () => swap(i))), sk = btn('w3-ally w3-skill', 'Skill', () => { if (!skill()) x.press('skill'); }), ult = btn('w3-ally w3-ult', 'Burst', burstAll);
  bar.append(...slots, sk, ult); panel.style.display = leave.style.display = 'none'; box.append(bar, menu, soon, leave, panel);
  let tab = 'team';
  const close = () => { open = false; panel.style.display = 'none'; box.classList.remove('w3-menuopen'); keep(); };
  const pullPeople = (n) => { d.dust -= n * CONF.cost; const got = []; for (let i = 0; i < n; i++) { const w = wish(d); if (w.id) { if (!d.roster[w.id]) { d.roster[w.id] = 1; if (d.team.length < 3) d.team.push(w.id); w.fresh = true; } else if (d.roster[w.id] < 6) d.roster[w.id]++; else d.dust += w.rare === 5 ? 320 : 80; } else d.dust += 20; got.push(w); } refresh(); keep(); return got; };
  const pullArms = (n) => { d.dust -= n * CONF.cost; const got = []; for (let i = 0; i < n; i++) { d.wpity = (d.wpity || 0) + 1; const roll = Math.random() * 100, rare = d.wpity >= CONF.wpity5 || roll < CONF.wrate5 ? 5 : roll < CONF.wrate5 + CONF.wrate4 ? 4 : 3; if (rare === 5) d.wpity = 0; const pool = Object.keys(WEAPONS).filter((k) => WEAPONS[k].rare === rare && k !== 'starter' && !WEAPONS[k].forge), id = pool[Math.floor(Math.random() * pool.length)]; d.weapons[id] = Math.min(5, (d.weapons[id] || 0) + 1); got.push({ arm: id, rare }); } refresh(); keep(); return got; };
  const extras = createExtras({ d, save, el, btn, person, ROSTER, art, AGE, say, keep, stat, show: (...a) => show(...a) });
  for (const id in ROSTER) if (ROSTER[id].body) setBody(id, ROSTER[id].body);
  /* a character's numbers without the artifacts they wear, for comparing gear */
  const bare = (id) => { const eq = d.equip[id]; d.equip[id] = {}; const s = bonus(id); d.equip[id] = eq || {}; return s; };
  const roleOf = (id) => (id === 'aiko' ? AIKO : ROSTER[id]).role;
  const pages = createTabs({ say, bare, roleOf, raidLeft, resinCost, starsOf, stat, TIER, d, save, el, btn, person, ROSTER, AIKO, EL, BURSTS, PASSIVE, WEAPONS, G, CONF, P, refresh, keep, close, show: (...a) => show(...a), synergies, bonus, weaponId, featured, pullPeople, pullArms, enter: (...a) => enter(...a), beasts: () => BEASTS.length, daily: () => { const pl = dailyPlan(); return { rule: pl.rule, day: pl.day, beast: BOSS[pl.beast] || x.zones[pl.beast].boss[0] }; }, MODES, domain, abyss,
    four: () => FOUR.filter((k) => !CONF.off.includes(k)), holder: (w) => ['aiko', ...Object.keys(d.roster)].find((o) => d.wield[o] === w) || null, zones: x.zones, realm: () => x.realm(), folk: () => !mode && x.folk && x.folk(), busy: () => !!mode, SLOT_ICON: ['🌸', '🪶', '⏳', '🏆', '👑'] });
  const mail = createMail({ track: x.track, d, save, el, btn, say, keep, G, person, ROSTER, refresh, show: (...a) => show(...a) });
  pages.feats = (body) => { mail.page(body); extras.page(body); };
  if (x.wardrobe) pages.style = createWardrobe({ x: x.wardrobe, save, el, btn, art, img, show: (...a) => show(...a) });
  pages.shop = createShop({ d, save, el, btn, art, img, face, outfit: x.outfit, person, ROSTER, G, AGE, say, keep, refresh, starsOf, show: (...a) => show(...a) });
  if (x.options) pages.opts = (body) => x.options(body, el, btn);
  /* one frame for every page: icon rail, title, purse, and a picture behind it all */
  const bg = el('div', 'q-bg'), rail = el('div', 'w3-tabs q-rail'), title = el('h3', 'q-title'), purse = el('div', 'q-purse'), top = el('div', 'q-top'), pageBody = el('div', 'w3-body'), main = el('div', 'q-main');
  const shut = btn('x q-close', '✕', close); shut.setAttribute('aria-label', 'Close the menu'); top.append(title, purse, shut); main.append(top, pageBody); panel.classList.add('q-menu'); panel.append(bg, rail, main);
  function show(next, results) {
    if ((!open && (story.busy() || story.cine())) || (next === 'end' && mode)) return;
    const extra = (x.extra || []).find((e) => e.id === next), look = tabLook(next), moved = tab !== next || !open, at = moved ? 0 : pageBody.scrollTop;
    if (x.track && (next === 'shop' || next === 'wish') && moved) x.track(next); tab = next; open = true; panel.style.display = ''; panel.dataset.tab = tab; box.classList.add('w3-menuopen');
    if (bg.dataset.src !== look.bg) { bg.dataset.src = look.bg; bg.style.backgroundImage = 'url("' + look.bg + '")'; }
    panel.style.setProperty('--shade', CONF.menuShade / 100);
    const side = rail.scrollLeft; rail.replaceChildren(...tabOrder().filter((id) => (!tabLook(id).off || id === tab) && (id !== 'shop' || CONF.shopOn)).map((id) => { const b = btn(id === tab ? 'on' : '', '', () => show(id)); b.append(icon(id), el('span', '', tabLook(id).name)); const due = (id === 'feats' && extras.waiting() + mail.waiting()) || (x.due && x.due(id)); if (due) b.append(el('i', 'q-dot', String(due))); return b; })); rail.scrollLeft = side; if (moved) { const on = rail.querySelector('.on'); if (on && on.offsetLeft + on.offsetWidth > rail.clientWidth + rail.scrollLeft) rail.scrollLeft = on.offsetLeft - 40; }
    title.textContent = look.name; purse.replaceChildren(el('b', '', '✦ ' + d.dust), el('b', '', '📘 ' + d.books), el('b', '', '🌙 ' + G.resin(d)), el('b', '', '💠 ' + d.essence), el('b', '', '🏵️ ' + d.trophies));
    pageBody.replaceChildren(); if (pages[tab]) pages[tab](pageBody, results); else if (extra) extra.render(pageBody, el, btn, close, () => show(tab));
    pageBody.scrollTop = results && !Array.isArray(results) ? pageBody.scrollTop : at;
  }
  const onKey = (code) => { if (/^Digit[1-4]$/.test(code)) swap(Number(code[5]) - 1); else if (code === 'KeyK') skill(); else if (code === 'KeyR') burstAll(); else if (code === 'KeyP') menu.click(); else if (code === 'Escape' && open) close(); };

  let saveT = 5, hudT = 0, lastX = hero.position.x, lastZ = hero.position.z;
  function tick(dt, t, frozen) {
    if ((save.quest || 0) > (d.quest || 0)) { pay(CONF.chapterDust * (save.quest - (d.quest || 0))); d.quest = save.quest; storyFriends(); }
    hudT -= dt; if (hudT <= 0) { hudT = .2; storyFriends(); refresh();
      slots.forEach((b, i) => { const id = lineup()[i]; b.style.display = id ? '' : 'none'; if (!id) return; const c = id === 'aiko' ? AIKO : ROSTER[id]; const ready = (energy[id] || 0) >= 100, sig = (i + 1) + (id === 'aiko' ? '🌸' : EL[c.elem].i) + c.name + ready; if (b.dataset.sig !== sig) { b.dataset.sig = sig; const part = (cl, t) => { const e = document.createElement('span'); e.className = cl; e.textContent = t; return e; }; b.replaceChildren(part('w3-anum', String(i + 1)), part('w3-aico', id === 'aiko' ? '🌸' : EL[c.elem].i), part('w3-aname', c.name), ...(ready ? [part('w3-aready', '✦')] : [])); b.setAttribute('aria-label', (i + 1) + ' ' + c.name + (ready ? ', burst ready' : '')); } b.classList.toggle('on', id === act); });
      const w = Math.ceil(cool[act] || 0); sk.textContent = (x.key ? x.key('KeyK') : 'K') + ' Skill' + (act !== 'aiko' && w > 0 ? ' ' + w + 's' : ''); sk.disabled = act !== 'aiko' && w > 0;
      ult.textContent = (x.key ? x.key('KeyR') : 'R') + ' Burst ' + Math.floor(energy[act] || 0) + '%'; ult.disabled = (energy[act] || 0) < 100; }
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
    if (f.m) { const cast = castT > .1, name = swing > 0 ? (COMBO[Object.keys(ARMS).find((k) => ARMS[k] === arm_)] || COMBO.sword)[combo % 3] : cast ? 'cast' : null;
      f.m.step(dt, walking ? 'Walk' : 'Idle', name, swing > 0 ? 1 - swing / .42 : 1 - Math.min(1, castT / 1.1)); if (f.m.rig && held[on]) f.m.rig.hold(held[on].m); }
    else f.arms.forEach((a) => { a.sh.rotation.set(swing > 0 || castT > 0 ? -2 : a.s < 0 ? sw : -sw, 0, a.s * .12); a.el.rotation.set(-.2, 0, 0); });
  }
  refresh();
  return { mail, resinCost, raidLeft, data: d, gift, tick, pose, skill, attack, weapon: () => weaponId(), field: () => act, stats: bonus, claim, kill, interact, hint: () => (!mode && loot.some((c) => c.g.visible && Math.hypot(c.x - hero.position.x, c.z - hero.position.z) < 2.4) ? 'Open the loot chest' : null), onKey, exit, refresh, enter, open: () => open, tab: () => tab, stat, starsOf, show, close, abyss: () => abyss().best, active: () => !!mode, title: () => mode.id === 'spar' ? 'Spar with ' + person(mode.rival).name : mode.id === 'abyss' ? 'Abyss floor ' + mode.floor + ' · Chamber ' + Math.max(1, mode.room) + '/3 · ' + clockText(mode.clock) + ' (★★★ under ' + clockText(CONF.abyssPar3) + ')' : mode.id === 'daily' ? mode.plan.rule.name + ' · ' + clockText(mode.clock) : MODES[mode.id].name + ' · ' + (mode.id === 'raid' ? 'Floor ' : 'Round ') + mode.wave + (mode.id === 'arena' ? ' · ' + Math.max(0, Math.ceil(mode.time)) + 's' : '') };
}
