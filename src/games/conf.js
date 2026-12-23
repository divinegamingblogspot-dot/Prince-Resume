/* Aiko's Quest numbers. Admin > Aiko's Quest saves overrides in the game's row (config.quest); anything not set
   there keeps the value below. */
export const DEFAULTS = {
  pity5: 60, soft: 45, rate5: .8, pity4: 10, rate4: 6, cost: 160, featured: '',
  startDust: 1600, dailyDust: 160, chapterDust: 320,
  resinMax: 160, resinMinutes: 8, resinCost: 40, dropRate5: 25,
  resetHour: 4, bossDust: 400, bossHp: 1, enemyHp: 1, rushReward: 1600, maxLevel: 90,
  offersOn: 1, offerScale: 1, offerCap: 3, aiChat: 1, romanceNeed: 1, romanceInvites: 1, offerDance: 60, offerHug: 50, offerDate: 120, offerKiss: 90, offerCuddle: 110,
  bosses: {}, off: [], chars: [], romanceOff: []
};
export const CONF = Object.assign({}, DEFAULTS);
/* set by the age question: romance is off for players under 18 */
export const AGE = { minor: false };
const num = (v, lo, hi, d) => (Number.isFinite(Number(v)) && v !== '' && v !== null ? Math.min(hi, Math.max(lo, Number(v))) : d);
const LIMITS = { pity5: [1, 200], soft: [1, 200], rate5: [0, 100], pity4: [1, 50], rate4: [0, 100], cost: [0, 100000], startDust: [0, 1e7], dailyDust: [0, 1e6], chapterDust: [0, 1e6], resinMax: [10, 2000], resinMinutes: [.1, 120], resinCost: [0, 500], dropRate5: [0, 100], resetHour: [0, 23], bossDust: [0, 1e6], bossHp: [.1, 20], enemyHp: [.1, 20], rushReward: [0, 1e7], maxLevel: [20, 90], offersOn: [0, 1], offerScale: [.1, 10], offerCap: [0, 20], aiChat: [0, 1], romanceNeed: [.2, 2], romanceInvites: [0, 1], offerDance: [0, 100000], offerHug: [0, 100000], offerDate: [0, 100000], offerKiss: [0, 100000], offerCuddle: [0, 100000] };
export function setConfig(raw) {
  const c = raw && typeof raw === 'object' ? raw : {};
  Object.assign(CONF, DEFAULTS);
  for (const [k, [lo, hi]] of Object.entries(LIMITS)) CONF[k] = num(c[k], lo, hi, DEFAULTS[k]);
  CONF.featured = typeof c.featured === 'string' ? c.featured : '';
  CONF.romanceOff = Array.isArray(c.romanceOff) ? c.romanceOff.map(String) : [];
  CONF.off = Array.isArray(c.off) ? c.off.map(String) : [];
  CONF.bosses = c.bosses && typeof c.bosses === 'object' ? c.bosses : {};
  CONF.chars = Array.isArray(c.chars) ? c.chars.slice(0, 40) : [];
  return CONF;
}
