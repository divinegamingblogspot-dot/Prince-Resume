/* Character growth: levels, talents, artifacts in five slots with set bonuses, and resin. */
import { CONF } from './conf.js';

export const SLOTS = ['Blossom', 'Feather', 'Hourglass', 'Chalice', 'Crown'];
export const SETS = {
  star: { name: 'Starfall Reverie', two: ['+18% attack', { atk: .18 }], four: ['+35% burst damage', { burst: .35 }] },
  tide: { name: 'Tidebound Oath', two: ['+20% max HP', { hp: .2 }], four: ['+30% skill damage', { skill: .3 }] },
  ember: { name: 'Ember Vanguard', two: ['+15% elemental damage', { skill: .15 }], four: ['+20% crit chance', { crit: .2 }] },
  gale: { name: 'Galewing Vow', two: ['+15% burst damage', { burst: .15 }], four: ['+30% attack', { atk: .3 }] },
  bond: { name: 'Winterlight Bond', two: ['+25% crit damage', { critd: .25 }], four: ['+15% crit chance, +15% skill', { crit: .15, skill: .15 }] },
  moss: { name: 'Mossheart Guard', two: ['12% less damage taken', { guard: .12 }], four: ['skills recharge 20% faster', { cdr: .2 }] }
};
/* stat: [label, value of a +0 five-star main stat, sub stat roll] */
export const STATS = { hp: ['HP', .07, .04], atk: ['Attack', .07, .04], guard: ['Guard', .02, .012], crit: ['Crit chance', .047, .027], critd: ['Crit damage', .093, .054], skill: ['Skill damage', .07, .04], burst: ['Burst damage', .07, .04] };
const MAINS = [['hp'], ['atk'], ['atk', 'hp', 'burst'], ['skill', 'atk', 'hp'], ['crit', 'critd', 'atk']];
const pick = (a, rng) => a[Math.floor(rng() * a.length)];

export function rollArtifact(set, rng = Math.random) {
  const slot = Math.floor(rng() * 5), rare = rng() * 100 < CONF.dropRate5 ? 5 : 4, main = pick(MAINS[slot], rng), subs = {};
  const rest = Object.keys(STATS).filter((k) => k !== main);
  for (let i = 0; i < (rare === 5 ? 3 : 2); i++) { const k = rest.splice(Math.floor(rng() * rest.length), 1)[0]; subs[k] = +(STATS[k][2] * (.8 + rng() * .4)).toFixed(4); }
  return { id: Date.now().toString(36) + Math.floor(rng() * 1e6).toString(36), set, slot, rare, lv: 0, main, subs };
}
export const mainValue = (a) => STATS[a.main][1] * (a.rare === 5 ? 1 : .75) * (1 + a.lv * .2);
export const upgradeCost = (a) => 20 + a.lv * 8;
export function upgradeArtifact(d, a, rng = Math.random) {
  const cost = upgradeCost(a); if (a.lv >= (a.rare === 5 ? 20 : 16) || d.essence < cost) return false;
  d.essence -= cost; a.lv++;
  if (a.lv % 4 === 0) { const k = pick(Object.keys(a.subs), rng); a.subs[k] = +(a.subs[k] + STATS[k][2] * (.8 + rng() * .4)).toFixed(4); }
  return true;
}
export function ensure(d) {
  d.lv = d.lv || {}; d.talent = d.talent || {}; d.arts = d.arts || []; d.equip = d.equip || {}; d.books = d.books == null ? 20 : d.books; d.sigils = d.sigils == null ? 10 : d.sigils; d.essence = d.essence == null ? 100 : d.essence;
  if (d.resin == null) { d.resin = CONF.resinMax; d.resinAt = Date.now(); }
}
export function resin(d, now = Date.now()) {
  const step = CONF.resinMinutes * 6e4;
  if (d.resin >= CONF.resinMax) { d.resinAt = now; return d.resin; }
  const n = Math.floor((now - d.resinAt) / step);
  if (n > 0) { d.resin = Math.min(CONF.resinMax, d.resin + n); d.resinAt += n * step; }
  return d.resin;
}
export const spendResin = (d, n) => { if (resin(d) < n) return false; d.resin -= n; return true; };
export const level = (d, id) => d.lv[id] || 1;
export const levelCost = (d, id) => 1 + Math.floor(level(d, id) / 10);
export function levelUp(d, id) { const c = levelCost(d, id); if (level(d, id) >= CONF.maxLevel || d.books < c) return false; d.books -= c; d.lv[id] = level(d, id) + 1; return true; }
export const talent = (d, id, k) => (d.talent[id] && d.talent[id][k]) || 1;
export const talentCost = (d, id, k) => talent(d, id, k) * 2;
export function talentUp(d, id, k) { const c = talentCost(d, id, k); if (talent(d, id, k) >= 10 || d.sigils < c) return false; d.sigils -= c; (d.talent[id] = d.talent[id] || {})[k] = talent(d, id, k) + 1; return true; }

/* six stars on every character's star map: friends light one each time you meet them again, Aiko one every four chapters */
export const STARS = [['Kindled Heart', '+10% attack', { atk: .1 }], ['Second Wind', '+12% max HP', { hp: .12 }], ['Clear Mind', '+18% skill damage', { skill: .18 }], ['Quick Study', 'skills recharge 12% faster', { cdr: .12 }], ['Falling Star', '+25% burst damage', { burst: .25 }], ['Full Constellation', '+20% attack, +10% crit, +30% crit damage', { atk: .2, crit: .1, critd: .3 }]];
export const ASCEND = [1, 2, 4, 6, 9];
/* every bonus a character has, as fractions */
export function stats(d, id) {
  const s = { atk: 0, hp: 0, guard: 0, crit: .05, critd: .5, skill: 0, burst: 0, cdr: 0 }, sets = {}, eq = d.equip[id] || {};
  const add = (o) => { for (const k in o) s[k] += o[k]; };
  for (const aid of Object.values(eq)) { const a = d.arts.find((x) => x.id === aid); if (!a) continue; s[a.main] += mainValue(a); add(a.subs); sets[a.set] = (sets[a.set] || 0) + 1; }
  s.sets = [];
  for (const [k, n] of Object.entries(sets)) { if (!SETS[k]) continue; if (n >= 2) { add(SETS[k].two[1]); s.sets.push(SETS[k].name + ' 2pc'); } if (n >= 4) { add(SETS[k].four[1]); s.sets.push(SETS[k].name + ' 4pc'); } }
  s.atk += (level(d, id) - 1) * .02; s.hp += (level(d, id) - 1) * .012;
  return s;
}
/* wear the best piece for every slot */
export function autoEquip(d, id) {
  const taken = new Set(Object.entries(d.equip).filter(([o]) => o !== id).flatMap(([, e]) => Object.values(e))), eq = {};
  const worth = (a) => mainValue(a) / STATS[a.main][1] * 3 + Object.entries(a.subs).reduce((n, [k, v]) => n + v / STATS[k][2], 0);
  for (let slot = 0; slot < 5; slot++) { const best = d.arts.filter((a) => a.slot === slot && !taken.has(a.id)).sort((a, b) => worth(b) - worth(a))[0]; if (best) eq[slot] = best.id; }
  d.equip[id] = eq;
}
