/* Aiko's Quest: pullable allies with skills and team synergies, a pity-protected wish system that only spends
   Stardust earned by playing, loot chests with a choice of reward, and three endgame modes. */
import * as THREE from 'three';
import { makePerson, give3D, CAST } from './saga.js';
import { WEAPONS, weaponMesh } from './arms.js';

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const btn = (c, x, fn) => { const b = el('button', c, x); b.type = 'button'; b.onclick = fn; return b; };
const EL = [{ n: 'Fire', i: '🔥', c: '#ff6b35' }, { n: 'Ice', i: '❄️', c: '#6ecbff' }, { n: 'Volt', i: '⚡', c: '#c58bff' }, { n: 'Water', i: '💧', c: '#3f8cff' }, { n: 'Wind', i: '🌪️', c: '#5ff0c0' }, { n: 'Stone', i: '🪨', c: '#e0b04a' }];
const COST = 160;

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
  zia: R('Zia', 5, 2, 'buff', 16, 'Overclock: +60% attack and resets ally skills', P4('#e8bb9a', '#ff4fa0', '#10131f', '#6ef3d6', '#1d2440', { pony: true }))
};
const FIVE = Object.keys(ROSTER).filter((k) => ROSTER[k].rare === 5), FOUR = Object.keys(ROSTER).filter((k) => ROSTER[k].rare === 4);
export const featured = (now = Date.now()) => FIVE[Math.floor(now / 6048e5) % FIVE.length];

/* one wish. pity5/pity4 count the pulls since the last one; losing the featured 50/50 guarantees the next */
export function wish(s, rng = Math.random) {
  s.pity5 = (s.pity5 || 0) + 1; s.pity4 = (s.pity4 || 0) + 1;
  const five = s.pity5 >= 60 || rng() < .008 + Math.max(0, s.pity5 - 44) * .07;
  if (five) { s.pity5 = 0; const f = featured(); let id = f; if (!s.guar && rng() < .5) { const rest = FIVE.filter((k) => k !== f); id = rest[Math.floor(rng() * rest.length)]; s.guar = true; } else s.guar = false; return { id, rare: 5 }; }
  if (s.pity4 >= 10 || rng() < .06) { s.pity4 = 0; return { id: FOUR[Math.floor(rng() * FOUR.length)], rare: 4 }; }
  return { id: null, rare: 3 };
}

export function createParty(x) {
  const { scene, hero, foes, foe, hurt, P, save, story, box, burst, say, gain, chest, keep, pause } = x;
  const d = save.gacha || (save.gacha = {});
  d.roster = d.roster || {}; d.weapons = d.weapons || { starter: 1, oakbow: 1 }; d.wield = d.wield || { aiko: 'starter' }; d.team = d.team || []; d.relic = d.relic || { atk: 0, hp: 0, guard: 0 };
  if (d.dust == null) { d.dust = 1600 + (save.quest || 0) * 320; d.quest = save.quest || 0; }
  const today = new Date().toDateString(); if (d.day !== today) { if (d.day) d.dust += 160; d.day = today; }
  const gift = (id) => { if (d.roster[id]) return; d.roster[id] = 1; if (d.team.length < 3) d.team.push(id); say(ROSTER[id].name + ' joined your team!', 3); };
  const storyFriends = () => { if (save.quest >= 4) gift('rin'); if (save.quest >= 5) gift('kael'); if (save.quest >= 7 && save.vex) gift('vex'); };
  gift('mira'); storyFriends();

  /* ---------- stats and synergies ---------- */
  const baseMax = () => 100 + ((save.level || 1) - 1) * 12;
  let mode = null, bless = { atk: 0, cd: 0 }, buffT = 0, buff = 0, energy = 0, turret = null, open = false;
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
  function refresh() {
    const max = Math.round(baseMax() * (1 + sum('hp') + d.relic.hp * .05)), full = P.hp >= P.max; P.max = max; P.hp = full ? max : Math.min(P.hp, max);
    P.mul = 1 + sum('atk') + d.relic.atk * .05 + bless.atk + buff + WEAPONS[d.wield.aiko].atk + (d.weapons[d.wield.aiko] - 1) * .03; P.guard = Math.min(.6, sum('guard') + d.relic.guard * .03);
  }

  /* ---------- allies in the world ---------- */
  const figs = {}, cool = {}, dash = {}, held = {};
  const hold = (id, f) => { const w = d.wield[id]; if (held[id] && held[id].w === w) return; if (held[id]) f.g.remove(held[id].m); held[id] = { w }; if (w) { const m = weaponMesh(w); m.position.set(.42, .95, .05); m.rotation.x = -.5; f.g.add(m); held[id].m = m; } else held[id].m = new THREE.Group(); };
  const fig = (id) => figs[id] || (figs[id] = (() => { const f = makePerson(ROSTER[id].look); f.g.position.copy(hero.position); scene.add(f.g); give3D(f, id, x.load3d); return f; })());
  const near = (r) => foes.filter((f) => Math.hypot(f.g.position.x - hero.position.x, f.g.position.z - hero.position.z) < r);
  const ring = (color, r) => { for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; burst(hero.position.x + Math.sin(a) * r, .5, hero.position.z + Math.cos(a) * r, color, 1); } };
  const heal = (k) => { P.hp = Math.min(P.max, P.hp + P.max * k); ring('#7dffa8', 1.4); };
  function use(i) {
    const id = d.team[i]; if (!id || cool[id] > 0 || pause() || open) return;
    const c = ROSTER[id], stars = d.roster[id] || 1, k = 1 + (stars - 1) * .12, dmg = P.atk * k * (1 + (WEAPONS[d.wield[id]] ? WEAPONS[d.wield[id]].atk * 1.5 : 0)), col = EL[c.elem].c;
    cool[id] = c.cd * (1 - sum('cd') - bless.cd); dash[id] = .7; energy = Math.min(100, energy + 12 * (1 + sum('charge')));
    say(c.name + ' · ' + c.skill.split(':')[0], 1.4);
    if (c.role === 'hit') { const r = c.rare === 5 ? 8 : 6; ring(col, r * .8); for (const f of near(r)) hurt(f, dmg * (c.rare === 5 ? 5 : 2.8), c.elem); }
    if (c.role === 'heal') { heal(Math.min(.8, (c.rare === 5 ? .45 : .28) * k)); if (c.rare === 5) { buff = .2; buffT = 8; } }
    if (c.role === 'shield') { P.shield = P.max * Math.min(.9, ({ orin: .6, kael: .35 }[id] || .3) * k); ring(col, 1.6); }
    if (c.role === 'buff') { buff = (c.rare === 5 ? .6 : .4) * k; buffT = 8; ring(col, 2); if (id === 'zia') d.team.forEach((o) => { if (o !== id) cool[o] = 0; }); }
    if (c.role === 'freeze') { ring(col, 6); for (const f of near(10)) { hurt(f, dmg * 1.5, c.elem); f.slow = 6 * k; } }
    if (c.role === 'turret') { if (!turret) { turret = { m: new THREE.Mesh(new THREE.OctahedronGeometry(.45), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.6 })) }; scene.add(turret.m); } turret.m.visible = true; turret.m.position.set(hero.position.x, 1.6, hero.position.z); turret.t = 8; turret.cd = 0; turret.dmg = dmg * .9; }
    refresh();
  }
  function burstAll() {
    if (energy < 100 || !d.team.length || pause() || open) return; energy = 0; say('Team Burst!', 2); if (x.cinema) x.cinema(d.team.map((id) => EL[ROSTER[id].elem].c)); if (x.note) x.note('burst');
    d.team.forEach((id, i) => { dash[id] = 1.2; const c = ROSTER[id]; ring(EL[c.elem].c, 3 + i * 2.5); for (const f of near(14)) hurt(f, P.atk * (c.rare === 5 ? 3 : 2), c.elem); });
    heal(.25);
  }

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
  const fence = new THREE.Mesh(new THREE.CylinderGeometry(17, 17, 1.6, 64, 1, true), new THREE.MeshBasicMaterial({ color: '#ff5dd1', transparent: true, opacity: .25, side: THREE.DoubleSide, depthWrite: false })); fence.visible = false; fence.position.set(0, .8, 30); scene.add(fence);
  const sky = scene.background.clone(), haze = scene.fog.color.clone();
  const MODES = {
    raid: { name: 'Tower Raid', need: 3, color: '#1c1233', text: 'Clear floors, pick a blessing after each, boss every 5th. Stardust per floor.' },
    arena: { name: 'Arena Battle', need: 2, color: '#3a1538', text: 'Endless waves against the clock. New best rounds pay extra.' },
    rush: { name: 'Abyss Boss Rush', need: 8, color: '#2a0710', text: 'Endgame: Titan, Queen, then both. 1,600 Stardust once a week.' }
  };
  const clear = () => { for (const f of foes) scene.remove(f.g); foes.length = 0; };
  function enter(id) {
    if ((save.quest || 0) < MODES[id].need || story.busy()) return;
    if (x.realm && x.realm().zone() !== 'home') x.realm().home();
    close(); clear(); if (x.reset) x.reset();
    mode = { id, wave: 0, wait: 2, time: 0 }; bless = { atk: 0, cd: 0 }; fence.visible = true; P.hp = P.max; hero.position.set(0, 0, 36); leave.style.display = '';
    scene.background.set(MODES[id].color); scene.fog.color.set(MODES[id].color); story.banner('Endgame', MODES[id].name);
  }
  function exit(message) {
    if (!mode) return; mode = null; clear(); bless = { atk: 0, cd: 0 }; fence.visible = false; leave.style.display = 'none'; scene.background.copy(sky); scene.fog.color.copy(haze); hero.position.set(0, 0, 0); P.hp = P.max; refresh(); keep(); if (message) say(message, 4);
  }
  const pay = (n) => { d.dust += n; say('+' + n + ' Stardust', 2); keep(); };
  const spawn = (kind, boost) => { const a = Math.random() * 6.28; return foe(kind, Math.sin(a) * 13, 30 + Math.cos(a) * 13, boost); };
  function run(dt) {
    const m = mode, dx = hero.position.x, dz = hero.position.z - 30, r = Math.hypot(dx, dz);
    if (r > 16.5) { hero.position.x = dx * 16.5 / r; hero.position.z = 30 + dz * 16.5 / r; }
    if (m.id === 'arena' && foes.length) { m.time -= dt; if (m.time <= 0) return exit('Time up at round ' + m.wave + '.'); }
    if (foes.length || story.busy()) return;
    m.wait -= dt; if (m.wait > 0) return; m.wait = 1.5;
    if (m.wave) {
      if (m.id === 'raid') { pay(40 + m.wave * 10); d.floor = Math.max(d.floor || 0, m.wave); if (!m.blessed) { m.blessed = true; return story.choose('Floor ' + m.wave + ' clear. Choose a blessing.', ['+15% attack', 'Heal 50%', 'Faster skills'], (i) => { if (i === 0) bless.atk += .15; else if (i === 1) heal(.5); else bless.cd = Math.min(.4, bless.cd + .1); refresh(); }); } }
      if (m.id === 'arena') { if (m.wave > (d.arena || 0)) { d.arena = m.wave; pay(80); } else pay(20); }
      if (m.id === 'rush' && m.wave >= 3) { const week = Math.floor(Date.now() / 6048e5); if (d.week !== week) { d.week = week; pay(1600); return exit('Abyss cleared! Weekly reward claimed.'); } return exit('Abyss cleared! Weekly reward already claimed.'); }
    }
    m.wave++; m.blessed = false; const boost = 1 + m.wave * .16;
    if (m.id === 'rush') { if (m.wave !== 2) spawn('boss', 1.2); if (m.wave >= 2) spawn('queen', 1.1); }
    else if (m.id === 'raid' && m.wave % 5 === 0) { spawn(m.wave % 10 === 0 ? 'queen' : 'boss', boost * .7); for (let i = 0; i < 3; i++) spawn('wisp', boost); }
    else for (let i = 0; i < Math.min(9, 2 + m.wave); i++) spawn(['slime', 'wisp', 'brute', 'rival'][Math.floor(Math.random() * Math.min(4, 1 + m.wave / (m.id === 'arena' ? 1 : 2)))], boost);
    m.time = 45;
    story.banner(MODES[m.id].name, (m.id === 'raid' ? 'Floor ' : 'Round ') + m.wave);
  }
  function kill(f) {
    energy = Math.min(100, energy + 7 * (1 + sum('charge')));
    d.dust += f.kind === 'boss' || f.kind === 'queen' ? 120 : 3;
  }

  /* ---------- screen ---------- */
  const bar = el('div', 'w3-team'), menu = btn('w3-menu', '☰ Party & Wishes', () => (open ? close() : show('team'))), leave = btn('w3-leave', 'Leave arena', () => exit('You left.')), panel = el('div', 'w3-panel');
  const skills = [0, 1, 2].map((i) => btn('w3-ally', '', () => use(i))), ult = btn('w3-ally w3-ult', 'Burst', burstAll);
  bar.append(...skills, ult); panel.style.display = leave.style.display = 'none'; box.append(bar, menu, leave, panel);
  let tab = 'team';
  const close = () => { open = false; panel.style.display = 'none'; keep(); };
  const card = (id, extra) => { const c = ROSTER[id], e = el('div', 'w3-unit r' + c.rare); e.style.setProperty('--el', EL[c.elem].c); e.append(el('strong', '', EL[c.elem].i + ' ' + c.name), el('small', '', '★'.repeat(c.rare) + ' · ' + c.role + (d.roster[id] > 1 ? ' · rank ' + d.roster[id] : '')), el('span', '', c.skill)); if (extra) e.append(extra); return e; };
  function show(next, results) {
    if (story.busy() || story.cine()) return;
    tab = next; open = true; panel.style.display = '';
    const head = el('div', 'w3-tabs'); head.append(...[['team', 'Team'], ['wish', 'Wish'], ['arms', 'Weapons'], ['map', 'Map'], ['end', 'Endgame'], ['bag', 'Bag']].map(([k, l]) => btn(k === tab ? 'on' : '', l, () => show(k))), el('b', '', '✦ ' + d.dust), btn('x', '✕', close));
    const body = el('div', 'w3-body');
    if (tab === 'team') {
      const s = synergies(); body.append(el('p', '', 'Pick up to 3 allies. ' + (s.length ? 'Active: ' + s.map((k) => k.name + ' (' + k.text + ')').join(', ') : 'Match elements or pair a healer with a shield for bonuses.')));
      const grid = el('div', 'w3-roster'); for (const id of Object.keys(d.roster)) { const on = d.team.includes(id); grid.append(card(id, btn(on ? 'on' : '', on ? 'In team' : 'Add', () => { if (on) d.team = d.team.filter((o) => o !== id); else { if (d.team.length >= 3) d.team.shift(); d.team.push(id); } refresh(); show('team'); }))); } body.append(grid);
    }
    if (tab === 'wish') {
      const f = featured(); body.append(el('p', '', 'Featured this week: ' + ROSTER[f].name + ' ★5. Guaranteed ★5 within ' + (60 - (d.pity5 || 0)) + ' wishes, ★4 or better within ' + (10 - (d.pity4 || 0)) + '. ' + (d.guar ? 'Your next ★5 is the featured one.' : 'A ★5 has a 50% chance to be featured.')), el('p', 'fine', 'Stardust comes only from playing. Nothing here costs real money. Base odds: ★5 0.8%, rising after 44; ★4 6%.'));
      const roll = (n) => btn('pull', 'Wish ×' + n + ' · ✦' + n * COST, () => { if (d.dust < n * COST) return; d.dust -= n * COST; const got = []; for (let i = 0; i < n; i++) { const w = wish(d); if (w.id) { if (!d.roster[w.id]) { d.roster[w.id] = 1; if (d.team.length < 3) d.team.push(w.id); w.fresh = true; } else if (d.roster[w.id] < 6) d.roster[w.id]++; else d.dust += w.rare === 5 ? 320 : 80; } else d.dust += 20; got.push(w); } refresh(); keep(); show('wish', got); });
      const row = el('div', 'w3-row'), one = roll(1), ten = roll(10); one.disabled = d.dust < COST; ten.disabled = d.dust < COST * 10; row.append(one, ten); body.append(row);
      if (results) { const grid = el('div', 'w3-roster w3-got'); results.forEach((w, i) => { const e = w.id ? card(w.id, w.fresh ? el('em', '', 'NEW') : null) : el('div', 'w3-unit r3'); if (!w.id) e.append(el('strong', '', 'Shard'), el('small', '', '★★★'), el('span', '', '+20 Stardust')); e.style.animationDelay = i * .09 + 's'; grid.append(e); }); body.append(grid); }
    }
    if (tab === 'arms') {
      body.append(el('p', '', 'Weapon wish ✦' + COST + '. A ★5 weapon is guaranteed within 50 (' + (50 - (d.wpity || 0)) + ' left). Base odds: ★5 1%, ★4 10%.'));
      const pull = btn('pull', 'Weapon wish · ✦' + COST, () => { if (d.dust < COST) return; d.dust -= COST; d.wpity = (d.wpity || 0) + 1; const roll = Math.random(), rare = d.wpity >= 50 || roll < .01 ? 5 : roll < .11 ? 4 : 3; if (rare === 5) d.wpity = 0; const pool = Object.keys(WEAPONS).filter((k) => WEAPONS[k].rare === rare && k !== 'starter'), id = pool[Math.floor(Math.random() * pool.length)]; d.weapons[id] = Math.min(5, (d.weapons[id] || 0) + 1); say(WEAPONS[id].name + ' ' + '★'.repeat(rare), 2); keep(); show('arms'); });
      pull.disabled = d.dust < COST; body.append(pull);
      const grid = el('div', 'w3-roster'), owners = ['aiko', ...Object.keys(d.roster)];
      for (const id of Object.keys(d.weapons)) { const w = WEAPONS[id], e = el('div', 'w3-unit r' + w.rare), who = owners.find((o) => d.wield[o] === id);
        e.append(el('strong', '', w.name), el('small', '', '★'.repeat(w.rare) + ' · ' + w.kind + ' · rank ' + d.weapons[id]), el('span', '', w.text + ' +' + Math.round(w.atk * 100) + '% attack'),
          btn(d.wield.aiko === id ? 'on' : '', d.wield.aiko === id ? 'Aiko has it' : 'Give to Aiko', () => { for (const o in d.wield) if (d.wield[o] === id) delete d.wield[o]; d.wield.aiko = id; refresh(); keep(); show('arms'); }),
          btn('', who && who !== 'aiko' ? 'With ' + ROSTER[who].name + ' ▸' : 'Give to ally ▸', () => { if (d.wield.aiko === id) return; const allies = owners.slice(1), at = allies.indexOf(who); if (who) delete d.wield[who]; const next = allies[at + 1]; if (next) d.wield[next] = id; keep(); show('arms'); }));
        grid.append(e); }
      body.append(grid);
    }
    if (tab === 'map' && x.realm) {
      const R = x.realm(), s = R.status();
      body.append(el('p', '', 'Daily reset in ' + s.reset + '. World bosses and commissions return then; the Abyss reward returns weekly.'));
      const grid = el('div', 'w3-roster'); for (const [id, z] of Object.entries(x.zones)) { const e = el('div', 'w3-unit'); e.append(el('strong', '', '📍 ' + z.name), el('span', '', z.text), el('small', '', z.boss ? (s.beat[id] ? 'Boss defeated today' : 'Boss is waiting') : 'Safe haven'), btn(R.zone() === id ? 'on' : '', R.zone() === id ? 'You are here' : 'Teleport', () => { if (mode) return; close(); R.travel(id); })); grid.append(e); } body.append(grid);
      body.append(el('p', '', 'Daily commissions (+100 ✦ each, +200 for all three)'), ...s.tasks.map(([t, n, of, done]) => el('p', 'fine', (done ? '✅ ' : '▫️ ') + t + ' · ' + n + '/' + of)));
    }
    if (tab === 'end') for (const [id, m] of Object.entries(MODES)) { const ok = (save.quest || 0) >= m.need, e = el('div', 'w3-unit'); const b = btn('', ok ? 'Enter' : 'Unlocks at chapter ' + (m.need + 1), () => enter(id)); b.disabled = !ok; e.append(el('strong', '', m.name), el('span', '', m.text), el('small', '', id === 'raid' ? 'Best floor ' + (d.floor || 0) : id === 'arena' ? 'Best round ' + (d.arena || 0) : ''), b); body.append(e); }
    if (tab === 'bag') body.append(el('p', '', 'Stardust: ' + d.dust), el('p', '', 'Blade relics ' + d.relic.atk + '/10 · +' + d.relic.atk * 5 + '% attack'), el('p', '', 'Heart relics ' + d.relic.hp + '/10 · +' + d.relic.hp * 5 + '% max HP'), el('p', '', 'Ward relics ' + d.relic.guard + '/10 · ' + d.relic.guard * 3 + '% less damage'), el('p', 'fine', 'Earn Stardust from chapters (320), loot chests, enemies, bosses, endgame modes and a daily visit (160).'));
    panel.replaceChildren(head, body);
  }
  const onKey = (code) => { if (code === 'Digit1') use(0); else if (code === 'Digit2') use(1); else if (code === 'Digit3') use(2); else if (code === 'KeyR') burstAll(); else if (code === 'KeyP') menu.click(); else if (code === 'Escape' && open) close(); };

  let saveT = 5, hudT = 0;
  function tick(dt, t, frozen) {
    if ((save.quest || 0) > (d.quest || 0)) { pay(320 * (save.quest - d.quest)); d.quest = save.quest; storyFriends(); }
    hudT -= dt; if (hudT <= 0) { hudT = .2; storyFriends(); refresh();
      skills.forEach((b, i) => { const id = d.team[i]; b.style.display = id ? '' : 'none'; if (!id) return; const c = ROSTER[id], w = Math.ceil(cool[id] || 0); b.textContent = (i + 1) + ' ' + EL[c.elem].i + ' ' + c.name + (w > 0 ? ' ' + w + 's' : ''); b.disabled = w > 0; });
      ult.textContent = 'R Burst ' + Math.floor(energy) + '%'; ult.disabled = energy < 100; }
    if (!frozen && !open) {
      for (const id in cool) if (cool[id] > 0) cool[id] -= dt;
      if (buffT > 0) { buffT -= dt; if (buffT <= 0) { buff = 0; refresh(); } }
      if (turret && turret.t > 0) { turret.t -= dt; turret.cd -= dt; turret.m.rotation.y += dt * 3; if (turret.cd <= 0) { turret.cd = .9; const f = foes.find((f) => f.g.position.distanceTo(turret.m.position) < 11); if (f) hurt(f, turret.dmg, 0); } if (turret.t <= 0) turret.m.visible = false; }
      for (const c of loot) if (!c.g.visible) { c.wait -= dt; if (c.wait <= 0) { const [px, pz] = spot(); c.x = px; c.z = pz; c.g.position.set(px, 0, pz); c.g.visible = true; } }
      if (mode) run(dt);
      saveT -= dt; if (saveT <= 0) { saveT = 5; keep(); }
    }
    for (const c of loot) { c.gem.rotation.y = t * 2; c.gem.position.y = 1.5 + Math.sin(t * 3 + c.x) * .15; }
    /* allies walk beside Aiko and step forward when they use a skill */
    const fx = Math.sin(hero.rotation.y), fz = Math.cos(hero.rotation.y);
    for (const id in figs) if (!d.team.includes(id)) figs[id].g.visible = false;
    d.team.forEach((id, i) => {
      const f = fig(id); hold(id, f); const twin = x.npc && x.npc()[id]; f.g.visible = !story.cine() && !(twin && twin.g.visible && twin.g.position.distanceTo(hero.position) < 25);
      dash[id] = Math.max(0, (dash[id] || 0) - dt);
      const side = [-1.7, 1.7, -.4][i], back = dash[id] > 0 ? -1.4 : [1.3, 1.3, 2.4][i], tx = hero.position.x - fx * back + fz * side, tz = hero.position.z - fz * back - fx * side, mx = tx - f.g.position.x, mz = tz - f.g.position.z, dist = Math.hypot(mx, mz);
      if (dist > 14) f.g.position.set(tx, 0, tz); else if (dist > .25) { const v = Math.min(dist, dt * Math.min(12, dist * 4)); f.g.position.x += mx / dist * v; f.g.position.z += mz / dist * v; }
      const walking = dist > .35, swing = walking ? Math.sin(t * 10 + i) * .6 : 0;
      f.g.rotation.y = dash[id] > 0 || !walking ? hero.rotation.y : Math.atan2(mx, mz);
      f.legs.forEach((l, j) => { l.rotation.x = j ? swing : -swing; });
      if (f.m) f.m.step(dt, walking ? 'Walk' : 'Idle');
      f.arms.forEach((a) => { a.sh.rotation.set(dash[id] > 0 ? -2 : a.s < 0 ? swing : -swing, 0, a.s * .12); a.el.rotation.set(-.2, 0, 0); });
    });
  }
  refresh();
  return { data: d, tick, kill, interact, onKey, exit, refresh, enter, open: () => open, active: () => !!mode, title: () => MODES[mode.id].name + ' · ' + (mode.id === 'raid' ? 'Floor ' : 'Round ') + mode.wave + (mode.id === 'arena' ? ' · ' + Math.max(0, Math.ceil(mode.time)) + 's' : '') };
}
